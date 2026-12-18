import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CityLandmarks } from './CityLandmarks';

export interface AABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface BuildingInfo {
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  color: string;
  isShop?: boolean;
  name?: string;
}

export interface DeliverySpot {
  id: string;
  buildingName: string;
  district: string;
  x: number;
  z: number;
}

export interface RoadSegment {
  x: number;
  z: number;
  width: number;
  depth: number;
}

type VehicleType = 'taxi' | 'sedan' | 'van';

interface TrafficVehicle {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  axis: 'x' | 'z';
  dir: 1 | -1;
  laneCoord: number;
  posCoord: number;
  minBound: number;
  maxBound: number;
  baseSpeed: number;
  currentSpeed: number;
}

export class CityBuilder {
  public readonly group = new THREE.Group();
  public readonly colliders: AABB[] = [];
  public readonly buildings: BuildingInfo[] = [];
  public readonly roads: RoadSegment[] = [];
  public readonly deliverySpots: DeliverySpot[] = [];

  public readonly worldHalfSize = 370;
  public readonly shopPosition = new THREE.Vector3(-26, 0, -26);
  public readonly pickupPosition = new THREE.Vector3(-18, 0, -10);
  public readonly eatPosition = new THREE.Vector3(-27.5, 0, -24.5);
  public readonly akasyaPosition = new THREE.Vector3(142, 0, 22);
  public readonly sinanTaxiPosition = new THREE.Vector3(132, 0, 12);
  public readonly kiraathanePosition = new THREE.Vector3(95, 0, 68);
  public readonly radarPosition = new THREE.Vector3(0, 0, 62);
  public readonly palacePosition: THREE.Vector3;

  private landmarks: CityLandmarks;

  private streetLampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xfbbf24,
    emissiveIntensity: 0.1,
  });
  private streetLampPositions: { x: number; z: number }[] = [];
  private lampLightPool: THREE.PointLight[] = [];
  private isNightMode = false;
  private shopSignMat!: THREE.MeshStandardMaterial;
  private ovenLight!: THREE.PointLight;
  private seaMesh!: THREE.Mesh;
  private pickupRingGroup = new THREE.Group();
  private pickupRingMesh!: THREE.Mesh;
  private eatRingGroup = new THREE.Group();
  private eatRingMesh!: THREE.Mesh;
  private trafficVehicles: TrafficVehicle[] = [];
  private tespihHands: THREE.Object3D[] = [];
  private radarBeacons: { red: THREE.MeshStandardMaterial; blue: THREE.MeshStandardMaterial } | null = null;

  constructor(scene: THREE.Scene) {
    this.buildGroundAndRoads();
    this.buildCoastAndSea();
    this.buildKopernikPizzaShop();
    this.buildCentralParkPlaza();
    this.buildNeighborhoodBuildings();
    this.buildNatureAndHills();
    this.buildStreetPolishAndLamps();
    this.buildParkedVehicles();
    this.buildTrafficVehicles();
    this.buildPickupRing();
    this.buildEatRing();

    this.landmarks = new CityLandmarks(
      this.colliders,
      this.buildings,
      this.deliverySpots,
      (type, color) => this.createDetailedVehicle(type, color)
    );
    this.palacePosition = this.landmarks.palacePosition;
    this.group.add(this.landmarks.group);

    this.buildDenseInfillAndParks();
    this.buildAkasyaDuragi();
    this.buildMahalleKiraathanesi();
    this.buildSpeedRadarCheckpoint();
    this.buildConstructionSites();
    this.buildProceduralCityInfill();

    // Create a small pool of 3 PointLights for nearest street lamps at night
    for (let i = 0; i < 3; i++) {
      const pLight = new THREE.PointLight(0xffcf70, 0, 28, 1.8);
      pLight.position.set(0, 5.2, 0);
      this.lampLightPool.push(pLight);
      this.group.add(pLight);
    }

    this.batchStaticMeshes();
    scene.add(this.group);
  }

  public static createKopernikLogoTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    const grad = ctx.createLinearGradient(0, 0, 256, 256);
    grad.addColorStop(0, '#ff7b00');
    grad.addColorStop(1, '#d62800');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 240, 240);

    ctx.save();
    ctx.translate(128, 108);
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#c1121f';
    [
      [-16, -12, 7],
      [14, -18, 6],
      [18, 12, 8],
      [-12, 18, 6],
      [2, 2, 5],
    ].forEach(([px, py, r]) => {
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.rotate(-0.32);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 20, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffbe0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 74, 20, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 28px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KOPERNİK', 128, 198);
    ctx.fillStyle = '#ffe066';
    ctx.font = '800 24px "Segoe UI", sans-serif';
    ctx.fillText('PİZZA', 128, 228);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createKopernikSignTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#1b100d';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#ff7b00';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 500, 116);

    ctx.save();
    ctx.translate(64, 64);
    ctx.fillStyle = '#ffbe0b';
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.rotate(-0.3);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 40, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#ff8800';
    ctx.font = '900 44px "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('KOPERNİK PİZZA', 118, 78);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createCheckerFloorTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const tile = 32;
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f8fafc' : '#1e293b';
        ctx.fillRect(x * tile, y * tile, tile, tile);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createMenuBoardTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 160;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#14261c';
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 248, 152);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 20px Segoe UI, sans-serif';
    ctx.fillText('KOPERNİK MENÜ', 22, 34);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '14px Segoe UI, sans-serif';
    ctx.fillText('• Bol Sucuklu ........ 140 ₺', 20, 66);
    ctx.fillText('• Karışık Süper ...... 165 ₺', 20, 92);
    ctx.fillText('• Kavurmalı Özel ..... 190 ₺', 20, 118);
    ctx.fillText('• Recep İvedik XXL ... 220 ₺', 20, 144);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createBuildingFacadeTexture(
    baseColor: string,
    windowColor: string,
    floors: number,
    cols: number
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = 'rgba(0,0,0,0.045)';
    for (let i = 0; i < 256; i += 16) {
      ctx.fillRect(0, i, 256, 2);
    }

    const padX = 18;
    const padY = 16;
    const cellW = (256 - padX * 2) / cols;
    const cellH = (256 - padY * 2) / floors;

    for (let r = 0; r < floors; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = padX + c * cellW + cellW * 0.18;
        const wy = padY + r * cellH + cellH * 0.18;
        const ww = cellW * 0.64;
        const wh = cellH * 0.62;

        ctx.fillStyle = '#3f3834';
        ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6);
        ctx.fillStyle = windowColor;
        ctx.fillRect(wx, wy, ww, wh);
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(wx + 3, wy + 3, ww * 0.35, wh - 6);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createAsphaltTexture(horizontal: boolean): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#292d36';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 900; i++) {
      const gx = (i * 73) % 256;
      const gy = (i * 137) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(gx, gy, 2, 2);
    }

    if (horizontal) {
      ctx.fillStyle = '#b93829';
      ctx.fillRect(0, 0, 256, 20);
      ctx.fillRect(0, 236, 256, 20);
      ctx.fillStyle = '#e2e8f0';
      for (let x = 8; x < 256; x += 44) {
        ctx.fillRect(x, 124, 24, 8);
      }
    } else {
      ctx.fillStyle = '#b93829';
      ctx.fillRect(0, 0, 20, 256);
      ctx.fillRect(236, 0, 20, 256);
      ctx.fillStyle = '#e2e8f0';
      for (let y = 8; y < 256; y += 44) {
        ctx.fillRect(124, y, 8, 24);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createSidewalkTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 128; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 128);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(128, i);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(95, 95);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildGroundAndRoads(): void {
    // Base grass terrain (880x880)
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(920, 920),
      new THREE.MeshStandardMaterial({ color: 0x4b9350, roughness: 0.95 })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -0.06;
    grass.receiveShadow = true;
    this.group.add(grass);

    // Neighborhood paved sidewalk base (up to coast at z=298)
    const sidewalkTex = this.createSidewalkTexture();
    const plaza = new THREE.Mesh(
      new THREE.PlaneGeometry(750, 675),
      new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.88 })
    );
    plaza.rotation.x = -Math.PI / 2;
    plaza.position.set(0, 0, -40);
    plaza.receiveShadow = true;
    this.group.add(plaza);

    // Expanded 800x800 Road Grid
    const roadCoordsX = [-240, -120, 0, 120, 240];
    const roadCoordsZ = [-240, -120, 0, 120, 240];
    const roadWidth = 16;
    const roadLenX = 740;
    const roadLenZ = 660;

    const texH = this.createAsphaltTexture(true);
    texH.repeat.set(42, 1);
    const matH = new THREE.MeshStandardMaterial({ map: texH, roughness: 0.82 });

    const texV = this.createAsphaltTexture(false);
    texV.repeat.set(1, 38);
    const matV = new THREE.MeshStandardMaterial({ map: texV, roughness: 0.82 });

    const curbMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75 });

    for (const rz of roadCoordsZ) {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(roadLenX, roadWidth), matH);
      road.rotation.x = -Math.PI / 2;
      road.position.set(0, 0.02, rz);
      road.receiveShadow = true;
      this.group.add(road);
      this.roads.push({ x: 0, z: rz, width: roadLenX, depth: roadWidth });

      // Road curbs (bordür taşları)
      [-roadWidth / 2 - 0.35, roadWidth / 2 + 0.35].forEach((cz) => {
        const curb = new THREE.Mesh(new THREE.BoxGeometry(roadLenX, 0.16, 0.5), curbMat);
        curb.position.set(0, 0.08, rz + cz);
        curb.receiveShadow = true;
        this.group.add(curb);
      });
    }

    for (const rx of roadCoordsX) {
      const road = new THREE.Mesh(new THREE.PlaneGeometry(roadWidth, roadLenZ), matV);
      road.rotation.x = -Math.PI / 2;
      road.position.set(rx, 0.025, -40);
      road.receiveShadow = true;
      this.group.add(road);
      this.roads.push({ x: rx, z: -40, width: roadWidth, depth: roadLenZ });
    }

    // Intersection patches & crosswalks
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const patchMat = new THREE.MeshStandardMaterial({ color: 0x292d36, roughness: 0.82 });
    for (const ix of roadCoordsX) {
      for (const iz of roadCoordsZ) {
        const patch = new THREE.Mesh(new THREE.PlaneGeometry(roadWidth, roadWidth), patchMat);
        patch.rotation.x = -Math.PI / 2;
        patch.position.set(ix, 0.03, iz);
        patch.receiveShadow = true;
        this.group.add(patch);

        for (let s = -5; s <= 5; s += 2.2) {
          const z1 = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.2), stripeMat);
          z1.rotation.x = -Math.PI / 2;
          z1.position.set(ix + s, 0.035, iz - 9.8);
          this.group.add(z1);

          const z2 = z1.clone();
          z2.position.set(ix + s, 0.035, iz + 9.8);
          this.group.add(z2);
        }
      }
    }
  }

  private buildCoastAndSea(): void {
    // Sandy beach strip along South edge (z = 298..322)
    const sand = new THREE.Mesh(
      new THREE.PlaneGeometry(880, 28),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.92 })
    );
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(0, -0.02, 312);
    sand.receiveShadow = true;
    this.group.add(sand);

    // Coastal promenade walkway
    const promo = new THREE.Mesh(
      new THREE.BoxGeometry(740, 0.18, 10),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 })
    );
    promo.position.set(0, 0.09, 294);
    promo.receiveShadow = true;
    this.group.add(promo);

    // Shimmering Sea Surface
    const seaGeo = new THREE.PlaneGeometry(920, 180, 24, 12);
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 0.18,
      roughness: 0.16,
      metalness: 0.35,
      transparent: true,
      opacity: 0.92,
    });
    this.seaMesh = new THREE.Mesh(seaGeo, seaMat);
    this.seaMesh.rotation.x = -Math.PI / 2;
    this.seaMesh.position.set(0, -0.15, 405);
    this.group.add(this.seaMesh);

    // Palm trees along coastal promenade
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const palmMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 });
    for (let px = -320; px <= 320; px += 40) {
      if (Math.abs(px % 120) < 14) continue;
      const palm = new THREE.Group();
      palm.position.set(px, 0, 296);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.38, 6.2, 8), trunkMat);
      trunk.position.y = 3.1;
      trunk.rotation.z = 0.08;
      trunk.castShadow = true;
      palm.add(trunk);

      for (let f = 0; f < 6; f++) {
        const frond = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.8, 5), palmMat);
        frond.position.set(0.2, 6.1, 0);
        frond.rotation.z = 1.15;
        frond.rotation.y = (f * Math.PI) / 3;
        frond.castShadow = true;
        palm.add(frond);
      }
      this.group.add(palm);
      this.addCollider(px, 296, 1.2, 1.2);
    }
  }

  private buildKopernikPizzaShop(): void {
    const shopGroup = new THREE.Group();
    const x = this.shopPosition.x;
    const z = this.shopPosition.z;
    const w = 18;
    const d = 16;
    const h = 7.2;

    shopGroup.position.set(x, 0, z);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4e1c1, roughness: 0.75 });
    const innerWallMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 });

    // Checkered black-and-white interior floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.6, d - 0.6),
      new THREE.MeshStandardMaterial({ map: this.createCheckerFloorTexture(), roughness: 0.6 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.04;
    floor.receiveShadow = true;
    shopGroup.add(floor);

    // Back wall, Left wall, Right wall (hollow interior!)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.5), wallMat);
    backWall.position.set(0, h / 2, -d / 2 + 0.25);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    shopGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, d), wallMat);
    leftWall.position.set(-w / 2 + 0.25, h / 2, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    shopGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, h, d), wallMat);
    rightWall.position.set(w / 2 - 0.25, h / 2, 0);
    rightWall.castShadow = true;
    rightWall.receiveShadow = true;
    shopGroup.add(rightWall);

    // Roof + Orange trim
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.8, 1.1, d + 0.8),
      new THREE.MeshStandardMaterial({ color: 0xd9480f, roughness: 0.65 })
    );
    roof.position.y = h + 0.55;
    roof.castShadow = true;
    shopGroup.add(roof);

    // Transparent Glass Storefront + Open Entrance Door
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.3,
      roughness: 0.1,
      metalness: 0.15,
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });

    // Left & Right glass windows leaving 4.4m open doorway in center
    [-5.6, 5.6].forEach((gx) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(6.2, 4.2, 0.12), glassMat);
      pane.position.set(gx, 2.2, d / 2 - 0.15);
      shopGroup.add(pane);

      const mullion = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.18, 0.2), frameMat);
      mullion.position.set(gx, 4.35, d / 2 - 0.15);
      shopGroup.add(mullion);
    });

    // Open glass door leaf swung inward
    const openDoor = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.6, 0.12), glassMat);
    openDoor.position.set(-1.3, 1.85, d / 2 - 1.2);
    openDoor.rotation.y = Math.PI * 0.42;
    shopGroup.add(openDoor);

    // Glowing KOPERNIK PIZZA Sign & Awning
    this.shopSignMat = new THREE.MeshStandardMaterial({
      map: this.createKopernikSignTexture(),
      emissive: new THREE.Color(0xff6b1a),
      emissiveIntensity: 0.5,
      roughness: 0.4,
    });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(13.5, 2.8, 0.5), this.shopSignMat);
    sign.position.set(0, 6.0, d / 2 + 0.35);
    shopGroup.add(sign);

    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.45, 3.4),
      new THREE.MeshStandardMaterial({ color: 0xf76707, roughness: 0.6 })
    );
    awning.position.set(0, 4.1, d / 2 + 1.5);
    awning.rotation.x = 0.24;
    awning.castShadow = true;
    shopGroup.add(awning);

    // Interior: Marble/Wood Order Counter
    const counterBase = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 1.15, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 })
    );
    counterBase.position.set(-1.5, 0.58, -1.2);
    counterBase.castShadow = true;
    shopGroup.add(counterBase);

    const counterTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 0.14, 1.7),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 })
    );
    counterTop.position.set(-1.5, 1.22, -1.2);
    shopGroup.add(counterTop);

    // Cash register on counter
    const register = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.48, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    register.position.set(1.6, 1.52, -1.2);
    shopGroup.add(register);

    // Stacked Kopernik Pizza Boxes on counter
    const logoTex = CityBuilder.createKopernikLogoTexture();
    const pizzaBoxMat = new THREE.MeshStandardMaterial({ map: logoTex, roughness: 0.5 });
    for (let b = 0; b < 4; b++) {
      const pBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.95), pizzaBoxMat);
      pBox.position.set(-3.8, 1.38 + b * 0.16, -1.2);
      pBox.rotation.y = (b % 2) * 0.12;
      shopGroup.add(pBox);
    }

    // Back Wall: Domed Stone Pizza Oven + Warm Orange PointLight
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.85 });
    const ovenBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.4, 3.2), stoneMat);
    ovenBase.position.set(-4.5, 0.7, -d / 2 + 2.0);
    shopGroup.add(ovenBase);

    const ovenDome = new THREE.Mesh(
      new THREE.SphereGeometry(1.85, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      stoneMat
    );
    ovenDome.position.set(-4.5, 1.35, -d / 2 + 2.0);
    shopGroup.add(ovenDome);

    const ovenMouth = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.9, 0.4),
      new THREE.MeshStandardMaterial({ color: 0xff5400, emissive: 0xff4500, emissiveIntensity: 1.6 })
    );
    ovenMouth.position.set(-4.5, 1.75, -d / 2 + 3.45);
    shopGroup.add(ovenMouth);

    this.ovenLight = new THREE.PointLight(0xff7b00, 12, 18, 1.5);
    this.ovenLight.position.set(-4.5, 2.2, -d / 2 + 4.0);
    shopGroup.add(this.ovenLight);

    // Wooden Pizza Peel (Fırın Küreği)
    const peelStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 2.8, 8),
      new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.8 })
    );
    peelStick.position.set(-1.8, 1.4, -d / 2 + 1.0);
    peelStick.rotation.z = -0.15;
    shopGroup.add(peelStick);

    // Menu Board on Back Wall
    const menuBoard = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 2.6, 0.14),
      new THREE.MeshStandardMaterial({ map: this.createMenuBoardTexture(), roughness: 0.5 })
    );
    menuBoard.position.set(2.5, 4.0, -d / 2 + 0.62);
    shopGroup.add(menuBoard);

    // Interior ceiling ambient bounce
    const interiorFill = new THREE.PointLight(0xfef3c7, 6, 20, 1.6);
    interiorFill.position.set(0, 5.5, 0);
    shopGroup.add(interiorFill);

    // Pizza Chef NPC behind counter
    const chef = this.createPizzaChefNPC();
    chef.position.set(-0.8, 0.05, -2.9);
    shopGroup.add(chef);

    // Add interior warm plaster color to inner back wall
    const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(w - 1, h - 0.5), innerWallMat);
    innerBack.position.set(0, h / 2, -d / 2 + 0.52);
    shopGroup.add(innerBack);

    this.group.add(shopGroup);

    // Hollow colliders so player can walk inside through the open front door!
    this.addCollider(x, z - d / 2 + 0.3, w, 0.7); // Back wall
    this.addCollider(x - w / 2 + 0.3, z, 0.7, d); // Left wall
    this.addCollider(x + w / 2 - 0.3, z, 0.7, d); // Right wall
    this.addCollider(x - 5.6, z + d / 2 - 0.2, 6.2, 0.6); // Front left glass
    this.addCollider(x + 5.6, z + d / 2 - 0.2, 6.2, 0.6); // Front right glass
    this.addCollider(x - 1.5, z - 1.2, 8.6, 1.6); // Counter

    this.buildings.push({
      x,
      z,
      width: w,
      depth: d,
      height: h,
      color: '#ff6b1a',
      isShop: true,
      name: 'Kopernik Pizza',
    });
  }

  private createPizzaChefNPC(): THREE.Group {
    const npc = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe8b48a, roughness: 0.75 });
    const apronMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.75 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.95, 0.48), shirtMat);
    body.position.y = 1.15;
    npc.add(body);

    const apron = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.85, 0.08), apronMat);
    apron.position.set(0, 1.05, 0.26);
    npc.add(apron);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.44), skinMat);
    head.position.y = 1.88;
    npc.add(head);

    const mustache = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.07, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x1e1b18 })
    );
    mustache.position.set(0, 1.8, 0.24);
    npc.add(mustache);

    // Chef Hat
    const hatBase = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.18, 12), apronMat);
    hatBase.position.y = 2.2;
    const hatTop = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), apronMat);
    hatTop.position.y = 2.36;
    npc.add(hatBase, hatTop);

    return npc;
  }

  private buildCentralParkPlaza(): void {
    // Small park with fountain, benches, trash bins & bus stop in (+28, -28)
    const px = 28;
    const pz = -28;
    const park = new THREE.Group();
    park.position.set(px, 0, pz);

    const grass = new THREE.Mesh(
      new THREE.BoxGeometry(24, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 })
    );
    grass.position.y = 0.06;
    grass.receiveShadow = true;
    park.add(grass);

    // Fountain Pool
    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.4, 0.65, 20),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 })
    );
    rim.position.y = 0.35;
    rim.castShadow = true;
    park.add(rim);

    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(3.6, 3.6, 0.68, 20),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15, metalness: 0.2 })
    );
    water.position.y = 0.36;
    park.add(water);

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.7, 2.2, 12),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.6 })
    );
    pillar.position.y = 1.2;
    park.add(pillar);
    this.addCollider(px, pz, 8.6, 8.6);

    // Wooden Benches
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });
    [
      [-7, 0, Math.PI / 2],
      [7, 0, -Math.PI / 2],
      [0, 7, 0],
    ].forEach(([bx, bz, rot]) => {
      const bench = new THREE.Group();
      bench.position.set(bx, 0.12, bz);
      bench.rotation.y = rot;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 0.7), woodMat);
      seat.position.y = 0.45;
      const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 0.12), woodMat);
      back.position.set(0, 0.78, -0.3);
      bench.add(seat, back);
      park.add(bench);
    });

    // Trash Bins
    const binMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 });
    [
      [-9, 9],
      [9, 9],
    ].forEach(([tx, tz]) => {
      const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.9, 10), binMat);
      bin.position.set(tx, 0.55, tz);
      park.add(bin);
    });

    // Bus Stop near main avenue
    const stop = new THREE.Group();
    stop.position.set(0, 0, 14);
    const shelterBack = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 2.4, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
    );
    shelterBack.position.y = 1.2;
    const shelterRoof = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.18, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    shelterRoof.position.set(0, 2.45, 0.7);
    const stopSign = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 2.8, 8),
      new THREE.MeshStandardMaterial({ color: 0xfacc15 })
    );
    stopSign.position.set(2.6, 1.4, 0.5);
    stop.add(shelterBack, shelterRoof, stopSign);
    park.add(stop);

    this.group.add(park);
  }

  private buildNeighborhoodBuildings(): void {
    const palettes = [
      '#f3e5ab',
      '#efe2c8',
      '#c85a32',
      '#b84a27',
      '#d46a43',
      '#cbd5e1',
      '#fed7aa',
      '#bae6fd',
    ];

    const specs: Array<{
      x: number;
      z: number;
      w: number;
      d: number;
      floors: number;
      pitched: boolean;
      name?: string;
      district?: string;
      deliveryOffset?: [number, number];
    }> = [
      // Central & Inner Blocks
      { x: -65, z: -26, w: 18, d: 16, floors: 5, pitched: true, name: 'Kiremit Apartmanı No:4', district: 'Kopernik Meydanı', deliveryOffset: [0, 11] },
      { x: -45, z: -68, w: 22, d: 14, floors: 4, pitched: false, name: 'Menekşe Sitesi', district: 'Kopernik Meydanı', deliveryOffset: [0, -10] },
      { x: 65, z: -28, w: 18, d: 18, floors: 7, pitched: false, name: 'Papatya Plaza', district: 'Doğu Çarşısı', deliveryOffset: [0, 12] },
      { x: 68, z: -68, w: 16, d: 14, floors: 3, pitched: true, name: 'Bakkal Hüseyin Üstü', district: 'Doğu Çarşısı', deliveryOffset: [0, 10] },
      { x: -32, z: 32, w: 18, d: 16, floors: 5, pitched: true, name: 'Lalezar Konağı', district: 'Güney Sokak', deliveryOffset: [0, -11] },
      { x: -72, z: 34, w: 16, d: 16, floors: 4, pitched: false },
      { x: -46, z: 72, w: 22, d: 14, floors: 6, pitched: false, name: 'Yıldız Öğrenci Yurdu', district: 'Güney Sokak', deliveryOffset: [0, 10] },
      { x: 32, z: 32, w: 18, d: 16, floors: 4, pitched: true, name: 'Güneş Apartmanı', district: 'Çarşı İçi', deliveryOffset: [0, -11] },
      { x: 72, z: 34, w: 18, d: 18, floors: 8, pitched: false, name: 'Çamlık Rezidans', district: 'Çarşı İçi', deliveryOffset: [-12, 0] },

      // North High-Rise & Outer Blocks
      { x: -175, z: -60, w: 22, d: 18, floors: 7, pitched: false, name: 'Batı Park Kuleleri', district: 'Batı Mahallesi', deliveryOffset: [14, 0] },
      { x: -175, z: 60, w: 20, d: 18, floors: 5, pitched: true, name: 'Zümrüt Apartmanı', district: 'Batı Mahallesi', deliveryOffset: [13, 0] },
      { x: 175, z: -60, w: 22, d: 20, floors: 8, pitched: false, name: 'Doğu Yıldızı Kule', district: 'Doğu Çarşısı', deliveryOffset: [-14, 0] },
      { x: 175, z: 60, w: 18, d: 16, floors: 5, pitched: true },
      { x: -60, z: -175, w: 24, d: 18, floors: 6, pitched: false, name: 'Kuzey Panorama Apt.', district: 'Kuzey Gökdelenler', deliveryOffset: [0, 12] },
      { x: 60, z: -175, w: 22, d: 18, floors: 9, pitched: false, name: 'Kopernik Gökdelen', district: 'Kuzey Gökdelenler', deliveryOffset: [0, 12] },
      { x: -175, z: -175, w: 20, d: 18, floors: 5, pitched: true },
      { x: 175, z: -175, w: 20, d: 18, floors: 6, pitched: false },
      { x: -290, z: -60, w: 18, d: 18, floors: 4, pitched: true },
      { x: 290, z: -60, w: 18, d: 18, floors: 5, pitched: false },

      // Sea-view Coastal Delivery Houses (z = 266)
      { x: -180, z: 268, w: 20, d: 14, floors: 3, pitched: true, name: 'Martı Sahil Evleri', district: 'Sahil Şeridi', deliveryOffset: [0, 10] },
      { x: -60, z: 268, w: 22, d: 14, floors: 4, pitched: false, name: 'Yakamoz Villa', district: 'Sahil Şeridi', deliveryOffset: [0, 10] },
      { x: 60, z: 268, w: 20, d: 14, floors: 3, pitched: true, name: 'Deniz Yıldızı Kafe', district: 'Sahil Şeridi', deliveryOffset: [0, 10] },
      { x: 180, z: 268, w: 22, d: 14, floors: 4, pitched: false, name: 'Sahil Konakları', district: 'Sahil Şeridi', deliveryOffset: [0, 10] },
    ];

    const balconyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });
    const acMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 });
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });

    specs.forEach((b, idx) => {
      const baseColor = palettes[idx % palettes.length];
      const height = b.floors * 3.5 + 1.8;
      const winColor = idx % 3 === 0 ? '#fde68a' : '#7dd3fc';
      const facadeTex = this.createBuildingFacadeTexture(baseColor, winColor, b.floors, 3);

      const bGroup = new THREE.Group();
      bGroup.position.set(b.x, 0, b.z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(b.w, height, b.d),
        new THREE.MeshStandardMaterial({ map: facadeTex, roughness: 0.8 })
      );
      body.position.y = height / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      bGroup.add(body);

      // Entrance door & canopy
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 0.2), doorMat);
      door.position.set(0, 1.4, b.d / 2 + 0.08);
      bGroup.add(door);

      // Balconies & AC units
      for (let f = 1; f < b.floors; f++) {
        const ledge = new THREE.Mesh(new THREE.BoxGeometry(b.w * 0.46, 0.35, 1.2), balconyMat);
        ledge.position.set(0, f * 3.5 + 0.4, b.d / 2 + 0.55);
        ledge.castShadow = true;
        bGroup.add(ledge);

        if (f % 2 === 1) {
          const ac = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 0.45), acMat);
          ac.position.set(b.w * 0.32, f * 3.5 + 1.4, b.d / 2 + 0.22);
          bGroup.add(ac);
        }
      }

      if (b.pitched) {
        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(Math.max(b.w, b.d) * 0.72, 3.4, 4),
          new THREE.MeshStandardMaterial({ color: 0x9b2c1a, roughness: 0.75 })
        );
        roof.rotation.y = Math.PI / 4;
        roof.position.y = height + 1.7;
        roof.castShadow = true;
        bGroup.add(roof);
      } else {
        const roof = new THREE.Mesh(
          new THREE.BoxGeometry(b.w + 0.5, 0.8, b.d + 0.5),
          new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 })
        );
        roof.position.y = height + 0.4;
        bGroup.add(roof);
      }

      this.group.add(bGroup);
      this.addCollider(b.x, b.z, b.w, b.d);
      this.buildings.push({
        x: b.x,
        z: b.z,
        width: b.w,
        depth: b.d,
        height,
        color: baseColor,
        name: b.name,
      });

      if (b.name && b.deliveryOffset) {
        this.deliverySpots.push({
          id: `spot-${idx}`,
          buildingName: b.name,
          district: b.district ?? 'Kopernik Mahallesi',
          x: b.x + b.deliveryOffset[0],
          z: b.z + b.deliveryOffset[1],
        });
      }
    });
  }

  private buildNatureAndHills(): void {
    const hillMat = new THREE.MeshStandardMaterial({ color: 0x3b8744, roughness: 0.95 });
    const hills: Array<[number, number, number, number]> = [
      [-410, -240, 65, 36],
      [-420, 0, 72, 42],
      [-410, 200, 60, 32],
      [410, -220, 68, 38],
      [420, 20, 74, 44],
      [410, 210, 58, 30],
      [-180, -415, 76, 40],
      [180, -415, 72, 38],
    ];
    for (const [hx, hz, radius, height] of hills) {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 10), hillMat);
      hill.position.set(hx, height / 2 - 1, hz);
      hill.receiveShadow = true;
      this.group.add(hill);
    }

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
    const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.85 });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x40916c, roughness: 0.85 });

    const treeCoords: Array<[number, number]> = [
      [-95, -95],
      [95, -95],
      [-95, 95],
      [95, 95],
      [-205, -95],
      [205, -95],
      [-205, 95],
      [205, 95],
      [-95, -205],
      [95, -205],
      [-95, 205],
      [95, 205],
      [-285, -180],
      [285, -180],
      [-285, 180],
      [285, 180],
    ];

    for (const [tx, tz] of treeCoords) {
      const tree = new THREE.Group();
      tree.position.set(tx, 0, tz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.52, 2.5, 7), trunkMat);
      trunk.position.y = 1.25;
      trunk.castShadow = true;
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3.6, 8), leafMat1);
      c1.position.y = 3.5;
      c1.castShadow = true;
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.8, 8), leafMat2);
      c2.position.y = 5.1;
      c2.castShadow = true;
      tree.add(trunk, c1, c2);
      this.group.add(tree);
      this.addCollider(tx, tz, 1.4, 1.4);
    }
  }

  private buildStreetPolishAndLamps(): void {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.5 });
    const bollardMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 });
    const tlBoxMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const tlRedMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.8 });
    const tlGreenMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 0.9 });

    const poleGeo = new THREE.CylinderGeometry(0.14, 0.2, 5.8, 8);
    const armGeo = new THREE.BoxGeometry(1.4, 0.14, 0.14);
    const bulbGeo = new THREE.SphereGeometry(0.28, 8, 8);
    const tlPostGeo = new THREE.CylinderGeometry(0.12, 0.15, 4.6, 8);
    const tlBoxGeo = new THREE.BoxGeometry(0.55, 1.4, 0.45);
    const tlBulbGeo = new THREE.SphereGeometry(0.14, 8, 8);
    const bollardGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.85, 8);

    // Street lamps along main cross-avenues
    for (let pos = -200; pos <= 200; pos += 50) {
      if (Math.abs(pos % 120) < 16) continue;
      [
        [pos, -10, 0],
        [pos, 10, Math.PI],
        [-10, pos, Math.PI / 2],
        [10, pos, -Math.PI / 2],
      ].forEach(([lx, lz, rot]) => {
        const lamp = new THREE.Group();
        lamp.position.set(lx, 0, lz);
        lamp.rotation.y = rot;

        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.y = 2.9;
        pole.castShadow = true;
        const arm = new THREE.Mesh(armGeo, poleMat);
        arm.position.set(0.6, 5.7, 0);

        const bulb = new THREE.Mesh(bulbGeo, this.streetLampBulbMat);
        bulb.position.set(1.2, 5.5, 0);

        this.streetLampPositions.push({
          x: lx + Math.cos(rot) * 1.2,
          z: lz - Math.sin(rot) * 1.2,
        });

        lamp.add(pole, arm, bulb);
        this.group.add(lamp);
      });
    }

    // Traffic lights & sidewalk bollards at major intersections
    const intersections = [-120, 0, 120];
    for (const ix of intersections) {
      for (const iz of intersections) {
        const tl = new THREE.Group();
        tl.position.set(ix + 9.5, 0, iz + 9.5);
        const post = new THREE.Mesh(tlPostGeo, poleMat);
        post.position.y = 2.3;
        const box = new THREE.Mesh(tlBoxGeo, tlBoxMat);
        box.position.y = 4.2;
        const red = new THREE.Mesh(tlBulbGeo, tlRedMat);
        red.position.set(0, 4.55, 0.22);
        const green = new THREE.Mesh(tlBulbGeo, tlGreenMat);
        green.position.set(0, 3.85, 0.22);
        tl.add(post, box, red, green);
        this.group.add(tl);

        // Sidewalk bollards
        [
          [ix - 9.5, iz - 9.5],
          [ix + 9.5, iz - 9.5],
          [ix - 9.5, iz + 9.5],
        ].forEach(([bx, bz]) => {
          const bol = new THREE.Mesh(bollardGeo, bollardMat);
          bol.position.set(bx, 0.42, bz);
          this.group.add(bol);
        });
      }
    }
  }

  public createDetailedVehicle(
    type: VehicleType,
    customColor?: number
  ): { group: THREE.Group; wheels: THREE.Object3D[] } {
    const car = new THREE.Group();
    const wheels: THREE.Object3D[] = [];

    const bodyColor =
      type === 'taxi'
        ? 0xfacc15
        : type === 'van'
          ? (customColor ?? 0xf8fafc)
          : (customColor ?? 0x2563eb);

    const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.38, metalness: 0.12 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.15, metalness: 0.3 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.2 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });

    const length = type === 'van' ? 5.0 : 4.4;
    const width = type === 'van' ? 2.25 : 2.1;

    // Beveled lower chassis
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(width, 0.78, length), bodyMat);
    chassis.position.y = 0.68;
    chassis.castShadow = true;
    car.add(chassis);

    // Front & Rear Bumpers
    const fBumper = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.24, 0.22), trimMat);
    fBumper.position.set(0, 0.42, length / 2 + 0.04);
    const rBumper = fBumper.clone();
    rBumper.position.set(0, 0.42, -length / 2 - 0.04);
    car.add(fBumper, rBumper);

    // Front Grille
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.32, 0.08), trimMat);
    grille.position.set(0, 0.66, length / 2 + 0.02);
    car.add(grille);

    // Yellow Headlights & Red Taillights
    const headMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfde047,
      emissiveIntensity: 0.7,
    });
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.7,
    });
    [-0.74, 0.74].forEach((lx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.08), headMat);
      hl.position.set(lx, 0.72, length / 2 + 0.02);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.08), tailMat);
      tl.position.set(lx, 0.72, -length / 2 - 0.02);
      car.add(hl, tl);
    });

    // Cabin / Cargo Box
    if (type === 'van') {
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(width - 0.06, 1.15, 4.4), bodyMat);
      cargo.position.set(0, 1.6, -0.2);
      cargo.castShadow = true;
      car.add(cargo);

      const frontGlass = new THREE.Mesh(new THREE.BoxGeometry(width - 0.28, 0.7, 0.1), glassMat);
      frontGlass.position.set(0, 1.55, 2.02);
      frontGlass.rotation.x = -0.15;
      car.add(frontGlass);
    } else {
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(width - 0.26, 0.72, 2.35), bodyMat);
      cabin.position.set(0, 1.4, -0.15);
      cabin.castShadow = true;
      car.add(cabin);

      // Front & rear sloped windshields
      const fGlass = new THREE.Mesh(new THREE.BoxGeometry(width - 0.36, 0.56, 0.1), glassMat);
      fGlass.position.set(0, 1.38, 1.05);
      fGlass.rotation.x = -0.35;
      const rGlass = new THREE.Mesh(new THREE.BoxGeometry(width - 0.36, 0.56, 0.1), glassMat);
      rGlass.position.set(0, 1.38, -1.35);
      rGlass.rotation.x = 0.35;
      // Side door windows
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(width - 0.2, 0.48, 1.85), glassMat);
      sideGlass.position.set(0, 1.38, -0.15);
      car.add(fGlass, rGlass, sideGlass);

      if (type === 'taxi') {
        const taxiSign = new THREE.Mesh(
          new THREE.BoxGeometry(0.75, 0.24, 0.36),
          new THREE.MeshStandardMaterial({
            color: 0xfef9c3,
            emissive: 0xfacc15,
            emissiveIntensity: 0.9,
          })
        );
        taxiSign.position.set(0, 1.88, -0.1);
        car.add(taxiSign);
      }
    }

    // Side mirrors
    [-width / 2 - 0.12, width / 2 + 0.12].forEach((mx) => {
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), trimMat);
      mir.position.set(mx, 1.12, 0.95);
      car.add(mir);
    });

    // Wheels with metallic rims
    const tireGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 14);
    tireGeo.rotateZ(Math.PI / 2);
    const rimGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.32, 10);
    rimGeo.rotateZ(Math.PI / 2);

    const zOff = length * 0.32;
    [
      [-width / 2, 0.4, zOff],
      [width / 2, 0.4, zOff],
      [-width / 2, 0.4, -zOff],
      [width / 2, 0.4, -zOff],
    ].forEach(([wx, wy, wz]) => {
      const wGroup = new THREE.Group();
      wGroup.position.set(wx, wy, wz);
      wGroup.add(new THREE.Mesh(tireGeo, tireMat), new THREE.Mesh(rimGeo, rimMat));
      car.add(wGroup);
      wheels.push(wGroup);
    });

    return { group: car, wheels };
  }

  private buildParkedVehicles(): void {
    const parked: Array<[number, number, number, VehicleType, number?]> = [
      [-35, -10, Math.PI / 2, 'taxi'],
      [45, -10, -Math.PI / 2, 'sedan', 0x3b82f6],
      [-10, 46, 0, 'van', 0xf8fafc],
      [130, -45, 0, 'sedan', 0xbe123c],
      [-130, 52, Math.PI, 'taxi'],
      [55, 250, Math.PI / 2, 'sedan', 0x10b981],
    ];

    for (const [cx, cz, rot, type, color] of parked) {
      const { group } = this.createDetailedVehicle(type, color);
      group.position.set(cx, 0, cz);
      group.rotation.y = rot;
      this.group.add(group);
      const isRotated = Math.abs(Math.sin(rot)) > 0.5;
      this.addCollider(cx, cz, isRotated ? 4.8 : 2.2, isRotated ? 2.2 : 4.8);
    }
  }

  private buildTrafficVehicles(): void {
    const defs: Array<{
      type: VehicleType;
      color?: number;
      axis: 'x' | 'z';
      dir: 1 | -1;
      laneCoord: number;
      startPos: number;
      speed: number;
    }> = [
      { type: 'taxi', axis: 'x', dir: 1, laneCoord: 3.8, startPos: -180, speed: 12 },
      { type: 'sedan', color: 0x1d4ed8, axis: 'x', dir: -1, laneCoord: -3.8, startPos: 190, speed: 14 },
      { type: 'van', color: 0xf1f5f9, axis: 'z', dir: 1, laneCoord: -123.8, startPos: -220, speed: 10 },
      { type: 'taxi', axis: 'z', dir: -1, laneCoord: 123.8, startPos: 200, speed: 13 },
      { type: 'sedan', color: 0x059669, axis: 'x', dir: 1, laneCoord: 123.8, startPos: -260, speed: 12.5 },
    ];

    for (const d of defs) {
      const { group, wheels } = this.createDetailedVehicle(d.type, d.color);
      if (d.axis === 'x') {
        group.position.set(d.startPos, 0, d.laneCoord);
        group.rotation.y = d.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        group.position.set(d.laneCoord, 0, d.startPos);
        group.rotation.y = d.dir === 1 ? 0 : Math.PI;
      }
      this.group.add(group);
      this.trafficVehicles.push({
        group,
        wheels,
        axis: d.axis,
        dir: d.dir,
        laneCoord: d.laneCoord,
        posCoord: d.startPos,
        minBound: -320,
        maxBound: 260,
        baseSpeed: d.speed,
        currentSpeed: d.speed,
      });
    }
  }

  private buildPickupRing(): void {
    this.pickupRingGroup.position.copy(this.pickupPosition);
    const ringGeo = new THREE.RingGeometry(2.2, 2.8, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
    });
    this.pickupRingMesh = new THREE.Mesh(ringGeo, ringMat);
    this.pickupRingMesh.position.y = 0.08;
    this.pickupRingGroup.add(this.pickupRingMesh);

    const glow = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.4, 2.8, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    glow.position.y = 1.4;
    this.pickupRingGroup.add(glow);
    this.group.add(this.pickupRingGroup);
  }

  private buildEatRing(): void {
    this.eatRingGroup.position.copy(this.eatPosition);
    const outerGeo = new THREE.RingGeometry(1.1, 1.45, 28);
    outerGeo.rotateX(-Math.PI / 2);
    this.eatRingMesh = new THREE.Mesh(
      outerGeo,
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      })
    );
    this.eatRingMesh.position.y = 0.08;
    this.eatRingGroup.add(this.eatRingMesh);

    const innerGeo = new THREE.RingGeometry(0.65, 0.95, 24);
    innerGeo.rotateX(-Math.PI / 2);
    const inner = new THREE.Mesh(
      innerGeo,
      new THREE.MeshBasicMaterial({
        color: 0xff7b00,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    inner.position.y = 0.09;
    this.eatRingGroup.add(inner);

    this.group.add(this.eatRingGroup);
  }

  private buildDenseInfillAndParks(): void {
    // 1. Ground-floor local shop buildings (Market, Berber, Fırın, Kıraathane)
    const shopDefs: Array<{ x: number; z: number; label: string; color: number; accent: number }> = [
      { x: -95, z: -26, label: 'MARKET', color: 0xfef3c7, accent: 0x16a34a },
      { x: 95, z: -26, label: 'BERBER', color: 0xe2e8f0, accent: 0x2563eb },
      { x: -95, z: 32, label: 'FIRIN', color: 0xfde68a, accent: 0xd97706 },
      { x: -165, z: 24, label: 'BÜFE', color: 0xdbeafe, accent: 0xea580c },
    ];

    for (const s of shopDefs) {
      const g = new THREE.Group();
      g.position.set(s.x, 0, s.z);
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(14, 7.5, 12),
        new THREE.MeshStandardMaterial({ color: s.color, roughness: 0.8 })
      );
      body.position.y = 3.75;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(12, 0.4, 2.4),
        new THREE.MeshStandardMaterial({ color: s.accent, roughness: 0.6 })
      );
      awning.position.set(0, 3.2, 6.9);
      awning.rotation.x = 0.2;
      g.add(awning);

      // Shop sign texture
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 64;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 256, 64);
      ctx.fillStyle = '#facc15';
      ctx.font = '900 28px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(s.label, 128, 42);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sign = new THREE.Mesh(
        new THREE.BoxGeometry(8, 1.6, 0.3),
        new THREE.MeshStandardMaterial({ map: tex })
      );
      sign.position.set(0, 4.6, 6.15);
      g.add(sign);

      this.group.add(g);
      this.addCollider(s.x, s.z, 14, 12);
      this.buildings.push({
        x: s.x,
        z: s.z,
        width: 14,
        depth: 12,
        height: 7.5,
        color: '#94a3b8',
        name: s.label,
      });
    }

    // 2. Additional neighborhood parks & leafy trees filling open squares
    const parkCenters: Array<[number, number]> = [
      [-175, 175],
      [175, 175],
      [-60, 175],
      [60, 175],
      [-290, 60],
      [290, 60],
    ];
    const lawnMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
    const benchMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });

    for (const [px, pz] of parkCenters) {
      const p = new THREE.Group();
      p.position.set(px, 0, pz);
      const lawn = new THREE.Mesh(new THREE.BoxGeometry(36, 0.1, 36), lawnMat);
      lawn.position.y = 0.05;
      lawn.receiveShadow = true;
      p.add(lawn);

      // Leafy trees in park corners
      [
        [-12, -12],
        [12, -12],
        [-12, 12],
        [12, 12],
      ].forEach(([tx, tz]) => {
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 2.6, 7), trunkMat);
        tr.position.set(tx, 1.3, tz);
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 0), leafMat);
        crown.position.set(tx, 3.6, tz);
        crown.castShadow = true;
        p.add(tr, crown);
      });

      const bench = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.5, 0.8), benchMat);
      bench.position.set(0, 0.35, 0);
      p.add(bench);

      this.group.add(p);
    }

    // 3. Garden walls around select residential blocks
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.85 });
    [
      [-45, -80, 32, 0.8],
      [65, -42, 28, 0.8],
      [-46, 86, 30, 0.8],
    ].forEach(([wx, wz, wl, wd]) => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(wl, 1.4, wd), wallMat);
      w.position.set(wx, 0.7, wz);
      w.castShadow = true;
      this.group.add(w);
      this.addCollider(wx, wz, wl, wd);
    });
  }

  private isAreaFree(cx: number, cz: number, halfW: number, halfD: number): boolean {
    const roadCenters = [-240, -120, 0, 120, 240];
    for (const r of roadCenters) {
      if (Math.abs(cx - r) < halfW + 12) return false;
      if (Math.abs(cz - r) < halfD + 12) return false;
    }
    if (cz + halfD > 250 || cz - halfD < -330 || Math.abs(cx) + halfW > 345) return false;
    if (Math.abs(cx) < 56 && cz < -240) return false; // Külliye avenue & plaza

    for (const box of this.colliders) {
      if (
        cx + halfW + 3 > box.minX &&
        cx - halfW - 3 < box.maxX &&
        cz + halfD + 3 > box.minZ &&
        cz - halfD - 3 < box.maxZ
      ) {
        return false;
      }
    }
    return true;
  }

  private buildConstructionSites(): void {
    const sites: Array<[number, number]> = [
      [-175, -175],
      [175, 175],
      [175, -175],
    ];
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 });
    const craneMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.45 });
    const scaffMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.5 });
    const blueFenceMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.7 });
    const orangeFenceMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.7 });
    const brickMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.85 });
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.95 });

    for (const [sx, sz] of sites) {
      const site = new THREE.Group();
      site.position.set(sx, 0, sz);

      // Concrete skeleton (columns + 4 open floor slabs)
      const floors = 4;
      for (let f = 0; f <= floors; f++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(16, 0.45, 14), concreteMat);
        slab.position.y = f * 3.6 + 0.25;
        slab.castShadow = true;
        slab.receiveShadow = true;
        site.add(slab);
      }
      [-7.2, 0, 7.2].forEach((cx) => {
        [-6.2, 6.2].forEach((cz) => {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.7, floors * 3.6, 0.7), concreteMat);
          col.position.set(cx, (floors * 3.6) / 2, cz);
          col.castShadow = true;
          site.add(col);
        });
      });

      // Scaffolding on front facade
      for (let sxOff = -7; sxOff <= 7; sxOff += 3.5) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 14, 6), scaffMat);
        pole.position.set(sxOff, 7, 7.8);
        site.add(pole);
      }
      for (let fy = 3.5; fy <= 11; fy += 3.5) {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(15, 0.14, 1.0), scaffMat);
        plank.position.set(0, fy, 7.6);
        site.add(plank);
      }

      // Blue-orange corrugated perimeter fence
      const fencePosts = [
        [0, 12, 24, 0.25, true],
        [0, -12, 24, 0.25, false],
        [-12, 0, 0.25, 24, true],
        [12, 0, 0.25, 24, false],
      ] as const;
      for (const [fx, fz, fw, fd, isBlue] of fencePosts) {
        const fence = new THREE.Mesh(
          new THREE.BoxGeometry(fw, 1.8, fd),
          isBlue ? blueFenceMat : orangeFenceMat
        );
        fence.position.set(fx, 0.9, fz);
        site.add(fence);
      }

      // Brick pallet & sand pile
      const bricks = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 1.6), brickMat);
      bricks.position.set(-7, 0.6, 9.5);
      const sand = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.5, 8), sandMat);
      sand.position.set(7, 0.75, 9.5);
      site.add(bricks, sand);

      // Yellow Tower Crane (Kule Vinç)
      const mast = new THREE.Mesh(new THREE.BoxGeometry(1.4, 28, 1.4), craneMat);
      mast.position.set(9.5, 14, -7.5);
      mast.castShadow = true;
      const jib = new THREE.Mesh(new THREE.BoxGeometry(22, 1.0, 1.1), craneMat);
      jib.position.set(2.5, 27.5, -7.5);
      jib.castShadow = true;
      const counterWeight = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 1.8), concreteMat);
      counterWeight.position.set(12.2, 27.2, -7.5);
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 9, 6), scaffMat);
      cable.position.set(-5, 22.8, -7.5);
      site.add(mast, jib, counterWeight, cable);

      this.group.add(site);
      this.addCollider(sx, sz, 24, 24);
      this.buildings.push({
        x: sx,
        z: sz,
        width: 24,
        depth: 24,
        height: 15,
        color: '#facc15',
        name: 'İnşaat Alanı',
      });

      if (sx === -175 && sz === -175) {
        this.deliverySpots.push({
          id: 'spot-construction',
          buildingName: 'İnşaat Alanı (Kule Vinç)',
          district: 'Kuzey Batı Şantiye',
          x: sx,
          z: sz + 15,
        });
      }
    }
  }

  private buildAkasyaDuragi(): void {
    const ax = this.akasyaPosition.x;
    const az = this.akasyaPosition.z;
    const durak = new THREE.Group();
    durak.position.set(ax, 0, az);

    // Concrete platform
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.22, 13),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 })
    );
    base.position.y = 0.11;
    base.receiveShadow = true;
    durak.add(base);

    // Blue-white prefab/wooden cabin
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.75 });
    const blueTrimMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.5 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.15, metalness: 0.2 });

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(8.5, 3.4, 5.2), wallMat);
    cabin.position.set(0, 1.9, 1.8);
    cabin.castShadow = true;
    cabin.receiveShadow = true;
    durak.add(cabin);

    // Blue stripe & pitched roof
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(8.62, 0.85, 5.32), blueTrimMat);
    stripe.position.set(0, 0.75, 1.8);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.45, 6.2), blueTrimMat);
    roof.position.set(0, 3.8, 1.8);
    roof.castShadow = true;
    durak.add(stripe, roof);

    // Front windows & door
    const win = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.4, 0.14), glassMat);
    win.position.set(-1.1, 2.2, -0.82);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.4, 0.14), woodMat);
    door.position.set(2.4, 1.4, -0.82);
    durak.add(win, door);

    // Lit "AKASYA DURAĞI" roof sign
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const sctx = signCanvas.getContext('2d')!;
    sctx.fillStyle = '#0284c7';
    sctx.fillRect(0, 0, 512, 128);
    sctx.strokeStyle = '#facc15';
    sctx.lineWidth = 8;
    sctx.strokeRect(6, 6, 500, 116);
    sctx.fillStyle = '#facc15';
    sctx.font = '900 44px Segoe UI, sans-serif';
    sctx.textAlign = 'center';
    sctx.fillText('AKASYA DURAĞI', 256, 72);
    sctx.fillStyle = '#ffffff';
    sctx.font = 'bold 20px Segoe UI, sans-serif';
    sctx.fillText('7/24 TAKSİ · ÇAY & SOHBET', 256, 106);

    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 1.6, 0.35),
      new THREE.MeshStandardMaterial({
        map: signTex,
        emissive: 0xfacc15,
        emissiveMap: signTex,
        emissiveIntensity: 0.45,
      })
    );
    signBoard.position.set(0, 4.85, -0.4);
    durak.add(signBoard);

    // Wooden tea table, stools, and tulip-shaped tea glasses (ince belli)
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.1, 16), woodMat);
    table.position.set(-2.2, 0.92, -3.2);
    const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.25, 0.72, 10), woodMat);
    tableLeg.position.set(-2.2, 0.54, -3.2);
    durak.add(table, tableLeg);

    const teaGlassMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.2, transparent: true, opacity: 0.88 });
    const saucerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    [
      [-2.5, -3.0],
      [-1.9, -3.4],
      [-2.1, -2.85],
    ].forEach(([gx, gz]) => {
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.03, 10), saucerMat);
      saucer.position.set(gx, 0.99, gz);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.045, 0.16, 10), teaGlassMat);
      glass.position.set(gx, 1.08, gz);
      durak.add(saucer, glass);
    });

    // Stools around tea table
    [
      [-3.3, -3.2],
      [-1.1, -3.2],
      [-2.2, -4.3],
    ].forEach(([sx, sz]) => {
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.48, 10), woodMat);
      stool.position.set(sx, 0.44, sz);
      durak.add(stool);
    });

    // Durak Başkanı NPC (Nuri Baba style: vest, mustache, kind fatherly look)
    const nuri = this.createDurakNPC(0x334155, true, false);
    nuri.position.set(0.2, 0.22, -2.8);
    nuri.rotation.y = Math.PI;
    durak.add(nuri);

    // 2 Driver NPCs swinging tespih
    const driver1 = this.createDurakNPC(0x1e40af, false, true);
    driver1.position.set(-4.2, 0.22, -2.5);
    driver1.rotation.y = Math.PI * 0.85;
    durak.add(driver1);

    const driver2 = this.createDurakNPC(0x475569, false, true);
    driver2.position.set(3.2, 0.22, -2.7);
    driver2.rotation.y = -Math.PI * 0.8;
    durak.add(driver2);

    this.group.add(durak);
    this.addCollider(ax, az + 1.8, 8.6, 5.4);
    this.buildings.push({
      x: ax,
      z: az,
      width: 14,
      depth: 10,
      height: 5,
      color: '#facc15',
      name: 'Akasya Durağı',
    });

    // 3 parked classic yellow taxis in front (including lead taxi at sinanTaxiPosition)
    const taxiPositions: Array<[number, number, number]> = [
      [this.sinanTaxiPosition.x, this.sinanTaxiPosition.z, -Math.PI / 2],
      [ax - 2, az - 8.5, -Math.PI / 2],
      [ax + 5, az - 8.5, -Math.PI / 2],
    ];
    for (const [tx, tz, tyaw] of taxiPositions) {
      const { group: taxi } = this.createDetailedVehicle('taxi');
      taxi.position.set(tx, 0, tz);
      taxi.rotation.y = tyaw;
      this.group.add(taxi);
      this.addCollider(tx, tz, 4.4, 2.2);
    }

    this.deliverySpots.push({
      id: 'spot-akasya',
      buildingName: 'Akasya Durağı',
      district: 'Doğu Çarşısı',
      x: ax - 6,
      z: az - 10,
    });
  }

  private createDurakNPC(vestColor: number, isBoss: boolean, hasTespih: boolean): THREE.Group {
    const npc = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.7 });
    const vestMat = new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.75 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: isBoss ? 0xcbd5e1 : 0x1f2937, roughness: 0.85 });

    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.75, 0.22), pantsMat);
    legL.position.set(-0.14, 0.375, 0);
    const legR = legL.clone();
    legR.position.set(0.14, 0.375, 0);
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.32), vestMat);
    torso.position.y = 1.08;
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.33), shirtMat);
    collar.position.y = 1.38;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), skinMat);
    head.position.y = 1.62;
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    hair.position.y = 1.64;

    // Mustache
    const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.06), hairMat);
    mustache.position.set(0, 1.56, 0.2);

    // Arms
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.16), shirtMat);
    armL.position.set(-0.36, 1.06, 0);
    const handPivot = new THREE.Group();
    handPivot.position.set(0.36, 1.25, 0);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.52, 0.16), shirtMat);
    armR.position.set(0, -0.22, 0);
    handPivot.add(armR);

    if (hasTespih) {
      const beadMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3 });
      const tespih = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 6, 12), beadMat);
      tespih.position.set(0, -0.52, 0.08);
      handPivot.add(tespih);
      this.tespihHands.push(handPivot);
    }

    npc.add(legL, legR, torso, collar, head, hair, mustache, armL, handPivot);
    return npc;
  }

  private buildMahalleKiraathanesi(): void {
    const kx = this.kiraathanePosition.x;
    const kz = this.kiraathanePosition.z;
    const g = new THREE.Group();
    g.position.set(kx, 0, kz);

    const wallMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.8 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.75 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.72 });
    const awningMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.6 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(15, 6.2, 12), wallMat);
    body.position.y = 3.1;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Glass storefront
    const storefront = new THREE.Mesh(new THREE.BoxGeometry(11.5, 3.0, 0.18), glassMat);
    storefront.position.set(0, 1.7, 6.02);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.4, 2.8), awningMat);
    awning.position.set(0, 3.45, 7.1);
    awning.rotation.x = 0.18;
    g.add(storefront, awning);

    // Sign
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#450a0a';
    ctx.fillRect(0, 0, 512, 96);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, 504, 88);
    ctx.fillStyle = '#facc15';
    ctx.font = '900 32px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MAHALLE KIRAATHANESİ', 256, 52);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 18px Segoe UI, sans-serif';
    ctx.fillText('DERBİ MAÇ YAYINI · OKEY & ÇAY', 256, 80);

    const signTex = new THREE.CanvasTexture(c);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 1.7, 0.3),
      new THREE.MeshStandardMaterial({ map: signTex, emissive: 0xfacc15, emissiveMap: signTex, emissiveIntensity: 0.35 })
    );
    sign.position.set(0, 4.7, 6.12);
    g.add(sign);

    // Wall-mounted Match TV outside under awning
    const tvFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.7, 0.15), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    tvFrame.position.set(0, 2.55, 6.18);
    const tvScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.9 })
    );
    tvScreen.position.set(0, 2.55, 6.27);
    g.add(tvFrame, tvScreen);

    // 2 Okey Tables with green felt & chairs & fan NPCs
    const feltMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    const fanColors = [0xdc2626, 0xfacc15, 0x1d4ed8, 0xf8fafc];
    [-3.6, 3.6].forEach((tx, tIdx) => {
      const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 2.1), woodMat);
      tableTop.position.set(tx, 0.82, 8.2);
      const felt = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.04, 1.75), feltMat);
      felt.position.set(tx, 0.91, 8.2);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.78, 8), woodMat);
      leg.position.set(tx, 0.4, 8.2);
      g.add(tableTop, felt, leg);

      // Chairs & watching fan NPCs
      [-1.35, 1.35].forEach((ox, cIdx) => {
        const fan = this.createDurakNPC(fanColors[(tIdx * 2 + cIdx) % fanColors.length], false, false);
        fan.position.set(tx + ox, 0, 8.2);
        fan.rotation.y = ox < 0 ? Math.PI * 0.65 : -Math.PI * 0.65;
        g.add(fan);
      });
    });

    this.group.add(g);
    this.addCollider(kx, kz, 15, 12);
    this.buildings.push({
      x: kx,
      z: kz,
      width: 15,
      depth: 12,
      height: 6.2,
      color: '#9a3412',
      name: 'Mahalle Kıraathanesi',
    });

    this.deliverySpots.push({
      id: 'spot-kiraathane',
      buildingName: 'Mahalle Kıraathanesi',
      district: 'Çarşı İçi',
      x: kx,
      z: kz + 11.5,
    });
  }

  private buildSpeedRadarCheckpoint(): void {
    const rx = this.radarPosition.x;
    const rz = this.radarPosition.z;
    const g = new THREE.Group();
    g.position.set(rx, 0, rz);

    // Orange traffic cones along right edge of boulevard (x=7.5)
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55 });
    const whiteBandMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.2 });
    for (let cz = -6; cz <= 6; cz += 3) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.75, 10), coneMat);
      cone.position.set(7.5, 0.375, cz);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.18, 10), whiteBandMat);
      band.position.set(7.5, 0.42, cz);
      g.add(cone, band);
    }

    // 3-legged tripod radar camera at x=9.5, z=0
    const tripodMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
    [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((ang) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 6), tripodMat);
      leg.position.set(9.5 + Math.cos(ang) * 0.28, 0.7, Math.sin(ang) * 0.28);
      leg.rotation.z = Math.cos(ang) * 0.28;
      leg.rotation.x = -Math.sin(ang) * 0.28;
      g.add(leg);
    });
    const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.36, 0.55), tripodMat);
    camBody.position.set(9.5, 1.55, 0);
    camBody.rotation.y = -Math.PI / 3;
    const lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.18, 12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.1 })
    );
    lens.rotation.z = Math.PI / 2;
    lens.position.set(9.2, 1.55, -0.15);
    g.add(camBody, lens);

    // Speed limit warning sign ("HIZ LİMİTİ 75")
    const signPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 8), tripodMat);
    signPost.position.set(9.5, 1.4, -7.5);
    const signPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.08, 18),
      new THREE.MeshStandardMaterial({ color: 0xdc2626 })
    );
    signPlate.rotation.x = Math.PI / 2;
    signPlate.position.set(9.5, 2.6, -7.5);
    const innerPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 0.1, 18),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    innerPlate.rotation.x = Math.PI / 2;
    innerPlate.position.set(9.5, 2.6, -7.5);
    g.add(signPost, signPlate, innerPlate);

    // Parked Police Patrol Car on shoulder
    const { group: patrol } = this.createDetailedVehicle('sedan', 0xf8fafc);
    patrol.position.set(10.5, 0, -4.5);
    patrol.rotation.y = Math.PI;
    const blueStripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.14, 0.22, 4.44),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 })
    );
    blueStripe.position.y = 0.75;
    patrol.add(blueStripe);

    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 1.2 });
    const blueLedMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 0.2 });
    const redBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), redMat);
    redBar.position.set(-0.32, 1.84, -0.1);
    const blueBar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.3), blueLedMat);
    blueBar.position.set(0.32, 1.84, -0.1);
    patrol.add(redBar, blueBar);
    this.radarBeacons = { red: redMat, blue: blueLedMat };

    g.add(patrol);
    this.addCollider(rx + 10.5, rz - 4.5, 2.2, 4.5);
    this.group.add(g);
  }

  private buildProceduralCityInfill(): void {
    const palettes = ['#f3e5ab', '#e2d4b7', '#c85a32', '#d46a43', '#cbd5e1', '#fed7aa'];
    const transformerMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.7 });
    const billboardMat = new THREE.MeshStandardMaterial({ color: 0xff6b1a, roughness: 0.4 });
    const treeMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.85 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });

    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let gx = -300; gx <= 300; gx += 38) {
      for (let gz = -290; gz <= 225; gz += 38) {
        const w = 13 + Math.floor(rand() * 5);
        const d = 12 + Math.floor(rand() * 5);
        if (!this.isAreaFree(gx, gz, w / 2 + 2, d / 2 + 2)) continue;

        const roll = rand();
        if (roll < 0.64) {
          // Procedural Apartment / Shop Building
          const floors = 2 + Math.floor(rand() * 5);
          const height = floors * 3.4 + 1.5;
          const color = palettes[Math.floor(rand() * palettes.length)];
          const tex = this.createBuildingFacadeTexture(color, rand() > 0.5 ? '#fde68a' : '#7dd3fc', floors, 3);
          const b = new THREE.Mesh(
            new THREE.BoxGeometry(w, height, d),
            new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82 })
          );
          b.position.set(gx, height / 2, gz);
          b.castShadow = true;
          b.receiveShadow = true;
          this.group.add(b);

          this.addCollider(gx, gz, w, d);
          this.buildings.push({ x: gx, z: gz, width: w, depth: d, height, color });
        } else if (roll < 0.85) {
          // Mini-park with tree cluster & transformer/billboard
          const g = new THREE.Group();
          g.position.set(gx, 0, gz);
          const grass = new THREE.Mesh(
            new THREE.BoxGeometry(14, 0.1, 14),
            new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.9 })
          );
          grass.position.y = 0.05;
          g.add(grass);

          for (let t = 0; t < 2; t++) {
            const tx = (t === 0 ? -3.5 : 3.5);
            const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 2.2, 7), trunkMat);
            tr.position.set(tx, 1.1, 0);
            const cr = new THREE.Mesh(new THREE.ConeGeometry(2.0, 3.4, 8), treeMat);
            cr.position.set(tx, 3.4, 0);
            cr.castShadow = true;
            g.add(tr, cr);
          }
          this.group.add(g);
        } else {
          // Electrical transformer + Billboard + Parked Car
          const trafo = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 2.6), transformerMat);
          trafo.position.set(gx - 3, 1.4, gz);
          trafo.castShadow = true;
          this.group.add(trafo);
          this.addCollider(gx - 3, gz, 3.2, 2.6);

          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 4.5, 8), transformerMat);
          post.position.set(gx + 3, 2.25, gz);
          const board = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.2, 0.25), billboardMat);
          board.position.set(gx + 3, 4.2, gz);
          this.group.add(post, board);
        }
      }
    }
  }

  public update(
    elapsed: number,
    dt: number,
    pickupActive: boolean,
    playerPos: THREE.Vector3,
    hornTriggered = false
  ): void {
    this.landmarks.update({ elapsed, dt, playerPos, hornTriggered });
    this.pickupRingGroup.visible = pickupActive;
    if (pickupActive) {
      const pulse = 1 + Math.sin(elapsed * 4.5) * 0.08;
      this.pickupRingMesh.scale.set(pulse, 1, pulse);
    }

    const eatPulse = 1 + Math.sin(elapsed * 3.8) * 0.08;
    this.eatRingMesh.scale.set(eatPulse, 1, eatPulse);

    // Gentle sea shimmer
    if (this.seaMesh) {
      this.seaMesh.position.y = -0.15 + Math.sin(elapsed * 1.4) * 0.06;
    }

    // Animate tespih-swinging taxi drivers
    for (let i = 0; i < this.tespihHands.length; i++) {
      this.tespihHands[i].rotation.x = Math.sin(elapsed * 4.5 + i * 1.7) * 0.28;
    }

    // Flash radar patrol car beacons
    if (this.radarBeacons) {
      const flash = Math.floor(elapsed * 8) % 2 === 0;
      this.radarBeacons.red.emissiveIntensity = flash ? 2.2 : 0.15;
      this.radarBeacons.blue.emissiveIntensity = flash ? 0.15 : 2.2;
    }

    // Update moving lane traffic (braking smoothly near player)
    for (const tv of this.trafficVehicles) {
      const distToPlayer = tv.group.position.distanceTo(playerPos);
      const targetSpeed = distToPlayer < 12 ? 0 : tv.baseSpeed;
      tv.currentSpeed = THREE.MathUtils.lerp(tv.currentSpeed, targetSpeed, dt * 6);

      tv.posCoord += tv.dir * tv.currentSpeed * dt;
      if (tv.posCoord > tv.maxBound) tv.posCoord = tv.minBound;
      if (tv.posCoord < tv.minBound) tv.posCoord = tv.maxBound;

      if (tv.axis === 'x') {
        tv.group.position.x = tv.posCoord;
      } else {
        tv.group.position.z = tv.posCoord;
      }

      const spin = (tv.currentSpeed * dt) / 0.4;
      for (const w of tv.wheels) {
        w.rotation.x += spin;
      }
    }

    // Position the 3 pooled PointLights on the nearest street lamps at night
    if (this.isNightMode && this.streetLampPositions.length > 0) {
      const px = playerPos.x;
      const pz = playerPos.z;
      let d0 = Infinity, d1 = Infinity, d2 = Infinity;
      let i0 = 0, i1 = 0, i2 = 0;
      for (let i = 0; i < this.streetLampPositions.length; i++) {
        const lp = this.streetLampPositions[i];
        const dx = lp.x - px;
        const dz = lp.z - pz;
        const dSq = dx * dx + dz * dz;
        if (dSq < d0) {
          d2 = d1; i2 = i1;
          d1 = d0; i1 = i0;
          d0 = dSq; i0 = i;
        } else if (dSq < d1) {
          d2 = d1; i2 = i1;
          d1 = dSq; i1 = i;
        } else if (dSq < d2) {
          d2 = dSq; i2 = i;
        }
      }
      const nearest = [i0, i1, i2];
      for (let k = 0; k < this.lampLightPool.length; k++) {
        const lp = this.streetLampPositions[nearest[k]];
        this.lampLightPool[k].position.set(lp.x, 5.2, lp.z);
        this.lampLightPool[k].intensity = 14;
      }
    }
  }

  private batchStaticMeshes(): void {
    this.seaMesh.userData.noBatch = true;
    this.pickupRingGroup.userData.noBatch = true;
    this.eatRingGroup.userData.noBatch = true;
    this.landmarks.group.userData.noBatch = true;
    for (const tv of this.trafficVehicles) tv.group.userData.noBatch = true;
    for (const th of this.tespihHands) th.userData.noBatch = true;

    this.group.updateMatrixWorld(true);

    interface BatchBucket {
      material: THREE.Material;
      castShadow: boolean;
      receiveShadow: boolean;
      meshes: THREE.Mesh[];
    }
    const buckets = new Map<string, BatchBucket>();

    const collect = (obj: THREE.Object3D): void => {
      if (obj.userData?.noBatch) return;
      if (obj instanceof THREE.Mesh) {
        const mat = obj.material;
        if (
          !Array.isArray(mat) &&
          mat !== this.radarBeacons?.red &&
          mat !== this.radarBeacons?.blue &&
          obj.geometry
        ) {
          const key = `${mat.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}`;
          let bucket = buckets.get(key);
          if (!bucket) {
            bucket = {
              material: mat,
              castShadow: obj.castShadow,
              receiveShadow: obj.receiveShadow,
              meshes: [],
            };
            buckets.set(key, bucket);
          }
          bucket.meshes.push(obj);
        }
        return;
      }
      for (const child of obj.children) {
        collect(child);
      }
    };

    collect(this.group);

    for (const bucket of buckets.values()) {
      if (bucket.meshes.length < 2) continue;

      const geoms: THREE.BufferGeometry[] = [];
      let allHaveUv = true;
      for (const m of bucket.meshes) {
        if (!m.geometry.attributes.uv) {
          allHaveUv = false;
          break;
        }
      }

      for (const m of bucket.meshes) {
        const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        g.applyMatrix4(m.matrixWorld);
        if (!g.attributes.normal) g.computeVertexNormals();
        if (!allHaveUv && g.attributes.uv) g.deleteAttribute('uv');
        // Keep only position, normal, (and uv if allHaveUv) so attributes match
        for (const attr of Object.keys(g.attributes)) {
          if (attr !== 'position' && attr !== 'normal' && !(allHaveUv && attr === 'uv')) {
            g.deleteAttribute(attr);
          }
        }
        geoms.push(g);
      }

      const merged = mergeGeometries(geoms, false);
      for (const g of geoms) g.dispose();
      if (!merged) continue;

      merged.computeBoundingSphere();
      merged.computeBoundingBox();

      const mergedMesh = new THREE.Mesh(merged, bucket.material);
      mergedMesh.castShadow = bucket.castShadow;
      mergedMesh.receiveShadow = bucket.receiveShadow;
      this.group.add(mergedMesh);

      for (const m of bucket.meshes) {
        m.parent?.remove(m);
        m.geometry.dispose();
      }
    }
  }

  public setNightMode(isNight: boolean): void {
    this.isNightMode = isNight;
    this.shopSignMat.emissiveIntensity = isNight ? 1.25 : 0.5;
    this.ovenLight.intensity = isNight ? 16 : 10;
    this.streetLampBulbMat.emissiveIntensity = isNight ? 1.6 : 0.1;
    for (const l of this.lampLightPool) {
      l.intensity = isNight ? 14 : 0;
    }
  }

  private addCollider(x: number, z: number, width: number, depth: number): void {
    this.colliders.push({
      minX: x - width / 2,
      maxX: x + width / 2,
      minZ: z - depth / 2,
      maxZ: z + depth / 2,
    });
  }

  public resolveCollision(x: number, z: number, radius: number): { x: number; z: number; hit: boolean } {
    let rx = THREE.MathUtils.clamp(x, -this.worldHalfSize, this.worldHalfSize);
    let rz = THREE.MathUtils.clamp(z, -this.worldHalfSize, 298); // Stop at sea edge!
    let hit = rx !== x || rz !== z;

    for (const box of this.colliders) {
      const closestX = THREE.MathUtils.clamp(rx, box.minX, box.maxX);
      const closestZ = THREE.MathUtils.clamp(rz, box.minZ, box.maxZ);
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;

      if (distSq < radius * radius) {
        hit = true;
        if (distSq > 0.00001) {
          const dist = Math.sqrt(distSq);
          const overlap = radius - dist;
          rx += (dx / dist) * overlap;
          rz += (dz / dist) * overlap;
        } else {
          const leftPen = Math.abs(rx - box.minX);
          const rightPen = Math.abs(box.maxX - rx);
          const topPen = Math.abs(rz - box.minZ);
          const botPen = Math.abs(box.maxZ - rz);
          const minPen = Math.min(leftPen, rightPen, topPen, botPen);
          if (minPen === leftPen) rx = box.minX - radius;
          else if (minPen === rightPen) rx = box.maxX + radius;
          else if (minPen === topPen) rz = box.minZ - radius;
          else rz = box.maxZ + radius;
        }
      }
    }

    return { x: rx, z: rz, hit };
  }

  public getDistrictName(x: number, z: number): string {
    if (z > 245) return 'Sahil Şeridi';
    if (z < -130) return 'Kuzey Gökdelenler';
    if (x < -130) return 'Batı Mahallesi';
    if (x > 130) return 'Doğu Çarşısı';
    if (x < 0 && z < 0) return 'Kopernik Meydanı';
    if (x >= 0 && z < 0) return 'Merkez Park';
    if (x < 0 && z >= 0) return 'Güney Sokak';
    return 'Çarşı İçi';
  }
}
