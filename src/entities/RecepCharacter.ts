import * as THREE from 'three';

export class RecepCharacter {
  public readonly group = new THREE.Group();
  public readonly bodyPivot = new THREE.Group();

  private headGroup = new THREE.Group();
  private hairGroup = new THREE.Group();
  private helmetGroup = new THREE.Group();

  private torsoMesh!: THREE.Mesh;
  private bellyMesh!: THREE.Mesh;
  private ridingTorsoGroup = new THREE.Group();

  private shirtMat!: THREE.MeshStandardMaterial;

  private leftArmPivot = new THREE.Group();
  private rightArmPivot = new THREE.Group();
  private leftLegPivot = new THREE.Group();
  private rightLegPivot = new THREE.Group();

  private leftSleeveMat!: THREE.MeshStandardMaterial;
  private rightSleeveMat!: THREE.MeshStandardMaterial;

  public velocityY = 0;
  public isGrounded = true;
  public isRiding = false;
  public isEating = false;
  public isKnockedDown = false;

  private knockdownTimer = 0;
  private eatTimer = 0;
  private eatBiteAccum = 0;
  private bellyScale = 1.0;
  private targetBellyScale = 1.0;

  private pizzaSliceGroup = new THREE.Group();
  private crumbGroup = new THREE.Group();
  private crumbs: Array<{ mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number }> = [];

  private walkCycle = 0;
  private idleTime = 0;

  constructor() {
    this.buildModel();
  }

  private createStripedShirtTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#fff3e0';
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = '#f97316';
    for (let x = 0; x < 256; x += 24) {
      ctx.fillRect(x, 0, 12, 256);
    }

    // Open V-collar skin + chest hair at top center
    ctx.fillStyle = '#e8b48a';
    ctx.beginPath();
    ctx.moveTo(106, 0);
    ctx.lineTo(150, 0);
    ctx.lineTo(128, 56);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 18; i++) {
      const cx = 114 + ((i * 11) % 28);
      const cy = 10 + ((i * 7) % 34);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + 4, cy + 4, cx - 2, cy + 7);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createFaceTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#e8b48a';
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = 'rgba(220, 90, 70, 0.25)';
    ctx.beginPath();
    ctx.arc(72, 145, 18, 0, Math.PI * 2);
    ctx.arc(184, 145, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(90, 108, 16, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(166, 108, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1f1612';
    ctx.beginPath();
    ctx.arc(92, 109, 7, 0, Math.PI * 2);
    ctx.arc(164, 109, 7, 0, Math.PI * 2);
    ctx.fill();

    // Thick connected unibrow
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.moveTo(58, 86);
    ctx.quadraticCurveTo(128, 96, 198, 86);
    ctx.lineTo(196, 72);
    ctx.quadraticCurveTo(128, 82, 60, 72);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d4956a';
    ctx.beginPath();
    ctx.ellipse(128, 134, 12, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thick black beard & mustache
    ctx.fillStyle = '#141414';
    ctx.beginPath();
    ctx.arc(128, 178, 56, 0, Math.PI, false);
    ctx.lineTo(66, 158);
    ctx.quadraticCurveTo(128, 146, 190, 158);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0c0c0c';
    ctx.beginPath();
    ctx.moveTo(86, 162);
    ctx.quadraticCurveTo(128, 144, 170, 162);
    ctx.quadraticCurveTo(128, 174, 86, 162);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.roundRect(108, 174, 40, 12, 5);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildModel(): void {
    this.group.add(this.bodyPivot);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8b48a, roughness: 0.75 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.9 });

    this.shirtMat = new THREE.MeshStandardMaterial({
      map: this.createStripedShirtTexture(),
      roughness: 0.75,
    });

    // Walking torso & belly
    this.torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.96, 0.62), this.shirtMat);
    this.torsoMesh.position.y = 1.24;
    this.torsoMesh.castShadow = true;
    this.bodyPivot.add(this.torsoMesh);

    this.bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), this.shirtMat);
    this.bellyMesh.scale.set(1.05, 0.9, 0.85);
    this.bellyMesh.position.set(0, 1.06, 0.14);
    this.bellyMesh.castShadow = true;
    this.bodyPivot.add(this.bellyMesh);

    // Dedicated clean courier riding torso (hidden on foot)
    const jacketMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.5 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.4 });
    const ridingCore = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.86, 0.48), jacketMat);
    ridingCore.position.set(0, 1.28, 0.04);
    ridingCore.rotation.x = 0.12;
    ridingCore.castShadow = true;
    this.ridingTorsoGroup.add(ridingCore);

    // Reflective courier stripe on back & chest
    const vestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.12, 0.5), stripeMat);
    vestStripe.position.set(0, 1.22, 0.04);
    vestStripe.rotation.x = 0.12;
    this.ridingTorsoGroup.add(vestStripe);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    collar.position.set(0, 1.7, 0.06);
    this.ridingTorsoGroup.add(collar);
    this.ridingTorsoGroup.visible = false;
    this.bodyPivot.add(this.ridingTorsoGroup);

    // Head
    this.headGroup.position.set(0, 1.98, 0);
    this.bodyPivot.add(this.headGroup);

    const faceTex = this.createFaceTexture();
    const headMats = [
      skinMat,
      skinMat,
      skinMat,
      skinMat,
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.75 }),
      skinMat,
    ];
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.54, 0.52), headMats);
    headMesh.castShadow = true;
    this.headGroup.add(headMesh);

    // Messy black hair
    const hairClusters: Array<[number, number, number, number]> = [
      [0, 0.28, 0, 0.27],
      [-0.17, 0.25, 0.08, 0.19],
      [0.17, 0.25, 0.06, 0.2],
      [0, 0.23, -0.19, 0.21],
      [-0.21, 0.14, -0.14, 0.16],
      [0.21, 0.14, -0.14, 0.16],
      [0.06, 0.34, 0.11, 0.14],
    ];
    for (const [hx, hy, hz, r] of hairClusters) {
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), hairMat);
      tuft.position.set(hx, hy, hz);
      tuft.castShadow = true;
      this.hairGroup.add(tuft);
    }
    this.headGroup.add(this.hairGroup);

    // Rounded Full-Coverage Courier Helmet (>20% wider than head + chin guard + translucent visor)
    const helmetMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.3 });
    const helmetShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.49, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.65),
      helmetMat
    );
    helmetShell.position.set(0, 0.04, -0.01);
    helmetShell.castShadow = true;
    this.helmetGroup.add(helmetShell);

    // Chin guard wrapping the lower jaw
    const chinGuard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.41, 0.22, 18, 1, false),
      helmetMat
    );
    chinGuard.position.set(0, -0.16, 0.01);
    chinGuard.castShadow = true;
    this.helmetGroup.add(chinGuard);

    // Dark semi-transparent curved visor
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.12,
      metalness: 0.5,
      transparent: true,
      opacity: 0.72,
    });
    const visor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.22, 18, 1, true, -Math.PI * 0.34, Math.PI * 0.68),
      visorMat
    );
    visor.position.set(0, 0.02, 0.02);
    this.helmetGroup.add(visor);

    this.helmetGroup.visible = false;
    this.headGroup.add(this.helmetGroup);

    // Arms
    this.leftSleeveMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.75 });
    this.rightSleeveMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.75 });

    this.leftArmPivot.position.set(-0.54, 1.6, 0);
    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.66, 0.22), this.leftSleeveMat);
    lArm.position.y = -0.28;
    lArm.castShadow = true;
    const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), skinMat);
    lHand.position.y = -0.64;
    this.leftArmPivot.add(lArm, lHand);
    this.bodyPivot.add(this.leftArmPivot);

    this.rightArmPivot.position.set(0.54, 1.6, 0);
    const rArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.66, 0.22), this.rightSleeveMat);
    rArm.position.y = -0.28;
    rArm.castShadow = true;
    const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), skinMat);
    rHand.position.y = -0.64;
    this.rightArmPivot.add(rArm, rHand);

    // 3D Pizza Slice in Right Hand (visible when eating)
    this.buildPizzaSlice();
    this.pizzaSliceGroup.position.set(0, -0.68, 0.14);
    this.pizzaSliceGroup.visible = false;
    this.rightArmPivot.add(this.pizzaSliceGroup);

    this.bodyPivot.add(this.rightArmPivot);

    // Crumb particle container attached to bodyPivot
    this.bodyPivot.add(this.crumbGroup);

    // Legs
    this.leftLegPivot.position.set(-0.22, 0.78, 0);
    const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.66, 0.28), pantsMat);
    lLeg.position.y = -0.33;
    lLeg.castShadow = true;
    const lShoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.42), shoeMat);
    lShoe.position.set(0, -0.68, 0.07);
    lShoe.castShadow = true;
    this.leftLegPivot.add(lLeg, lShoe);
    this.bodyPivot.add(this.leftLegPivot);

    this.rightLegPivot.position.set(0.22, 0.78, 0);
    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.66, 0.28), pantsMat);
    rLeg.position.y = -0.33;
    rLeg.castShadow = true;
    const rShoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.42), shoeMat);
    rShoe.position.set(0, -0.68, 0.07);
    rShoe.castShadow = true;
    this.rightLegPivot.add(rLeg, rShoe);
    this.bodyPivot.add(this.rightLegPivot);
  }

  private buildPizzaSlice(): void {
    const sliceShape = new THREE.Shape();
    sliceShape.moveTo(0, 0.24);
    sliceShape.lineTo(-0.15, -0.14);
    sliceShape.lineTo(0.15, -0.14);
    sliceShape.closePath();

    const cheeseGeo = new THREE.ExtrudeGeometry(sliceShape, {
      depth: 0.03,
      bevelEnabled: false,
    });
    const cheese = new THREE.Mesh(
      cheeseGeo,
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 })
    );
    cheese.rotation.x = Math.PI / 2;
    this.pizzaSliceGroup.add(cheese);

    // Crust edge
    const crust = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.8 })
    );
    crust.rotation.z = Math.PI / 2;
    crust.position.set(0, 0.01, -0.15);
    this.pizzaSliceGroup.add(crust);

    // Sucuk / Pepperoni discs
    const sucukMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.6 });
    [
      [0, 0.03, 0.06],
      [-0.05, 0.03, -0.05],
      [0.05, 0.03, -0.06],
    ].forEach(([sx, sy, sz]) => {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.015, 8), sucukMat);
      disc.position.set(sx, sy, sz);
      this.pizzaSliceGroup.add(disc);
    });
  }

  public startEating(): void {
    this.isEating = true;
    this.eatTimer = 3.0;
    this.eatBiteAccum = 0.15;
    this.pizzaSliceGroup.visible = true;
  }

  public startBeatdownReaction(): void {
    this.isKnockedDown = true;
    this.knockdownTimer = 0;
  }

  public addBelly(amount: number): void {
    this.targetBellyScale = Math.min(1.48, this.targetBellyScale + amount);
  }

  public shrinkBelly(amount: number): void {
    this.targetBellyScale = Math.max(1.0, this.targetBellyScale - amount);
  }

  private spawnCrumbs(): void {
    const colors = [0xfacc15, 0xf97316, 0xd97706];
    for (let i = 0; i < 3; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.045, 0.045, 0.045),
        new THREE.MeshStandardMaterial({ color: colors[i % colors.length] })
      );
      mesh.position.set(
        (Math.random() - 0.5) * 0.14,
        1.78,
        0.3 + Math.random() * 0.08
      );
      this.crumbGroup.add(mesh);
      this.crumbs.push({
        mesh,
        vx: (Math.random() - 0.5) * 0.6,
        vy: 0.4 + Math.random() * 0.5,
        vz: 0.35 + Math.random() * 0.45,
        life: 0.75,
      });
    }
  }

  public setCourierGear(enabled: boolean): void {
    this.isRiding = enabled;
    this.helmetGroup.visible = enabled;
    this.hairGroup.visible = !enabled;
    this.torsoMesh.visible = !enabled;
    this.bellyMesh.visible = !enabled;
    this.ridingTorsoGroup.visible = enabled;

    this.leftSleeveMat.color.setHex(enabled ? 0xff6b1a : 0xf97316);
    this.rightSleeveMat.color.setHex(enabled ? 0xff6b1a : 0xf97316);

    if (enabled) {
      this.leftArmPivot.position.set(-0.46, 1.54, 0.08);
      this.rightArmPivot.position.set(0.46, 1.54, 0.08);
      this.leftLegPivot.position.set(-0.24, 0.82, 0.1);
      this.rightLegPivot.position.set(0.24, 0.82, 0.1);
    } else {
      this.leftArmPivot.position.set(-0.54, 1.6, 0);
      this.rightArmPivot.position.set(0.54, 1.6, 0);
      this.leftLegPivot.position.set(-0.22, 0.78, 0);
      this.rightLegPivot.position.set(0.22, 0.78, 0);
    }
  }

  public updateAnimation(
    dt: number,
    moveSpeed: number,
    isRunning: boolean,
    onBite?: () => void,
    onEatDone?: () => void
  ): void {
    // Smooth dynamic belly scale
    this.bellyScale = THREE.MathUtils.lerp(this.bellyScale, this.targetBellyScale, dt * 4);
    this.torsoMesh.scale.set(this.bellyScale, 1, this.bellyScale);
    this.bellyMesh.scale.set(1.05 * this.bellyScale, 0.9, 0.85 * this.bellyScale);

    // Update falling crumb particles
    for (let i = this.crumbs.length - 1; i >= 0; i--) {
      const c = this.crumbs[i];
      c.life -= dt;
      c.vy -= 3.8 * dt;
      c.mesh.position.x += c.vx * dt;
      c.mesh.position.y += c.vy * dt;
      c.mesh.position.z += c.vz * dt;
      if (c.life <= 0) {
        this.crumbGroup.remove(c.mesh);
        this.crumbs.splice(i, 1);
      }
    }

    if (this.isEating) {
      this.eatTimer -= dt;
      this.eatBiteAccum -= dt;
      const t = 3.0 - this.eatTimer;

      // Raise right arm with pizza slice toward mouth & chew
      this.rightArmPivot.rotation.x = -1.65 + Math.sin(t * 7.5) * 0.25;
      this.rightArmPivot.rotation.z = 0.28;
      this.leftArmPivot.rotation.x = 0;
      this.leftLegPivot.rotation.x = 0;
      this.rightLegPivot.rotation.x = 0;
      this.headGroup.rotation.x = Math.sin(t * 14) * 0.14;
      this.headGroup.rotation.y = 0;

      if (this.eatBiteAccum <= 0) {
        this.eatBiteAccum = 0.55;
        this.spawnCrumbs();
        if (onBite) onBite();
      }

      if (this.eatTimer <= 0) {
        this.isEating = false;
        this.pizzaSliceGroup.visible = false;
        this.headGroup.rotation.x = 0;
        this.rightArmPivot.rotation.z = 0;
        if (onEatDone) onEatDone();
      }
      return;
    }

    if (this.isKnockedDown) {
      this.knockdownTimer += dt;
      const t = this.knockdownTimer;
      if (t < 1.5) {
        // Stagger backward from slaps/punches
        const recoil = Math.sin(t * 16) * 0.18;
        this.bodyPivot.rotation.x = -0.18 + recoil;
        this.bodyPivot.rotation.z = Math.cos(t * 11) * 0.12;
        this.bodyPivot.position.y = 0;
        this.leftArmPivot.rotation.x = -1.2;
        this.rightArmPivot.rotation.x = -1.2;
        this.leftArmPivot.rotation.z = -0.4;
        this.rightArmPivot.rotation.z = 0.4;
        this.headGroup.rotation.y = Math.sin(t * 14) * 0.35;
      } else if (t < 3.0) {
        // Tip 90 degrees onto asphalt (back-down) & lie dazed for 1.5s
        const fallProgress = Math.min(1, (t - 1.5) / 0.35);
        this.bodyPivot.rotation.x = THREE.MathUtils.lerp(-0.2, -Math.PI / 2, fallProgress);
        this.bodyPivot.rotation.z = THREE.MathUtils.lerp(0, 0.18, fallProgress);
        this.bodyPivot.position.y = THREE.MathUtils.lerp(0, 0.32, fallProgress);
        this.leftArmPivot.rotation.x = -0.3;
        this.rightArmPivot.rotation.x = -0.3;
        this.leftArmPivot.rotation.z = -0.7;
        this.rightArmPivot.rotation.z = 0.7;
        this.headGroup.rotation.y = Math.sin(t * 4) * 0.12;
      } else if (t < 3.6) {
        // Get back up
        const upProgress = Math.min(1, (t - 3.0) / 0.6);
        this.bodyPivot.rotation.x = THREE.MathUtils.lerp(-Math.PI / 2, 0, upProgress);
        this.bodyPivot.rotation.z = THREE.MathUtils.lerp(0.18, 0, upProgress);
        this.bodyPivot.position.y = THREE.MathUtils.lerp(0.32, 0, upProgress);
        this.leftArmPivot.rotation.set(0, 0, 0);
        this.rightArmPivot.rotation.set(0, 0, 0);
        this.headGroup.rotation.y = 0;
      } else {
        this.bodyPivot.rotation.set(0, 0, 0);
        this.bodyPivot.position.y = 0;
        this.leftArmPivot.rotation.set(0, 0, 0);
        this.rightArmPivot.rotation.set(0, 0, 0);
        this.headGroup.rotation.y = 0;
        this.isKnockedDown = false;
      }
      return;
    }

    if (this.isRiding) {
      this.bodyPivot.position.y = -0.14;
      this.leftLegPivot.rotation.x = -0.92;
      this.rightLegPivot.rotation.x = -0.92;
      this.leftLegPivot.rotation.z = 0.14;
      this.rightLegPivot.rotation.z = -0.14;
      this.leftArmPivot.rotation.x = -1.05;
      this.rightArmPivot.rotation.x = -1.05;
      this.leftArmPivot.rotation.z = -0.12;
      this.rightArmPivot.rotation.z = 0.12;
      this.headGroup.rotation.y = 0;
      return;
    }

    this.bodyPivot.position.y = 0;
    this.leftLegPivot.rotation.z = 0;
    this.rightLegPivot.rotation.z = 0;
    this.leftArmPivot.rotation.z = 0;
    this.rightArmPivot.rotation.z = 0;

    if (moveSpeed > 0.25) {
      const freq = isRunning ? 12 : 8;
      this.walkCycle += dt * freq;
      const swing = isRunning ? 0.85 : 0.55;

      this.leftLegPivot.rotation.x = Math.sin(this.walkCycle) * swing;
      this.rightLegPivot.rotation.x = -Math.sin(this.walkCycle) * swing;
      this.leftArmPivot.rotation.x = -Math.sin(this.walkCycle) * swing * 0.85;
      this.rightArmPivot.rotation.x = Math.sin(this.walkCycle) * swing * 0.85;
      this.bodyPivot.position.y = Math.abs(Math.sin(this.walkCycle)) * 0.08;
      this.headGroup.rotation.y = THREE.MathUtils.lerp(this.headGroup.rotation.y, 0, dt * 8);
    } else {
      this.idleTime += dt;
      this.leftLegPivot.rotation.x = THREE.MathUtils.lerp(this.leftLegPivot.rotation.x, 0, dt * 10);
      this.rightLegPivot.rotation.x = THREE.MathUtils.lerp(this.rightLegPivot.rotation.x, 0, dt * 10);
      this.leftArmPivot.rotation.x = THREE.MathUtils.lerp(this.leftArmPivot.rotation.x, 0, dt * 10);
      this.rightArmPivot.rotation.x = THREE.MathUtils.lerp(this.rightArmPivot.rotation.x, 0, dt * 10);

      this.bodyPivot.position.y = Math.sin(this.idleTime * 2.4) * 0.025;
      this.headGroup.rotation.y = Math.sin(this.idleTime * 0.9) * 0.28;
    }
  }
}
