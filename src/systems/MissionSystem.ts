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
  isPizzaEaten?: boolean;
}

export type MissionStage = 'idle' | 'pickup' | 'deliver';

export interface MissionCallbacks {
  onToast: (msg: string, isSuccess?: boolean) => void;
  onPickup: () => void;
  onComplete: (completedOrder: PizzaOrder) => void;
  onCaughtWithEmptyBox: (order: PizzaOrder) => void;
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

const SPECIAL_ORDER_TEMPLATES: Record<
  string,
  { customerName: string; note: string; isVip?: boolean; bonusReward?: number; bonusTip?: number }
> = {
  'spot-police': {
    customerName: 'Nöbetçi Komiser',
    note: 'Gece nöbeti ekibine 4 büyük boy karışık, soğutmadan getirin.',
    bonusReward: 40,
    bonusTip: 25,
  },
  'spot-kulliye-vip': {
    customerName: 'Cumhurbaşkanlığı Külliyesi (VIP)',
    note: 'Protokol misafirleri için özel taş fırın menü, tam vaktinde kapıda olsun.',
    isVip: true,
    bonusReward: 130,
    bonusTip: 95,
  },
  'spot-akasya': {
    customerName: 'Nuri Baba & Şoförler',
    note: 'Duraktaki şoförlere bol sucuklu sıcak pizza, çaylar demlendi.',
    bonusReward: 30,
    bonusTip: 20,
  },
  'spot-kiraathane': {
    customerName: 'Kıraathane Taraftar Grubu',
    note: 'Derbi maçı devre arası için 5 kutu karışık, acil yetişsin.',
    bonusReward: 45,
    bonusTip: 30,
  },
  'spot-construction': {
    customerName: 'Şantiye Şefi',
    note: 'Şantiye ekibine kavurmalı ekstra büyük boy.',
    bonusReward: 35,
    bonusTip: 20,
  },
};

const TARGET_ORDER_COUNT = 5;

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

  private createOrderForSpot(spot: DeliverySpot): PizzaOrder {
    const dist = Math.hypot(
      spot.x - this.city.pickupPosition.x,
      spot.z - this.city.pickupPosition.z
    );
    const tpl = SPECIAL_ORDER_TEMPLATES[spot.id];
    const baseReward = Math.round(90 + dist * 0.65) + (tpl?.bonusReward ?? 0);
    const maxTip = Math.round(35 + (dist / 300) * 35) + (tpl?.bonusTip ?? 0);
    const timeLimit = Math.max(55, Math.round(55 + dist * 0.42));

    const idx = this.orderCounter++;
    return {
      id: `${tpl?.isVip ? 'vip' : 'ord'}-${idx}`,
      customerName: tpl ? tpl.customerName : CUSTOMER_NAMES[idx % CUSTOMER_NAMES.length],
      spot,
      baseReward,
      maxTip,
      timeLimit,
      note: tpl ? tpl.note : WITTY_NOTES[(idx * 3 + Math.floor(Math.random() * 5)) % WITTY_NOTES.length],
      isVip: tpl?.isVip,
    };
  }

  private fillOrderPool(): void {
    const allSpots = this.city.deliverySpots;
    if (allSpots.length === 0) return;

    const kulliyeSpot = allSpots.find((s) => s.id === 'spot-kulliye-vip');
    const policeSpot = allSpots.find((s) => s.id === 'spot-police');

    while (this.availableOrders.length < TARGET_ORDER_COUNT) {
      const usedSpotIds = new Set(this.availableOrders.map((o) => o.spot.id));
      let picked: DeliverySpot;

      // At least 30% probability for Külliye VIP on every newly generated order
      if (kulliyeSpot && !usedSpotIds.has(kulliyeSpot.id) && Math.random() < 0.35) {
        picked = kulliyeSpot;
      } else {
        const candidates = allSpots.filter((s) => !usedSpotIds.has(s.id));
        const pool = candidates.length > 0 ? candidates : allSpots;
        picked = pool[Math.floor(Math.random() * pool.length)];
      }
      this.availableOrders.push(this.createOrderForSpot(picked));
    }

    // Guarantee at least 1 Külliye VIP or Polis Karakolu order in the active 5 orders
    const hasPriority = this.availableOrders.some(
      (o) => o.spot.id === 'spot-kulliye-vip' || o.spot.id === 'spot-police'
    );
    if (!hasPriority && (kulliyeSpot || policeSpot)) {
      const guaranteedSpot =
        kulliyeSpot && (Math.random() < 0.7 || !policeSpot) ? kulliyeSpot : policeSpot!;
      this.availableOrders[this.availableOrders.length - 1] =
        this.createOrderForSpot(guaranteedSpot);
    }
  }

  public refreshOrders(): void {
    this.availableOrders = [];
    this.fillOrderPool();
    this.callbacks.onOrdersUpdated();
  }

  private removeAndReplenishOrder(orderId: string): void {
    this.availableOrders = this.availableOrders.filter((o) => o.id !== orderId);
    this.fillOrderPool();
    this.callbacks.onOrdersUpdated();
  }

  public eatActiveOrderPizza(): PizzaOrder | null {
    if (this.stage !== 'deliver' || !this.activeOrder || this.activeOrder.isPizzaEaten) {
      return null;
    }
    this.activeOrder.isPizzaEaten = true;
    this.callbacks.onToast('😋 Pizzayı yedin! Boş kutuyu adrese götür (Dikkat et)...');
    this.callbacks.onOrdersUpdated();
    return this.activeOrder;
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
        if (this.activeOrder.isPizzaEaten) {
          const caughtOrder = this.activeOrder;
          this.activeOrder = null;
          this.stage = 'idle';
          this.deliveryBeacon.visible = false;
          this.removeAndReplenishOrder(caughtOrder.id);
          this.callbacks.onCaughtWithEmptyBox(caughtOrder);
          return;
        }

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

        const completed = this.activeOrder;
        this.activeOrder = null;
        this.stage = 'idle';
        this.deliveryBeacon.visible = false;
        this.removeAndReplenishOrder(completed.id);
        this.callbacks.onComplete(completed);
      }
    }
  }
}
