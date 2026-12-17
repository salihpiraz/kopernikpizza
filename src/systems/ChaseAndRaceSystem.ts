import * as THREE from 'three';
import { CityBuilder } from '../world/CityBuilder';
import { PizzaOrder } from './MissionSystem';
import { SoundEngine } from '../audio/SoundEngine';
import { ArticulatedCustomer, createArticulatedCustomer } from '../entities/CustomerNPC';

type ChaosKind = 'police' | 'vip' | 'taxi';

interface ChaserEntity {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  speed: number;
  kind: ChaosKind;
  angleOffset: number;
  beaconRed?: THREE.MeshStandardMaterial;
  beaconBlue?: THREE.MeshStandardMaterial;
}

interface ImpactSpark {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
}

interface ConfettiPiece {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  life: number;
}

const RACE_WAYPOINTS: Array<[number, number]> = [
  [120, -120],
  [0, -120],
  [-120, -120],
  [-120, 0],
  [0, 0],
  [110, 0],
];

const HIT_TIMES = [0.25, 0.65, 1.05, 1.45, 1.85];

export class ChaseAndRaceSystem {
  public isChaosActive = false;
  public chaosTimeLeft = 0;
  private chaosKind: ChaosKind = 'police';
  private chaosGraceTimer = 0;
  private chaosSfxTimer = 0;

  private chasers: ChaserEntity[] = [];
  private impactSparks: ImpactSpark[] = [];
  private confetti: ConfettiPiece[] = [];

  // Beatdown sequence state
  public isBeatdownActive = false;
  private beatdownTimer = 0;
  private beatdownHitIndex = 0;
  private beatdownGroanPlayed = false;
  private beatdownCustomer: ArticulatedCustomer | null = null;
  private beatdownOrder: PizzaOrder | null = null;
  private beatdownContactPos = new THREE.Vector3();
  private onBeatdownHitCb: (() => void) | null = null;
  private onBeatdownEndCb: (() => void) | null = null;

  // Street Race with Sinan
  public isRaceActive = false;
  public playerRaceCp = 0;
  public readonly totalCheckpoints = RACE_WAYPOINTS.length;
  private sinanRaceCp = 0;
  private sinanTaxi: THREE.Group | null = null;
  private sinanWheels: THREE.Object3D[] = [];
  private checkpointBeacon = new THREE.Group();
  private checkpointRing!: THREE.Mesh;

  constructor(
    private scene: THREE.Scene,
    private city: CityBuilder,
    private sound: SoundEngine,
    private onToast: (msg: string, isSuccess?: boolean) => void,
    private onRaceEnd: (won: boolean) => void
  ) {
    this.buildRaceCheckpointBeacon();
  }

  private buildRaceCheckpointBeacon(): void {
    const ringGeo = new THREE.RingGeometry(2.8, 3.6, 32);
    ringGeo.rotateX(-Math.PI / 2);
    this.checkpointRing = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
      })
    );
    this.checkpointRing.position.y = 0.12;
    this.checkpointBeacon.add(this.checkpointRing);

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 2.5, 22, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillar.position.y = 11;
    this.checkpointBeacon.add(pillar);

    this.checkpointBeacon.visible = false;
    this.scene.add(this.checkpointBeacon);
  }

  public startBeatdownSequence(
    caughtOrder: PizzaOrder,
    recepGroup: THREE.Group,
    onHitImpact: () => void,
    onBeatdownEnd: () => void
  ): void {
    if (this.isBeatdownActive) return;

    this.isBeatdownActive = true;
    this.beatdownTimer = 0;
    this.beatdownHitIndex = 0;
    this.beatdownGroanPlayed = false;
    this.beatdownOrder = caughtOrder;
    this.onBeatdownHitCb = onHitImpact;
    this.onBeatdownEndCb = onBeatdownEnd;

    // Spawn articulated customer 1.25m in front of Recep
    const customer = createArticulatedCustomer();
    const forwardX = Math.sin(recepGroup.rotation.y);
    const forwardZ = Math.cos(recepGroup.rotation.y);
    const cx = recepGroup.position.x + forwardX * 1.25;
    const cz = recepGroup.position.z + forwardZ * 1.25;

    customer.group.position.set(cx, 0, cz);
    customer.group.lookAt(recepGroup.position.x, 0, recepGroup.position.z);
    this.scene.add(customer.group);
    this.beatdownCustomer = customer;

    this.beatdownContactPos.set(
      (recepGroup.position.x + cx) * 0.5,
      1.45,
      (recepGroup.position.z + cz) * 0.5
    );

    this.onToast(
      `😡 ${caughtOrder.customerName} boş kutuyu görünce çıldırdı! (0 ₺)`,
      false
    );
  }

  private spawnImpactLines(origin: THREE.Vector3): void {
    const colors = [0xfef08a, 0xffffff, 0xfb923c];
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        transparent: true,
        opacity: 1,
      });
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.34, 0.032), mat);
      line.position.copy(origin);

      const theta = (i / 8) * Math.PI * 2 + Math.random() * 0.35;
      const phi = (Math.random() - 0.5) * 1.2;
      const dir = new THREE.Vector3(
        Math.cos(theta) * Math.cos(phi),
        Math.sin(phi) + 0.15,
        Math.sin(theta) * Math.cos(phi)
      ).normalize();

      line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      this.scene.add(line);
      this.impactSparks.push({
        mesh: line,
        vel: dir.multiplyScalar(4.2),
        life: 0.2,
        maxLife: 0.2,
      });
    }
  }

  private startVehicleChaseForOrder(order: PizzaOrder, playerPos: THREE.Vector3): void {
    const spotId = order.spot.id;
    if (spotId !== 'spot-police' && spotId !== 'spot-kulliye-vip' && spotId !== 'spot-akasya') {
      return;
    }

    this.clearChasers();
    this.isChaosActive = true;
    this.chaosTimeLeft = 25;
    this.chaosGraceTimer = 6;
    this.chaosSfxTimer = 0.2;

    if (spotId === 'spot-police') {
      this.chaosKind = 'police';
      this.sound.playPoliceSiren();
      this.onToast('📻 TELSİZ ANONSU: Polis ekibinin pizzasını yiyen kurye kaçıyor!');
      this.spawnChaseVehicles('police', 2, playerPos);
    } else if (spotId === 'spot-kulliye-vip') {
      this.chaosKind = 'vip';
      this.sound.playPoliceSiren();
      this.onToast('🚨 KÜLLİYE VIP ALARM! Çakarlı siyah Passat konvoyu peşine düştü!');
      this.spawnChaseVehicles('vip', 2, playerPos);
    } else {
      this.chaosKind = 'taxi';
      this.sound.playTaxiHornChorus();
      this.onToast('🚕 AKASYA DURAĞI KARIŞTI! Taksiciler kornalarla peşine takıldı!');
      this.spawnChaseVehicles('taxi', 3, playerPos);
    }
  }

  private spawnChaseVehicles(kind: ChaosKind, count: number, playerPos: THREE.Vector3): void {
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.6;
      const spawnDist = 26 + i * 7;
      const sx = THREE.MathUtils.clamp(playerPos.x + Math.cos(ang) * spawnDist, -330, 330);
      const sz = THREE.MathUtils.clamp(playerPos.z + Math.sin(ang) * spawnDist, -330, 270);

      let group: THREE.Group;
      let wheels: THREE.Object3D[];
      let beaconRed: THREE.MeshStandardMaterial | undefined;
      let beaconBlue: THREE.MeshStandardMaterial | undefined;

      if (kind === 'police') {
        const res = this.city.createDetailedVehicle('sedan', 0xf8fafc);
        group = res.group;
        wheels = res.wheels;
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(2.14, 0.22, 4.44),
          new THREE.MeshStandardMaterial({ color: 0x1d4ed8 })
        );
        stripe.position.y = 0.75;
        beaconRed = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.5 });
        beaconBlue = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.2 });
        const rb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), beaconRed);
        rb.position.set(-0.32, 1.84, -0.1);
        const bb = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), beaconBlue);
        bb.position.set(0.32, 1.84, -0.1);
        group.add(stripe, rb, bb);
      } else if (kind === 'vip') {
        const res = this.city.createDetailedVehicle('sedan', 0x09090b);
        group = res.group;
        wheels = res.wheels;
        beaconRed = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.5 });
        beaconBlue = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.2 });
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.08), beaconRed);
        tl.position.set(-0.35, 0.7, 2.25);
        const tr = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.08), beaconBlue);
        tr.position.set(0.35, 0.7, 2.25);
        group.add(tl, tr);
      } else {
        const res = this.city.createDetailedVehicle('taxi');
        group = res.group;
        wheels = res.wheels;
      }

      group.position.set(sx, 0, sz);
      this.scene.add(group);
      this.chasers.push({
        group,
        wheels,
        speed: kind === 'vip' ? 21 : kind === 'police' ? 20 : 18.5,
        kind,
        angleOffset: (i - (count - 1) / 2) * 0.65,
        beaconRed,
        beaconBlue,
      });
    }
  }

  private clearChasers(): void {
    for (const c of this.chasers) {
      this.scene.remove(c.group);
    }
    this.chasers = [];
  }

  public startStreetRace(): void {
    if (this.isRaceActive || this.isChaosActive || this.isBeatdownActive) return;
    this.isRaceActive = true;
    this.playerRaceCp = 0;
    this.sinanRaceCp = 0;

    const res = this.city.createDetailedVehicle('taxi');
    this.sinanTaxi = res.group;
    this.sinanWheels = res.wheels;
    this.sinanTaxi.position.set(123, 0, 0);
    this.sinanTaxi.rotation.y = Math.PI;
    this.scene.add(this.sinanTaxi);

    const [wx, wz] = RACE_WAYPOINTS[0];
    this.checkpointBeacon.position.set(wx, 0, wz);
    this.checkpointBeacon.visible = true;

    this.sound.playHorn();
    this.sound.playRaceCheckpoint(false);
    this.onToast("🏁 SİNAN'LA YARIŞ BAŞLADI! 6 ışıklı kontrol noktasını ilk geç, +350 ₺ kap!", true);
  }

  public spawnDerbyConfetti(origin: THREE.Vector3): void {
    const colors = [0xdc2626, 0xfacc15, 0x2563eb, 0xffffff, 0x22c55e];
    for (let i = 0; i < 42; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: colors[i % colors.length],
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.14), mat);
      mesh.position.copy(origin);
      this.scene.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 5.5;
      this.confetti.push({
        mesh,
        vel: new THREE.Vector3(Math.cos(angle) * spd, 5 + Math.random() * 6, Math.sin(angle) * spd),
        rotVel: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
        life: 3.2,
      });
    }
  }

  public update(dt: number, elapsed: number, playerPos: THREE.Vector3): void {
    // 0. Update sharp linear impact sparks
    for (let i = this.impactSparks.length - 1; i >= 0; i--) {
      const s = this.impactSparks[i];
      s.life -= dt;
      s.mesh.position.addScaledVector(s.vel, dt);
      const ratio = Math.max(0, s.life / s.maxLife);
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = ratio;
      s.mesh.scale.set(1, 0.5 + ratio * 0.7, 1);
      if (s.life <= 0) {
        this.scene.remove(s.mesh);
        this.impactSparks.splice(i, 1);
      }
    }

    // 0.5 Update 2.5s Beatdown Sequence
    if (this.isBeatdownActive && this.beatdownCustomer) {
      this.beatdownTimer += dt;
      const t = this.beatdownTimer;

      // Fast alternating shoulder + elbow slap/punch swings
      const swing = Math.sin(t * 16);
      const leftActive = swing > 0;
      const c = this.beatdownCustomer;

      c.rightShoulderPivot.rotation.x = leftActive ? -0.4 : -1.85 + Math.cos(t * 16) * 0.4;
      c.rightShoulderPivot.rotation.z = leftActive ? 0.1 : -0.45;
      c.rightElbowPivot.rotation.x = leftActive ? -0.3 : -0.95;

      c.leftShoulderPivot.rotation.x = leftActive ? -1.85 - Math.cos(t * 16) * 0.4 : -0.4;
      c.leftShoulderPivot.rotation.z = leftActive ? 0.45 : -0.1;
      c.leftElbowPivot.rotation.x = leftActive ? -0.95 : -0.3;

      c.torsoPivot.rotation.y = swing * 0.35;

      if (this.beatdownHitIndex < HIT_TIMES.length && t >= HIT_TIMES[this.beatdownHitIndex]) {
        this.beatdownHitIndex++;
        this.sound.playSlapPunch();
        this.spawnImpactLines(this.beatdownContactPos);
        if (this.onBeatdownHitCb) this.onBeatdownHitCb();
      }

      if (!this.beatdownGroanPlayed && t >= 1.5) {
        this.beatdownGroanPlayed = true;
        this.sound.playKnockdownGroan();
      }

      if (t >= 2.5) {
        this.isBeatdownActive = false;
        this.scene.remove(this.beatdownCustomer.group);
        this.beatdownCustomer = null;

        const ord = this.beatdownOrder;
        this.beatdownOrder = null;

        if (this.onBeatdownEndCb) this.onBeatdownEndCb();
        if (ord) {
          this.startVehicleChaseForOrder(ord, playerPos);
        }
      }
    }

    // 1. Update Confetti
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const p = this.confetti[i];
      p.life -= dt;
      p.vel.y -= 11 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;
      if (p.life <= 0 || p.mesh.position.y < 0.05) {
        this.scene.remove(p.mesh);
        this.confetti.splice(i, 1);
      }
    }

    // 2. Update Vehicle Chaos / Chase
    if (this.isChaosActive) {
      this.chaosTimeLeft = Math.max(0, this.chaosTimeLeft - dt);
      this.chaosGraceTimer = Math.max(0, this.chaosGraceTimer - dt);
      this.chaosSfxTimer -= dt;

      if (this.chaosSfxTimer <= 0) {
        if (this.chaosKind === 'police' || this.chaosKind === 'vip') {
          this.sound.playPoliceSiren();
          this.chaosSfxTimer = 2.4;
        } else {
          this.sound.playTaxiHornChorus();
          this.chaosSfxTimer = 2.8;
        }
      }

      let minDist = Infinity;
      for (const c of this.chasers) {
        const targetX = playerPos.x + Math.sin(elapsed * 0.8 + c.angleOffset) * 4.5;
        const targetZ = playerPos.z + Math.cos(elapsed * 0.8 + c.angleOffset) * 4.5;
        const dx = targetX - c.group.position.x;
        const dz = targetZ - c.group.position.z;
        const dist = Math.hypot(dx, dz);
        minDist = Math.min(minDist, playerPos.distanceTo(c.group.position));

        if (dist > 2.2) {
          const step = Math.min(dist, c.speed * dt);
          const nx = c.group.position.x + (dx / dist) * step;
          const nz = c.group.position.z + (dz / dist) * step;
          const col = this.city.resolveCollision(nx, nz, 1.4);
          c.group.position.x = col.x;
          c.group.position.z = col.z;
          c.group.rotation.y = Math.atan2(dx, dz);

          for (const w of c.wheels) {
            w.rotation.x += (c.speed * dt) / 0.4;
          }
        }

        if (c.beaconRed && c.beaconBlue) {
          const flash = Math.floor(elapsed * 9) % 2 === 0;
          c.beaconRed.emissiveIntensity = flash ? 2.2 : 0.15;
          c.beaconBlue.emissiveIntensity = flash ? 0.15 : 2.2;
        }
      }

      if (this.chaosTimeLeft <= 0 && (minDist > 16 || this.chaosGraceTimer <= 0)) {
        this.isChaosActive = false;
        this.clearChasers();
        this.onToast('😌 Ortalık sakinleşti! Tekrar sipariş alabilirsin.', true);
      }
    }

    // 3. Update Street Race with Sinan
    if (this.isRaceActive && this.sinanTaxi) {
      const pulse = 1 + Math.sin(elapsed * 6) * 0.09;
      this.checkpointRing.scale.set(pulse, 1, pulse);

      const [px, pz] = RACE_WAYPOINTS[this.playerRaceCp];
      if (Math.hypot(playerPos.x - px, playerPos.z - pz) < 7.5) {
        this.playerRaceCp++;
        if (this.playerRaceCp >= RACE_WAYPOINTS.length) {
          this.finishRace(true);
          return;
        }
        const [nx, nz] = RACE_WAYPOINTS[this.playerRaceCp];
        this.checkpointBeacon.position.set(nx, 0, nz);
        this.sound.playRaceCheckpoint(false);
        this.onToast(`🏁 Kontrol Noktası ${this.playerRaceCp}/${RACE_WAYPOINTS.length}!`);
      }

      const [sx, sz] = RACE_WAYPOINTS[this.sinanRaceCp];
      const dx = sx - this.sinanTaxi.position.x;
      const dz = sz - this.sinanTaxi.position.z;
      const dist = Math.hypot(dx, dz);
      const aiSpeed = 21.5;

      if (dist < 4.5) {
        this.sinanRaceCp++;
        if (this.sinanRaceCp >= RACE_WAYPOINTS.length) {
          this.finishRace(false);
          return;
        }
      } else {
        this.sinanTaxi.position.x += (dx / dist) * aiSpeed * dt;
        this.sinanTaxi.position.z += (dz / dist) * aiSpeed * dt;
        this.sinanTaxi.rotation.y = Math.atan2(dx, dz);
        for (const w of this.sinanWheels) {
          w.rotation.x += (aiSpeed * dt) / 0.4;
        }
      }
    }
  }

  private finishRace(playerWon: boolean): void {
    this.isRaceActive = false;
    this.checkpointBeacon.visible = false;
    if (this.sinanTaxi) {
      this.scene.remove(this.sinanTaxi);
      this.sinanTaxi = null;
      this.sinanWheels = [];
    }
    this.onRaceEnd(playerWon);
  }
}
