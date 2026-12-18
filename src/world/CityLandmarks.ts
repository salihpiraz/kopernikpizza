import * as THREE from 'three';
import { AABB, BuildingInfo, DeliverySpot } from './CityBuilder';

export interface PedestrianNPC {
  group: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  homeX: number;
  homeZ: number;
  dirX: number;
  dirZ: number;
  walkCycle: number;
  panicTimer: number;
  patrolRadius: number;
}

export interface LandmarksUpdateContext {
  elapsed: number;
  dt: number;
  playerPos: THREE.Vector3;
  hornTriggered: boolean;
}

interface PassatStrobeSet {
  topLeftRed: THREE.MeshStandardMaterial;
  topRightBlue: THREE.MeshStandardMaterial;
  botLeftWhite: THREE.MeshStandardMaterial;
  botRightWhite: THREE.MeshStandardMaterial;
  flashLight: THREE.PointLight;
}

export class CityLandmarks {
  public readonly group = new THREE.Group();
  public readonly palacePosition = new THREE.Vector3(0, 0, -295);
  public readonly policePosition = new THREE.Vector3(-175, 0, -28);

  private policeBeacons: Array<{ red: THREE.MeshStandardMaterial; blue: THREE.MeshStandardMaterial }> = [];
  private passatStrobes: PassatStrobeSet[] = [];
  private flags: THREE.Mesh[] = [];
  private figureGroup = new THREE.Group();
  private figureRightArm = new THREE.Group();
  private figureHead = new THREE.Group();
  private pedestrians: PedestrianNPC[] = [];

  constructor(
    colliders: AABB[],
    buildings: BuildingInfo[],
    deliverySpots: DeliverySpot[],
    createVehicleFn: (type: 'taxi' | 'sedan' | 'van', color?: number) => { group: THREE.Group; wheels: THREE.Object3D[] }
  ) {
    this.buildPoliceStation(colliders, buildings, deliverySpots, createVehicleFn);
    this.buildPresidentialComplex(colliders, buildings, deliverySpots);
    this.buildKulliyeFigure();
    this.buildDiagonalPassats(colliders);
    this.buildPedestrians();
  }

  private loadTextureWithFallback(url: string, fallbackCanvas: HTMLCanvasElement): THREE.Texture {
    const fallbackTex = new THREE.CanvasTexture(fallbackCanvas);
    fallbackTex.colorSpace = THREE.SRGBColorSpace;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const ctx = fallbackCanvas.getContext('2d');
      if (ctx) {
        const w = fallbackCanvas.width;
        const h = fallbackCanvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#0f294a';
        ctx.fillRect(0, 0, w, h);
        const pad = Math.round(w * 0.06);
        ctx.drawImage(img, pad, pad, w - pad * 2, h - pad * 2);
        fallbackTex.needsUpdate = true;
      }
    };
    img.src = url;
    return fallbackTex;
  }

  private createPoliceLogoCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#0f294a';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 102, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? 78 : 38;
      const a = (i * Math.PI) / 8 - Math.PI / 2;
      const px = 128 + Math.cos(a) * r;
      const py = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0f294a';
    ctx.beginPath();
    ctx.arc(128, 128, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 22px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('POLİS', 128, 136);
    return canvas;
  }

  private createPresidentialLogoCanvas(): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(128, 128, 110, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    for (let i = 0; i < 32; i++) {
      const r = i % 2 === 0 ? 52 : 26;
      const a = (i * Math.PI) / 16;
      const px = 128 + Math.cos(a) * r;
      const py = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    for (let s = 0; s < 16; s++) {
      const a = (s * Math.PI * 2) / 16 - Math.PI / 2;
      const sx = 128 + Math.cos(a) * 84;
      const sy = 128 + Math.sin(a) * 84;
      ctx.beginPath();
      ctx.arc(sx, sy, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    return canvas;
  }

  private createTurkishFlagTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#e30a17';
    ctx.fillRect(0, 0, 256, 160);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(92, 80, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e30a17';
    ctx.beginPath();
    ctx.arc(102, 80, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 16 : 6.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = 148 + Math.cos(a) * r;
      const py = 80 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildPoliceStation(
    colliders: AABB[],
    buildings: BuildingInfo[],
    deliverySpots: DeliverySpot[],
    createVehicleFn: (type: 'taxi' | 'sedan' | 'van', color?: number) => { group: THREE.Group; wheels: THREE.Object3D[] }
  ): void {
    const px = this.policePosition.x;
    const pz = this.policePosition.z;
    const w = 24;
    const d = 18;
    const h = 10;

    const station = new THREE.Group();
    station.position.set(px, 0, pz);

    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55 });
    const darkBlueMat = new THREE.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.6 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.35,
      roughness: 0.1,
      metalness: 0.15,
    });

    // Interior tiled floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.8, d - 0.8),
      new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.65 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.05;
    floor.receiveShadow = true;
    station.add(floor);

    // Back wall, Left wall, Right wall, Roof (hollow enterable interior!)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.5), whiteMat);
    backWall.position.set(0, h / 2, -d / 2 + 0.25);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    station.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, d), whiteMat);
    leftWall.position.set(-w / 2 + 0.25, h / 2, 0);
    leftWall.castShadow = true;
    station.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, d), whiteMat);
    rightWall.position.set(w / 2 - 0.25, h / 2, 0);
    rightWall.castShadow = true;
    station.add(rightWall);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 1.0, d + 0.4), whiteMat);
    roof.position.y = h + 0.5;
    roof.castShadow = true;
    station.add(roof);

    // Upper front wall above glass windows
    const upperFront = new THREE.Mesh(new THREE.BoxGeometry(w, 5.4, 0.4), whiteMat);
    upperFront.position.set(0, 7.3, d / 2 - 0.2);
    station.add(upperFront);

    // Blue corporate band
    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 1.5, d + 0.3), blueMat);
    band.position.y = 5.4;
    station.add(band);

    // Transparent front glass windows + open entrance doorway in center
    [-7.5, 7.5].forEach((gx) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.4, 0.14), glassMat);
      pane.position.set(gx, 2.3, d / 2 - 0.2);
      station.add(pane);
    });
    const openDoor = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.8, 0.12), glassMat);
    openDoor.position.set(-1.8, 1.95, d / 2 - 1.2);
    openDoor.rotation.y = Math.PI * 0.4;
    station.add(openDoor);

    // Entrance stairs
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(8 - s * 0.4, 0.22, 1.8 - s * 0.4),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1 })
      );
      step.position.set(0, 0.11 + s * 0.18, d / 2 + 1.2 - s * 0.45);
      station.add(step);
    }

    // Interior: Müracaat / Nöbetçi Masası (facing entrance)
    const deskBase = new THREE.Mesh(
      new THREE.BoxGeometry(9.5, 1.15, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 })
    );
    deskBase.position.set(-1, 0.58, 0.2);
    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(9.8, 0.14, 1.65),
      new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.5 })
    );
    deskTop.position.set(-1, 1.22, 0.2);
    station.add(deskBase, deskTop);

    // Computer monitors, walkie-talkies & folders on desk
    [-3.2, 1.2].forEach((mx) => {
      const monitor = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.65, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x38bdf8, emissiveIntensity: 0.35 })
      );
      monitor.position.set(mx, 1.68, 0.2);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.18), darkBlueMat);
      stand.position.set(mx, 1.38, 0.2);
      station.add(monitor, stand);
    });
    const folder = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.14, 0.42),
      new THREE.MeshStandardMaterial({ color: 0xfef08a })
    );
    folder.position.set(-1.1, 1.36, 0.35);
    const radio = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.36, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x18181b })
    );
    radio.position.set(2.8, 1.46, 0.35);
    station.add(folder, radio);

    // Wall Bulletin Board (Duyuru Panosu)
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 2.2, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 })
    );
    board.position.set(-7.2, 3.2, -d / 2 + 0.6);
    station.add(board);

    // Waiting chairs
    [4.5, 6.2, 7.9].forEach((cx) => {
      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.5, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x2563eb })
      );
      chair.position.set(cx, 0.45, 4.2);
      station.add(chair);
    });

    // Back Detention Cell (Nezarethane) with iron bars
    const cellWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.5, 6.5), whiteMat);
    cellWall.position.set(4.5, 2.25, -d / 2 + 3.5);
    station.add(cellWall);

    const barMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.3 });
    for (let bx = 5.2; bx <= 11.2; bx += 0.65) {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.2, 8), barMat);
      bar.position.set(bx, 2.1, -d / 2 + 6.6);
      station.add(bar);
    }

    // Ceiling interior light
    const ceilingLight = new THREE.PointLight(0xe0f2fe, 10, 24, 1.5);
    ceilingLight.position.set(0, 6.5, 0);
    station.add(ceilingLight);

    // 2 Police Officer NPCs (1 behind desk, 1 near entrance)
    const officer1 = this.createPoliceOfficerNPC();
    officer1.position.set(-1.2, 0.05, -1.6);
    const officer2 = this.createPoliceOfficerNPC();
    officer2.position.set(5.2, 0.05, 5.8);
    officer2.rotation.y = -0.35;
    station.add(officer1, officer2);

    // Illuminated "T.C. POLİS KARAKOLU" sign
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 96;
    const sctx = signCanvas.getContext('2d')!;
    sctx.fillStyle = '#0f294a';
    sctx.fillRect(0, 0, 512, 96);
    sctx.strokeStyle = '#38bdf8';
    sctx.lineWidth = 6;
    sctx.strokeRect(4, 4, 504, 88);
    sctx.fillStyle = '#ffffff';
    sctx.font = '900 36px Segoe UI, sans-serif';
    sctx.textAlign = 'center';
    sctx.fillText('T.C. POLİS KARAKOLU', 256, 60);
    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;

    const signMesh = new THREE.Mesh(
      new THREE.BoxGeometry(14, 2.2, 0.4),
      new THREE.MeshStandardMaterial({ map: signTex, emissive: 0x1d4ed8, emissiveIntensity: 0.4 })
    );
    signMesh.position.set(0, 7.6, d / 2 + 0.3);
    station.add(signMesh);

    const logoTex = this.loadTextureWithFallback('./logos/polis-logo.png', this.createPoliceLogoCanvas());
    const logoMat = new THREE.MeshStandardMaterial({
      map: logoTex,
      emissiveMap: logoTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.22,
      roughness: 0.4,
    });
    [-9.0, 9.0].forEach((lx) => {
      const facadeLogo = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 0.25), logoMat);
      facadeLogo.position.set(lx, 7.6, d / 2 + 0.25);
      station.add(facadeLogo);
    });

    const interiorLogo = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 0.12), logoMat);
    interiorLogo.position.set(-1.0, 4.4, -d / 2 + 0.6);
    station.add(interiorLogo);

    const extBoard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, 0.25), logoMat);
    extBoard.position.set(6.5, 2.4, d / 2 + 1.4);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.4, 8), darkBlueMat);
    post.position.set(6.5, 1.2, d / 2 + 1.4);
    station.add(extBoard, post);

    this.group.add(station);

    // Hollow colliders so player can walk inside Police Station
    colliders.push({ minX: px - w / 2, maxX: px + w / 2, minZ: pz - d / 2, maxZ: pz - d / 2 + 0.8 });
    colliders.push({ minX: px - w / 2, maxX: px - w / 2 + 0.8, minZ: pz - d / 2, maxZ: pz + d / 2 });
    colliders.push({ minX: px + w / 2 - 0.8, maxX: px + w / 2, minZ: pz - d / 2, maxZ: pz + d / 2 });
    colliders.push({ minX: px - 11.6, maxX: px - 3.2, minZ: pz + d / 2 - 0.5, maxZ: pz + d / 2 + 0.3 });
    colliders.push({ minX: px + 3.2, maxX: px + 11.6, minZ: pz + d / 2 - 0.5, maxZ: pz + d / 2 + 0.3 });
    colliders.push({ minX: px - 5.8, maxX: px + 3.8, minZ: pz - 0.6, maxZ: pz + 1.0 }); // Desk

    buildings.push({
      x: px,
      z: pz,
      width: w,
      depth: d,
      height: h,
      color: '#1d4ed8',
      name: 'T.C. Polis Karakolu',
    });

    deliverySpots.push({
      id: 'spot-police',
      buildingName: 'T.C. Polis Karakolu',
      district: 'Batı Mahallesi',
      x: px,
      z: pz + d / 2 + 4.5,
    });

    // 2 Police Patrol Cars parked outside
    [-7.5, 7.5].forEach((offsetX) => {
      const { group: car } = createVehicleFn('sedan', 0xf8fafc);
      car.position.set(px + offsetX, 0, pz + d / 2 + 6.8);
      car.rotation.y = Math.PI / 2;

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.22, 4.44), blueMat);
      stripe.position.y = 0.75;
      car.add(stripe);

      const redMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 1.2,
      });
      const blueLedMat = new THREE.MeshStandardMaterial({
        color: 0x3b82f6,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.2,
      });
      const redBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), redMat);
      redBar.position.set(-0.32, 1.84, -0.1);
      const blueBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), blueLedMat);
      blueBar.position.set(0.32, 1.84, -0.1);
      car.add(redBar, blueBar);
      this.policeBeacons.push({ red: redMat, blue: blueLedMat });

      this.group.add(car);
      colliders.push({
        minX: px + offsetX - 2.4,
        maxX: px + offsetX + 2.4,
        minZ: pz + d / 2 + 6.8 - 1.2,
        maxZ: pz + d / 2 + 6.8 + 1.2,
      });
    });
  }

  private createPoliceOfficerNPC(): THREE.Group {
    const npc = new THREE.Group();
    const uniMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.7 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8b48a, roughness: 0.75 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });

    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.78, 0.34), capMat);
    legs.position.y = 0.39;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.85, 0.42), uniMat);
    body.position.y = 1.2;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.4), skinMat);
    head.position.y = 1.86;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.18, 12), uniMat);
    cap.position.y = 2.14;
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.22), capMat);
    brim.position.set(0, 2.06, 0.22);

    npc.add(legs, body, head, cap, brim);
    return npc;
  }

  private buildPresidentialComplex(
    colliders: AABB[],
    buildings: BuildingInfo[],
    deliverySpots: DeliverySpot[]
  ): void {
    const cx = this.palacePosition.x;
    const cz = this.palacePosition.z;
    const palace = new THREE.Group();
    palace.position.set(cx, 0, cz);

    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf5f0e6, roughness: 0.65 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.8 });
    const turquoiseMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.45 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.65, roughness: 0.25 });

    const courtyard = new THREE.Mesh(new THREE.BoxGeometry(72, 0.22, 48), stoneMat);
    courtyard.position.set(0, 0.11, 21);
    courtyard.receiveShadow = true;
    palace.add(courtyard);

    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(36, 18, 22), marbleMat);
    mainBody.position.set(0, 9, -4);
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    palace.add(mainBody);

    [-26, 26].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(18, 13, 18), marbleMat);
      wing.position.set(wx, 6.5, -2);
      wing.castShadow = true;
      wing.receiveShadow = true;
      palace.add(wing);

      const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(19, 1.2, 19), turquoiseMat);
      wingRoof.position.set(wx, 13.6, -2);
      palace.add(wingRoof);
    });

    const mainRoof = new THREE.Mesh(new THREE.BoxGeometry(38, 1.5, 24), turquoiseMat);
    mainRoof.position.set(0, 18.7, -4);
    palace.add(mainRoof);

    const goldCrown = new THREE.Mesh(new THREE.BoxGeometry(38.4, 0.5, 24.4), goldMat);
    goldCrown.position.set(0, 17.8, -4);
    palace.add(goldCrown);

    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 16, 12), marbleMat);
      col.position.set(i * 4.2, 8.5, 8.2);
      col.castShadow = true;
      palace.add(col);
    }

    const archGlass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.4 });
    for (let r = 0; r < 2; r++) {
      for (let c = -3; c <= 3; c++) {
        if (r === 0 && Math.abs(c) <= 1) continue;
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.0, 3.6, 0.2), archGlass);
        win.position.set(c * 4.5, 5.2 + r * 6.5, 7.05);
        palace.add(win);
      }
    }

    for (let s = 0; s < 5; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(16 - s * 0.6, 0.35, 6 - s * 0.9), stoneMat);
      step.position.set(0, 0.25 + s * 0.35, 10.5 - s * 0.5);
      palace.add(step);
    }

    const cbTex = this.loadTextureWithFallback('./logos/cb-logo.png', this.createPresidentialLogoCanvas());
    const sealMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.2, 0.3, 24),
      new THREE.MeshStandardMaterial({ map: cbTex, roughness: 0.35 })
    );
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.position.set(0, 12.8, 7.3);
    palace.add(sealMesh);

    const flagTex = this.createTurkishFlagTexture();
    const flagMat = new THREE.MeshStandardMaterial({ map: flagTex, side: THREE.DoubleSide, roughness: 0.6 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 });

    [-11, 11].forEach((fx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 14, 10), poleMat);
      pole.position.set(fx, 7, 15);
      palace.add(pole);

      const flag = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.8, 8, 2), flagMat);
      flag.position.set(fx + 2.3, 12.4, 15);
      this.flags.push(flag);
      palace.add(flag);
    });

    this.group.add(palace);
    colliders.push({ minX: cx - 35, maxX: cx + 35, minZ: cz - 15, maxZ: cz + 9 });
    buildings.push({
      x: cx,
      z: cz - 3,
      width: 70,
      depth: 24,
      height: 19,
      color: '#facc15',
      name: 'Cumhurbaşkanlığı Külliyesi',
    });

    deliverySpots.push({
      id: 'spot-kulliye-vip',
      buildingName: 'Cumhurbaşkanlığı Külliyesi (VIP)',
      district: 'Kuzey Protokol Bulvarı',
      x: cx,
      z: cz + 26,
    });
  }

  private createLeaderFaceTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Natural warm skin base
    ctx.fillStyle = '#e5b28a';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle cheek & forehead shading
    ctx.fillStyle = 'rgba(185, 110, 75, 0.16)';
    ctx.beginPath();
    ctx.arc(140, 310, 42, 0, Math.PI * 2);
    ctx.arc(372, 310, 42, 0, Math.PI * 2);
    ctx.fill();

    // Natural slightly furrowed eyebrows
    ctx.strokeStyle = '#3b3f46';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(118, 202);
    ctx.quadraticCurveTo(165, 186, 214, 206);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(394, 202);
    ctx.quadraticCurveTo(347, 186, 298, 206);
    ctx.stroke();

    // Distinct eyes with irises & highlights
    [168, 344].forEach((ex) => {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, 238, 30, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2d3748';
      ctx.beginPath();
      ctx.arc(ex, 238, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 4, 234, 4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nose bridge & wings shadow
    ctx.fillStyle = 'rgba(160, 100, 68, 0.35)';
    ctx.beginPath();
    ctx.moveTo(246, 224);
    ctx.lineTo(266, 224);
    ctx.lineTo(278, 314);
    ctx.lineTo(234, 314);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#c88c64';
    ctx.beginPath();
    ctx.ellipse(256, 314, 24, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Short-trimmed salt-and-pepper (dark gray + white flecks) mustache
    ctx.fillStyle = '#3f444e';
    ctx.beginPath();
    ctx.roundRect(198, 336, 116, 24, 8);
    ctx.fill();
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = i % 3 === 0 ? '#e2e8f0' : '#1e293b';
      const mx = 204 + ((i * 19) % 104);
      const my = 340 + ((i * 7) % 16);
      ctx.fillRect(mx, my, 4, 4);
    }

    // Natural slight-smile lip line
    ctx.strokeStyle = '#9c5a4a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(214, 376);
    ctx.quadraticCurveTo(256, 392, 298, 376);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createPatternedTieTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 0, 64, 128);
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 3;
    for (let y = -32; y < 160; y += 18) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(64, y + 32);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildKulliyeFigure(): void {
    this.figureGroup.position.set(this.palacePosition.x, 0.22, this.palacePosition.z + 20);

    const suitMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
    const vestMat = new THREE.MeshStandardMaterial({ color: 0x172554, roughness: 0.6 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
    const tieMat = new THREE.MeshStandardMaterial({ map: this.createPatternedTieTexture(), roughness: 0.5 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe5b28a, roughness: 0.75 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x2d323b, roughness: 0.85 });
    const silverHairMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 });

    // Legs
    [-0.18, 0.18].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.84, 0.28), suitMat);
      leg.position.set(lx, 0.42, 0);
      leg.castShadow = true;
      this.figureGroup.add(leg);
    });

    // Navy Suit Jacket + Navy Waistcoat (Yelek) + White Shirt Collar + Red Patterned Tie
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.98, 0.48), suitMat);
    torso.position.y = 1.32;
    torso.castShadow = true;
    this.figureGroup.add(torso);

    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.66, 0.5), vestMat);
    vest.position.set(0, 1.32, 0.01);
    const shirtCollar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.51), shirtMat);
    shirtCollar.position.set(0, 1.66, 0.01);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.46, 0.52), tieMat);
    tie.position.set(0, 1.44, 0.02);
    this.figureGroup.add(vest, shirtCollar, tie);

    // Turkish Flag Lapel Pin on left lapel
    const pinBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.08, 0.04),
      new THREE.MeshStandardMaterial({ map: this.createTurkishFlagTexture() })
    );
    pinBase.position.set(-0.22, 1.56, 0.25);
    this.figureGroup.add(pinBase);

    // Arms
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.72, 0.2), suitMat);
    leftArm.position.set(-0.5, 1.3, 0);
    const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), skinMat);
    lHand.position.set(-0.5, 0.9, 0);
    this.figureGroup.add(leftArm, lHand);

    this.figureRightArm.position.set(0.5, 1.68, 0);
    const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.72, 0.2), suitMat);
    rArmMesh.position.y = -0.34;
    const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), skinMat);
    rHand.position.y = -0.72;
    this.figureRightArm.add(rArmMesh, rHand);
    this.figureGroup.add(this.figureRightArm);

    // Refined Head with High-Res Portrait Texture & Open Forehead Combed Hair
    this.figureHead.position.set(0, 2.08, 0);
    const headMats = [
      skinMat,
      skinMat,
      hairMat,
      skinMat,
      new THREE.MeshStandardMaterial({ map: this.createLeaderFaceTexture(), roughness: 0.72 }),
      hairMat,
    ];
    const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.54, 0.48), headMats);
    headMesh.castShadow = true;

    // Swept-back / side-combed hair leaving wide open forehead
    const crownHair = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.4), hairMat);
    crownHair.position.set(0, 0.28, -0.06);
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.36, 0.12), hairMat);
    backHair.position.set(0, 0.08, -0.24);
    const templeL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.28), silverHairMat);
    templeL.position.set(-0.26, 0.1, -0.1);
    const templeR = templeL.clone();
    templeR.position.x = 0.26;

    this.figureHead.add(headMesh, crownHair, backHair, templeL, templeR);
    this.figureGroup.add(this.figureHead);
    this.group.add(this.figureGroup);
  }

  private createVWLogoTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(64, 64, 60, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(64, 64, 54, 0, Math.PI * 2);
    ctx.stroke();

    // Sharp V & W
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(36, 28);
    ctx.lineTo(64, 72);
    ctx.lineTo(92, 28);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(26, 48);
    ctx.lineTo(48, 100);
    ctx.lineTo(64, 74);
    ctx.lineTo(80, 100);
    ctx.lineTo(102, 48);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildDiagonalPassats(colliders: AABB[]): void {
    const blackBodyMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.18,
      metalness: 0.45,
    });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.1, metalness: 0.5 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
    const vwTex = this.createVWLogoTexture();

    const specs: Array<{ x: number; z: number; yaw: number }> = [
      { x: this.palacePosition.x - 14.5, z: this.palacePosition.z + 21, yaw: (35 * Math.PI) / 180 },
      { x: this.palacePosition.x + 14.5, z: this.palacePosition.z + 21, yaw: (-35 * Math.PI) / 180 },
    ];

    for (const s of specs) {
      const car = new THREE.Group();
      car.position.set(s.x, 0.22, s.z);
      car.rotation.y = s.yaw;

      // Sleek sedan chassis
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.72, 4.75), blackBodyMat);
      chassis.position.y = 0.64;
      chassis.castShadow = true;
      car.add(chassis);

      // Sloped sedan cabin + chrome window frame trim
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.66, 2.45), blackBodyMat);
      cabin.position.set(0, 1.32, -0.15);
      cabin.castShadow = true;
      car.add(cabin);

      const chromeFrame = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.48, 2.0), chromeMat);
      chromeFrame.position.set(0, 1.3, -0.15);
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.42, 1.92), glassMat);
      sideGlass.position.set(0, 1.3, -0.15);
      const fGlass = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.56, 0.1), glassMat);
      fGlass.position.set(0, 1.3, 1.12);
      fGlass.rotation.x = -0.4;
      const rGlass = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.56, 0.1), glassMat);
      rGlass.position.set(0, 1.3, -1.42);
      rGlass.rotation.x = 0.4;
      car.add(chromeFrame, sideGlass, fGlass, rGlass);

      // Front grille + VW Emblem
      const grille = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.34, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.5, roughness: 0.4 })
      );
      grille.position.set(0, 0.64, 2.38);
      car.add(grille);

      const vwBadge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.06, 16),
        new THREE.MeshStandardMaterial({ map: vwTex, roughness: 0.25 })
      );
      vwBadge.rotation.x = Math.PI / 2;
      vwBadge.position.set(0, 0.66, 2.42);
      car.add(vwBadge);

      // 2x2 Cross-Flashing Grille Strobes (TL Red, TR Blue, BL White, BR White)
      const topLeftRed = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.1 });
      const topRightBlue = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.1 });
      const botLeftWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 });
      const botRightWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.1 });

      const ledGeo = new THREE.BoxGeometry(0.18, 0.09, 0.06);
      const tlLed = new THREE.Mesh(ledGeo, topLeftRed);
      tlLed.position.set(-0.36, 0.72, 2.42);
      const trLed = new THREE.Mesh(ledGeo, topRightBlue);
      trLed.position.set(0.36, 0.72, 2.42);
      const blLed = new THREE.Mesh(ledGeo, botLeftWhite);
      blLed.position.set(-0.36, 0.56, 2.42);
      const brLed = new THREE.Mesh(ledGeo, botRightWhite);
      brLed.position.set(0.36, 0.56, 2.42);
      car.add(tlLed, trLed, blLed, brLed);

      const flashLight = new THREE.PointLight(0xef4444, 0, 12, 1.8);
      flashLight.position.set(0, 0.75, 2.9);
      car.add(flashLight);

      this.passatStrobes.push({ topLeftRed, topRightBlue, botLeftWhite, botRightWhite, flashLight });

      // Headlights & Taillights
      const hlMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfef08a, emissiveIntensity: 0.6 });
      const tlMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.6 });
      [-0.78, 0.78].forEach((lx) => {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.08), hlMat);
        hl.position.set(lx, 0.68, 2.38);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.08), tlMat);
        tl.position.set(lx, 0.72, -2.38);
        car.add(hl, tl);
      });

      // Multi-spoke alloy wheels
      const tireGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.28, 16);
      tireGeo.rotateZ(Math.PI / 2);
      const rimGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.3, 10);
      rimGeo.rotateZ(Math.PI / 2);
      [
        [-1.02, 0.4, 1.48],
        [1.02, 0.4, 1.48],
        [-1.02, 0.4, -1.48],
        [1.02, 0.4, -1.48],
      ].forEach(([wx, wy, wz]) => {
        const t = new THREE.Mesh(tireGeo, tireMat);
        t.position.set(wx, wy, wz);
        const r = new THREE.Mesh(rimGeo, chromeMat);
        r.position.set(wx, wy, wz);
        car.add(t, r);
      });

      this.group.add(car);
      colliders.push({ minX: s.x - 1.9, maxX: s.x + 1.9, minZ: s.z - 2.3, maxZ: s.z + 2.3 });
    }
  }

  private buildPedestrians(): void {
    const shirtColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x06b6d4];
    const hairColors = [0x1e1b18, 0x78350f, 0xd97706, 0x475569];
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8b48a, roughness: 0.75 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });

    const spawnCenters: Array<[number, number]> = [
      [-14, -40],
      [14, -38],
      [-45, 14],
      [45, -14],
      [-14, 48],
      [14, 48],
      [-80, -14],
      [80, 14],
      [-135, -14],
      [135, 14],
      [-40, -108],
      [40, -108],
      [-105, 108],
      [105, 108],
      [-140, 288],
      [-30, 288],
      [30, 288],
      [140, 288],
      [-14, -180],
      [14, -180],
    ];

    spawnCenters.forEach(([sx, sz], i) => {
      const npc = new THREE.Group();
      npc.position.set(sx, 0, sz);

      const shirtMat = new THREE.MeshStandardMaterial({
        color: shirtColors[i % shirtColors.length],
        roughness: 0.75,
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: hairColors[i % hairColors.length],
        roughness: 0.85,
      });

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.74, 0.36), shirtMat);
      torso.position.y = 1.12;
      torso.castShadow = true;
      npc.add(torso);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.38), skinMat);
      head.position.y = 1.72;
      head.castShadow = true;
      const hair = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.4), hairMat);
      hair.position.y = 1.94;
      npc.add(head, hair);

      const leftArm = new THREE.Group();
      leftArm.position.set(-0.36, 1.44, 0);
      const lArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.54, 0.16), shirtMat);
      lArmMesh.position.y = -0.25;
      leftArm.add(lArmMesh);
      npc.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.36, 1.44, 0);
      const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.54, 0.16), shirtMat);
      rArmMesh.position.y = -0.25;
      rightArm.add(rArmMesh);
      npc.add(rightArm);

      const leftLeg = new THREE.Group();
      leftLeg.position.set(-0.14, 0.74, 0);
      const lLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.68, 0.2), pantsMat);
      lLegMesh.position.y = -0.34;
      leftLeg.add(lLegMesh);
      npc.add(leftLeg);

      const rightLeg = new THREE.Group();
      rightLeg.position.set(0.14, 0.74, 0);
      const rLegMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.68, 0.2), pantsMat);
      rLegMesh.position.y = -0.34;
      rightLeg.add(rLegMesh);
      npc.add(rightLeg);

      this.group.add(npc);
      const angle = (i * 1.7) % (Math.PI * 2);
      this.pedestrians.push({
        group: npc,
        leftArm,
        rightArm,
        leftLeg,
        rightLeg,
        homeX: sx,
        homeZ: sz,
        dirX: Math.cos(angle),
        dirZ: Math.sin(angle),
        walkCycle: i * 0.7,
        panicTimer: 0,
        patrolRadius: 18,
      });
    });
  }

  public update(ctx: LandmarksUpdateContext): void {
    const { elapsed, dt, playerPos, hornTriggered } = ctx;

    const flash = Math.sin(elapsed * 9) > 0;
    for (const b of this.policeBeacons) {
      b.red.emissiveIntensity = flash ? 1.8 : 0.15;
      b.blue.emissiveIntensity = flash ? 0.15 : 1.8;
    }

    // Passat 2x2 Cross-Flashing Double-Flash Rhythm
    const cycle = (elapsed * 3.2) % 1;
    const phase1 = (cycle > 0.0 && cycle < 0.14) || (cycle > 0.2 && cycle < 0.34);
    const phase2 = (cycle > 0.5 && cycle < 0.64) || (cycle > 0.7 && cycle < 0.84);
    for (const p of this.passatStrobes) {
      p.topLeftRed.emissiveIntensity = phase1 ? 3.0 : 0.08;
      p.botRightWhite.emissiveIntensity = phase1 ? 3.0 : 0.08;

      p.topRightBlue.emissiveIntensity = phase2 ? 3.0 : 0.08;
      p.botLeftWhite.emissiveIntensity = phase2 ? 3.0 : 0.08;

      if (phase1) {
        p.flashLight.color.setHex(0xef4444);
        p.flashLight.intensity = 6;
      } else if (phase2) {
        p.flashLight.color.setHex(0x3b82f6);
        p.flashLight.intensity = 6;
      } else {
        p.flashLight.intensity = 0;
      }
    }

    for (const flag of this.flags) {
      flag.rotation.y = Math.sin(elapsed * 3.5) * 0.18;
    }

    const distFig = this.figureGroup.position.distanceTo(playerPos);
    this.figureHead.rotation.y = Math.sin(elapsed * 0.8) * 0.22;
    if (distFig < 16) {
      this.figureRightArm.rotation.z = 2.4 + Math.sin(elapsed * 7) * 0.35;
    } else {
      this.figureRightArm.rotation.z = THREE.MathUtils.lerp(this.figureRightArm.rotation.z, 0, dt * 6);
    }

    for (const p of this.pedestrians) {
      const dx = p.group.position.x - playerPos.x;
      const dz = p.group.position.z - playerPos.z;
      const dist = Math.hypot(dx, dz);

      const triggerDist = hornTriggered ? 16 : 6.5;
      if (dist < triggerDist) {
        p.panicTimer = 2.2;
        if (dist > 0.01) {
          p.dirX = dx / dist;
          p.dirZ = dz / dist;
        }
      }

      if (dist < 1.8 && dist > 0.001) {
        const push = (1.8 - dist) * 1.05;
        p.group.position.x += (dx / dist) * push;
        p.group.position.z += (dz / dist) * push;
      }

      const isPanicking = p.panicTimer > 0;
      if (isPanicking) {
        p.panicTimer = Math.max(0, p.panicTimer - dt);
      } else {
        const hdx = p.group.position.x - p.homeX;
        const hdz = p.group.position.z - p.homeZ;
        if (Math.hypot(hdx, hdz) > p.patrolRadius) {
          p.dirX = -hdx / p.patrolRadius;
          p.dirZ = -hdz / p.patrolRadius;
        }
      }

      const speed = isPanicking ? 7.2 : 2.1;
      p.group.position.x += p.dirX * speed * dt;
      p.group.position.z += p.dirZ * speed * dt;
      p.group.rotation.y = Math.atan2(p.dirX, p.dirZ);

      p.walkCycle += dt * (isPanicking ? 14 : 6);
      const swing = isPanicking ? 0.85 : 0.45;
      p.leftLeg.rotation.x = Math.sin(p.walkCycle) * swing;
      p.rightLeg.rotation.x = -Math.sin(p.walkCycle) * swing;

      if (isPanicking) {
        p.leftArm.rotation.x = -2.6 + Math.sin(p.walkCycle) * 0.2;
        p.rightArm.rotation.x = -2.6 - Math.sin(p.walkCycle) * 0.2;
      } else {
        p.leftArm.rotation.x = -Math.sin(p.walkCycle) * swing * 0.7;
        p.rightArm.rotation.x = Math.sin(p.walkCycle) * swing * 0.7;
      }
    }
  }
}
