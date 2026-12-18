import './style.css';
import * as THREE from 'three';
import { CityBuilder } from './world/CityBuilder';
import { RecepCharacter } from './entities/RecepCharacter';
import { KopernikScooter } from './entities/KopernikScooter';
import { MissionSystem, PizzaOrder } from './systems/MissionSystem';
import { ChaseAndRaceSystem } from './systems/ChaseAndRaceSystem';
import { HUDManager, SelfPizzaMenuItem } from './ui/HUDManager';
import { SoundEngine } from './audio/SoundEngine';

type QualityLevel = 'Düşük' | 'Normal' | 'Yüksek';

class Game {
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    650
  );
  private renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });

  private sunLight = new THREE.DirectionalLight(0xfff4e0, 2.45);
  private hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x365314, 0.72);
  private fogDay = new THREE.FogExp2(0x93c5fd, 0.0022);
  private fogNight = new THREE.FogExp2(0x0b132b, 0.0038);

  private city: CityBuilder;
  private recep = new RecepCharacter();
  private scooter = new KopernikScooter(-8, -8);
  private sound = new SoundEngine();
  private missions: MissionSystem;
  private events: ChaseAndRaceSystem;
  private hud: HUDManager;
  private radarCooldown = 0;

  // Navigation 3D floating arrow & custom pin beacon
  private navArrowGroup = new THREE.Group();
  private customPinBeacon = new THREE.Group();

  // Input & Camera state
  private keys = new Set<string>();
  private camYaw = Math.PI;
  private camPitch = 0.34;
  private camLookAt = new THREE.Vector3();
  private tmpDesiredPos = new THREE.Vector3();
  private tmpDesiredLook = new THREE.Vector3();
  private menuOrbitCenter = new THREE.Vector3(-18, 2.5, -18);
  private isGameStarted = false;
  private cinematicTimer = 0;
  private cameraShakeTimer = 0;
  private cameraShakeIntensity = 0;

  // Hunger, Eating & Buffs
  private fullness = 100;
  private lowHungerWarned = false;
  private eatingCamTimer = 0;
  private savedCamYaw = Math.PI;
  private savedCamPitch = 0.34;
  private footBuffTimer = 0;
  private scooterBuffTimer = 0;
  private superBuffTimer = 0;
  private hornPulseTimer = 0;

  // Modes
  private isNight = false;
  private qualityIndex = 1; // 0: Düşük, 1: Normal, 2: Yüksek
  private readonly qualities: QualityLevel[] = ['Düşük', 'Normal', 'Yüksek'];
  private clock = new THREE.Clock();

  constructor() {
    this.setupRenderer();
    this.setupLighting();

    this.city = new CityBuilder(this.scene);

    // Place Recep near Kopernik Pizza & Scooter
    this.recep.group.position.set(-11, 0, -6);
    this.scene.add(this.recep.group);
    this.scene.add(this.scooter.group);

    this.missions = new MissionSystem(this.scene, this.city, {
      onToast: (msg, success) => this.hud.showToast(msg, success),
      onPickup: () => {
        this.sound.playPickup();
        this.triggerCinematic(2.0);
      },
      onComplete: (completedOrder: PizzaOrder) => {
        this.sound.playMissionComplete();
        this.triggerCinematic(2.0);
        this.recep.shrinkBelly(0.06);
        if (completedOrder.spot.id === 'spot-kiraathane') {
          this.sound.playStadiumCheer();
          this.events.spawnDerbyConfetti(
            new THREE.Vector3(completedOrder.spot.x, 1.5, completedOrder.spot.z)
          );
          this.hud.showToast('⚽ GOOOL! Kıraathane taraftarları coştu! Tezahüratlar yükseliyor!', true);
        }
      },
      onCaughtWithEmptyBox: (caughtOrder: PizzaOrder) => {
        this.handleCaughtWithEmptyBox(caughtOrder);
      },
      onOrdersUpdated: () => {
        if (this.hud) this.hud.renderPhoneOrders();
      },
    });

    this.events = new ChaseAndRaceSystem(
      this.scene,
      this.city,
      this.sound,
      (msg, success) => this.hud.showToast(msg, success),
      (won) => {
        if (won) {
          this.missions.earnings += 350;
          this.sound.playMissionComplete();
          this.hud.showToast("🏆 SİNAN'I GEÇTİN! Sokak yarışı ödülü: +350 ₺!", true);
        } else {
          this.hud.showToast('🚕 Sinan yarışı kazandı! Bir dahaki sefere daha hızlı bas.');
        }
      }
    );

    this.hud = new HUDManager(
      this.city,
      this.missions,
      () => this.sound.playPhoneChime(),
      (item) => this.handleBuySelfPizza(item),
      () => this.handleEatCustomerPizza(),
      () => {
        this.isGameStarted = true;
        this.sound.unlock();
        this.requestGamePointerLock();
        this.hud.showToast("Kopernik Pizza'ya hoş geldin Recep! [1] ile sipariş al, [F] ile motora bin.");
      },
      (viaUserClick) => {
        if (!this.isGameStarted || this.hud.isPhoneOpen || this.hud.isBigMapOpen) return;
        if (viaUserClick) {
          this.requestGamePointerLock();
        } else {
          this.requestGamePointerLock();
          this.updatePointerLockHint();
        }
      }
    );

    this.buildNavArrow();
    this.buildCustomPinBeacon();
    this.bindEvents();
    this.applyQuality();
    this.applyDayNight();

    this.animate();
  }

  private setupRenderer(): void {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    const container = document.getElementById('game-container')!;
    container.appendChild(this.renderer.domElement);
  }

  private setupLighting(): void {
    this.scene.add(this.hemiLight);

    this.sunLight.position.set(55, 95, 45);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 10;
    this.sunLight.shadow.camera.far = 260;
    const d = 85;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
  }

  private buildNavArrow(): void {
    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.6,
      roughness: 0.3,
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.75, 10), arrowMat);
    cone.rotation.x = Math.PI / 2;
    cone.position.z = 0.25;

    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.45), arrowMat);
    shaft.position.z = -0.25;

    this.navArrowGroup.add(cone, shaft);
    this.navArrowGroup.visible = false;
    this.scene.add(this.navArrowGroup);
  }

  private buildCustomPinBeacon(): void {
    const pinMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 24, 14, 1, true), pinMat);
    beam.position.y = 12;
    const ringGeo = new THREE.RingGeometry(1.3, 1.8, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide })
    );
    ring.position.y = 0.09;
    this.customPinBeacon.add(beam, ring);
    this.customPinBeacon.visible = false;
    this.scene.add(this.customPinBeacon);
  }

  private requestGamePointerLock(): void {
    const canvas = this.renderer.domElement;
    if (document.pointerLockElement === canvas) return;
    try {
      const res = canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      if (res && typeof res.catch === 'function') {
        res.catch(() => this.updatePointerLockHint());
      }
    } catch {
      this.updatePointerLockHint();
    }
  }

  private updatePointerLockHint(): void {
    const locked = document.pointerLockElement === this.renderer.domElement;
    const show =
      this.isGameStarted &&
      !locked &&
      !this.hud.isPhoneOpen &&
      !this.hud.isBigMapOpen;
    this.hud.setPointerLockHint(show);
  }

  private triggerCinematic(duration: number): void {
    this.cinematicTimer = duration;
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      if (!this.isGameStarted) return;
      this.sound.unlock();
      const code = e.code;

      if (code === 'Digit1') {
        this.hud.togglePhone();
        return;
      }
      if (code === 'KeyM') {
        this.hud.toggleBigMap();
        return;
      }
      if (code === 'KeyH') {
        this.hud.toggleControlsCard();
        return;
      }
      if (code === 'KeyP') {
        this.hud.togglePhotoMode();
        return;
      }
      if (code === 'KeyN') {
        this.isNight = !this.isNight;
        this.applyDayNight();
        return;
      }
      if (code === 'KeyG') {
        this.qualityIndex = (this.qualityIndex + 1) % this.qualities.length;
        this.applyQuality();
        return;
      }
      if (code === 'KeyK') {
        const muted = this.sound.toggleMute();
        this.hud.setSoundBadge(muted);
        this.hud.showToast(muted ? 'Ses kapatıldı.' : 'Ses açıldı.');
        return;
      }
      if (code === 'KeyF') {
        this.toggleScooterMount();
        return;
      }
      if (code === 'KeyX') {
        this.handleEatCustomerPizza();
        return;
      }
      if (code === 'KeyE') {
        if (this.recep.isRiding) {
          const distSinan = this.scooter.group.position.distanceTo(this.city.sinanTaxiPosition);
          if (distSinan < 8.5 && !this.events.isRaceActive && !this.events.isChaosActive) {
            this.events.startStreetRace();
          } else {
            this.sound.playHorn();
            this.hornPulseTimer = 0.4;
          }
        } else {
          const distEat = Math.hypot(
            this.recep.group.position.x - this.city.eatPosition.x,
            this.recep.group.position.z - this.city.eatPosition.z
          );
          if (distEat < 2.6) {
            this.hud.openPhoneOnSelfMenu();
          }
        }
        return;
      }
      if (code === 'Space' && !this.recep.isRiding && this.recep.isGrounded) {
        this.recep.velocityY = 7.4;
        this.recep.isGrounded = false;
      }

      this.keys.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    // Direct Pointer Lock camera control
    const canvas = this.renderer.domElement;
    canvas.addEventListener('mousedown', (e) => {
      this.sound.unlock();
      if (
        e.button === 0 &&
        this.isGameStarted &&
        !this.hud.isBigMapOpen &&
        !this.hud.isPhoneOpen &&
        document.pointerLockElement !== canvas
      ) {
        this.requestGamePointerLock();
      }
    });
    document.addEventListener('pointerlockchange', () => this.updatePointerLockHint());
    document.addEventListener('pointerlockerror', () => this.updatePointerLockHint());
    window.addEventListener('mousemove', (e) => {
      if (!this.isGameStarted || this.hud.isBigMapOpen || this.hud.isPhoneOpen) return;
      if (document.pointerLockElement === canvas) {
        this.camYaw -= e.movementX * 0.0038;
        this.camPitch = THREE.MathUtils.clamp(
          this.camPitch + e.movementY * 0.003,
          0.08,
          1.15
        );
      }
    });
  }

  private toggleScooterMount(): void {
    if (this.recep.isRiding) {
      // Dismount next to scooter
      this.scooter.riderMount.remove(this.recep.group);
      this.scene.add(this.recep.group);

      const sideX = Math.cos(this.scooter.group.rotation.y) * 1.4;
      const sideZ = -Math.sin(this.scooter.group.rotation.y) * 1.4;
      const dropPos = this.city.resolveCollision(
        this.scooter.group.position.x + sideX,
        this.scooter.group.position.z + sideZ,
        0.55
      );

      this.recep.group.position.set(dropPos.x, 0, dropPos.z);
      this.recep.group.rotation.set(0, this.scooter.group.rotation.y, 0);
      this.recep.setCourierGear(false);
      this.scooter.speed = 0;
    } else {
      const dist = this.recep.group.position.distanceTo(this.scooter.group.position);
      if (dist < 3.6) {
        this.scene.remove(this.recep.group);
        this.scooter.riderMount.add(this.recep.group);
        this.recep.group.position.set(0, 0, 0);
        this.recep.group.rotation.set(0, 0, 0);
        this.recep.setCourierGear(true);
        if (this.missions.stage === 'pickup') {
          this.triggerCinematic(1.4);
        }
      } else {
        this.hud.showToast('Motora binmek için Kopernik Motoruna biraz daha yaklaş!');
      }
    }
  }

  private applyDayNight(): void {
    if (this.isNight) {
      this.scene.background = new THREE.Color(0x0b132b);
      this.scene.fog = this.fogNight;
      this.sunLight.intensity = 0.45;
      this.sunLight.color.setHex(0x93c5fd);
      this.hemiLight.intensity = 0.35;
      this.hemiLight.color.setHex(0x1e293b);
    } else {
      this.scene.background = new THREE.Color(0x7dd3fc);
      this.scene.fog = this.fogDay;
      this.sunLight.intensity = 2.45;
      this.sunLight.color.setHex(0xfff4e0);
      this.hemiLight.intensity = 0.72;
      this.hemiLight.color.setHex(0xdbeafe);
    }
    this.city.setNightMode(this.isNight);
    this.scooter.setNightMode(this.isNight);
    this.hud.setDayNightBadge(this.isNight);
  }

  private applyQuality(): void {
    const q = this.qualities[this.qualityIndex];
    const desiredShadowSize = q === 'Yüksek' ? 2048 : 1024;
    if (this.sunLight.shadow.mapSize.x !== desiredShadowSize) {
      this.sunLight.shadow.mapSize.set(desiredShadowSize, desiredShadowSize);
      if (this.sunLight.shadow.map) {
        this.sunLight.shadow.map.dispose();
        this.sunLight.shadow.map = null;
      }
    }

    if (q === 'Düşük') {
      this.renderer.setPixelRatio(1);
      this.renderer.shadowMap.enabled = false;
      this.sunLight.castShadow = false;
      this.camera.far = 260;
    } else if (q === 'Normal') {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFShadowMap;
      this.sunLight.castShadow = true;
      this.camera.far = 420;
    } else {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.sunLight.castShadow = true;
      this.camera.far = 650;
    }
    this.camera.updateProjectionMatrix();
    this.hud.setQualityBadge(q);
  }

  private handleBuySelfPizza(item: SelfPizzaMenuItem): void {
    if (this.recep.isEating) return;
    if (this.missions.earnings < item.price) {
      this.hud.showToast('Yeterli bakiyen yok, biraz daha teslimat yap!');
      return;
    }

    this.missions.earnings -= item.price;
    this.fullness = Math.min(100, this.fullness + item.fullnessGain);
    this.lowHungerWarned = this.fullness < 25;

    if (item.id === 'slice') {
      this.footBuffTimer = 20;
      this.recep.addBelly(0.08);
    } else if (item.id === 'medium') {
      this.scooterBuffTimer = 40;
      this.recep.addBelly(0.14);
    } else if (item.id === 'super') {
      this.superBuffTimer = 60;
      this.recep.addBelly(0.2);
    }

    // Dismount automatically if riding
    if (this.recep.isRiding) {
      this.toggleScooterMount();
    }

    this.hud.togglePhone(false, true);
    this.savedCamYaw = this.camYaw;
    this.savedCamPitch = this.camPitch;
    this.eatingCamTimer = 3.0;
    this.recep.startEating();
    this.hud.showToast(`${item.name} afiyetle yeniyor!`, true);
  }

  private handleEatCustomerPizza(): void {
    if (this.recep.isEating || this.recep.isKnockedDown) return;
    if (this.missions.stage !== 'deliver' || !this.missions.activeOrder) {
      this.hud.showToast('Önce dükkândan sıcak pizzayı al, teslimata giderken yiyebilirsin!');
      return;
    }
    if (this.missions.activeOrder.isPizzaEaten) {
      this.hud.showToast('Pizzayı zaten yedin! Boş kutuyu adrese götür.');
      return;
    }

    const eaten = this.missions.eatActiveOrderPizza();
    if (!eaten) return;

    this.fullness = 100;
    this.lowHungerWarned = false;

    if (this.recep.isRiding) {
      this.toggleScooterMount();
    }

    this.hud.togglePhone(false, true);
    this.savedCamYaw = this.camYaw;
    this.savedCamPitch = this.camPitch;
    this.eatingCamTimer = 3.0;
    this.recep.addBelly(0.18);
    this.recep.startEating();
  }

  private handleCaughtWithEmptyBox(caughtOrder: PizzaOrder): void {
    if (this.recep.isRiding) {
      this.toggleScooterMount();
    }
    this.recep.startBeatdownReaction();
    this.events.startBeatdownSequence(
      caughtOrder,
      this.recep.group,
      () => {
        this.cameraShakeTimer = 0.18;
        this.cameraShakeIntensity = 0.28;
      },
      () => {
        this.fullness = Math.max(0, this.fullness - 35);
        this.hud.showToast('😵 Sağlam dayak yedin! Tokluk / Enerji -%35 düştü.');
      }
    );
  }

  private updateHungerAndBuffs(dt: number, isSprintingOnFoot: boolean): void {
    this.footBuffTimer = Math.max(0, this.footBuffTimer - dt);
    this.scooterBuffTimer = Math.max(0, this.scooterBuffTimer - dt);
    this.superBuffTimer = Math.max(0, this.superBuffTimer - dt);

    this.missions.tipMultiplier = this.superBuffTimer > 0 ? 1.25 : 1.0;

    if (!this.recep.isEating && this.superBuffTimer <= 0) {
      const drainRate = isSprintingOnFoot ? 2.4 : 0.45;
      this.fullness = Math.max(0, this.fullness - drainRate * dt);
    }

    if (isSprintingOnFoot) {
      this.recep.shrinkBelly(dt * 0.025);
    }

    if (this.fullness < 25 && !this.lowHungerWarned) {
      this.lowHungerWarned = true;
      this.sound.playStomachRumble();
      this.hud.showToast('Recep acıktı! Kopernik Pizza tezgâhına uğra.');
    } else if (this.fullness >= 25) {
      this.lowHungerWarned = false;
    }
  }

  private getActiveBuffText(): string | null {
    const parts: string[] = [];
    if (this.footBuffTimer > 0) parts.push(`🏃 Hızlı Koşu ${Math.ceil(this.footBuffTimer)}s`);
    if (this.scooterBuffTimer > 0) parts.push(`🛵 +%15 Motor ${Math.ceil(this.scooterBuffTimer)}s`);
    if (this.superBuffTimer > 0) parts.push(`🔥 Süper Menü ${Math.ceil(this.superBuffTimer)}s`);
    return parts.length > 0 ? parts.join(' · ') : null;
  }

  private updatePlayer(dt: number): void {
    const uiBlocking = this.hud.isBigMapOpen;

    if (this.recep.isEating) {
      this.sound.updateEngine(false, 0);
      this.sound.updateFootsteps(dt, false, false);
      this.recep.updateAnimation(
        dt,
        0,
        false,
        () => this.sound.playBiteChew(),
        () => this.sound.playSatisfiedBurp()
      );
      this.hud.setInteractionPrompt(null);
      return;
    }

    if (this.recep.isKnockedDown) {
      this.sound.updateEngine(false, 0);
      this.sound.updateFootsteps(dt, false, false);
      this.recep.updateAnimation(dt, 0, false);
      this.hud.setInteractionPrompt(null);
      return;
    }

    if (this.recep.isRiding) {
      const throttle = uiBlocking
        ? 0
        : (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
          (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
      const steer = uiBlocking
        ? 0
        : (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) -
          (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0);
      const handbrake = !uiBlocking && this.keys.has('Space');

      const scooterMult = this.scooterBuffTimer > 0 ? 1.15 : 1.0;
      this.scooter.updatePhysics(dt, throttle, steer, handbrake, this.city, scooterMult);
      this.recep.updateAnimation(dt, 0, false);
      this.sound.updateEngine(true, this.scooter.speed);
      this.sound.updateFootsteps(dt, false, false);
      const distSinan = this.scooter.group.position.distanceTo(this.city.sinanTaxiPosition);
      if (distSinan < 8.5 && !this.events.isRaceActive && !this.events.isChaosActive) {
        this.hud.setInteractionPrompt('[E] Korna Çal ve Taksiciyle Yarışa Gir');
      } else {
        this.hud.setInteractionPrompt(null);
      }
      this.updateHungerAndBuffs(dt, false);
      return;
    }

    this.sound.updateEngine(false, 0);

    // On-foot movement relative to camera yaw
    let moveX = 0;
    let moveZ = 0;
    if (!uiBlocking) {
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) moveZ -= 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) moveZ += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) moveX -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) moveX += 1;
    }

    const isMoving = moveX !== 0 || moveZ !== 0;
    const isRunning = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    let walkSpeed = 5.8;
    let runSpeed = 10.5;
    if (this.footBuffTimer > 0 || this.superBuffTimer > 0) {
      walkSpeed *= 1.25;
      runSpeed *= 1.25;
    }
    if (this.fullness < 25) {
      runSpeed *= 0.7; // -30% sprint speed when hungry
    }

    const moveSpeed = isMoving ? (isRunning ? runSpeed : walkSpeed) : 0;
    this.updateHungerAndBuffs(dt, isMoving && isRunning);

    if (isMoving) {
      const inputAngle = Math.atan2(moveX, moveZ);
      const targetYaw = this.camYaw + inputAngle;

      // Smoothly rotate Recep
      let diff = targetYaw - this.recep.group.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.recep.group.rotation.y += diff * Math.min(1, dt * 12);

      const dx = Math.sin(targetYaw) * moveSpeed * dt;
      const dz = Math.cos(targetYaw) * moveSpeed * dt;
      const col = this.city.resolveCollision(
        this.recep.group.position.x + dx,
        this.recep.group.position.z + dz,
        0.55
      );
      this.recep.group.position.x = col.x;
      this.recep.group.position.z = col.z;
    }

    // Jump & Gravity
    if (!this.recep.isGrounded) {
      this.recep.velocityY -= 20 * dt;
      this.recep.group.position.y += this.recep.velocityY * dt;
      if (this.recep.group.position.y <= 0) {
        this.recep.group.position.y = 0;
        this.recep.velocityY = 0;
        this.recep.isGrounded = true;
      }
    }

    this.recep.updateAnimation(dt, moveSpeed, isRunning);
    this.sound.updateFootsteps(dt, isMoving && this.recep.isGrounded, isRunning);

    const distToScooter = this.recep.group.position.distanceTo(this.scooter.group.position);
    const distToEat = Math.hypot(
      this.recep.group.position.x - this.city.eatPosition.x,
      this.recep.group.position.z - this.city.eatPosition.z
    );
    if (distToEat < 2.6) {
      this.hud.setInteractionPrompt('[E] Pizza Ye Menüsü');
    } else if (distToScooter < 3.6) {
      this.hud.setInteractionPrompt('[F] Kopernik Motoruna Bin');
    } else {
      this.hud.setInteractionPrompt(null);
    }
  }

  private updateNavigation(elapsed: number, activePos: THREE.Vector3): void {
    // Show custom pin beacon if placed
    if (this.hud.customPin) {
      this.customPinBeacon.visible = true;
      this.customPinBeacon.position.copy(this.hud.customPin);
      if (activePos.distanceTo(this.hud.customPin) < 3.2) {
        this.hud.customPin = null;
        this.hud.showToast('GPS Pini hedefine ulaştın!');
      }
    } else {
      this.customPinBeacon.visible = false;
    }

    const target = this.hud.customPin ?? this.missions.getTargetPosition();
    if (target) {
      this.navArrowGroup.visible = true;
      this.navArrowGroup.position.set(
        activePos.x,
        3.15 + Math.sin(elapsed * 4) * 0.14,
        activePos.z
      );
      this.navArrowGroup.lookAt(target.x, this.navArrowGroup.position.y, target.z);
    } else {
      this.navArrowGroup.visible = false;
    }
  }

  private updateCamera(dt: number, activePos: THREE.Vector3, elapsed: number): void {
    if (!this.isGameStarted) {
      // Slow cinematic orbit over Kopernik Pizza plaza & city
      const orbitAngle = elapsed * 0.14;
      const orbitRadius = 32;
      const center = this.menuOrbitCenter;
      this.camera.position.set(
        center.x + Math.cos(orbitAngle) * orbitRadius,
        14 + Math.sin(elapsed * 0.25) * 2.0,
        center.z + Math.sin(orbitAngle) * orbitRadius
      );
      this.camera.lookAt(center);
      return;
    }

    let dist = this.recep.isRiding ? 7.6 : 5.8;
    let yaw = this.camYaw;
    let pitch = this.camPitch;

    if (this.eatingCamTimer > 0) {
      this.eatingCamTimer = Math.max(0, this.eatingCamTimer - dt);
      dist = 3.1;
      const targetFrontYaw = this.recep.group.rotation.y + 0.55;
      yaw = THREE.MathUtils.lerp(this.camYaw, targetFrontYaw, 1 - Math.exp(-6 * dt));
      this.camYaw = yaw;
      pitch = 0.2;
      if (this.eatingCamTimer === 0) {
        this.camYaw = this.savedCamYaw;
        this.camPitch = this.savedCamPitch;
      }
    } else if (this.cinematicTimer > 0) {
      this.cinematicTimer = Math.max(0, this.cinematicTimer - dt);
      dist = 4.2;
      yaw += dt * 1.1;
      this.camYaw = yaw;
      pitch = 0.25;
    }

    const targetFov = this.recep.isRiding
      ? 60 + Math.min(14, Math.abs(this.scooter.speed) * 0.52)
      : 60;
    const nextFov = THREE.MathUtils.lerp(this.camera.fov, targetFov, dt * 5);
    if (Math.abs(nextFov - this.camera.fov) > 0.01) {
      this.camera.fov = nextFov;
      this.camera.updateProjectionMatrix();
    }

    const offsetX = Math.sin(yaw) * Math.cos(pitch) * dist;
    const offsetY = Math.sin(pitch) * dist + 1.6;
    const offsetZ = Math.cos(yaw) * Math.cos(pitch) * dist;

    this.tmpDesiredPos.set(
      activePos.x + offsetX,
      activePos.y + offsetY,
      activePos.z + offsetZ
    );
    this.camera.position.lerp(this.tmpDesiredPos, 1 - Math.exp(-8 * dt));

    this.tmpDesiredLook.set(activePos.x, activePos.y + 1.5, activePos.z);
    if (this.cameraShakeTimer > 0) {
      this.cameraShakeTimer = Math.max(0, this.cameraShakeTimer - dt);
      const sx = (Math.random() - 0.5) * this.cameraShakeIntensity;
      const sy = (Math.random() - 0.5) * this.cameraShakeIntensity;
      const sz = (Math.random() - 0.5) * this.cameraShakeIntensity;
      this.camera.position.x += sx;
      this.camera.position.y += sy;
      this.camera.position.z += sz;
    }
    this.camLookAt.lerp(this.tmpDesiredLook, 1 - Math.exp(-10 * dt));
    this.camera.lookAt(this.camLookAt);
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    if (this.isGameStarted) {
      this.updatePlayer(dt);
    }

    const activePos = this.recep.isRiding
      ? this.scooter.group.position
      : this.recep.group.position;
    const activeYaw = this.recep.isRiding
      ? this.scooter.group.rotation.y
      : this.recep.group.rotation.y;

    this.hornPulseTimer = Math.max(0, this.hornPulseTimer - dt);
    this.city.update(
      elapsed,
      dt,
      this.missions.stage === 'pickup',
      activePos,
      this.hornPulseTimer > 0
    );
    this.missions.update(dt, elapsed, activePos);
    this.events.update(dt, elapsed, activePos);
    this.hud.setChaosState(this.events.isChaosActive, this.events.chaosTimeLeft);
    this.hud.setRaceHud(
      this.events.isRaceActive,
      this.events.playerRaceCp,
      this.events.totalCheckpoints
    );

    // Speed Radar Checkpoint Check (> 75 km/h)
    this.radarCooldown = Math.max(0, this.radarCooldown - dt);
    if (this.recep.isRiding && this.radarCooldown <= 0) {
      const speedKmh = Math.abs(this.scooter.speed) * 3.2;
      if (
        Math.abs(activePos.x - this.city.radarPosition.x) < 9 &&
        Math.abs(activePos.z - this.city.radarPosition.z) < 8 &&
        speedKmh > 75
      ) {
        this.radarCooldown = 6.0;
        this.hud.triggerRadarFlash();
        this.sound.playRadarFlash();
        this.missions.earnings = Math.max(0, this.missions.earnings - 75);
        this.hud.showToast('📸 HIZ RADARI! 75 km/s aşıldı: -75 ₺ Hız Cezası!');
      }
    }

    this.updateNavigation(elapsed, activePos);
    this.updateCamera(dt, activePos, elapsed);

    // Keep sun shadow frustum centered around player across the 800x800 world
    this.sunLight.position.set(activePos.x + 55, 95, activePos.z + 45);
    this.sunLight.target.position.copy(activePos);

    this.hud.updateHUD(
      activePos,
      activeYaw,
      this.scooter.group.position,
      this.recep.isRiding,
      this.scooter.speed,
      this.fullness,
      this.getActiveBuffText()
    );

    this.renderer.render(this.scene, this.camera);
  };
}

new Game();
