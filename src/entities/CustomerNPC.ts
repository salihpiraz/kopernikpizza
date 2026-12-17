import * as THREE from 'three';

export interface ArticulatedCustomer {
  group: THREE.Group;
  torsoPivot: THREE.Group;
  headGroup: THREE.Group;
  leftShoulderPivot: THREE.Group;
  leftElbowPivot: THREE.Group;
  rightShoulderPivot: THREE.Group;
  rightElbowPivot: THREE.Group;
}

interface CustomerVariantSpec {
  skinColor: string;
  hairColor: number;
  shirtColor: string;
  accentColor: string;
  pantsColor: number;
  shoeColor: number;
  style: 'vest' | 'apron' | 'tracksuit' | 'jacket' | 'blazer';
  headwear: 'hair_parted' | 'headscarf' | 'cap' | 'short_beard' | 'bob';
  hasMustache: boolean;
  hasBeard: boolean;
}

const CUSTOMER_VARIANTS: CustomerVariantSpec[] = [
  {
    skinColor: '#e4b496',
    hairColor: 0x1e293b,
    shirtColor: '#f8fafc',
    accentColor: '#334155',
    pantsColor: 0x1e293b,
    shoeColor: 0x0f172a,
    style: 'vest',
    headwear: 'hair_parted',
    hasMustache: true,
    hasBeard: false,
  },
  {
    skinColor: '#eac0a6',
    hairColor: 0x7c2d12,
    shirtColor: '#be123c',
    accentColor: '#ffffff',
    pantsColor: 0x4c0519,
    shoeColor: 0x451a03,
    style: 'apron',
    headwear: 'headscarf',
    hasMustache: false,
    hasBeard: false,
  },
  {
    skinColor: '#dfb091',
    hairColor: 0x27272a,
    shirtColor: '#2563eb',
    accentColor: '#facc15',
    pantsColor: 0x1d4ed8,
    shoeColor: 0xf8fafc,
    style: 'tracksuit',
    headwear: 'cap',
    hasMustache: false,
    hasBeard: false,
  },
  {
    skinColor: '#d9a484',
    hairColor: 0x475569,
    shirtColor: '#e2e8f0',
    accentColor: '#78350f',
    pantsColor: 0x292524,
    shoeColor: 0x1c1917,
    style: 'jacket',
    headwear: 'short_beard',
    hasMustache: true,
    hasBeard: true,
  },
  {
    skinColor: '#edd0bd',
    hairColor: 0x451a03,
    shirtColor: '#0f766e',
    accentColor: '#fef08a',
    pantsColor: 0x0f172a,
    shoeColor: 0x7f1d1d,
    style: 'blazer',
    headwear: 'bob',
    hasMustache: false,
    hasBeard: false,
  },
];

function createAngryFaceTexture(skinColor: string, hasMustache: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, 256, 256);

  // Cheeks flush from anger
  ctx.fillStyle = 'rgba(220, 38, 38, 0.24)';
  ctx.beginPath();
  ctx.arc(72, 152, 22, 0, Math.PI * 2);
  ctx.arc(184, 152, 22, 0, Math.PI * 2);
  ctx.fill();

  // Angry furrowed V-brows
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(58, 86);
  ctx.lineTo(108, 108);
  ctx.moveTo(198, 86);
  ctx.lineTo(148, 108);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(86, 118, 18, 12, 0, 0, Math.PI * 2);
  ctx.ellipse(170, 118, 18, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(88, 118, 7.5, 0, Math.PI * 2);
  ctx.arc(168, 118, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Nose
  ctx.fillStyle = 'rgba(140, 72, 48, 0.45)';
  ctx.beginPath();
  ctx.moveTo(128, 120);
  ctx.lineTo(116, 152);
  ctx.lineTo(140, 152);
  ctx.closePath();
  ctx.fill();

  // Mustache (if applicable)
  if (hasMustache) {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(128, 166, 32, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shouting open mouth
  ctx.fillStyle = '#7f1d1d';
  ctx.beginPath();
  ctx.ellipse(128, 192, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(108, 178, 40, 7);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.ellipse(128, 200, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOutfitTexture(spec: CustomerVariantSpec): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = spec.shirtColor;
  ctx.fillRect(0, 0, 256, 256);

  if (spec.style === 'vest') {
    // Collared shirt + vest front
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(0, 40, 96, 216);
    ctx.fillRect(160, 40, 96, 216);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(124, 36, 8, 220);
    ctx.fillStyle = '#0f172a';
    for (let y = 70; y < 220; y += 36) {
      ctx.beginPath();
      ctx.arc(128, y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (spec.style === 'apron') {
    // Kitchen apron over patterned dress
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(46, 56, 164, 200);
    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 62, 152, 188);
    ctx.fillStyle = '#fda4af';
    ctx.fillRect(88, 130, 80, 56);
  } else if (spec.style === 'tracksuit') {
    // Tracksuit with stripes & zipper
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(20, 0, 14, 256);
    ctx.fillRect(222, 0, 14, 256);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(125, 24, 6, 232);
  } else if (spec.style === 'jacket') {
    // Open jacket over collared shirt
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(0, 0, 88, 256);
    ctx.fillRect(168, 0, 88, 256);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(88, 0, 6, 256);
    ctx.fillRect(162, 0, 6, 256);
  } else {
    // Blazer with lapel & pocket square
    ctx.fillStyle = spec.shirtColor;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = spec.accentColor;
    ctx.fillRect(112, 24, 32, 85);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(172, 92, 28, 12);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArticulatedCustomer(variantIndex?: number): ArticulatedCustomer {
  const idx =
    variantIndex !== undefined
      ? variantIndex % CUSTOMER_VARIANTS.length
      : Math.floor(Math.random() * CUSTOMER_VARIANTS.length);
  const spec = CUSTOMER_VARIANTS[idx];

  const group = new THREE.Group();
  const torsoPivot = new THREE.Group();
  group.add(torsoPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: spec.skinColor, roughness: 0.72 });
  const faceMat = new THREE.MeshStandardMaterial({
    map: createAngryFaceTexture(spec.skinColor, spec.hasMustache),
    roughness: 0.65,
  });
  const outfitMat = new THREE.MeshStandardMaterial({
    map: createOutfitTexture(spec),
    roughness: 0.78,
  });
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: spec.style === 'jacket' || spec.style === 'apron' ? spec.shirtColor : spec.shirtColor,
    roughness: 0.78,
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: spec.pantsColor, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: spec.shoeColor, roughness: 0.6 });
  const hairMat = new THREE.MeshStandardMaterial({ color: spec.hairColor, roughness: 0.85 });

  // Legs + Shoes
  [-0.14, 0.14].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.74, 0.24), pantsMat);
    leg.position.set(lx, 0.44, 0);
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.13, 0.34), shoeMat);
    shoe.position.set(lx, 0.065, 0.05);
    shoe.castShadow = true;
    torsoPivot.add(leg, shoe);
  });

  // Torso + Collar
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.74, 0.34), outfitMat);
  torso.position.y = 1.16;
  torso.castShadow = true;
  torsoPivot.add(torso);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.17, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 })
  );
  collar.position.y = 1.54;
  torsoPivot.add(collar);

  // Head Group with textured face
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.76, 0);
  const headBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.4, 0.38),
    [skinMat, skinMat, skinMat, skinMat, faceMat, skinMat]
  );
  headBox.castShadow = true;
  headGroup.add(headBox);

  // Hair / Headwear
  if (spec.headwear === 'headscarf') {
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.75 });
    const wrap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.42), scarfMat);
    wrap.position.set(0, 0.11, -0.02);
    const drape = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.14), scarfMat);
    drape.position.set(0, -0.08, -0.16);
    headGroup.add(wrap, drape);
  } else if (spec.headwear === 'cap') {
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.65 });
    const dome = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.4), capMat);
    dome.position.set(0, 0.18, 0);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.22), capMat);
    brim.position.set(0, 0.12, 0.25);
    headGroup.add(dome, brim);
  } else if (spec.headwear === 'bob') {
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.42), hairMat);
    hairTop.position.set(0, 0.19, 0);
    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.14), hairMat);
    hairBack.position.set(0, 0, -0.16);
    headGroup.add(hairTop, hairBack);
  } else {
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.4), hairMat);
    hairTop.position.set(0, 0.19, -0.01);
    headGroup.add(hairTop);
  }

  if (spec.hasBeard) {
    const beard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.16), hairMat);
    beard.position.set(0, -0.16, 0.14);
    headGroup.add(beard);
  }
  torsoPivot.add(headGroup);

  // Articulated Left & Right Arms (Shoulder + Elbow joints)
  const buildArm = (side: -1 | 1) => {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.37, 1.44, 0);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.16), sleeveMat);
    upperArm.position.y = -0.15;
    upperArm.castShadow = true;
    shoulderPivot.add(upperArm);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, -0.32, 0);
    shoulderPivot.add(elbowPivot);

    const foreArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.3, 0.14), skinMat);
    foreArm.position.y = -0.15;
    foreArm.castShadow = true;
    const fist = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), skinMat);
    fist.position.y = -0.31;
    elbowPivot.add(foreArm, fist);

    torsoPivot.add(shoulderPivot);
    return { shoulderPivot, elbowPivot };
  };

  const left = buildArm(-1);
  const right = buildArm(1);

  return {
    group,
    torsoPivot,
    headGroup,
    leftShoulderPivot: left.shoulderPivot,
    leftElbowPivot: left.elbowPivot,
    rightShoulderPivot: right.shoulderPivot,
    rightElbowPivot: right.elbowPivot,
  };
}
