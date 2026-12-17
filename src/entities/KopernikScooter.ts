import * as THREE from 'three';
import { CityBuilder } from '../world/CityBuilder';

export class KopernikScooter {
  public readonly group = new THREE.Group();
  public readonly tiltGroup = new THREE.Group();
  public readonly riderMount = new THREE.Group();

  private frontWheelGroup = new THREE.Group();
  private rearWheelGroup = new THREE.Group();
  private steerGroup = new THREE.Group();
  private headlight!: THREE.SpotLight;
  private headlightBulbMat!: THREE.MeshStandardMaterial;
  private pizzaBoxMesh!: THREE.Mesh;

  public speed = 0;
  public readonly maxSpeed = 30;
  public readonly reverseMaxSpeed = -9;
  private leanAngle = 0;

  constructor(startX: number, startZ: number) {
    this.group.position.set(startX, 0, startZ);
    this.group.add(this.tiltGroup);
    this.buildModel();
  }

  private createWheelMesh(tireMat: THREE.Material, rimMat: THREE.Material): THREE.Group {
    const wheel = new THREE.Group();
    const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.24, 18);
    tireGeo.rotateZ(Math.PI / 2);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    wheel.add(tire);

    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.26, 14);
    rimGeo.rotateZ(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    wheel.add(rim);

    const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.28, 10);
    hubGeo.rotateZ(Math.PI / 2);
    const hub = new THREE.Mesh(hubGeo, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 }));
    wheel.add(hub);

    return wheel;
  }

  private buildModel(): void {
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.32, metalness: 0.08 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.7 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.25 });

    // Wheels with metallic rims
    this.rearWheelGroup = this.createWheelMesh(tireMat, rimMat);
    this.rearWheelGroup.position.set(0, 0.38, -0.96);
    this.tiltGroup.add(this.rearWheelGroup);

    this.frontWheelGroup = this.createWheelMesh(tireMat, rimMat);
    this.frontWheelGroup.position.set(0, 0.38, 0.96);
    this.steerGroup.add(this.frontWheelGroup);

    // Curved Vespa-style Rear Cowl & Floorboard via beveled ExtrudeGeometry
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.25, 0.38);
    bodyShape.quadraticCurveTo(-1.3, 0.95, -0.75, 1.02);
    bodyShape.lineTo(-0.18, 0.95);
    bodyShape.quadraticCurveTo(-0.08, 0.42, 0.15, 0.4);
    bodyShape.lineTo(0.68, 0.4);
    bodyShape.lineTo(0.68, 0.28);
    bodyShape.lineTo(-1.12, 0.28);
    bodyShape.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 3,
    });
    // Rotate so shape X maps to +Z (forward) and shape Y maps to +Y
    bodyGeo.rotateY(-Math.PI / 2);
    bodyGeo.translate(0.31, 0, 0);

    const rearBody = new THREE.Mesh(bodyGeo, orangeMat);
    rearBody.castShadow = true;
    this.tiltGroup.add(rearBody);

    // Floor rubber mat
    const floorMat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 0.72), blackMat);
    floorMat.position.set(0, 0.42, 0.28);
    this.tiltGroup.add(floorMat);

    // Contoured Seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.18, 0.78), blackMat);
    seat.position.set(0, 1.06, -0.36);
    seat.castShadow = true;
    this.tiltGroup.add(seat);

    // Rear Red Brake / Tail Light
    const tailLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.14, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );
    tailLight.position.set(0, 0.8, -1.32);
    this.tiltGroup.add(tailLight);

    // Rider mount point
    this.riderMount.position.set(0, 0.34, -0.18);
    this.tiltGroup.add(this.riderMount);

    // Curved Front Fairing (Grenaj) via beveled ExtrudeGeometry
    this.tiltGroup.add(this.steerGroup);
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0.42, 0.42);
    shieldShape.quadraticCurveTo(0.92, 0.65, 0.82, 1.38);
    shieldShape.lineTo(0.64, 1.42);
    shieldShape.quadraticCurveTo(0.7, 0.75, 0.34, 0.48);
    shieldShape.closePath();

    const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.05,
      bevelSegments: 3,
    });
    shieldGeo.rotateY(-Math.PI / 2);
    shieldGeo.translate(0.24, 0, 0);

    const frontFairing = new THREE.Mesh(shieldGeo, orangeMat);
    frontFairing.castShadow = true;
    this.steerGroup.add(frontFairing);

    // Front Mudguard (Çamurluk) over front wheel
    const mudguard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.28, 16, 1, true, -Math.PI * 0.4, Math.PI * 0.8),
      orangeMat
    );
    mudguard.rotation.z = Math.PI / 2;
    mudguard.rotation.y = Math.PI / 2;
    mudguard.position.set(0, 0.42, 0.96);
    mudguard.castShadow = true;
    this.steerGroup.add(mudguard);

    // Chrome Handlebar & Stem
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 10), chromeMat);
    stem.position.set(0, 1.24, 0.74);
    stem.rotation.x = -0.2;
    this.steerGroup.add(stem);

    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.94, 10), chromeMat);
    handlebar.rotation.z = Math.PI / 2;
    handlebar.position.set(0, 1.54, 0.66);
    this.steerGroup.add(handlebar);

    // Grips
    [-0.42, 0.42].forEach((gx) => {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.18, 10), blackMat);
      grip.rotation.z = Math.PI / 2;
      grip.position.set(gx, 1.54, 0.66);
      this.steerGroup.add(grip);
    });

    // Chrome Mirrors
    [-0.44, 0.44].forEach((mx) => {
      const mStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 6), chromeMat);
      mStem.position.set(mx, 1.66, 0.66);
      this.steerGroup.add(mStem);

      const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.04, 12), chromeMat);
      mirror.rotation.x = Math.PI / 2;
      mirror.position.set(mx, 1.78, 0.66);
      this.steerGroup.add(mirror);
    });

    // Headlight + SpotLight
    this.headlightBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfde047,
      emissiveIntensity: 0.7,
    });
    const lampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 14), chromeMat);
    lampRing.rotation.x = Math.PI / 2;
    lampRing.position.set(0, 1.24, 0.88);
    this.steerGroup.add(lampRing);

    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.13, 14), this.headlightBulbMat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(0, 1.24, 0.89);
    this.steerGroup.add(lamp);

    this.headlight = new THREE.SpotLight(0xfffbeb, 6, 40, Math.PI / 5, 0.4, 1.4);
    this.headlight.position.set(0, 1.25, 0.94);
    const targetObj = new THREE.Object3D();
    targetObj.position.set(0, 0.2, 13);
    this.steerGroup.add(targetObj);
    this.headlight.target = targetObj;
    this.steerGroup.add(this.headlight);

    // Rear thermal pizza box with Kopernik Pizza logo
    const logoTex = CityBuilder.createKopernikLogoTexture();
    const boxOrange = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.45 });
    const boxLogoMat = new THREE.MeshStandardMaterial({ map: logoTex, roughness: 0.45 });
    const boxMats = [
      boxLogoMat,
      boxLogoMat,
      boxOrange,
      boxOrange,
      boxOrange,
      boxLogoMat,
    ];
    this.pizzaBoxMesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.56, 0.68), boxMats);
    this.pizzaBoxMesh.position.set(0, 1.32, -1.08);
    this.pizzaBoxMesh.castShadow = true;
    this.tiltGroup.add(this.pizzaBoxMesh);
  }

  public setNightMode(isNight: boolean): void {
    this.headlight.intensity = isNight ? 32 : 5;
    this.headlightBulbMat.emissiveIntensity = isNight ? 1.8 : 0.6;
  }

  public updatePhysics(
    dt: number,
    throttle: number,
    steerInput: number,
    handbrake: boolean,
    city: CityBuilder,
    speedMultiplier = 1.0
  ): boolean {
    const effectiveMax = this.maxSpeed * speedMultiplier;
    if (handbrake) {
      this.speed = THREE.MathUtils.lerp(this.speed, 0, dt * 4.5);
    } else if (throttle > 0) {
      this.speed = Math.min(effectiveMax, this.speed + throttle * 21 * speedMultiplier * dt);
    } else if (throttle < 0) {
      if (this.speed > 0.5) {
        this.speed = Math.max(0, this.speed + throttle * 28 * dt);
      } else {
        this.speed = Math.max(this.reverseMaxSpeed, this.speed + throttle * 12 * dt);
      }
    } else {
      this.speed = THREE.MathUtils.lerp(this.speed, 0, dt * 1.9);
      if (Math.abs(this.speed) < 0.05) this.speed = 0;
    }

    const speedFactor = Math.min(1, Math.abs(this.speed) / 4);
    const dirSign = this.speed >= -0.1 ? 1 : -1;
    const turnRate = handbrake ? 3.2 : 2.35;
    this.group.rotation.y += steerInput * turnRate * speedFactor * dirSign * dt;

    const targetLean = -steerInput * 0.28 * speedFactor;
    this.leanAngle = THREE.MathUtils.lerp(this.leanAngle, targetLean, dt * 10);
    this.tiltGroup.rotation.z = this.leanAngle;

    const forwardX = Math.sin(this.group.rotation.y);
    const forwardZ = Math.cos(this.group.rotation.y);
    const nextX = this.group.position.x + forwardX * this.speed * dt;
    const nextZ = this.group.position.z + forwardZ * this.speed * dt;

    const col = city.resolveCollision(nextX, nextZ, 1.05);
    this.group.position.x = col.x;
    this.group.position.z = col.z;
    if (col.hit) {
      this.speed *= 0.35;
    }

    const wheelSpin = (this.speed * dt) / 0.38;
    this.frontWheelGroup.rotation.x += wheelSpin;
    this.rearWheelGroup.rotation.x += wheelSpin;

    return col.hit;
  }
}
