import * as THREE from "three";
import { PrizeCategory } from "../types";
import { ProceduralTextureSet } from "./textures";

export interface MaterialLibrary {
  matteGateWood: THREE.MeshStandardMaterial;
  crimsonWall: THREE.MeshStandardMaterial;
  lacquerRed: THREE.MeshPhysicalMaterial;
  darkTimber: THREE.MeshStandardMaterial;
  rosewood: THREE.MeshStandardMaterial;
  agedWalnutWood: THREE.MeshStandardMaterial;
  antiqueGold: THREE.MeshStandardMaterial;
  burnishedBrass: THREE.MeshPhysicalMaterial;
  warmStone: THREE.MeshStandardMaterial;
  bluestone: THREE.MeshStandardMaterial;
  taihuStone: THREE.MeshStandardMaterial;
  pebbleMoss: THREE.MeshStandardMaterial;
  ivoryMarble: THREE.MeshStandardMaterial;
  roofTile: THREE.MeshStandardMaterial;
  tileSlate: THREE.MeshStandardMaterial;
  ivorySheep: THREE.MeshStandardMaterial;
  jadeEye: THREE.MeshPhysicalMaterial;
  plumPetal: THREE.MeshStandardMaterial;
  blushPetal: THREE.MeshStandardMaterial;
  bambooMat: THREE.MeshStandardMaterial;
  bambooDark: THREE.MeshStandardMaterial;
  pineGreen: THREE.MeshStandardMaterial;
  pineDeepGreen: THREE.MeshStandardMaterial;
  snowWhite: THREE.MeshStandardMaterial;
  celadonGlaze: THREE.MeshPhysicalMaterial;
  rubyGlaze: THREE.MeshPhysicalMaterial;
  tangerineOrange: THREE.MeshStandardMaterial;
  paperIvory: THREE.MeshStandardMaterial;
  lanternBodyMat: THREE.MeshStandardMaterial;
  kongmingGlowMat: THREE.MeshBasicMaterial;
  tasselMat: THREE.MeshStandardMaterial;
  goldScreenMat: THREE.MeshStandardMaterial;
  wallLatticeMat: THREE.MeshStandardMaterial;
  fanArtMat: THREE.MeshStandardMaterial;
  fireworkWrapMat: THREE.MeshStandardMaterial;
  mattePaperRed: THREE.MeshStandardMaterial;
  mattePaperGold: THREE.MeshStandardMaterial;
  matteRibbonRed: THREE.MeshStandardMaterial;
  matteRibbonGold: THREE.MeshStandardMaterial;
  hempRope: THREE.MeshStandardMaterial;
  fuMedallionMat: THREE.MeshBasicMaterial;
  centerpieceSignMat: THREE.MeshBasicMaterial;
  plaqueFaceMat: THREE.MeshBasicMaterial;
  eyeGlintMat: THREE.MeshBasicMaterial;
  dispose: () => void;
}

export function createMaterialLibrary(textures: ProceduralTextureSet): MaterialLibrary {
  const mats: THREE.Material[] = [];
  const track = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  // Authentic MATTE oiled Chinese gate timber (NO glossy plastic sheen)
  const matteGateWood = track(
    new THREE.MeshStandardMaterial({
      color: 0xa02822,
      map: textures.matteRedWood,
      roughness: 0.84,
      metalness: 0.02,
    }),
  );

  const crimsonWall = track(
    new THREE.MeshStandardMaterial({
      color: 0xa42b23,
      map: textures.crimsonWall,
      roughness: 0.9,
      metalness: 0.01,
    }),
  );

  const lacquerRed = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xa8251f,
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.32,
      clearcoatRoughness: 0.36,
    }),
  );

  const darkTimber = track(
    new THREE.MeshStandardMaterial({
      color: 0x3b1f19,
      roughness: 0.82,
      metalness: 0.03,
    }),
  );

  // Warm polished dark rosewood for tables, chairs, screens, vase stands
  const rosewood = track(
    new THREE.MeshStandardMaterial({
      color: 0x3a1914,
      roughness: 0.56,
      metalness: 0.06,
    }),
  );

  // Authentic matte aged walnut/brown timber for roof rafters, purlins & dougong brackets (ZERO pink glare!)
  const agedWalnutWood = track(
    new THREE.MeshStandardMaterial({
      color: 0x5c3824,
      roughness: 0.86,
      metalness: 0.02,
    }),
  );

  const bluestone = track(
    new THREE.MeshStandardMaterial({
      color: 0x5b6069,
      roughness: 0.88,
      metalness: 0.03,
    }),
  );

  const taihuStone = track(
    new THREE.MeshStandardMaterial({
      color: 0x7a7371,
      roughness: 0.92,
      metalness: 0.02,
    }),
  );

  const pebbleMoss = track(
    new THREE.MeshStandardMaterial({
      color: 0x3c4738,
      roughness: 0.94,
      metalness: 0.0,
    }),
  );

  const tileSlate = track(
    new THREE.MeshStandardMaterial({
      color: 0x454348,
      roughness: 0.58,
      metalness: 0.16,
    }),
  );

  const bambooDark = track(
    new THREE.MeshStandardMaterial({
      color: 0x2d543e,
      roughness: 0.62,
      metalness: 0.04,
    }),
  );

  const pineDeepGreen = track(
    new THREE.MeshStandardMaterial({
      color: 0x183428,
      roughness: 0.9,
      metalness: 0.02,
    }),
  );

  const wallLatticeMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.wallLatticeMap,
      roughness: 0.72,
      metalness: 0.08,
    }),
  );

  const antiqueGold = track(
    new THREE.MeshStandardMaterial({
      color: 0xe6be6c,
      roughness: 0.34,
      metalness: 0.78,
    }),
  );

  const burnishedBrass = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xdfb15b,
      roughness: 0.28,
      metalness: 0.88,
      clearcoat: 0.25,
    }),
  );

  const warmStone = track(
    new THREE.MeshStandardMaterial({
      color: 0x867066,
      roughness: 0.88,
      metalness: 0.03,
    }),
  );

  const ivoryMarble = track(
    new THREE.MeshStandardMaterial({
      color: 0xe5d9cb,
      roughness: 0.62,
      metalness: 0.04,
    }),
  );

  const roofTile = track(
    new THREE.MeshStandardMaterial({
      color: 0x2e2b2b,
      roughness: 0.68,
      metalness: 0.14,
    }),
  );

  const ivorySheep = track(
    new THREE.MeshStandardMaterial({
      color: 0xf4ead8,
      roughness: 0.56,
      metalness: 0.02,
      emissive: 0x5c361c,
      emissiveIntensity: 0.1,
    }),
  );

  const jadeEye = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x1a1514,
      roughness: 0.1,
      metalness: 0.15,
      clearcoat: 1.0,
    }),
  );

  const plumPetal = track(
    new THREE.MeshStandardMaterial({
      color: 0xd94842,
      emissive: 0x6e1814,
      emissiveIntensity: 0.25,
      roughness: 0.58,
      metalness: 0,
    }),
  );

  const blushPetal = track(
    new THREE.MeshStandardMaterial({
      color: 0xf3a6a0,
      emissive: 0x70241d,
      emissiveIntensity: 0.22,
      roughness: 0.6,
      metalness: 0,
    }),
  );

  const bambooMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x437059,
      roughness: 0.58,
      metalness: 0.04,
    }),
  );

  const pineGreen = track(
    new THREE.MeshStandardMaterial({
      color: 0x244234,
      roughness: 0.86,
      metalness: 0.02,
    }),
  );

  const snowWhite = track(
    new THREE.MeshStandardMaterial({
      color: 0xf2ede8,
      emissive: 0x4c241b,
      emissiveIntensity: 0.08,
      roughness: 0.9,
      metalness: 0.0,
    }),
  );

  const celadonGlaze = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x6ea394,
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    }),
  );

  const rubyGlaze = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xa6221c,
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    }),
  );

  const tangerineOrange = track(
    new THREE.MeshStandardMaterial({
      color: 0xeb8524,
      roughness: 0.52,
      metalness: 0.02,
    }),
  );

  const paperIvory = track(
    new THREE.MeshStandardMaterial({
      color: 0xf7ebd1,
      emissive: 0x8a481e,
      emissiveIntensity: 0.28,
      roughness: 0.72,
      metalness: 0.0,
    }),
  );

  const lanternBodyMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffd088,
      map: textures.lanternSilkMap,
      emissive: 0xe66528,
      emissiveIntensity: 0.92,
      roughness: 0.62,
      metalness: 0,
    }),
  );

  const kongmingGlowMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xffc66e,
      toneMapped: false,
      transparent: true,
      opacity: 0.9,
    }),
  );

  const tasselMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xc8231c,
      emissive: 0x4a0b08,
      emissiveIntensity: 0.15,
      roughness: 0.78,
      metalness: 0.02,
    }),
  );

  const goldScreenMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.goldScreen,
      roughness: 0.55,
      metalness: 0.18,
    }),
  );

  const fanArtMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.foldingFanArt,
      roughness: 0.66,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
  );

  const fireworkWrapMat = track(
    new THREE.MeshStandardMaterial({
      map: textures.fireworkBoxMap,
      roughness: 0.92,
      metalness: 0.02,
    }),
  );

  // Tactile matte paper & woven ribbon materials (ZERO glossy plastic glare on gift boxes/firecrackers!)
  const mattePaperRed = track(
    new THREE.MeshStandardMaterial({
      map: textures.mattePaperRedMap,
      roughness: 0.95,
      metalness: 0.0,
    }),
  );

  const mattePaperGold = track(
    new THREE.MeshStandardMaterial({
      color: 0xc99c4d,
      roughness: 0.88,
      metalness: 0.04,
    }),
  );

  const matteRibbonRed = track(
    new THREE.MeshStandardMaterial({
      color: 0x9b1a17,
      roughness: 0.82,
      metalness: 0.02,
    }),
  );

  const matteRibbonGold = track(
    new THREE.MeshStandardMaterial({
      color: 0xdab25d,
      roughness: 0.8,
      metalness: 0.06,
    }),
  );

  const hempRope = track(
    new THREE.MeshStandardMaterial({
      color: 0xb7996e,
      roughness: 0.96,
      metalness: 0.0,
    }),
  );

  const fuMedallionMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.fuMedallionMap,
      transparent: true,
      toneMapped: false,
      side: THREE.DoubleSide,
    }),
  );

  const centerpieceSignMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.centerpieceSign,
      toneMapped: false,
    }),
  );

  const plaqueFaceMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.plaqueHeader,
      toneMapped: false,
    }),
  );

  const eyeGlintMat = track(
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );

  return {
    matteGateWood,
    crimsonWall,
    lacquerRed,
    darkTimber,
    rosewood,
    agedWalnutWood,
    antiqueGold,
    burnishedBrass,
    warmStone,
    bluestone,
    taihuStone,
    pebbleMoss,
    ivoryMarble,
    roofTile,
    tileSlate,
    ivorySheep,
    jadeEye,
    plumPetal,
    blushPetal,
    bambooMat,
    bambooDark,
    pineGreen,
    pineDeepGreen,
    snowWhite,
    celadonGlaze,
    rubyGlaze,
    tangerineOrange,
    paperIvory,
    lanternBodyMat,
    kongmingGlowMat,
    tasselMat,
    goldScreenMat,
    wallLatticeMat,
    fanArtMat,
    fireworkWrapMat,
    mattePaperRed,
    mattePaperGold,
    matteRibbonRed,
    matteRibbonGold,
    hempRope,
    fuMedallionMat,
    centerpieceSignMat,
    plaqueFaceMat,
    eyeGlintMat,
    dispose: () => mats.forEach((m) => m.dispose()),
  };
}

// Deterministic lightweight PRNG so procedural trees/props stay reproducible
function createRng(seed: number) {
  let s = Math.floor(seed * 9301 + 49297) % 233280;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/**
 * High-detail multi-part classical Chinese palace/silk lantern (宫灯/红灯笼).
 */
export function createChineseLantern(
  mats: MaterialLibrary,
  scale = 1,
  withCordHeight = 0.7,
): THREE.Group {
  const g = new THREE.Group();

  if (withCordHeight > 0) {
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, withCordHeight, 8),
      mats.antiqueGold,
    );
    cord.position.y = 0.55 + withCordHeight * 0.5;
    g.add(cord);
  }

  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const angle = (t - 0.5) * Math.PI;
    const radius = 0.22 + Math.cos(angle) * 0.34;
    const y = (t - 0.5) * 0.92;
    pts.push(new THREE.Vector2(radius, y));
  }
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 18), mats.lanternBodyMat);
  g.add(body);

  for (let r = 0; r < 6; r++) {
    const a = (r / 6) * Math.PI * 2;
    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(a) * 0.23, 0.45, Math.sin(a) * 0.23),
      new THREE.Vector3(Math.cos(a) * 0.52, 0.2, Math.sin(a) * 0.52),
      new THREE.Vector3(Math.cos(a) * 0.57, 0.0, Math.sin(a) * 0.57),
      new THREE.Vector3(Math.cos(a) * 0.52, -0.2, Math.sin(a) * 0.52),
      new THREE.Vector3(Math.cos(a) * 0.23, -0.45, Math.sin(a) * 0.23),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 10, 0.014, 5, false), mats.darkTimber));
  }

  [-1, 1].forEach((dir) => {
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(dir > 0 ? 0.16 : 0.26, dir > 0 ? 0.26 : 0.16, 0.13, 12),
      mats.darkTimber,
    );
    cap.position.y = dir * 0.49;
    g.add(cap);

    const brassRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.024, 6, 18),
      mats.burnishedBrass,
    );
    brassRim.rotation.x = Math.PI / 2;
    brassRim.position.y = dir * 0.43;
    g.add(brassRim);
  });

  const knotBead = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.burnishedBrass);
  knotBead.position.y = -0.6;
  g.add(knotBead);

  const tasselTop = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 8), mats.tasselMat);
  tasselTop.position.y = -0.74;
  g.add(tasselTop);

  const tasselMain = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.09, 0.54, 10), mats.tasselMat);
  tasselMain.position.y = -1.04;
  g.add(tasselMain);

  const topLoop = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 6, 12), mats.burnishedBrass);
  topLoop.position.y = 0.57;
  g.add(topLoop);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Helper: Five-petal plum blossom cluster (红梅/粉梅花簇).
 */
function addPlumBlossomCluster(
  parent: THREE.Group,
  center: THREE.Vector3,
  mat: THREE.Material,
  scale = 1,
) {
  const cluster = new THREE.Group();
  cluster.position.copy(center);
  const petalGeo = new THREE.SphereGeometry(0.068 * scale, 6, 5);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = new THREE.Mesh(petalGeo, mat);
    p.position.set(Math.cos(a) * 0.065 * scale, Math.sin(a) * 0.065 * scale, 0);
    p.scale.set(1, 1, 0.55);
    cluster.add(p);
  }
  cluster.rotation.set(
    (center.x * 1.7) % Math.PI,
    (center.z * 2.1) % Math.PI,
    (center.y * 1.3) % Math.PI,
  );
  parent.add(cluster);
}

/**
 * Sculpted festive Chinese knot (中国结).
 */
export function createChineseKnot(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), mats.antiqueGold);
  cord.position.y = 0.65;
  g.add(cord);

  const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.14), mats.tasselMat);
  diamond.rotation.z = Math.PI / 4;
  g.add(diamond);

  const goldInlay = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 6, 4), mats.burnishedBrass);
  goldInlay.position.z = 0.06;
  g.add(goldInlay);

  [-1, 1].forEach((sx) => {
    [-1, 1].forEach((sy) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.028, 6, 14), mats.tasselMat);
      loop.position.set(sx * 0.28, sy * 0.28, 0);
      g.add(loop);
    });
  });

  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), mats.burnishedBrass);
  bead.position.y = -0.46;
  g.add(bead);

  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.58, 8), mats.tasselMat);
  tassel.position.y = -0.82;
  g.add(tassel);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Carved stone garden lantern (石灯笼) grounded at y = 0.
 */
export function createStoneLantern(mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.26, 6), mats.warmStone);
  base.position.y = 0.13;
  g.add(base);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.92, 6), mats.warmStone);
  post.position.y = 0.7;
  g.add(post);
  const shelf = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.2, 0.16, 6), mats.warmStone);
  shelf.position.y = 1.22;
  g.add(shelf);
  const core = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.34), mats.lanternBodyMat);
  core.position.y = 1.48;
  g.add(core);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.34, 6), mats.roofTile);
  cap.position.y = 1.82;
  g.add(cap);
  const snowCap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.12, 6), mats.snowWhite);
  snowCap.position.y = 1.9;
  g.add(snowCap);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mats.burnishedBrass);
  finial.position.y = 2.04;
  g.add(finial);
  return g;
}

/**
 * Tall classical courtyard lantern post (庭院宫灯杆).
 */
export function createStandingLanternPost(mats: MaterialLibrary): THREE.Group {
  const g = new THREE.Group();
  const stoneBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.38, 8), mats.warmStone);
  stoneBase.position.y = 0.19;
  g.add(stoneBase);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 4.4, 10), mats.darkTimber);
  pole.position.y = 2.58;
  pole.castShadow = true;
  g.add(pole);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.32), mats.burnishedBrass);
  cap.position.y = 4.8;
  g.add(cap);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.11, 0.11), mats.darkTimber);
  arm.position.set(0.62, 4.42, 0);
  g.add(arm);

  const strut = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.08), mats.antiqueGold);
  strut.position.set(0.32, 4.18, 0);
  strut.rotation.z = 0.65;
  g.add(strut);

  const lantern = createChineseLantern(mats, 0.66, 0.34);
  lantern.position.set(1.18, 3.68, 0);
  g.add(lantern);

  return g;
}

/**
 * Sculpted Chinese Yuhuchun porcelain vase on a rosewood stand with winter plum blossoms
 * (青瓷/红釉玉壶春瓶插红梅).
 */
export function createPorcelainPlumVase(
  mats: MaterialLibrary,
  isRuby = false,
  scale = 1,
): THREE.Group {
  const g = new THREE.Group();

  // Four-legged rosewood stand
  const standTop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 12), mats.rosewood);
  standTop.position.y = 0.34;
  g.add(standTop);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.34, 8), mats.rosewood);
    leg.position.set(Math.cos(a) * 0.28, 0.17, Math.sin(a) * 0.28);
    g.add(leg);
  }
  const standRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.024, 6, 16), mats.antiqueGold);
  standRing.rotation.x = Math.PI / 2;
  standRing.position.y = 0.14;
  g.add(standRing);

  // Classic Yuhuchun pear-shaped LatheGeometry porcelain body
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.22, 0.0),
    new THREE.Vector2(0.24, 0.08),
    new THREE.Vector2(0.38, 0.34),
    new THREE.Vector2(0.42, 0.56),
    new THREE.Vector2(0.3, 0.84),
    new THREE.Vector2(0.14, 1.08),
    new THREE.Vector2(0.15, 1.32),
    new THREE.Vector2(0.25, 1.48),
    new THREE.Vector2(0.2, 1.5),
    new THREE.Vector2(0.12, 1.34),
  ];
  const vase = new THREE.Mesh(
    new THREE.LatheGeometry(pts, 20),
    isRuby ? mats.rubyGlaze : mats.celadonGlaze,
  );
  vase.position.y = 0.38;
  vase.castShadow = true;
  g.add(vase);

  // Subtle gold rim on vase lip
  const lipRim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.018, 6, 18), mats.burnishedBrass);
  lipRim.rotation.x = Math.PI / 2;
  lipRim.position.y = 1.85;
  g.add(lipRim);

  // Twisting dark plum branches with five-petal blossoms
  const branchCurves = [
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.65, 0),
      new THREE.Vector3(0.22, 2.2, 0.12),
      new THREE.Vector3(0.55, 2.68, -0.08),
      new THREE.Vector3(0.75, 2.95, 0.12),
    ]),
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.65, 0),
      new THREE.Vector3(-0.26, 2.15, -0.14),
      new THREE.Vector3(-0.52, 2.55, 0.1),
    ]),
  ];
  branchCurves.forEach((curve, idx) => {
    const b = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.032, 6, false), mats.darkTimber);
    g.add(b);
    const blossomMat = idx === 0 ? mats.plumPetal : mats.blushPetal;
    for (let t = 0.35; t <= 1.0; t += 0.16) {
      const pt = curve.getPoint(t);
      addPlumBlossomCluster(g, pt, blossomMat, 1.15);
      addPlumBlossomCluster(
        g,
        new THREE.Vector3(pt.x + 0.12 * (idx === 0 ? 1 : -1), pt.y + 0.08, pt.z + 0.09),
        idx === 0 ? mats.blushPetal : mats.plumPetal,
        0.9,
      );
    }
  });

  g.scale.setScalar(scale);
  return g;
}

/**
 * Pleated gilded silk & bamboo folding fan (折扇).
 */
export function createFoldingFan(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const radius = 1.1;
  const fanGeo = new THREE.RingGeometry(0.28, radius, 20, 1, Math.PI * 0.14, Math.PI * 0.72);
  const fan = new THREE.Mesh(fanGeo, mats.fanArtMat);
  g.add(fan);

  // Bamboo fan ribs radiating from pivot
  const ribCount = 9;
  for (let i = 0; i < ribCount; i++) {
    const a = Math.PI * 0.14 + (i / (ribCount - 1)) * Math.PI * 0.72;
    const rib = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, radius + 0.08, 0.024),
      i === 0 || i === ribCount - 1 ? mats.rosewood : mats.antiqueGold,
    );
    rib.position.set(Math.cos(a) * (radius * 0.5), Math.sin(a) * (radius * 0.5), i % 2 === 0 ? 0.015 : -0.015);
    rib.rotation.z = a - Math.PI / 2;
    g.add(rib);
  }
  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 10), mats.burnishedBrass);
  pivot.rotation.x = Math.PI / 2;
  g.add(pivot);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Festive New Year gift box stack + red-gold firework drums + firecracker string
 * (中式新年礼盒、红金礼花筒、爆竹).
 */
export function createGiftAndFirecrackerCluster(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();

  const buildGiftBox = (w: number, h: number, d: number, red: boolean) => {
    const boxGrp = new THREE.Group();
    const bodyMat = red ? mats.mattePaperRed : mats.mattePaperGold;
    const ribMat = red ? mats.matteRibbonGold : mats.matteRibbonRed;

    // Lower matte paper box body
    const lidH = Math.max(0.11, h * 0.24);
    const bodyH = h - lidH * 0.35;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, bodyH, d), bodyMat);
    body.position.y = bodyH / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    boxGrp.add(body);

    // Slightly wider overhanging fitted paper lid (盒盖) casting subtle natural lip shadow
    const lidW = w + 0.045;
    const lidD = d + 0.045;
    const lid = new THREE.Mesh(new THREE.BoxGeometry(lidW, lidH, lidD), bodyMat);
    lid.position.y = h - lidH / 2;
    lid.castShadow = true;
    lid.receiveShadow = true;
    boxGrp.add(lid);

    // Proud 3D raised ribbons clearly standing OUTSIDE both body and lid surfaces!
    const ribThick = 0.032;
    const ribWidth = Math.min(w, d) * 0.16;

    // Cross ribbon bands wrapping up sides & across lid
    const sideRib1 = new THREE.Mesh(
      new THREE.BoxGeometry(w + ribThick * 1.4, bodyH, ribWidth),
      ribMat,
    );
    sideRib1.position.y = bodyH / 2;
    boxGrp.add(sideRib1);

    const sideRib2 = new THREE.Mesh(
      new THREE.BoxGeometry(ribWidth, bodyH, d + ribThick * 1.4),
      ribMat,
    );
    sideRib2.position.y = bodyH / 2;
    boxGrp.add(sideRib2);

    const lidRib1 = new THREE.Mesh(
      new THREE.BoxGeometry(lidW + ribThick * 1.8, lidH + ribThick * 1.4, ribWidth * 1.04),
      ribMat,
    );
    lidRib1.position.y = h - lidH / 2 + ribThick * 0.35;
    lidRib1.castShadow = true;
    boxGrp.add(lidRib1);

    const lidRib2 = new THREE.Mesh(
      new THREE.BoxGeometry(ribWidth * 1.04, lidH + ribThick * 1.4, lidD + ribThick * 1.8),
      ribMat,
    );
    lidRib2.position.y = h - lidH / 2 + ribThick * 0.35;
    lidRib2.castShadow = true;
    boxGrp.add(lidRib2);

    // Sculpted 3D bow knot & arched ribbon loops perched cleanly above the lid top
    const bowY = h + ribThick * 1.15;
    const knot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.065, 0.09), ribMat);
    knot.position.y = bowY + 0.025;
    boxGrp.add(knot);

    [-1, 1].forEach((side) => {
      const loop = new THREE.Mesh(
        new THREE.TorusGeometry(0.085, 0.024, 6, 14, Math.PI * 1.6),
        ribMat,
      );
      loop.position.set(side * 0.11, bowY + 0.055, 0);
      loop.rotation.set(0.15, 0, side * -0.55);
      loop.scale.set(1.25, 0.72, 1.0);
      boxGrp.add(loop);

      // Angled hanging ribbon tail draping softly onto lid edge
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.016, 0.22), ribMat);
      tail.position.set(side * 0.085, bowY + 0.005, 0.13);
      tail.rotation.y = side * 0.42;
      boxGrp.add(tail);
    });

    return boxGrp;
  };

  const b1 = buildGiftBox(1.0, 0.72, 1.0, true);
  b1.position.set(-0.35, 0, 0.12);
  b1.rotation.y = 0.22;
  g.add(b1);

  const b2 = buildGiftBox(0.68, 0.48, 0.68, false);
  b2.position.set(-0.35, 0.72, 0.12);
  b2.rotation.y = -0.35;
  g.add(b2);

  const b3 = buildGiftBox(0.76, 0.56, 0.62, true);
  b3.position.set(0.55, 0, 0.42);
  b3.rotation.y = -0.18;
  g.add(b3);

  // Pair of matte paper-wrapped cylindrical New Year firework drums (礼花筒) with recessed bores
  [
    { x: 0.62, z: -0.38, r: 0.28, h: 1.05 },
    { x: 0.12, z: -0.56, r: 0.22, h: 0.78 },
  ].forEach(({ x, z, r, h }) => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), mats.fireworkWrapMat);
    drum.position.set(x, h / 2, z);
    drum.castShadow = true;
    drum.receiveShadow = true;
    g.add(drum);

    // Rolled matte paper lip rim & matte gold decorative collar bands
    const rimTop = new THREE.Mesh(
      new THREE.TorusGeometry(r * 0.94, 0.026, 8, 20),
      mats.mattePaperGold,
    );
    rimTop.rotation.x = Math.PI / 2;
    rimTop.position.set(x, h - 0.01, z);
    g.add(rimTop);

    [0.14, h - 0.18].forEach((by) => {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.008, r + 0.008, 0.065, 20),
        mats.mattePaperGold,
      );
      band.position.set(x, by, z);
      g.add(band);
    });

    // Dark recessed cardboard tube inner bore
    const bore = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.76, r * 0.76, 0.04, 16),
      mats.darkTimber,
    );
    bore.position.set(x, h - 0.005, z);
    g.add(bore);

    // Twisted matte hemp fuse peeking out of top
    const fuseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, h - 0.01, z),
      new THREE.Vector3(x + 0.04, h + 0.09, z + 0.02),
      new THREE.Vector3(x + 0.1, h + 0.14, z - 0.03),
    ]);
    const fuse = new THREE.Mesh(
      new THREE.TubeGeometry(fuseCurve, 6, 0.014, 5, false),
      mats.hempRope,
    );
    g.add(fuse);
  });

  // Strictly matte red paper firecracker bundle (ZERO glossy sheen!) with clay end-caps & braided hemp cord
  const ropePts: THREE.Vector3[] = [];
  for (let i = 0; i < 8; i++) {
    const fy = 0.08 + i * 0.07;
    const fx = -0.02 + Math.cos(i * 0.95) * 0.11;
    const fz = 0.64 + (i % 2 === 0 ? 0.02 : -0.02);
    ropePts.push(new THREE.Vector3(fx, fy, fz));

    const fcGrp = new THREE.Group();
    fcGrp.position.set(fx, fy, fz);
    fcGrp.rotation.z = 0.48 * (i % 2 === 0 ? 1 : -1);
    fcGrp.rotation.x = Math.PI / 2 - 0.25;

    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.23, 10),
      mats.mattePaperRed,
    );
    fcGrp.add(tube);

    // Traditional tan clay/paper sealed ends
    [-0.118, 0.118].forEach((ey) => {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.046, 0.046, 0.018, 10),
        mats.hempRope,
      );
      cap.position.y = ey;
      fcGrp.add(cap);
    });

    g.add(fcGrp);
  }
  const braid = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts), 14, 0.014, 5, false),
    mats.hempRope,
  );
  g.add(braid);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Freestanding Rosewood & Crimson Moon-Gate Ice-Crack Lattice Screen (月洞门冰裂纹花窗屏风).
 */
export function createMoonGateScreen(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();

  // Wide stone foot blocks grounding the screen
  [-1.55, 1.55].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.85), mats.warmStone);
    foot.position.set(fx, 0.16, 0);
    g.add(foot);
  });

  // Left & right solid framed crimson wing panels with gilded landscape paintings
  [-1.48, 1.48].forEach((wx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.95, 0.16), mats.rosewood);
    frame.position.set(wx, 1.75, 0);
    frame.castShadow = true;
    g.add(frame);

    const art = new THREE.Mesh(new THREE.BoxGeometry(0.96, 2.55, 0.18), mats.goldScreenMat);
    art.position.set(wx, 1.75, 0);
    g.add(art);
  });

  // Central carved rosewood frame enclosing a circular moon-gate lattice arch
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.24, 0.22), mats.rosewood);
  topBeam.position.set(0, 3.3, 0);
  g.add(topBeam);

  const botBeam = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.22, 0.22), mats.rosewood);
  botBeam.position.set(0, 0.38, 0);
  g.add(botBeam);

  // Inner circular moon-gate ring
  const moonRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.095, 10, 28), mats.lacquerRed);
  moonRing.position.set(0, 1.84, 0);
  g.add(moonRing);

  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.032, 8, 28), mats.burnishedBrass);
  goldRing.position.set(0, 1.84, 0);
  g.add(goldRing);

  // Delicate geometric ice-crack fretwork lattice bars (冰裂纹)
  [
    [0, 1.84, 0, 1.66, 0.04],
    [0, 1.84, Math.PI / 2, 1.66, 0.04],
    [0.24, 1.98, 0.62, 1.15, 0.035],
    [-0.24, 1.7, 0.62, 1.15, 0.035],
    [0.28, 1.64, -0.58, 1.0, 0.035],
    [-0.28, 2.02, -0.58, 1.0, 0.035],
  ].forEach(([lx, ly, rz, len, thick]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(len, thick, 0.06), mats.antiqueGold);
    bar.position.set(lx, ly, 0);
    bar.rotation.z = rz;
    g.add(bar);
  });

  // Two tiny hanging lanterns under the moon-gate side lintels
  const topGold = new THREE.Mesh(new THREE.BoxGeometry(4.46, 0.09, 0.28), mats.antiqueGold);
  topGold.position.set(0, 3.45, 0);
  g.add(topGold);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Classical Rosewood Square Tea Table + 4 Chairs + Teapot, Cups & Tangerine Box
 * (红木方桌、红木方椅、茶具与攒盒橘子).
 */
export function createRosewoodTableSet(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();

  // Square tabletop
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.1, 1.72), mats.rosewood);
  top.position.y = 0.88;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const apron = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.16, 1.52), mats.lacquerRed);
  apron.position.y = 0.78;
  g.add(apron);

  [
    [-0.72, -0.72],
    [0.72, -0.72],
    [-0.72, 0.72],
    [0.72, 0.72],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.84, 0.11), mats.rosewood);
    leg.position.set(lx, 0.42, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  // Tabletop LatheGeometry teapot
  const potPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.11, 0.02),
    new THREE.Vector2(0.16, 0.1),
    new THREE.Vector2(0.13, 0.19),
    new THREE.Vector2(0.08, 0.22),
    new THREE.Vector2(0.09, 0.25),
    new THREE.Vector2(0.03, 0.29),
    new THREE.Vector2(0, 0.3),
  ];
  const teapot = new THREE.Mesh(new THREE.LatheGeometry(potPts, 14), mats.rubyGlaze);
  teapot.position.set(-0.22, 0.93, -0.18);
  g.add(teapot);

  // Teapot spout & handle
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.14, 8), mats.rubyGlaze);
  spout.position.set(-0.08, 1.04, -0.18);
  spout.rotation.z = -0.85;
  g.add(spout);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.015, 6, 12), mats.rubyGlaze);
  handle.position.set(-0.37, 1.05, -0.18);
  g.add(handle);

  // 3 celadon teacups
  [
    [0.14, -0.26],
    [0.24, 0.04],
    [-0.28, 0.22],
  ].forEach(([cx, cz]) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.036, 0.075, 10), mats.celadonGlaze);
    cup.position.set(cx, 0.968, cz);
    g.add(cup);
  });

  // Circular red lacquer candy box (攒盒) filled with tangerines
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.065, 16), mats.lacquerRed);
  dish.position.set(0.22, 0.962, 0.36);
  g.add(dish);
  [
    [0.16, 0.34],
    [0.29, 0.32],
    [0.22, 0.44],
  ].forEach(([tx, tz]) => {
    const orange = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), mats.tangerineOrange);
    orange.scale.set(1.08, 0.85, 1.08);
    orange.position.set(tx, 1.02, tz);
    g.add(orange);
  });

  // 4 square rosewood chairs around table with crimson silk cushions
  const buildChair = (cx: number, cz: number, ry: number) => {
    const c = new THREE.Group();
    c.position.set(cx, 0, cz);
    c.rotation.y = ry;

    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.07, 0.64), mats.rosewood);
    seat.position.y = 0.5;
    seat.castShadow = true;
    c.add(seat);

    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.055, 0.52), mats.lacquerRed);
    cushion.position.y = 0.56;
    c.add(cushion);

    [
      [-0.28, -0.26],
      [0.28, -0.26],
      [-0.28, 0.26],
      [0.28, 0.26],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.5, 0.065), mats.rosewood);
      leg.position.set(lx, 0.25, lz);
      c.add(leg);
    });

    // Chair backrest frame + gold slat
    [-0.28, 0.28].forEach((bx) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.64, 0.065), mats.rosewood);
      post.position.set(bx, 0.82, -0.26);
      c.add(post);
    });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.07), mats.rosewood);
    topBar.position.set(0, 1.12, -0.26);
    c.add(topBar);
    const splat = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.54, 0.04), mats.antiqueGold);
    splat.position.set(0, 0.82, -0.26);
    c.add(splat);

    return c;
  };

  g.add(buildChair(0, -1.32, 0));
  g.add(buildChair(0, 1.32, Math.PI));
  g.add(buildChair(-1.32, 0, Math.PI / 2));
  g.add(buildChair(1.32, 0, -Math.PI / 2));

  g.scale.setScalar(scale);
  return g;
}

/**
 * Carved Stone Table + 4 Barrel Stone Drum Stools (石桌与石鼓凳).
 */
export function createStoneTableSet(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();

  // Drum pedestal
  const pedPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.46, 0),
    new THREE.Vector2(0.36, 0.2),
    new THREE.Vector2(0.52, 0.45),
    new THREE.Vector2(0.34, 0.72),
    new THREE.Vector2(0.45, 0.82),
    new THREE.Vector2(0, 0.82),
  ];
  const ped = new THREE.Mesh(new THREE.LatheGeometry(pedPts, 14), mats.warmStone);
  ped.castShadow = true;
  g.add(ped);

  // Round marble tabletop with bronze band
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.02, 0.14, 20), mats.ivoryMarble);
  top.position.y = 0.89;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.04, 0.025, 6, 24), mats.antiqueGold);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.89;
  g.add(rim);

  // Small red fruit bowl on stone table
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.1, 12), mats.lacquerRed);
  bowl.position.set(0.05, 1.01, 0);
  g.add(bowl);
  const o1 = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.tangerineOrange);
  o1.position.set(0.0, 1.09, 0.04);
  g.add(o1);
  const o2 = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), mats.tangerineOrange);
  o2.position.set(0.11, 1.09, -0.02);
  g.add(o2);

  // 4 barrel stone drum stools (石鼓凳)
  const stoolPts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.24, 0),
    new THREE.Vector2(0.32, 0.25),
    new THREE.Vector2(0.28, 0.48),
    new THREE.Vector2(0.24, 0.52),
    new THREE.Vector2(0, 0.52),
  ];
  const stoolGeo = new THREE.LatheGeometry(stoolPts, 14);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const stool = new THREE.Mesh(stoolGeo, mats.ivoryMarble);
    stool.position.set(Math.cos(a) * 1.48, 0, Math.sin(a) * 1.48);
    stool.castShadow = true;
    g.add(stool);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.018, 6, 16), mats.antiqueGold);
    band.rotation.x = Math.PI / 2;
    band.position.set(Math.cos(a) * 1.48, 0.26, Math.sin(a) * 1.48);
    g.add(band);
  }

  g.scale.setScalar(scale);
  return g;
}

export type PinePreset = "A" | "B" | "C";

/** Modular part: octagonal carved bluestone planter with winter moss, snow & corner Taihu stones */
function buildPinePlanter(mats: MaterialLibrary, rnd: () => number, radius = 1.38): THREE.Group {
  const grp = new THREE.Group();
  const curb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.94, radius * 1.04, 0.38, 8),
    mats.bluestone,
  );
  curb.position.y = 0.19;
  curb.receiveShadow = true;
  grp.add(curb);

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.82, radius * 0.84, 0.08, 8),
    mats.pebbleMoss,
  );
  soil.position.y = 0.36;
  grp.add(soil);

  const baseSnow = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.72, radius * 0.8, 0.09, 8),
    mats.snowWhite,
  );
  baseSnow.position.set(0.08, 0.4, -0.05);
  baseSnow.scale.set(0.88, 1, 0.74);
  grp.add(baseSnow);

  const rockCount = 3 + (rnd() > 0.5 ? 1 : 0);
  for (let r = 0; r < rockCount; r++) {
    const a = (r / rockCount) * Math.PI * 2 + rnd() * 0.7;
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.18 + rnd() * 0.14, 0),
      mats.taihuStone,
    );
    rock.position.set(Math.cos(a) * radius * 0.52, 0.44, Math.sin(a) * radius * 0.52);
    rock.scale.set(1.2, 0.72, 0.92);
    grp.add(rock);
  }
  return grp;
}

/** Modular part: gnarled tapered pine trunk with flared base root buttresses */
function buildPineTrunkFromCurve(
  curve: THREE.CatmullRomCurve3,
  mats: MaterialLibrary,
  baseRadius: number,
  tipRadius: number,
  segments: number,
  addRoots: boolean,
): THREE.Group {
  const grp = new THREE.Group();
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const p0 = curve.getPoint(t0);
    const p1 = curve.getPoint(t1);
    const dir = new THREE.Vector3().subVectors(p1, p0);
    const len = dir.length();
    const rBot = THREE.MathUtils.lerp(baseRadius, tipRadius, Math.pow(t0, 0.85));
    const rTop = THREE.MathUtils.lerp(baseRadius, tipRadius, Math.pow(t1, 0.85));
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBot, len + 0.1, 10),
      mats.darkTimber,
    );
    seg.position.copy(p0).add(p1).multiplyScalar(0.5);
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    seg.castShadow = true;
    grp.add(seg);
  }

  if (addRoots) {
    for (let r = 0; r < 5; r++) {
      const a = (r / 5) * Math.PI * 2 + 0.3;
      const rootCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * baseRadius * 0.35, 1.05, Math.sin(a) * baseRadius * 0.35),
        new THREE.Vector3(Math.cos(a) * baseRadius * 1.15, 0.56, Math.sin(a) * baseRadius * 1.15),
        new THREE.Vector3(Math.cos(a) * baseRadius * 1.85, 0.34, Math.sin(a) * baseRadius * 1.85),
      ]);
      const rootMesh = new THREE.Mesh(
        new THREE.TubeGeometry(rootCurve, 6, baseRadius * 0.32, 6, false),
        mats.darkTimber,
      );
      grp.add(rootMesh);
    }
  }
  return grp;
}

/** Modular part: layered scalloped evergreen pine needle pad with soft winter snow drift */
function buildPineNeedlePad(
  mats: MaterialLibrary,
  rnd: () => number,
  radius: number,
  height: number,
  snowDensity = 1.0,
): THREE.Group {
  const padGrp = new THREE.Group();
  const layers = 3;
  for (let l = 0; l < layers; l++) {
    const f = l / (layers - 1);
    const layerR = radius * (1.0 - f * 0.24);
    const layerH = height * (0.5 - f * 0.06);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(layerR, layerH * 1.5, 10),
      l % 2 === 0 ? mats.pineDeepGreen : mats.pineGreen,
    );
    cone.position.y = f * height * 0.28;
    cone.rotation.y = l * 0.42 + rnd() * 0.35;
    cone.scale.set(1.0 + (rnd() - 0.5) * 0.14, 0.68, 0.92 + (rnd() - 0.5) * 0.14);
    cone.castShadow = true;
    padGrp.add(cone);

    if (l >= 1 && snowDensity > 0.2) {
      const snow = new THREE.Mesh(
        new THREE.ConeGeometry(layerR * 0.9, layerH * 0.85, 10),
        mats.snowWhite,
      );
      snow.position.y = f * height * 0.28 + layerH * 0.22;
      snow.rotation.y = cone.rotation.y;
      snow.scale.set(0.95, 0.38 * snowDensity, 0.88);
      padGrp.add(snow);
    }
  }

  // Organic pillowed snow tufts softening edges of each needle pad
  const tuftCount = snowDensity > 0.6 ? 3 : 2;
  for (let s = 0; s < tuftCount; s++) {
    const sa = (s / tuftCount) * Math.PI * 2 + rnd() * 0.5;
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.32, 7, 5), mats.snowWhite);
    tuft.position.set(
      Math.cos(sa) * radius * 0.32,
      height * 0.36,
      Math.sin(sa) * radius * 0.32,
    );
    tuft.scale.set(1.18, 0.28 * snowDensity, 0.92);
    padGrp.add(tuft);
  }
  return padGrp;
}

/** Modular part: articulated tapered pine branch limb carrying outer & mid-fork needle pads */
function buildPineBranchLimb(
  mats: MaterialLibrary,
  rnd: () => number,
  start: THREE.Vector3,
  angle: number,
  reach: number,
  lift: number,
  thickness: number,
  padRadius: number,
  padHeight: number,
  snowDensity = 1.0,
): THREE.Group {
  const grp = new THREE.Group();
  const mid = new THREE.Vector3(
    start.x + Math.cos(angle) * reach * 0.52,
    start.y + lift * 0.28 - 0.14,
    start.z + Math.sin(angle) * reach * 0.52,
  );
  const tip = new THREE.Vector3(
    start.x + Math.cos(angle) * reach,
    start.y + lift,
    start.z + Math.sin(angle) * reach,
  );
  const limbCurve = new THREE.CatmullRomCurve3([start, mid, tip]);

  // Tapered 2-part branch geometry so limbs narrow organically toward foliage tips
  const pHalf = limbCurve.getPoint(0.55);
  const seg1 = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([start, mid, pHalf]), 6, thickness, 6, false),
    mats.darkTimber,
  );
  const seg2 = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([pHalf, tip]), 5, thickness * 0.65, 6, false),
    mats.darkTimber,
  );
  grp.add(seg1, seg2);

  // Main terminal foliage pad
  const mainPad = buildPineNeedlePad(mats, rnd, padRadius, padHeight, snowDensity);
  mainPad.position.copy(tip);
  grp.add(mainPad);

  // Secondary shoulder foliage pad filling the silhouette closer to trunk
  const subPad = buildPineNeedlePad(mats, rnd, padRadius * 0.72, padHeight * 0.74, snowDensity * 0.9);
  subPad.position.copy(mid).add(new THREE.Vector3(0, 0.26, 0));
  grp.add(subPad);

  return grp;
}

/**
 * Modular High-Detail Northern Winter Snowy Pine Tree (高精模块化落雪松树).
 * Three distinctly sculpted silhouettes:
 * - Preset "A": 迎客探松 (graceful S-curve tall sweeping greeting pine, ~9.4m base)
 * - Preset "B": 苍劲古松 (towering majestic sentinel pine, ~11.4m base — defines skyline!)
 * - Preset "C": 古拙双干松 (sculpted twin-forked scholar pine, ~7.8m base — rich silhouette contrast)
 */
export function createSnowyPineTree(
  mats: MaterialLibrary,
  seed: number,
  scale = 1,
  preset?: PinePreset,
): THREE.Group {
  const g = new THREE.Group();
  const rnd = createRng(seed);
  const chosenPreset: PinePreset =
    preset ?? (["A", "B", "C"][Math.abs(Math.floor(seed)) % 3] as PinePreset);

  if (chosenPreset === "B") {
    // Towering Majestic Sentinel Pine (苍劲古松)
    g.add(buildPinePlanter(mats, rnd, 1.56));
    const h = 10.6 + rnd() * 1.4;
    const swayX = (rnd() - 0.5) * 0.75;
    const swayZ = (rnd() - 0.5) * 0.7;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(swayX * 0.25, h * 0.26, swayZ * 0.2),
      new THREE.Vector3(swayX * 0.65, h * 0.54, swayZ * 0.55),
      new THREE.Vector3(swayX * 0.4, h * 0.8, swayZ * 0.35),
      new THREE.Vector3(swayX * 0.25, h, swayZ * 0.2),
    ]);
    g.add(buildPineTrunkFromCurve(trunkCurve, mats, 0.44, 0.11, 14, true));

    const tierConfigs = [
      { t: 0.36, a: 0.3 + rnd() * 0.4, reach: 2.75, lift: 0.25, r: 1.65, h: 1.15, th: 0.12 },
      { t: 0.44, a: 2.4 + rnd() * 0.4, reach: 2.6, lift: 0.32, r: 1.55, h: 1.08, th: 0.11 },
      { t: 0.52, a: 4.3 + rnd() * 0.4, reach: 2.45, lift: 0.36, r: 1.48, h: 1.04, th: 0.1 },
      { t: 0.62, a: 1.1 + rnd() * 0.4, reach: 2.18, lift: 0.4, r: 1.38, h: 0.98, th: 0.095 },
      { t: 0.7, a: 3.4 + rnd() * 0.4, reach: 1.98, lift: 0.42, r: 1.28, h: 0.94, th: 0.09 },
      { t: 0.79, a: 5.4 + rnd() * 0.4, reach: 1.72, lift: 0.44, r: 1.18, h: 0.9, th: 0.085 },
      { t: 0.88, a: 2.1 + rnd() * 0.4, reach: 1.38, lift: 0.45, r: 1.08, h: 0.88, th: 0.075 },
    ];
    tierConfigs.forEach((b) => {
      g.add(
        buildPineBranchLimb(
          mats,
          rnd,
          trunkCurve.getPoint(b.t),
          b.a,
          b.reach,
          b.lift,
          b.th,
          b.r,
          b.h,
          1.05,
        ),
      );
    });
    const apex = buildPineNeedlePad(mats, rnd, 1.36, 1.28, 1.1);
    apex.position.copy(trunkCurve.getPoint(1.0)).add(new THREE.Vector3(0, 0.2, 0));
    g.add(apex);
  } else if (chosenPreset === "A") {
    // Tall Sweeping Greeting Pine (迎客探松)
    g.add(buildPinePlanter(mats, rnd, 1.44));
    const h = 8.7 + rnd() * 1.1;
    const sweepDir = rnd() > 0.5 ? 1 : -1;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(sweepDir * 0.65, h * 0.28, 0.22),
      new THREE.Vector3(sweepDir * 1.45, h * 0.55, -0.18),
      new THREE.Vector3(sweepDir * 0.85, h * 0.8, 0.12),
      new THREE.Vector3(sweepDir * 0.55, h, 0.08),
    ]);
    g.add(buildPineTrunkFromCurve(trunkCurve, mats, 0.38, 0.1, 13, true));

    // Signature long sweeping welcoming limb
    const greetAngle = sweepDir > 0 ? 0.12 : Math.PI - 0.12;
    g.add(
      buildPineBranchLimb(
        mats,
        rnd,
        trunkCurve.getPoint(0.42),
        greetAngle,
        3.55,
        0.18,
        0.115,
        1.7,
        1.08,
        1.0,
      ),
    );

    const limbs = [
      { t: 0.5, a: greetAngle + Math.PI * 0.82, reach: 2.15, lift: 0.38, r: 1.35, h: 0.96, th: 0.095 },
      { t: 0.61, a: greetAngle + 0.55, reach: 2.25, lift: 0.36, r: 1.38, h: 0.98, th: 0.092 },
      { t: 0.72, a: greetAngle - 0.72, reach: 1.92, lift: 0.44, r: 1.26, h: 0.92, th: 0.086 },
      { t: 0.82, a: greetAngle + 2.35, reach: 1.62, lift: 0.42, r: 1.16, h: 0.88, th: 0.08 },
      { t: 0.91, a: greetAngle + 0.25, reach: 1.25, lift: 0.45, r: 1.05, h: 0.86, th: 0.072 },
    ];
    limbs.forEach((b) => {
      g.add(
        buildPineBranchLimb(
          mats,
          rnd,
          trunkCurve.getPoint(b.t),
          b.a,
          b.reach,
          b.lift,
          b.th,
          b.r,
          b.h,
          1.0,
        ),
      );
    });
    const apex = buildPineNeedlePad(mats, rnd, 1.28, 1.18, 1.08);
    apex.position.copy(trunkCurve.getPoint(1.0)).add(new THREE.Vector3(0, 0.18, 0));
    g.add(apex);
  } else {
    // Sculpted Twin-Forked Scholar Pine (古拙双干松)
    g.add(buildPinePlanter(mats, rnd, 1.48));
    const hMain = 7.3 + rnd() * 1.1;
    const mainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(-0.35, 1.85, 0.12),
      new THREE.Vector3(-0.85, 4.05, -0.22),
      new THREE.Vector3(-0.45, 5.95, 0.15),
      new THREE.Vector3(-0.28, hMain, 0.05),
    ]);
    g.add(buildPineTrunkFromCurve(mainCurve, mats, 0.36, 0.095, 11, true));

    // Secondary curving companion fork diverging outward around y=2.1m
    const forkStart = mainCurve.getPoint(0.28);
    const subCurve = new THREE.CatmullRomCurve3([
      forkStart,
      new THREE.Vector3(forkStart.x + 0.92, 3.15, forkStart.z + 0.35),
      new THREE.Vector3(forkStart.x + 1.85, 4.25, forkStart.z + 0.15),
      new THREE.Vector3(forkStart.x + 2.25, 5.35, forkStart.z - 0.18),
    ]);
    g.add(buildPineTrunkFromCurve(subCurve, mats, 0.22, 0.08, 8, false));

    // Foliage pads on main tall leader
    const mainLimbs = [
      { t: 0.48, a: 2.55, reach: 2.05, lift: 0.32, r: 1.38, h: 0.98, th: 0.092 },
      { t: 0.65, a: 4.35, reach: 1.92, lift: 0.38, r: 1.28, h: 0.94, th: 0.088 },
      { t: 0.8, a: 1.45, reach: 1.52, lift: 0.42, r: 1.15, h: 0.88, th: 0.08 },
    ];
    mainLimbs.forEach((b) => {
      g.add(
        buildPineBranchLimb(
          mats,
          rnd,
          mainCurve.getPoint(b.t),
          b.a,
          b.reach,
          b.lift,
          b.th,
          b.r,
          b.h,
          1.0,
        ),
      );
    });
    const mainApex = buildPineNeedlePad(mats, rnd, 1.26, 1.16, 1.05);
    mainApex.position.copy(mainCurve.getPoint(1.0)).add(new THREE.Vector3(0, 0.16, 0));
    g.add(mainApex);

    // Foliage pads on lower sculpted companion fork
    g.add(
      buildPineBranchLimb(
        mats,
        rnd,
        subCurve.getPoint(0.65),
        0.55,
        1.62,
        0.24,
        0.075,
        1.18,
        0.84,
        0.95,
      ),
    );
    const subApex = buildPineNeedlePad(mats, rnd, 1.16, 0.96, 1.02);
    subApex.position.copy(subCurve.getPoint(1.0)).add(new THREE.Vector3(0, 0.14, 0));
    g.add(subApex);
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * Weathered Scholar-Garden Taihu Rockery Cluster (太湖石假山石) dusted with winter snow.
 */
export function createTaihuRockery(mats: MaterialLibrary, seed: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const rnd = createRng(seed);

  const pieces = [
    { x: 0, y: 0.78, z: 0, sx: 0.95, sy: 1.45, sz: 0.72, r: 0.68 },
    { x: -0.62, y: 0.44, z: 0.25, sx: 0.9, sy: 0.85, sz: 0.78, r: 0.54 },
    { x: 0.58, y: 0.52, z: -0.18, sx: 0.82, sy: 1.05, sz: 0.68, r: 0.48 },
    { x: 0.18, y: 1.38, z: 0.06, sx: 0.68, sy: 0.88, sz: 0.55, r: 0.38 },
  ];
  pieces.forEach((p, idx) => {
    const stone = new THREE.Mesh(
      new THREE.DodecahedronGeometry(p.r, 1),
      idx === 1 ? mats.bluestone : mats.taihuStone,
    );
    stone.position.set(p.x, p.y, p.z);
    stone.scale.set(p.sx, p.sy, p.sz);
    stone.rotation.set(rnd() * 0.4, rnd() * 2, rnd() * 0.3);
    stone.castShadow = true;
    stone.receiveShadow = true;
    g.add(stone);

    const snow = new THREE.Mesh(new THREE.SphereGeometry(p.r * 0.66, 8, 5), mats.snowWhite);
    snow.position.set(p.x, p.y + p.r * p.sy * 0.55, p.z);
    snow.scale.set(p.sx * 0.95, 0.22, p.sz * 0.82);
    g.add(snow);
  });

  g.scale.setScalar(scale);
  return g;
}

export type PlumPreset = "A" | "B" | "C";

/** Helper: tapered gnarled plum trunk or branch built from overlapping cylinders */
function buildTaperedBranch(
  curve: THREE.CatmullRomCurve3,
  mats: MaterialLibrary,
  rStart: number,
  rEnd: number,
  segs: number,
): THREE.Group {
  const grp = new THREE.Group();
  for (let i = 0; i < segs; i++) {
    const t0 = i / segs;
    const t1 = (i + 1) / segs;
    const p0 = curve.getPoint(t0);
    const p1 = curve.getPoint(t1);
    const dir = new THREE.Vector3().subVectors(p1, p0);
    const rb = THREE.MathUtils.lerp(rStart, rEnd, t0);
    const rt = THREE.MathUtils.lerp(rStart, rEnd, t1);
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(rt, rb, dir.length() + 0.04, 7),
      mats.darkTimber,
    );
    seg.position.copy(p0).add(p1).multiplyScalar(0.5);
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    seg.castShadow = true;
    grp.add(seg);
  }
  return grp;
}

/** Helper: lively flowering plum twig sprig fanning organically off a main bough */
function addPlumTwigSpray(
  parent: THREE.Group,
  mats: MaterialLibrary,
  rnd: () => number,
  origin: THREE.Vector3,
  dirAngle: number,
  elev: number,
  len: number,
  petalMat: THREE.Material,
  depth = 0,
) {
  const mid = new THREE.Vector3(
    origin.x + Math.cos(dirAngle) * len * 0.52 + (rnd() - 0.5) * 0.16,
    origin.y + elev * 0.45 + (rnd() - 0.5) * 0.14,
    origin.z + Math.sin(dirAngle) * len * 0.52 + (rnd() - 0.5) * 0.16,
  );
  const tip = new THREE.Vector3(
    origin.x + Math.cos(dirAngle) * len,
    origin.y + elev,
    origin.z + Math.sin(dirAngle) * len,
  );
  const curve = new THREE.CatmullRomCurve3([origin.clone(), mid, tip]);
  parent.add(buildTaperedBranch(curve, mats, depth === 0 ? 0.068 : 0.032, 0.014, depth === 0 ? 7 : 5));

  // Irregular asymmetric blossom clusters (sparse along middle, richer near lively tips)
  const samples = depth === 0 ? [0.35, 0.62, 0.85, 1.0] : [0.42, 0.72, 0.96];
  samples.forEach((t, idx) => {
    const pt = curve.getPoint(t);
    addPlumBlossomCluster(
      parent,
      new THREE.Vector3(
        pt.x + (rnd() - 0.5) * 0.22,
        pt.y + (rnd() - 0.5) * 0.18,
        pt.z + (rnd() - 0.5) * 0.22,
      ),
      idx % 2 === 0 ? petalMat : mats.blushPetal,
      (depth === 0 ? 1.45 : 1.15) + rnd() * 0.55,
    );
  });

  // Occasional subtle snow fleck perched on horizontal forks
  if (depth === 0 && rnd() > 0.45) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.095, 6, 5), mats.snowWhite);
    puff.position.copy(mid).add(new THREE.Vector3(0, 0.055, 0));
    puff.scale.set(1.25, 0.42, 0.95);
    parent.add(puff);
  }

  // Fork delicate secondary sub-twigs so plum silhouette looks airy & poetic (never a tripod!)
  if (depth === 0) {
    const subCount = 2 + (rnd() > 0.45 ? 1 : 0);
    for (let s = 0; s < subCount; s++) {
      const tJoin = 0.36 + s * 0.22 + (rnd() - 0.5) * 0.08;
      const subOrigin = curve.getPoint(THREE.MathUtils.clamp(tJoin, 0.25, 0.88));
      const subAngle = dirAngle + (s % 2 === 0 ? 1 : -1) * (0.48 + rnd() * 0.52);
      const subElev = 0.32 + rnd() * 0.75;
      const subLen = 0.68 + rnd() * 0.62;
      addPlumTwigSpray(parent, mats, rnd, subOrigin, subAngle, subElev, subLen, petalMat, 1);
    }
  }
}

/**
 * Sculptural Winter Red Plum Blossom Tree (冬日红梅树) with 3 organic branching presets (A/B/C)
 * inspired by classical Chinese ink painting (寒梅疏影) — zero rigid tripod symmetry!
 */
export function createWinterPlumTree(
  mats: MaterialLibrary,
  seed: number,
  scale = 1,
  preset?: PlumPreset,
): THREE.Group {
  const g = new THREE.Group();
  const rnd = createRng(seed);
  const chosen: PlumPreset =
    preset ?? (["A", "B", "C"][Math.abs(Math.floor(seed)) % 3] as PlumPreset);

  // Carved octagonal bluestone planter curb with frosted moss & small snow drift
  const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.08, 0.34, 8), mats.bluestone);
  planter.position.y = 0.17;
  planter.receiveShadow = true;
  g.add(planter);

  const moss = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.86, 0.06, 8), mats.pebbleMoss);
  moss.position.y = 0.33;
  g.add(moss);

  const snow = new THREE.Mesh(new THREE.SphereGeometry(0.55, 7, 5), mats.snowWhite);
  snow.position.set(0.18, 0.35, -0.14);
  snow.scale.set(1.15, 0.2, 0.85);
  g.add(snow);

  if (chosen === "A") {
    // Crooked sweeping scholar plum (斜逸寒梅)
    const dir = rnd() > 0.5 ? 1 : -1;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(dir * 0.42, 1.15, 0.15),
      new THREE.Vector3(dir * 1.12, 2.25, -0.12),
      new THREE.Vector3(dir * 0.85, 3.35, 0.18),
      new THREE.Vector3(dir * 1.48, 4.15, -0.05),
    ]);
    g.add(buildTaperedBranch(trunkCurve, mats, 0.22, 0.065, 11));

    const boughs = [
      { t: 0.46, a: dir > 0 ? 2.65 : 0.45, elev: 0.95, len: 1.75, mat: mats.plumPetal },
      { t: 0.62, a: dir > 0 ? 0.22 : 2.9, elev: 0.72, len: 2.05, mat: mats.blushPetal },
      { t: 0.78, a: 1.25 + rnd() * 0.5, elev: 1.1, len: 1.48, mat: mats.plumPetal },
      { t: 0.92, a: -1.1 + rnd() * 0.6, elev: 0.92, len: 1.25, mat: mats.blushPetal },
      { t: 1.0, a: dir > 0 ? 0.35 : 2.75, elev: 0.88, len: 1.15, mat: mats.plumPetal },
    ];
    boughs.forEach((b) =>
      addPlumTwigSpray(g, mats, rnd, trunkCurve.getPoint(b.t), b.a, b.elev, b.len, b.mat),
    );
  } else if (chosen === "B") {
    // Tall gnarled twin-limb proud plum (苍枝傲梅)
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(-0.28, 1.35, -0.12),
      new THREE.Vector3(0.24, 2.65, 0.16),
      new THREE.Vector3(-0.18, 4.15, -0.08),
      new THREE.Vector3(0.12, 5.1, 0.06),
    ]);
    g.add(buildTaperedBranch(trunkCurve, mats, 0.24, 0.07, 12));

    const boughs = [
      { t: 0.38, a: 0.85, elev: 1.15, len: 1.85, mat: mats.plumPetal },
      { t: 0.54, a: 3.45, elev: 0.92, len: 1.92, mat: mats.blushPetal },
      { t: 0.68, a: 5.05, elev: 1.22, len: 1.68, mat: mats.plumPetal },
      { t: 0.8, a: 1.95, elev: 1.05, len: 1.48, mat: mats.blushPetal },
      { t: 0.92, a: 4.1, elev: 0.9, len: 1.2, mat: mats.plumPetal },
      { t: 1.0, a: 0.4, elev: 0.78, len: 1.05, mat: mats.blushPetal },
    ];
    boughs.forEach((b) =>
      addPlumTwigSpray(g, mats, rnd, trunkCurve.getPoint(b.t), b.a, b.elev, b.len, b.mat),
    );
  } else {
    // Low graceful arching courtyard plum (疏影矮梅)
    const dir = rnd() > 0.5 ? 1 : -1;
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(dir * 0.55, 0.95, -0.2),
      new THREE.Vector3(dir * 1.45, 1.85, 0.15),
      new THREE.Vector3(dir * 2.15, 2.55, 0.05),
    ]);
    g.add(buildTaperedBranch(trunkCurve, mats, 0.21, 0.06, 9));

    const boughs = [
      { t: 0.42, a: dir > 0 ? 2.1 : 1.05, elev: 1.18, len: 1.52, mat: mats.blushPetal },
      { t: 0.65, a: dir > 0 ? -0.45 : 3.55, elev: 0.98, len: 1.68, mat: mats.plumPetal },
      { t: 0.84, a: 1.65, elev: 1.15, len: 1.38, mat: mats.plumPetal },
      { t: 1.0, a: dir > 0 ? 0.18 : 2.95, elev: 0.68, len: 1.32, mat: mats.blushPetal },
    ];
    boughs.forEach((b) =>
      addPlumTwigSpray(g, mats, rnd, trunkCurve.getPoint(b.t), b.a, b.elev, b.len, b.mat),
    );
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * High-detail Segmented Bamboo Grove (高精翠竹丛).
 * Features individual tapered culm internodes, double-flared bamboo node ridges (竹节),
 * diagonal branching twigs, and fanned sprays of curved lanceolate bamboo leaves.
 */
export function createBambooGrove(mats: MaterialLibrary, seed: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  const rnd = createRng(seed);

  // Subtle snow-dusted mossy garden stone border grounding the bamboo cluster
  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.26, 0.24, 8), mats.bluestone);
  baseRing.position.y = 0.12;
  g.add(baseRing);
  const mossCap = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.06, 0.08, 8), mats.pebbleMoss);
  mossCap.position.y = 0.23;
  g.add(mossCap);

  // Elongated curved diamond bamboo leaf blade geometry (ShapeGeometry)
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.085, 0.18, 0.035, 0.52);
  leafShape.quadraticCurveTo(0, 0.68, 0, 0.72);
  leafShape.quadraticCurveTo(0, 0.68, -0.035, 0.52);
  leafShape.quadraticCurveTo(-0.085, 0.18, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 5);
  // Slight gentle arch drooping naturally
  const posAttr = leafGeo.attributes.position as THREE.BufferAttribute;
  for (let vi = 0; vi < posAttr.count; vi++) {
    const ly = posAttr.getY(vi);
    posAttr.setZ(vi, -ly * ly * 0.22);
  }
  leafGeo.computeVertexNormals();
  const leafDoubleMat = mats.pineGreen;
  const leafAltMat = mats.bambooMat;

  const count = 7;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.45;
    const dist = 0.22 + rnd() * 0.68;
    const segCount = 6 + Math.floor(rnd() * 3);
    const segLen = 0.72 + rnd() * 0.16;
    const baseRadius = 0.082 + rnd() * 0.022;

    const culmGrp = new THREE.Group();
    culmGrp.position.set(Math.cos(a) * dist, 0.2, Math.sin(a) * dist);
    const leanZ = (rnd() - 0.5) * 0.14;
    const leanX = (rnd() - 0.5) * 0.12;
    culmGrp.rotation.set(leanX, rnd() * Math.PI * 2, leanZ);

    let curY = 0;
    for (let s = 0; s < segCount; s++) {
      const t = s / segCount;
      const rBot = THREE.MathUtils.lerp(baseRadius, baseRadius * 0.46, t);
      const rTop = THREE.MathUtils.lerp(baseRadius, baseRadius * 0.46, (s + 1) / segCount);

      // Individual tapered bamboo internode segment
      const internode = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, segLen - 0.02, 10),
        mats.bambooMat,
      );
      internode.position.y = curY + segLen * 0.5;
      internode.castShadow = true;
      culmGrp.add(internode);

      curY += segLen;

      // Prominent DOUBLE-FLARED bamboo node ridge (竹节)
      const lowerRidge = new THREE.Mesh(
        new THREE.TorusGeometry(rTop * 1.12, 0.014, 6, 12),
        mats.bambooDark,
      );
      lowerRidge.rotation.x = Math.PI / 2;
      lowerRidge.position.y = curY - 0.024;
      culmGrp.add(lowerRidge);

      const upperRidge = new THREE.Mesh(
        new THREE.TorusGeometry(rTop * 1.08, 0.011, 6, 12),
        mats.bambooMat,
      );
      upperRidge.rotation.x = Math.PI / 2;
      upperRidge.position.y = curY + 0.014;
      culmGrp.add(upperRidge);

      // Delicate diagonal branching twigs & fanned drooping sprays of curved bamboo leaves on upper half
      if (s >= Math.floor(segCount * 0.38)) {
        const twigCount = s === segCount - 1 ? 2 : 1;
        for (let tw = 0; tw < twigCount; tw++) {
          const twAngle = s * 2.2 + tw * 2.6 + rnd() * 0.8;
          const twigLen = 0.52 + rnd() * 0.34;

          const twigPivot = new THREE.Group();
          twigPivot.position.y = curY;
          twigPivot.rotation.y = twAngle;

          const twig = new THREE.Mesh(
            new THREE.CylinderGeometry(0.008, 0.016, twigLen, 5),
            mats.bambooDark,
          );
          twig.position.set(twigLen * 0.35, twigLen * 0.35, 0);
          twig.rotation.z = -0.82;
          twigPivot.add(twig);

          // Fan of 5 curved elongated bamboo blades at twig tip
          const leafCount = 5;
          for (let l = 0; l < leafCount; l++) {
            const spread = ((l / (leafCount - 1)) - 0.5) * 1.35;
            const blade = new THREE.Mesh(
              leafGeo,
              (l + s) % 2 === 0 ? leafDoubleMat : leafAltMat,
            );
            blade.position.set(twigLen * 0.62, twigLen * 0.62, 0);
            blade.rotation.order = "YXZ";
            blade.rotation.set(1.08 + rnd() * 0.25, spread, (rnd() - 0.5) * 0.25);
            blade.scale.setScalar(0.88 + rnd() * 0.34);
            twigPivot.add(blade);
          }

          culmGrp.add(twigPivot);
        }
      }
    }

    g.add(culmGrp);
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * Sculptural Spirit Sheep (祥瑞玉羊) with contoured anatomy, two-joint walking legs,
 * ribbed spiral horns, expressive jade eyes, twitching ears, and independent head turning.
 */
export interface SpiritSheepRig {
  group: THREE.Group;
  neckPivot: THREE.Group;
  headPivot: THREE.Group;
  ears: THREE.Group[];
  frontLegs: { upper: THREE.Group; lower: THREE.Group }[];
  backLegs: { upper: THREE.Group; lower: THREE.Group }[];
  tailPivot: THREE.Group;
}

export function createSpiritSheep(mats: MaterialLibrary): SpiritSheepRig {
  const group = new THREE.Group();

  // Slender, graceful anatomical torso: clean chest above legs, gently tucked lower belly, rounded rump
  const torsoPts: THREE.Vector2[] = [
    new THREE.Vector2(0.03, -0.78),
    new THREE.Vector2(0.24, -0.7),
    new THREE.Vector2(0.36, -0.5),
    new THREE.Vector2(0.37, -0.26),
    new THREE.Vector2(0.33, -0.02),
    new THREE.Vector2(0.35, 0.24),
    new THREE.Vector2(0.34, 0.44),
    new THREE.Vector2(0.26, 0.6),
    new THREE.Vector2(0.14, 0.69),
    new THREE.Vector2(0.03, 0.72),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 24);
  torsoGeo.rotateX(Math.PI / 2);
  const torso = new THREE.Mesh(torsoGeo, mats.ivorySheep);
  torso.position.set(0, 0.24, 0);
  torso.scale.set(0.84, 0.88, 1.04);
  torso.castShadow = true;
  group.add(torso);

  // Refined close-fitting wool coat tufts — slimmer overall silhouette, NO protruding front belly!
  const tuftGeo = new THREE.SphereGeometry(1, 14, 12);
  const tufts: [number, number, number, number, number, number][] = [
    // Subtle sculpted spine ridge
    [0, 0.47, 0.34, 0.27, 0.19, 0.28],
    [0, 0.49, 0.06, 0.27, 0.18, 0.29],
    [0, 0.48, -0.2, 0.27, 0.19, 0.28],
    [0, 0.44, -0.44, 0.25, 0.18, 0.26],
    // Smooth high shoulder & chest fleece (tucked UP and BACK above front legs!)
    [0.21, 0.31, 0.3, 0.21, 0.2, 0.24],
    [-0.21, 0.31, 0.3, 0.21, 0.2, 0.24],
    [0, 0.27, 0.5, 0.22, 0.2, 0.2],
    // Trim mid flanks
    [0.23, 0.25, 0.02, 0.19, 0.21, 0.26],
    [-0.23, 0.25, 0.02, 0.19, 0.21, 0.26],
    [0.23, 0.28, -0.24, 0.21, 0.2, 0.25],
    [-0.23, 0.28, -0.24, 0.21, 0.2, 0.25],
    // Soft upper skirt tufts blending into shoulder/thigh joints while keeping underbelly trim & tucked
    [0.19, 0.09, 0.18, 0.17, 0.15, 0.22],
    [-0.19, 0.09, 0.18, 0.17, 0.15, 0.22],
    [0.19, 0.11, -0.2, 0.18, 0.16, 0.22],
    [-0.19, 0.11, -0.2, 0.18, 0.16, 0.22],
    // Clean rounded rump
    [0.19, 0.27, -0.48, 0.2, 0.2, 0.22],
    [-0.19, 0.27, -0.48, 0.2, 0.2, 0.22],
    [0, 0.23, -0.6, 0.22, 0.19, 0.2],
    [0, 0.38, -0.54, 0.2, 0.17, 0.18],
  ];
  tufts.forEach(([x, y, z, sx, sy, sz], idx) => {
    const t = new THREE.Mesh(tuftGeo, mats.ivorySheep);
    t.position.set(x, y, z);
    t.scale.set(sx, sy, sz);
    t.rotation.set((idx % 3) * 0.16, (idx % 5) * 0.26, 0);
    t.castShadow = true;
    group.add(t);
  });

  // Fitted auspicious lacquer-red collar with gold trim & brass bell tucked cleanly against base of neck
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.036, 10, 28), mats.lacquerRed);
  collar.position.set(0, 0.38, 0.5);
  collar.rotation.x = Math.PI * 0.29;
  group.add(collar);

  const collarGoldTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.255, 0.01, 8, 28),
    mats.antiqueGold,
  );
  collarGoldTrim.position.set(0, 0.385, 0.51);
  collarGoldTrim.rotation.x = Math.PI * 0.29;
  group.add(collarGoldTrim);

  const bellCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 14, 12),
    mats.burnishedBrass,
  );
  bellCap.position.set(0, 0.165, 0.71);
  group.add(bellCap);

  const bellRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.01, 6, 16),
    mats.antiqueGold,
  );
  bellRim.position.set(0, 0.15, 0.71);
  bellRim.rotation.x = Math.PI * 0.5;
  group.add(bellRim);

  [-0.048, 0.048].forEach((ox) => {
    const ribbon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.018, 0.14, 6),
      mats.tasselMat,
    );
    ribbon.position.set(ox, 0.105, 0.695);
    ribbon.rotation.z = ox > 0 ? 0.2 : -0.2;
    group.add(ribbon);
  });

  // Slender sculpted neck rising gracefully from high shoulders (with smooth wool transition)
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.42, 0.48);

  const neckPts: THREE.Vector2[] = [
    new THREE.Vector2(0.23, 0.0),
    new THREE.Vector2(0.195, 0.2),
    new THREE.Vector2(0.162, 0.4),
    new THREE.Vector2(0.145, 0.52),
  ];
  const neckGeo = new THREE.LatheGeometry(neckPts, 18);
  const neck = new THREE.Mesh(neckGeo, mats.ivorySheep);
  neck.position.set(0, -0.04, 0.02);
  neck.rotation.x = 0.46;
  neck.castShadow = true;
  neckPivot.add(neck);

  // Subtle close-cropped throat wool ruff smoothing neck-to-chest blend
  [-0.1, 0, 0.1].forEach((ox, i) => {
    const ruff = new THREE.Mesh(tuftGeo, mats.ivorySheep);
    ruff.position.set(ox, 0.1 + (i === 1 ? 0.03 : 0), 0.15 + (i === 1 ? 0.02 : 0));
    ruff.scale.set(0.115, 0.095, 0.105);
    neckPivot.add(ruff);
  });

  // Refined ovine skull: balanced elongated cranium, gentle forehead bridge, soft cheeks & RECESSED almond eyes!
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.46, 0.3);

  // Cranial dome (smooth elongated oval, narrower across temples than before)
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.205, 20, 18), mats.ivorySheep);
  skull.scale.set(0.84, 0.88, 1.12);
  skull.position.set(0, 0.02, -0.01);
  skull.castShadow = true;
  headPivot.add(skull);

  // Smooth shorter tapered nasal bridge + muzzle tucked gracefully into the skull
  const snoutPts: THREE.Vector2[] = [
    new THREE.Vector2(0.042, 0.27),
    new THREE.Vector2(0.09, 0.22),
    new THREE.Vector2(0.125, 0.14),
    new THREE.Vector2(0.15, 0.05),
    new THREE.Vector2(0.172, -0.02),
  ];
  const snoutGeo = new THREE.LatheGeometry(snoutPts, 20);
  snoutGeo.rotateX(Math.PI * 0.54);
  const snout = new THREE.Mesh(snoutGeo, mats.ivorySheep);
  snout.scale.set(0.86, 0.84, 1.0);
  snout.position.set(0, -0.018, 0.075);
  headPivot.add(snout);

  // Subtle cheekbone / temple contours framing the recessed eye sockets
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), mats.ivorySheep);
    brow.position.set(side * 0.118, 0.095, 0.12);
    brow.scale.set(0.82, 0.52, 1.25);
    headPivot.add(brow);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), mats.ivorySheep);
    cheek.position.set(side * 0.115, -0.04, 0.14);
    cheek.scale.set(0.75, 0.65, 1.18);
    headPivot.add(cheek);
  });

  // Trim elegant crown wool forelock
  [
    [0, 0.2, 0.02, 0.125, 0.075, 0.115],
    [0.075, 0.18, 0.06, 0.085, 0.062, 0.085],
    [-0.075, 0.18, 0.06, 0.085, 0.062, 0.085],
    [0, 0.19, -0.075, 0.11, 0.07, 0.095],
  ].forEach(([cx, cy, cz, sx, sy, sz]) => {
    const fore = new THREE.Mesh(tuftGeo, mats.ivorySheep);
    fore.position.set(cx, cy, cz);
    fore.scale.set(sx, sy, sz);
    headPivot.add(fore);
  });

  // Delicate blush muzzle tip with subtle nostril dots & refined chin
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 10), mats.blushPetal);
  nose.position.set(0, -0.056, 0.335);
  nose.scale.set(1.08, 0.66, 0.56);
  headPivot.add(nose);

  [-0.022, 0.022].forEach((nx) => {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 8, 6), mats.darkTimber);
    nostril.position.set(nx, -0.052, 0.365);
    headPivot.add(nostril);
  });

  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), mats.ivorySheep);
  chin.position.set(0, -0.09, 0.292);
  chin.scale.set(1.1, 0.54, 0.9);
  headPivot.add(chin);

  // Calm, lively RECESSED almond-shaped eyes nestled flush inside the sculpted brow & cheek!
  const ears: THREE.Group[] = [];
  [-1, 1].forEach((side) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(side * 0.132, 0.032, 0.135);
    eyeGrp.rotation.set(0.06, side * 0.62, side * -0.08);

    // Flattened almond dark-jade eyeball set deep into skull (zero goldfish bulge!)
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 14), mats.jadeEye);
    eye.scale.set(0.55, 0.8, 1.08);
    eyeGrp.add(eye);

    // Flush warm upper eyelid contour hugging the eye surface seamlessly
    const lid = new THREE.Mesh(
      new THREE.TorusGeometry(0.038, 0.009, 6, 14, Math.PI * 0.92),
      mats.ivorySheep,
    );
    lid.scale.set(0.68, 0.92, 1.15);
    lid.position.set(side * 0.004, 0.006, 0.006);
    lid.rotation.y = Math.PI * 0.5;
    lid.rotation.x = 0.08;
    eyeGrp.add(lid);

    // Tiny subtle lower inner corner rim
    const lowerLid = new THREE.Mesh(
      new THREE.TorusGeometry(0.035, 0.006, 6, 12, Math.PI * 0.7),
      mats.ivorySheep,
    );
    lowerLid.scale.set(0.62, 0.76, 1.06);
    lowerLid.position.set(side * 0.003, -0.004, 0.006);
    lowerLid.rotation.y = Math.PI * 0.5;
    lowerLid.rotation.z = Math.PI * 1.15;
    eyeGrp.add(lowerLid);

    // Crisp tiny eye-sparkle glint flush on the outer front quadrant (never sticking out!)
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 8, 8), mats.eyeGlintMat);
    glint.position.set(side * 0.017, 0.012, 0.019);
    eyeGrp.add(glint);

    // Secondary soft pinpoint catchlight for lifelike warmth
    const glint2 = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 6, 6), mats.eyeGlintMat);
    glint2.position.set(side * 0.016, -0.008, -0.012);
    eyeGrp.add(glint2);

    headPivot.add(eyeGrp);

    // Sculpted drooping leaf-shaped ear with warm blush inner lining
    const earPivot = new THREE.Group();
    earPivot.position.set(side * 0.175, 0.08, -0.03);

    const earOuter = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), mats.ivorySheep);
    earOuter.scale.set(1.55, 0.36, 0.62);
    earOuter.position.set(side * 0.118, -0.042, -0.018);
    earOuter.rotation.z = side * -0.48;
    earPivot.add(earOuter);

    const earInner = new THREE.Mesh(new THREE.SphereGeometry(0.076, 10, 8), mats.blushPetal);
    earInner.scale.set(1.4, 0.22, 0.48);
    earInner.position.set(side * 0.12, -0.054, 0.004);
    earInner.rotation.z = side * -0.48;
    earPivot.add(earInner);

    headPivot.add(earPivot);
    ears.push(earPivot);

    // Refined tapered spiral ribbed golden ram horns emerging naturally above the temples
    const hornCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.082, 0.168, -0.025),
      new THREE.Vector3(side * 0.245, 0.32, -0.14),
      new THREE.Vector3(side * 0.39, 0.2, -0.32),
      new THREE.Vector3(side * 0.335, -0.06, -0.37),
      new THREE.Vector3(side * 0.24, -0.12, -0.19),
    ]);
    const hornSteps = 18;
    for (let s = 0; s < hornSteps; s++) {
      const t0 = s / hornSteps;
      const t1 = (s + 1) / hornSteps;
      const p0 = hornCurve.getPoint(t0);
      const p1 = hornCurve.getPoint(t1);
      const dir = new THREE.Vector3().subVectors(p1, p0);
      const rBot = THREE.MathUtils.lerp(0.066, 0.014, Math.pow(t0, 0.85));
      const rTop = THREE.MathUtils.lerp(0.066, 0.012, Math.pow(t1, 0.85));
      const hSeg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, dir.length() + 0.015, 10),
        s % 2 === 0 ? mats.burnishedBrass : mats.antiqueGold,
      );
      hSeg.position.copy(p0).add(p1).multiplyScalar(0.5);
      hSeg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      headPivot.add(hSeg);
    }
  });

  neckPivot.add(headPivot);
  group.add(neckPivot);

  // Sculpted organic shoulder blades / hind thighs merging smoothly into the slender torso!
  // Exact kinematic leg reach: hip pivot y = 0.04, knee y = -0.40, flat hoof sole y = -0.48 (total reach = 0.88 -> sole at local y = -0.84!)
  const upperLegPts: THREE.Vector2[] = [
    new THREE.Vector2(0.056, -0.4),
    new THREE.Vector2(0.068, -0.26),
    new THREE.Vector2(0.105, -0.09),
    new THREE.Vector2(0.135, 0.06),
    new THREE.Vector2(0.125, 0.16),
    new THREE.Vector2(0.06, 0.22),
  ];
  const upperLegGeo = new THREE.LatheGeometry(upperLegPts, 14);

  const buildLeg = (x: number, y: number, z: number, isBack: boolean) => {
    const upper = new THREE.Group();
    upper.position.set(x, y, z);

    // Muscle / fleece shoulder blade (front) or rounded haunch (back) tucked smoothly INTO the ribcage/rump
    const musclePad = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 12), mats.ivorySheep);
    if (isBack) {
      musclePad.scale.set(0.13, 0.22, 0.19);
      musclePad.position.set(x > 0 ? -0.025 : 0.025, 0.1, -0.03);
      musclePad.rotation.x = 0.22;
    } else {
      musclePad.scale.set(0.118, 0.2, 0.155);
      musclePad.position.set(x > 0 ? -0.022 : 0.022, 0.09, 0.02);
      musclePad.rotation.x = -0.2;
    }
    musclePad.castShadow = true;
    upper.add(musclePad);

    // Tapered organic upper limb seamlessly transitioning from muscle pad to knee/hock
    const upperMesh = new THREE.Mesh(upperLegGeo, mats.ivorySheep);
    upperMesh.scale.set(isBack ? 0.96 : 0.88, 1.0, isBack ? 1.15 : 0.96);
    upperMesh.castShadow = true;
    upper.add(upperMesh);

    const lower = new THREE.Group();
    lower.position.set(0, -0.4, 0);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), mats.ivorySheep);
    knee.scale.set(0.95, 1.05, 1.05);
    lower.add(knee);

    const shinMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.054, 0.038, 0.37, 12),
      mats.ivorySheep,
    );
    shinMesh.position.y = -0.185;
    shinMesh.castShadow = true;
    lower.add(shinMesh);

    // Subtle ankle fetlock tuft & slender golden anklet
    const fetlock = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 6), mats.ivorySheep);
    fetlock.position.set(0, -0.35, -0.01);
    fetlock.scale.set(1.02, 0.62, 1.12);
    lower.add(fetlock);

    const anklet = new THREE.Mesh(
      new THREE.TorusGeometry(0.042, 0.007, 6, 12),
      mats.antiqueGold,
    );
    anklet.position.y = -0.36;
    anklet.rotation.x = Math.PI * 0.5;
    lower.add(anklet);

    // Flat-bottomed split two-toed cloven hoof (偶蹄) resting EXACTLY at y = -0.48!
    [-0.02, 0.02].forEach((hx) => {
      const toe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.021, 0.028, 0.11, 8),
        mats.darkTimber,
      );
      toe.position.set(hx, -0.425, 0.01);
      lower.add(toe);
    });

    upper.add(lower);
    group.add(upper);
    return { upper, lower };
  };

  // Pivots set snugly inside the lower flank curve (all 4 soles strictly coplanar at local y = -0.84)
  const frontLegs = [
    buildLeg(-0.175, 0.04, 0.38, false),
    buildLeg(0.175, 0.04, 0.38, false),
  ];
  const backLegs = [
    buildLeg(-0.185, 0.04, -0.41, true),
    buildLeg(0.185, 0.04, -0.41, true),
  ];

  // Multi-puff graceful drooping fluffy tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.3, -0.7);
  [
    [0, -0.03, -0.07, 0.1, 0.1, 0.11],
    [0, -0.1, -0.13, 0.088, 0.1, 0.105],
    [0, -0.17, -0.16, 0.07, 0.085, 0.085],
  ].forEach(([tx, ty, tz, sx, sy, sz]) => {
    const tMesh = new THREE.Mesh(tuftGeo, mats.ivorySheep);
    tMesh.position.set(tx, ty, tz);
    tMesh.scale.set(sx, sy, sz);
    tailPivot.add(tMesh);
  });
  group.add(tailPivot);

  return { group, neckPivot, headPivot, ears, frontLegs, backLegs, tailPivot };
}

/**
 * True Classical Chinese Grand Residence Gatehouse (宅院广亮大门)
 * with LIFTED roof eaves so the entire "东北育才团拜会 · 2027" plaque has generous clear headroom!
 */
export interface CourtyardGateRig {
  group: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
}

export function createCourtyardGate(
  mats: MaterialLibrary,
  _textures: ProceduralTextureSet,
): CourtyardGateRig {
  const group = new THREE.Group();

  const openingHalfW = 3.2;
  const openingH = 5.45;

  // Continuous stone threshold & outer stepped base
  const baseStep1 = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.28, 3.9), mats.warmStone);
  baseStep1.position.set(0, 0.14, 0.2);
  baseStep1.receiveShadow = true;
  group.add(baseStep1);

  const threshold = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.34, 1.9), mats.warmStone);
  threshold.position.set(0, 0.42, 0.0);
  threshold.receiveShadow = true;
  group.add(threshold);

  // Continuous enclosing red-plaster perimeter front wall Wings SHORTENED cleanly to ±31.0m
  // so the front compound wall NEVER cuts into distant mountains!
  [-1, 1].forEach((side) => {
    const wallWidth = 27.6; // Inner x=±3.10 -> Outer x=±30.70 (meets corner watch pilaster at ±31.0!)
    const wall = new THREE.Mesh(new THREE.BoxGeometry(wallWidth, 5.8, 1.25), mats.crimsonWall);
    wall.position.set(side * (openingHalfW + wallWidth * 0.5 - 0.1), 2.9, -0.05);
    wall.receiveShadow = true;
    wall.castShadow = true;
    group.add(wall);

    // Bluestone lower base plinth (墙裙)
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(wallWidth + 0.2, 0.95, 1.48), mats.bluestone);
    plinth.position.set(side * (openingHalfW + wallWidth * 0.5 - 0.1), 0.475, -0.05);
    group.add(plinth);

    // Periodic structural masonry pilasters & inlaid garden lattice windows (漏窗)
    [11.5, 20.5].forEach((px) => {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.25, 1.65), mats.crimsonWall);
      pilaster.position.set(side * px, 3.125, -0.05);
      group.add(pilaster);
      const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.28, 1.9), mats.roofTile);
      pCap.position.set(side * px, 6.38, -0.05);
      group.add(pCap);
    });

    [16.0, 25.4].forEach((wx) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 1.38), mats.wallLatticeMat);
      win.position.set(side * wx, 3.1, -0.05);
      group.add(win);
    });

    // Corner square watch pilaster capping the outer end cleanly at x = ±31.0
    const cornerPillar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 6.85, 1.95), mats.crimsonWall);
    cornerPillar.position.set(side * 31.0, 3.425, -0.05);
    cornerPillar.castShadow = true;
    group.add(cornerPillar);

    const cornerCap = new THREE.Mesh(new THREE.ConeGeometry(1.85, 0.95, 4), mats.roofTile);
    cornerCap.rotation.y = Math.PI / 4;
    cornerCap.position.set(side * 31.0, 7.3, -0.05);
    group.add(cornerCap);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(wallWidth + 0.6, 0.42, 1.92), mats.roofTile);
    coping.position.set(side * (openingHalfW + wallWidth * 0.5 - 0.1), 5.95, -0.05);
    group.add(coping);

    const ridgeTrim = new THREE.Mesh(new THREE.BoxGeometry(wallWidth + 0.6, 0.18, 0.38), mats.tileSlate);
    ridgeTrim.position.set(side * (openingHalfW + wallWidth * 0.5 - 0.1), 6.24, -0.05);
    group.add(ridgeTrim);

    // Tall masonry gatehouse jamb piers rising cleanly to meet the raised roof eaves (y = 8.45)
    const jambPier = new THREE.Mesh(new THREE.BoxGeometry(1.32, 8.45, 2.08), mats.crimsonWall);
    jambPier.position.set(side * (openingHalfW + 0.58), 4.225, 0.0);
    jambPier.castShadow = true;
    group.add(jambPier);

    // Inner matte wood door frame post directly contacting door hinge edge
    const woodPost = new THREE.Mesh(new THREE.BoxGeometry(0.32, openingH + 0.4, 0.72), mats.darkTimber);
    woodPost.position.set(side * (openingHalfW + 0.04), openingH * 0.5 + 0.52, 0.15);
    group.add(woodPost);

    // Classical carved drum stone guards (青石抱鼓石) matching courtyard bluestone masonry
    const guardBase = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.58, 1.46), mats.bluestone);
    guardBase.position.set(side * (openingHalfW + 0.95), 0.57, 1.42);
    guardBase.castShadow = true;
    guardBase.receiveShadow = true;
    group.add(guardBase);

    const guardDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.42, 22), mats.bluestone);
    guardDrum.rotation.z = Math.PI / 2;
    guardDrum.position.set(side * (openingHalfW + 0.95), 1.24, 1.38);
    guardDrum.castShadow = true;
    guardDrum.receiveShadow = true;
    group.add(guardDrum);

    // Subtle recessed carved rim ring on both sides of the bluestone drum
    [-0.215, 0.215].forEach((ox) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.022, 6, 20),
        mats.tileSlate,
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.set(side * (openingHalfW + 0.95) + ox, 1.24, 1.38);
      group.add(ring);
    });

    // Hanging red silk gate lanterns positioned outward so they frame — never block — the plaque!
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.1, 0.1), mats.agedWalnutWood);
    bracket.position.set(side * 4.28, 6.26, 1.42);
    group.add(bracket);

    const eaveLantern = createChineseLantern(mats, 0.88, 0.45);
    eaveLantern.position.set(side * 4.55, 5.42, 1.55);
    group.add(eaveLantern);
  });

  // Solid overhead transom/frieze filling ENTIRE zone y=5.45..8.45 (ZERO light gaps!)
  const upperFrieze = new THREE.Mesh(
    new THREE.BoxGeometry(openingHalfW * 2 + 2.6, 3.0, 2.02),
    mats.darkTimber,
  );
  upperFrieze.position.set(0, 6.95, 0.02);
  group.add(upperFrieze);

  const innerHeader = new THREE.Mesh(
    new THREE.BoxGeometry(openingHalfW * 2 + 0.4, 0.56, 1.2),
    mats.matteGateWood,
  );
  innerHeader.position.set(0, openingH + 0.28, 0.12);
  group.add(innerHeader);

  // Carved horizontal gold eave bands above doors & directly under raised roof eaves
  const lowerGoldTrim = new THREE.Mesh(
    new THREE.BoxGeometry(openingHalfW * 2 + 2.8, 0.14, 2.24),
    mats.antiqueGold,
  );
  lowerGoldTrim.position.set(0, 5.88, 0.06);
  group.add(lowerGoldTrim);

  const upperWalnutBeam = new THREE.Mesh(
    new THREE.BoxGeometry(openingHalfW * 2 + 4.4, 0.22, 2.48),
    mats.agedWalnutWood,
  );
  upperWalnutBeam.position.set(0, 8.1, 0.08);
  group.add(upperWalnutBeam);

  // Authentic matte aged walnut wood dougong bracket blocks (斗拱) & horizontal lintels — ZERO pink lacquer glare!
  for (let bx = -4.8; bx <= 4.81; bx += 0.96) {
    const corbel = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 2.75), mats.agedWalnutWood);
    corbel.position.set(bx, 8.28, 0.08);
    group.add(corbel);

    const endCap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.08), mats.antiqueGold);
    endCap.position.set(bx, 8.28, 1.47);
    group.add(endCap);
  }

  // Exposed wooden rafters (椽子) lining underneath front & back overhanging eaves
  const rafterGeo = new THREE.BoxGeometry(0.12, 0.11, 1.35);
  const rafterCount = 26;
  const rafters = new THREE.InstancedMesh(rafterGeo, mats.agedWalnutWood, rafterCount * 2);
  const rDummy = new THREE.Object3D();
  let rIdx = 0;
  for (let i = 0; i < rafterCount; i++) {
    const rx = -6.25 + (i / (rafterCount - 1)) * 12.5;
    [-1, 1].forEach((dir) => {
      rDummy.position.set(rx, 8.48, dir * 1.82);
      rDummy.rotation.set(dir * 0.24, 0, 0);
      rDummy.scale.setScalar(1);
      rDummy.updateMatrix();
      rafters.setMatrixAt(rIdx++, rDummy.matrix);
    });
  }
  rafters.computeBoundingSphere();
  group.add(rafters);

  // TRUE 3D CONCAVE DOUBLE-SLOPED CHINESE TILE ROOF (前后双坡悬山瓦顶)
  // Front/back concave sweep profiles along Z extruded across X ∈ [-6.7, +6.7]
  const roofHalfW = 6.7;
  const roofHalfD = 2.58;
  const eaveY = 8.44; // Generous 0.69m clearance above plaque top (7.75)!
  const ridgeLift = 2.58;
  const roofYAt = (zAbs: number) => {
    const t = Math.min(1, zAbs / roofHalfD);
    return eaveY + Math.pow(1 - t, 1.55) * ridgeLift;
  };

  const crossSection = new THREE.Shape();
  crossSection.moveTo(-roofHalfD, eaveY - 0.18);
  crossSection.lineTo(roofHalfD, eaveY - 0.18);
  // Front concave slope up to main ridge
  for (let i = 10; i >= 0; i--) {
    const z = (i / 10) * roofHalfD;
    crossSection.lineTo(z, roofYAt(z));
  }
  // Back concave slope down to back eave
  for (let i = 1; i <= 10; i++) {
    const z = -(i / 10) * roofHalfD;
    crossSection.lineTo(z, roofYAt(Math.abs(z)));
  }
  crossSection.closePath();

  const roofDeckGeo = new THREE.ExtrudeGeometry(crossSection, {
    depth: roofHalfW * 2,
    bevelEnabled: false,
  });
  roofDeckGeo.translate(0, 0, -roofHalfW);
  roofDeckGeo.rotateY(Math.PI / 2);
  const roofDeck = new THREE.Mesh(roofDeckGeo, mats.roofTile);
  roofDeck.castShadow = true;
  roofDeck.receiveShadow = true;
  group.add(roofDeck);

  // Sculpted 3D cylindrical barrel tiles (筒瓦) arrayed cleanly across BOTH front & back concave slopes!
  const tileCols = 27;
  const tileSegs = 6;
  const tileGeo = new THREE.CylinderGeometry(0.088, 0.092, 1.0, 7);
  tileGeo.rotateX(Math.PI / 2);
  const tilesMesh = new THREE.InstancedMesh(tileGeo, mats.tileSlate, tileCols * tileSegs * 2);
  const tDummy = new THREE.Object3D();
  let tIdx = 0;
  for (let c = 0; c < tileCols; c++) {
    const tx = -6.48 + (c / (tileCols - 1)) * 12.96;
    [-1, 1].forEach((dir) => {
      for (let s = 0; s < tileSegs; s++) {
        const z0 = (s / tileSegs) * roofHalfD;
        const z1 = ((s + 1) / tileSegs) * roofHalfD;
        const y0 = roofYAt(z0);
        const y1 = roofYAt(z1);
        const dz = (z1 - z0) * dir;
        const dy = y1 - y0;
        const segLen = Math.hypot(dz, dy) + 0.04;
        tDummy.position.set(tx, (y0 + y1) * 0.5 + 0.04, (z0 + z1) * 0.5 * dir);
        tDummy.rotation.set(-Math.atan2(dy, dz), 0, 0);
        tDummy.scale.set(1, 0.72, segLen);
        tDummy.updateMatrix();
        tilesMesh.setMatrixAt(tIdx++, tDummy.matrix);
      }
    });
  }
  tilesMesh.computeBoundingSphere();
  group.add(tilesMesh);

  // Round glazed eave-end drip tiles (瓦当) lining every tile column along front & back eaves!
  const wadangGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.08, 10);
  wadangGeo.rotateX(Math.PI / 2);
  const wadangMesh = new THREE.InstancedMesh(wadangGeo, mats.antiqueGold, tileCols * 2);
  let wIdx = 0;
  for (let c = 0; c < tileCols; c++) {
    const tx = -6.48 + (c / (tileCols - 1)) * 12.96;
    [-1, 1].forEach((dir) => {
      tDummy.position.set(tx, eaveY + 0.02, dir * (roofHalfD + 0.02));
      tDummy.rotation.set(0, 0, 0);
      tDummy.scale.set(1, 1, 1);
      tDummy.updateMatrix();
      wadangMesh.setMatrixAt(wIdx++, tDummy.matrix);
    });
  }
  wadangMesh.computeBoundingSphere();
  group.add(wadangMesh);

  // Side sloped gable ridges (垂脊) + subtle triangular gable end infill walls (山墙)
  [-1, 1].forEach((sx) => {
    const gable = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 2.25, 3.6),
      mats.agedWalnutWood,
    );
    gable.position.set(sx * 5.0, 9.25, 0.0);
    // Clip visually inside roof by making smaller triangular ridge cap + bargeboard trim
    gable.scale.set(1, 0.52, 0.9);
    group.add(gable);

    [-1, 1].forEach((dir) => {
      const bargeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 6.62, roofYAt(0) + 0.14, 0),
        new THREE.Vector3(sx * 6.62, roofYAt(roofHalfD * 0.5) + 0.12, dir * roofHalfD * 0.5),
        new THREE.Vector3(sx * 6.68, eaveY + 0.14, dir * (roofHalfD + 0.08)),
      ]);
      const barge = new THREE.Mesh(
        new THREE.TubeGeometry(bargeCurve, 10, 0.13, 6, false),
        mats.tileSlate,
      );
      group.add(barge);

      // Upturned golden corner tip ornament (脊兽)
      const tipOrn = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), mats.antiqueGold);
      tipOrn.position.set(sx * 6.72, eaveY + 0.24, dir * (roofHalfD + 0.1));
      group.add(tipOrn);
    });
  });

  // Ornate central main ridge bar (正脊) & sculpted golden chiwen finials (鸱吻)
  const mainRidge = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 2 - 0.1, 0.36, 0.44), mats.roofTile);
  mainRidge.position.set(0, roofYAt(0) + 0.16, 0);
  group.add(mainRidge);

  const ridgeGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(roofHalfW * 2 - 0.3, 0.09, 0.48), mats.antiqueGold);
  ridgeGoldTrim.position.set(0, roofYAt(0) + 0.34, 0);
  group.add(ridgeGoldTrim);

  [-roofHalfW + 0.22, roofHalfW - 0.22].forEach((rx) => {
    const finial = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.72, 0.42), mats.antiqueGold);
    finial.position.set(rx, roofYAt(0) + 0.54, 0);
    group.add(finial);
  });

  // Prominent gilded plaque ("东北育才团拜会 · 2027") — mounted VERTICALLY with clear headroom!
  const plaqueBacking = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.66, 0.24), mats.burnishedBrass);
  plaqueBacking.position.set(0, 6.92, 1.18);
  group.add(plaqueBacking);

  const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(5.14, 1.46), mats.plaqueFaceMat);
  plaqueFace.position.set(0, 6.92, 1.32);
  group.add(plaqueFace);

  // Turned brass dome studs (LatheGeometry rosette)
  const studPts = [
    new THREE.Vector2(0.0, 0.115),
    new THREE.Vector2(0.055, 0.102),
    new THREE.Vector2(0.095, 0.062),
    new THREE.Vector2(0.11, 0.025),
    new THREE.Vector2(0.145, 0.02),
    new THREE.Vector2(0.145, 0.0),
  ];
  const studGeo = new THREE.LatheGeometry(studPts, 14);
  studGeo.rotateX(Math.PI / 2);

  const buildDoorLeaf = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * openingHalfW, 0.54, 0.22);

    const doorW = openingHalfW + 0.02;
    const doorH = openingH + 0.08;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.28), mats.matteGateWood);
    leaf.position.set(-side * (doorW / 2), doorH / 2, 0);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    pivot.add(leaf);

    const railH = new THREE.Mesh(new THREE.BoxGeometry(doorW, 0.22, 0.31), mats.darkTimber);
    railH.position.set(-side * (doorW / 2), doorH - 0.11, 0);
    pivot.add(railH);
    const botRail = railH.clone();
    botRail.position.y = 0.11;
    pivot.add(botRail);

    // 5×5 brass rosette dome studs (门钉)
    const rows = 5;
    const cols = 5;
    const studs = new THREE.InstancedMesh(studGeo, mats.burnishedBrass, rows * cols);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const sx = -side * (0.48 + c * 0.56);
        const sy = 1.05 + r * 0.92;
        dummy.position.set(sx, sy, 0.135);
        dummy.scale.setScalar(0.95);
        dummy.updateMatrix();
        studs.setMatrixAt(idx++, dummy.matrix);
      }
    }
    studs.computeBoundingSphere();
    pivot.add(studs);

    // Sculpted bronze door-knocker escutcheon (铺首衔环)
    const knockerX = -side * (doorW - 0.54);
    const escutcheon = new THREE.Group();
    escutcheon.position.set(knockerX, 2.65, 0.15);

    const outerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.06, 8), mats.antiqueGold);
    outerPlate.rotation.x = Math.PI / 2;
    escutcheon.add(outerPlate);

    const innerBoss = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), mats.burnishedBrass);
    innerBoss.scale.set(1, 1, 0.58);
    innerBoss.position.z = 0.04;
    escutcheon.add(innerBoss);

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), mats.burnishedBrass);
      dot.position.set(Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0.038);
      escutcheon.add(dot);
    }

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.038, 10, 22), mats.burnishedBrass);
    ring.position.set(0, -0.22, 0.09);
    escutcheon.add(ring);

    const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.12), mats.antiqueGold);
    clamp.position.set(0, -0.02, 0.09);
    escutcheon.add(clamp);

    pivot.add(escutcheon);
    return pivot;
  };

  const leftDoorPivot = buildDoorLeaf(-1);
  const rightDoorPivot = buildDoorLeaf(1);
  group.add(leftDoorPivot);
  group.add(rightDoorPivot);

  return { group, leftDoorPivot, rightDoorPivot };
}

/**
 * NEW 2027 Chinese New Year Central Lantern Pavilion Monument (2027 新年快乐走马宫灯主阁)
 * Unmistakably Chinese from all 360° / all 8 inward-looking vignettes!
 */
export interface CentralMonumentRig {
  group: THREE.Group;
  crownGroup: THREE.Group;
  lanterns: THREE.Group[];
  worldCenter: THREE.Vector3;
  spireOrigin: THREE.Vector3;
}

export function createCentralMonument(
  mats: MaterialLibrary,
  _textures: ProceduralTextureSet,
): CentralMonumentRig {
  const group = new THREE.Group();

  // 1. Stepped CIRCULAR white-marble & bluestone garden pavilion terrace (圆形大理石台基)
  const stepBase = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.35, 0.34, 48), mats.bluestone);
  stepBase.position.y = 0.17;
  stepBase.receiveShadow = true;
  group.add(stepBase);

  const t1 = new THREE.Mesh(new THREE.CylinderGeometry(6.45, 6.72, 0.36, 48), mats.ivoryMarble);
  t1.position.y = 0.52;
  t1.receiveShadow = true;
  group.add(t1);

  const innerFloor = new THREE.Mesh(new THREE.CylinderGeometry(4.45, 4.65, 0.22, 40), mats.ivoryMarble);
  innerFloor.position.y = 0.8;
  innerFloor.receiveShadow = true;
  group.add(innerFloor);

  const floorGoldTrim = new THREE.Mesh(new THREE.TorusGeometry(4.46, 0.045, 8, 48), mats.antiqueGold);
  floorGoldTrim.rotation.x = Math.PI / 2;
  floorGoldTrim.position.y = 0.91;
  group.add(floorGoldTrim);

  // Subtle curved stone drum pedestals around perimeter (leaving 4 cardinal walkways cleanly open!)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.72, 10), mats.ivoryMarble);
    post.position.set(Math.cos(a) * 6.05, 1.06, Math.sin(a) * 6.05);
    group.add(post);

    const postCap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), mats.bluestone);
    postCap.position.set(Math.cos(a) * 6.05, 1.48, Math.sin(a) * 6.05);
    group.add(postCap);
  }

  // ASYMMETRIC CURATED TERRACE QUADRANTS (breaks homogeneity so all 8 camera views look distinct!)
  const neGifts = createGiftAndFirecrackerCluster(mats, 1.15);
  neGifts.position.set(4.55, 0.7, -3.15);
  neGifts.rotation.y = 0.38;
  group.add(neGifts);

  const nwVaseA = createPorcelainPlumVase(mats, false, 1.12);
  nwVaseA.position.set(-4.35, 0.7, -3.45);
  group.add(nwVaseA);
  const nwLantern = createStoneLantern(mats);
  nwLantern.position.set(-3.25, 0.7, -4.65);
  nwLantern.scale.setScalar(0.75);
  group.add(nwLantern);

  const seFan = createFoldingFan(mats, 1.4);
  seFan.position.set(4.45, 1.38, 3.35);
  seFan.rotation.y = Math.PI * 0.76;
  group.add(seFan);
  const seLantern = createStoneLantern(mats);
  seLantern.position.set(4.95, 0.7, 2.05);
  seLantern.scale.setScalar(0.72);
  group.add(seLantern);

  const swRock = createTaihuRockery(mats, 77, 1.02);
  swRock.position.set(-4.45, 0.68, 3.25);
  swRock.rotation.y = 0.55;
  group.add(swRock);
  const swGifts = createGiftAndFirecrackerCluster(mats, 0.78);
  swGifts.position.set(-3.05, 0.7, 4.45);
  swGifts.rotation.y = -0.3;
  group.add(swGifts);

  // 2. OPEN Classical Circular Garden Pavilion Columns (8 slender cylindrical pillars — completely hollow inside!)
  const colCount = 8;
  const colRadius = 3.25;
  const colBaseY = 0.9;
  const colH = 4.52;
  for (let i = 0; i < colCount; i++) {
    const a = (i / colCount) * Math.PI * 2 + Math.PI / 8;
    const cx = Math.cos(a) * colRadius;
    const cz = Math.sin(a) * colRadius;

    // Carved bluestone drum column plinth (柱础)
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.34, 0.24, 16),
      mats.bluestone,
    );
    plinth.position.set(cx, colBaseY + 0.12, cz);
    group.add(plinth);

    // Matte aged walnut / crimson timber column matching gatehouse architecture
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.185, colH, 14),
      mats.matteGateWood,
    );
    col.position.set(cx, colBaseY + 0.24 + colH / 2, cz);
    col.castShadow = true;
    group.add(col);

    // Gold decorative collar ring near top of column
    const colBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.175, 0.022, 6, 14),
      mats.antiqueGold,
    );
    colBand.rotation.x = Math.PI / 2;
    colBand.position.set(cx, colBaseY + colH - 0.15, cz);
    group.add(colBand);
  }

  // Carved walnut tie-beam ring (额枋) & inner cornice joining all 8 columns
  const beamRingY = colBaseY + colH + 0.18;
  const beamRing = new THREE.Mesh(
    new THREE.TorusGeometry(colRadius, 0.16, 8, 32),
    mats.agedWalnutWood,
  );
  beamRing.rotation.x = Math.PI / 2;
  beamRing.position.y = beamRingY;
  group.add(beamRing);

  const upperRing = new THREE.Mesh(
    new THREE.TorusGeometry(colRadius * 0.96, 0.09, 6, 32),
    mats.antiqueGold,
  );
  upperRing.rotation.x = Math.PI / 2;
  upperRing.position.y = beamRingY - 0.28;
  group.add(upperRing);

  // Subtle curved carved seat-railing arcs (美人靠) only on 4 diagonal bays leaving 4 cardinal openings airy!
  for (let i = 0; i < 4; i++) {
    const startA = i * (Math.PI / 2) + Math.PI / 8 + 0.12;
    const seatArc = new THREE.Mesh(
      new THREE.TorusGeometry(colRadius, 0.14, 6, 14, Math.PI / 4 - 0.24),
      mats.agedWalnutWood,
    );
    seatArc.rotation.x = Math.PI / 2;
    seatArc.rotation.z = startA;
    seatArc.position.y = colBaseY + 0.56;
    group.add(seatArc);

    const railArc = new THREE.Mesh(
      new THREE.TorusGeometry(colRadius, 0.055, 6, 14, Math.PI / 4 - 0.24),
      mats.agedWalnutWood,
    );
    railArc.rotation.x = Math.PI / 2;
    railArc.rotation.z = startA;
    railArc.position.y = colBaseY + 1.02;
    group.add(railArc);
  }

  // 3. Exposed wooden rafters (椽子) + Gatehouse-matched CONCAVE circular tiled roof (青灰筒瓦攒尖圆顶)!
  const eaveY = beamRingY + 0.18;
  const eaveR = 4.65;
  const rafterCount = 24;
  for (let i = 0; i < rafterCount; i++) {
    const a = (i / rafterCount) * Math.PI * 2;
    const rafter = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.08, eaveR - 1.1),
      mats.agedWalnutWood,
    );
    const midR = (eaveR + 1.1) * 0.5;
    rafter.position.set(Math.sin(a) * midR, eaveY + 0.48, Math.cos(a) * midR);
    rafter.rotation.order = "YXZ";
    rafter.rotation.y = a;
    rafter.rotation.x = -0.32;
    group.add(rafter);
  }

  // Curved concave lower roof profile via LatheGeometry (authentic sweeping Chinese pavilion eaves!)
  const roofProfile: THREE.Vector2[] = [
    new THREE.Vector2(eaveR, eaveY - 0.04),
    new THREE.Vector2(eaveR * 0.86, eaveY + 0.28),
    new THREE.Vector2(eaveR * 0.68, eaveY + 0.78),
    new THREE.Vector2(eaveR * 0.46, eaveY + 1.48),
    new THREE.Vector2(1.42, eaveY + 2.08),
  ];
  const lowerRoofGeo = new THREE.LatheGeometry(roofProfile, 32);
  const lowerRoof = new THREE.Mesh(lowerRoofGeo, mats.tileSlate);
  lowerRoof.castShadow = true;
  lowerRoof.receiveShadow = true;
  group.add(lowerRoof);

  // Radiating raised barrel-tile ribs (筒瓦垄) & round antique-gold eave-end drip tiles (瓦当)
  const ribCurvePts = roofProfile.map((p) => new THREE.Vector3(0, p.y + 0.045, p.x));
  const ribCurve = new THREE.CatmullRomCurve3(ribCurvePts);
  const ribGeo = new THREE.TubeGeometry(ribCurve, 12, 0.045, 5, false);
  const wadangGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.06, 10);
  wadangGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, mats.roofTile);
    rib.rotation.y = a;
    group.add(rib);

    const wd = new THREE.Mesh(wadangGeo, mats.antiqueGold);
    wd.position.set(Math.sin(a) * eaveR, eaveY + 0.02, Math.cos(a) * eaveR);
    wd.rotation.y = a;
    group.add(wd);
  }

  // Hanging swaying palace lanterns around the open pavilion eaves
  const lanterns: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const lx = Math.cos(a) * (eaveR - 0.55);
    const lz = Math.sin(a) * (eaveR - 0.55);
    const lantern = createChineseLantern(mats, 0.64, 0.35);
    lantern.position.set(lx, eaveY - 0.65, lz);
    group.add(lantern);
    lanterns.push(lantern);
  }

  // Upper clerestory drum & gracefully curved top cap roof (重檐宝顶)
  const neckY = eaveY + 2.08;
  const upperDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.28, 0.72, 24),
    mats.matteGateWood,
  );
  upperDrum.position.y = neckY + 0.36;
  group.add(upperDrum);

  const upperProfile: THREE.Vector2[] = [
    new THREE.Vector2(1.98, neckY + 0.68),
    new THREE.Vector2(1.42, neckY + 0.96),
    new THREE.Vector2(0.82, neckY + 1.48),
    new THREE.Vector2(0.28, neckY + 1.92),
  ];
  const upperRoof = new THREE.Mesh(new THREE.LatheGeometry(upperProfile, 24), mats.tileSlate);
  upperRoof.castShadow = true;
  group.add(upperRoof);

  // Golden lotus finial spire peaking cleanly near y=10.12 (spireOrigin preserved!)
  const finialBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.44, 0.24, 14),
    mats.burnishedBrass,
  );
  finialBase.position.y = neckY + 1.96;
  group.add(finialBase);

  const finialPearl = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 12),
    mats.burnishedBrass,
  );
  finialPearl.position.y = neckY + 2.26;
  group.add(finialPearl);

  // 4. Gently ROTATING double-sided golden "福" medallion suspended RIGHT INSIDE the open pavilion!
  const crownGroup = new THREE.Group();
  crownGroup.position.y = 4.35; // Note: courtyardScene gently animates y = 4.35 + sin()*0.12

  const medallionOuterRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.26, 0.08, 10, 36),
    mats.burnishedBrass,
  );
  medallionOuterRim.position.y = -0.82;
  crownGroup.add(medallionOuterRim);

  const medallionDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.22, 36),
    mats.fuMedallionMat,
  );
  medallionDisc.position.y = -0.82;
  crownGroup.add(medallionDisc);

  // Delicate suspended golden hanger rod & hanging silk tassel beneath the rotating 福 medallion
  const hangerRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 2.0, 8),
    mats.antiqueGold,
  );
  hangerRod.position.y = 1.42;
  crownGroup.add(hangerRod);

  const lowerTassel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.12, 0.65, 10),
    mats.tasselMat,
  );
  lowerTassel.position.y = -2.42;
  crownGroup.add(lowerTassel);

  // Subtle orbiting antique-gold halo pearls above the eaves for gentle festive sparkle
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.65, 0.032, 8, 48),
    mats.antiqueGold,
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.y = 3.05;
  crownGroup.add(haloRing);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), mats.burnishedBrass);
    pearl.position.set(Math.cos(a) * 2.65, 3.05, Math.sin(a) * 2.65);
    crownGroup.add(pearl);
  }
  group.add(crownGroup);

  return {
    group,
    crownGroup,
    lanterns,
    worldCenter: new THREE.Vector3(0, 4.45, 0),
    spireOrigin: new THREE.Vector3(0, 10.18, 0),
  };
}

/**
 * High-detail enclosing East, West & North classical compound walls matching the South gate wall!
 * Compound rectangle: x ∈ [-31.0, +31.0], z ∈ [-31.0, +24.5].
 */
export function createEnclosingCompoundWalls(mats: MaterialLibrary, gateZ: number): THREE.Group {
  const g = new THREE.Group();
  const halfW = 31.0;
  const backZ = -31.0;

  const buildDetailedWallSegment = (
    cx: number,
    cz: number,
    length: number,
    rotY: number,
    bayCount: number,
  ) => {
    const seg = new THREE.Group();
    seg.position.set(cx, 0, cz);
    seg.rotation.y = rotY;

    const wall = new THREE.Mesh(new THREE.BoxGeometry(length, 5.8, 1.25), mats.crimsonWall);
    wall.position.y = 2.9;
    wall.receiveShadow = true;
    wall.castShadow = true;
    seg.add(wall);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(length + 0.2, 0.95, 1.48), mats.bluestone);
    plinth.position.y = 0.475;
    seg.add(plinth);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(length + 0.4, 0.42, 1.92), mats.roofTile);
    coping.position.y = 5.95;
    seg.add(coping);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(length + 0.4, 0.18, 0.38), mats.tileSlate);
    ridge.position.y = 6.24;
    seg.add(ridge);

    // Masonry pilasters & inlaid lattice garden windows + wall lanterns between pilasters
    const bayW = length / bayCount;
    for (let i = 0; i <= bayCount; i++) {
      const px = -length * 0.5 + i * bayW;
      if (i > 0 && i < bayCount) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.28, 1.66), mats.crimsonWall);
        pil.position.set(px, 3.14, 0);
        seg.add(pil);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.28, 1.92), mats.roofTile);
        cap.position.set(px, 6.38, 0);
        seg.add(cap);
      }

      if (i < bayCount) {
        const midX = px + bayW * 0.5;
        const win = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.25, 1.38), mats.wallLatticeMat);
        win.position.set(midX, 3.15, 0);
        seg.add(win);

        // Alternating warm hanging wall lanterns inside compound
        if (i % 2 === 0) {
          const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.72), mats.agedWalnutWood);
          bracket.position.set(midX, 5.2, 0.85);
          seg.add(bracket);
          const lan = createChineseLantern(mats, 0.56, 0.26);
          lan.position.set(midX, 4.65, 1.1);
          seg.add(lan);
        }
      }
    }

    return seg;
  };

  // North back wall (facing inward +Z)
  g.add(buildDetailedWallSegment(0, backZ, halfW * 2, 0, 6));
  // West wall (facing inward +X)
  const sideLen = gateZ - backZ;
  g.add(buildDetailedWallSegment(-halfW, (gateZ + backZ) * 0.5, sideLen, Math.PI / 2, 5));
  // East wall (facing inward -X)
  g.add(buildDetailedWallSegment(halfW, (gateZ + backZ) * 0.5, sideLen, -Math.PI / 2, 5));

  // Two North rear corner watch pilasters capping NE & NW corners seamlessly
  [-halfW, halfW].forEach((cx) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 6.85, 1.95), mats.crimsonWall);
    pillar.position.set(cx, 3.425, backZ);
    g.add(pillar);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.85, 0.95, 4), mats.roofTile);
    cap.rotation.y = Math.PI / 4;
    cap.position.set(cx, 7.3, backZ);
    g.add(cap);
  });

  return g;
}

/**
 * 8 DISTINCT asymmetric foreground diorama vignettes — deliberately non-homogeneous so
 * every single inward-looking camera cut reveals a fresh, handcrafted composition!
 */
export function createCornerVignette(
  prize: PrizeCategory,
  angle: number,
  radius: number,
  mats: MaterialLibrary,
  _textures: ProceduralTextureSet,
): THREE.Group {
  const g = new THREE.Group();
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  g.position.set(x, 0, z);
  g.lookAt(0, 0, 0);

  switch (prize.id) {
    case 1: {
      // Gift box mound on left + tall ruby plum vase on right
      const gifts = createGiftAndFirecrackerCluster(mats, 1.05);
      gifts.position.set(-3.15, 0, 0.65);
      gifts.rotation.y = 0.45;
      g.add(gifts);
      // The tall lantern post belongs on the 25-person vignette so its timber frame
      // stays in the side margins instead of crossing the wider 30+ winner arrays.
      const lp = createStandingLanternPost(mats);
      lp.position.set(-5.4, 0, 0.25);
      lp.rotation.y = 0.25;
      lp.scale.setScalar(0.84);
      g.add(lp);
      const vase = createPorcelainPlumVase(mats, true, 1.08);
      vase.position.set(3.45, 0, -0.15);
      g.add(vase);
      break;
    }
    case 2: {
      // Weathered Taihu rockery on left + carved stone lantern + bamboo sprig on right
      const rock = createTaihuRockery(mats, 21, 0.92);
      rock.position.set(-3.4, 0, 0.25);
      g.add(rock);
      const sl = createStoneLantern(mats);
      sl.position.set(-2.25, 0, 0.8);
      sl.scale.setScalar(0.8);
      g.add(sl);
      const bam = createBambooGrove(mats, 34, 0.48);
      bam.position.set(5.1, 0, 0.45);
      g.add(bam);
      break;
    }
    case 3: {
      // Bamboo grove tucked wider/lower on left + gilded screen & low gift box right
      const bam = createBambooGrove(mats, 56, 0.48);
      bam.position.set(-5.2, 0, 0.55);
      g.add(bam);
      const scr = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.45, 0.12), mats.goldScreenMat);
      scr.position.set(3.65, 1.25, -0.2);
      scr.rotation.y = -0.58;
      g.add(scr);
      break;
    }
    case 4: {
      // Twin celadon/ruby porcelain plum vases left + stone lantern & gift pair right
      const v1 = createPorcelainPlumVase(mats, false, 1.12);
      v1.position.set(-3.35, 0, 0.2);
      g.add(v1);
      const v2 = createPorcelainPlumVase(mats, true, 0.78);
      v2.position.set(-2.45, 0, 0.85);
      g.add(v2);
      const sl = createStoneLantern(mats);
      sl.position.set(3.45, 0, 0.35);
      sl.scale.setScalar(0.88);
      g.add(sl);
      break;
    }
    case 5: {
      // Stacked plinth + open folding fan right + low rockery left
      const rock = createTaihuRockery(mats, 88, 0.78);
      rock.position.set(-3.45, 0, 0.4);
      g.add(rock);
      const block = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.65, 1.25), mats.bluestone);
      block.position.set(3.3, 0.325, 0.0);
      block.rotation.y = -0.22;
      g.add(block);
      const fan = createFoldingFan(mats, 1.38);
      fan.position.set(3.3, 1.4, 0.0);
      fan.rotation.y = -0.4;
      g.add(fan);
      break;
    }
    case 6: {
      // Lacquer gift plinth + gilded screen left + low plum vase right
      const block = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 1.45), mats.ivoryMarble);
      block.position.set(-3.35, 0.21, 0.25);
      g.add(block);
      const gifts = createGiftAndFirecrackerCluster(mats, 0.88);
      gifts.position.set(-3.25, 0.42, 0.25);
      g.add(gifts);
      const vase = createPorcelainPlumVase(mats, false, 1.0);
      vase.position.set(3.55, 0, 0.2);
      g.add(vase);
      break;
    }
    case 7: {
      // Keep this vignette low so the 32-person award layout owns the full frame.
      const rock = createTaihuRockery(mats, 103, 0.88);
      rock.position.set(3.3, 0, 0.35);
      g.add(rock);
      break;
    }
    default: {
      // Grand asymmetrical finale nook: stacked gifts & firework drums left + stone lantern & open fan right
      const gifts = createGiftAndFirecrackerCluster(mats, 1.08);
      gifts.position.set(-3.2, 0, 0.45);
      gifts.rotation.y = 0.3;
      g.add(gifts);
      const sl = createStoneLantern(mats);
      sl.position.set(3.65, 0, 0.15);
      sl.scale.setScalar(0.92);
      g.add(sl);
      const fan = createFoldingFan(mats, 1.25);
      fan.position.set(2.55, 0.85, 0.6);
      fan.rotation.y = -0.5;
      g.add(fan);
      break;
    }
  }

  return g;
}

/**
 * Floating Kongming sky lanterns (孔明灯) mixed with glowing silk lanterns above the crimson courtyard.
 */
export interface SkyLanternSystem {
  group: THREE.Group;
  update: (dt: number, elapsed: number) => void;
}

function createKongmingLantern(mats: MaterialLibrary, scale = 1): THREE.Group {
  const g = new THREE.Group();
  // Tapered rounded paper square body (wider at top)
  const pts = [
    new THREE.Vector2(0.18, -0.42),
    new THREE.Vector2(0.28, -0.1),
    new THREE.Vector2(0.36, 0.34),
    new THREE.Vector2(0.2, 0.52),
    new THREE.Vector2(0.0, 0.56),
  ];
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 4), mats.paperIvory);
  body.rotation.y = Math.PI / 4;
  g.add(body);

  const glowCore = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), mats.kongmingGlowMat);
  glowCore.position.y = -0.25;
  g.add(glowCore);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.016, 5, 4), mats.darkTimber);
  rim.rotation.x = Math.PI / 2;
  rim.rotation.z = Math.PI / 4;
  rim.position.y = -0.42;
  g.add(rim);

  g.scale.setScalar(scale);
  return g;
}

export function createSkyLanternField(
  count: number,
  mats: MaterialLibrary,
): SkyLanternSystem {
  const group = new THREE.Group();
  const items: {
    obj: THREE.Group;
    baseX: number;
    baseZ: number;
    speed: number;
    phase: number;
  }[] = [];

  for (let i = 0; i < count; i++) {
    const isKongming = i % 2 === 0;
    const obj = isKongming
      ? createKongmingLantern(mats, 0.72 + Math.random() * 0.45)
      : createChineseLantern(mats, 0.54 + Math.random() * 0.34, 0.0);
    const radius = 10 + Math.random() * 28;
    const angle = Math.random() * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = 7.2 + Math.random() * 20;
    obj.position.set(x, y, z);
    group.add(obj);
    items.push({
      obj,
      baseX: x,
      baseZ: z,
      speed: 0.25 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
    });
  }

  return {
    group,
    update: (dt: number, elapsed: number) => {
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.obj.position.y += it.speed * dt;
        if (it.obj.position.y > 28) it.obj.position.y = 7.0;
        it.obj.position.x = it.baseX + Math.sin(elapsed * 0.3 + it.phase) * 0.75;
        it.obj.position.z = it.baseZ + Math.cos(elapsed * 0.24 + it.phase) * 0.55;
        it.obj.rotation.y += dt * 0.14;
      }
    },
  };
}
