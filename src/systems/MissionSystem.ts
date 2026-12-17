import * as THREE from 'three';
import { CityBuilder, DeliverySpot } from '../world/CityBuilder';

export interface PizzaOrder {
  id: string;
  customerName: string;
  spot: DeliverySpot;
  baseReward: number;
  maxTip: number;
  timeLimit: number;
  note: string;
  isVip?: boolean;
}

export type MissionStage = 'idle' | 'pickup' | 'deliver';

export interface MissionCallbacks {
  onToast: (msg: string, isSuccess?: boolean) => void;
  onPickup: () => void;
  onComplete: () => void;
  onOrdersUpdated: () => void;
}

const WITTY_NOTES = [
  "Zile basma, kapıya 'Böhöhöyt' diye seslen.",
  'Soğuk gelirse bozuşuruz aslanım!',
  'Ketçap mayonezi bol koy, yoksa kapıyı açmam.',
  'Sucuklar düşmesin, virajları yavaş al!',
  'Bahşişi elden vereceğim, acele et.',
  'Kopernik güneşi gibi sıcacık gelsin!',
  'Apartman girişinde kedi var, korkma.',
  'Extra acılı olsun, Recep abime selamlar!',
];

const CUSTOMER_NAMES = [
  'Şakir Abi',
  'Zeynep Hanım',
  'Berkecan',
  'Hüseyin Bakkal',
  'Merve',
  'Osman Usta',
  'Fatma Teyze',
  'Kaan',
];

export class MissionSystem {
  public availableOrders: PizzaOrder[] = [];
  public activeOrder: PizzaOrder | null = null;
  public stage: MissionStage = 'idle';
  public timeLeft = 0;

  public earnings = 0;
  public deliveredCount = 0;
  public missionNumber = 1;
  public tipMultiplier = 1.0;

  private deliveryBeacon = new THREE.Group();
  private deliveryRing!: THREE.Mesh;
  private orderCounter = 1;

  constructor(
    scene: THREE.Scene,
    private city: CityBuilder,
    private callbacks: MissionCallbacks
  ) {
    this.buildDeliveryBeacon(scene);
    this.refreshOrders();
  }

  private buildDeliveryBeacon(scene: THREE.Scene): void {
    const ringGeo = new THREE.RingGeometry(2.1, 2.7, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    this.deliveryRing = new THREE.Mesh(ringGeo, ringMat);
    this.deliveryRing.position.y = 0.08;
    this.deliveryBeacon.add(this.deliveryRing);

    // Tall green/gold light pillar
    const pillarGeo = new THREE.CylinderGeometry(1.4, 2.0, 26, 20, 1, true);
    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const pillar = new THREE.Mesh(pillarGeo, pillarMat);
    pillar.position.y = 13;
    this.deliveryBeacon.add(pillar);

    const innerGeo = new THREE.CylinderGeometry(0.45, 0.7, 28, 16, 1, true);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    inner.position.y = 14;
    this.deliveryBeacon.add(inner);

    this.deliveryBeacon.visible = false;
    scene.add(this.deliveryBeacon);
  }

  public refreshOrders(): void {
    const vipSpot = this.city.deliverySpots.find((s) => s.id === 'spot-kulliye-vip');
    const spots = this.city.deliverySpots.filter((s) => s.id !== 'spot-kulliye-vip');
    for (let i = spots.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [spots[i], spots[j]] = [spots[j], spots[i]];
    }

    const regularOrders: PizzaOrder[] = spots.slice(0, 3).map((spot, idx) => {
      const dist = Math.hypot(spot.x - this.city.pickupPosition.x, spot.z - this.city.pickupPosition.z);
      const baseReward = Math.round(90 + dist * 0.65);
      const maxTip = Math.round(35 + (idx % 3) * 15);
      const timeLimit = Math.round(55 + dist * 0.45);

      return {
        id: `ord-${this.orderCounter++}`,
        customerName: CUSTOMER_NAMES[(this.orderCounter + idx) % CUSTOMER_NAMES.length],
        spot,
        baseReward,
        maxTip,
        timeLimit,
        note: WITTY_NOTES[(this.orderCounter + idx * 2) % WITTY_NOTES.length],
      };
    });

    if (vipSpot) {
      regularOrders.unshift({
        id: `vip-${this.orderCounter++}`,
        customerName: 'Külliye Özel Protokol',
        spot: vipSpot,
        baseReward: 320,
        maxTip: 150,
        timeLimit: 110,
        note: 'VIP Sipariş! Sıcak ve eksiksiz teslimatta dev bahşiş seni bekliyor.',
        isVip: true,
      });
    }

    this.availableOrders = regularOrders;
    this.callbacks.onOrdersUpdated();
  }

  public acceptOrder(orderId: string): boolean {
    if (this.stage !== 'idle') {
      this.callbacks.onToast('Önce elindeki aktif siparişi tamamla!');
      return false;
    }

    const found = this.availableOrders.find((o) => o.id === orderId);
    if (!found) return false;

    this.activeOrder = found;
    this.stage = 'pickup';
    this.timeLeft = found.timeLimit;
    this.deliveryBeacon.visible = false;

    this.callbacks.onToast(
      `Sipariş kabul edildi! Kopernik Pizza dükkânına gidip pizzayı al.`,
      false
    );
    this.callbacks.onOrdersUpdated();
    return true;
  }

  public getTargetPosition(): THREE.Vector3 | null {
    if (this.stage === 'pickup') {
      return this.city.pickupPosition;
    }
    if (this.stage === 'deliver' && this.activeOrder) {
      return new THREE.Vector3(this.activeOrder.spot.x, 0, this.activeOrder.spot.z);
    }
    return null;
  }

  public update(dt: number, elapsed: number, playerPos: THREE.Vector3): void {
    if (this.stage === 'idle' || !this.activeOrder) {
      this.deliveryBeacon.visible = false;
      return;
    }

    this.timeLeft = Math.max(0, this.timeLeft - dt);

    if (this.stage === 'pickup') {
      const dist = Math.hypot(
        playerPos.x - this.city.pickupPosition.x,
        playerPos.z - this.city.pickupPosition.z
      );
      if (dist < 3.4) {
        this.stage = 'deliver';
        this.deliveryBeacon.position.set(this.activeOrder.spot.x, 0, this.activeOrder.spot.z);
        this.deliveryBeacon.visible = true;
        this.callbacks.onToast(
          'Sıcak Pizza Alındı! Motorun arkasındaki kutuya yerleşti.',
          true
        );
        this.callbacks.onPickup();
      }
    } else if (this.stage === 'deliver') {
      this.deliveryBeacon.visible = true;
      const pulse = 1 + Math.sin(elapsed * 5) * 0.08;
      this.deliveryRing.scale.set(pulse, 1, pulse);

      const dist = Math.hypot(
        playerPos.x - this.activeOrder.spot.x,
        playerPos.z - this.activeOrder.spot.z
      );
      if (dist < 3.4) {
        const timeRatio = this.timeLeft / this.activeOrder.timeLimit;
        const baseTip =
          this.timeLeft > 0
            ? Math.round(this.activeOrder.maxTip * Math.max(0.25, timeRatio))
            : 0;
        const tip = Math.round(baseTip * this.tipMultiplier);
        const total = this.activeOrder.baseReward + tip;

        this.earnings += total;
        this.deliveredCount += 1;
        this.missionNumber += 1;

        this.callbacks.onToast(
          `Teslimat Tamamlandı! +${this.activeOrder.baseReward} ₺` +
            (tip > 0 ? ` (+${tip} ₺ Hız Bahşişi!)` : ' (Süre doldu, bahşiş yok)'),
          true
        );

        this.activeOrder = null;
        this.stage = 'idle';
        this.deliveryBeacon.visible = false;
        this.refreshOrders();
        this.callbacks.onComplete();
      }
    }
  }
}
