import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { PrizeCategory, ScenePhase } from "../types";
import { LOTTERY_CONFIG, PRIZES } from "../constants";
import { buildFormationSlots } from "../utils/formations";
import {
  createProceduralTextures,
  createNamePlaqueTexture,
  ProceduralTextureSet,
} from "./textures";
import {
  createMaterialLibrary,
  createSpiritSheep,
  createCourtyardGate,
  createCentralMonument,
  createCornerVignette,
  createSkyLanternField,
  createRosewoodTableSet,
  createStoneTableSet,
  createMoonGateScreen,
  createGiftAndFirecrackerCluster,
  createPorcelainPlumVase,
  createSnowyPineTree,
  createWinterPlumTree,
  createBambooGrove,
  createStandingLanternPost,
  createEnclosingCompoundWalls,
  createTaihuRockery,
  PinePreset,
  PlumPreset,
  MaterialLibrary,
  SpiritSheepRig,
  CourtyardGateRig,
  CentralMonumentRig,
  SkyLanternSystem,
} from "./models";

// Pre-allocated scratch math helpers (zero GC inside animation loop)
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _camForward = new THREE.Vector3();
const _camRight = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3();
const _cardQuat = new THREE.Quaternion();
const _yawQuat = new THREE.Quaternion();
const _yAxis = new THREE.Vector3(0, 1, 0);

interface FireworkShell {
  points: THREE.Points;
  velocities: Float32Array;
  basePositions: Float32Array;
  age: number;
  lifetime: number;
  active: boolean;
}

interface FlyingCard {
  mesh: THREE.Mesh;
  texture: THREE.CanvasTexture;
  material: THREE.MeshBasicMaterial;
  isWinner: boolean;
  startPos: THREE.Vector3;
  ctrlPos1: THREE.Vector3;
  ctrlPos2: THREE.Vector3;
  endPos: THREE.Vector3;
  startQuat: THREE.Quaternion;
  endQuat: THREE.Quaternion;
  delay: number;
  duration: number;
  spinPhase: number;
  locked: boolean;
}

export interface SceneCallbacks {
  onGateOpened?: () => void;
  onCardLock?: (index: number) => void;
  onDrawAnimationComplete?: () => void;
  onContextLost?: () => void;
}

export interface SceneStateInput {
  phase: ScenePhase;
  prizeIndex: number;
  drawToken: number;
  candidates: string[];
  winners: string[];
}

export class CourtyardSceneController {
  private container: HTMLElement;
  private callbacks: SceneCallbacks;
  private isSoftwareGl: boolean;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private textures: ProceduralTextureSet;
  private mats: MaterialLibrary;
  private gate: CourtyardGateRig;
  private monument: CentralMonumentRig;
  private sheepRigs: SpiritSheepRig[] = [];
  private skyLanterns: SkyLanternSystem;
  private embers: THREE.Points;
  private snowPoints: THREE.Points;
  private snowVelocities: Float32Array = new Float32Array(0);
  private fireworks: FireworkShell[] = [];
  private activeCards: FlyingCard[] = [];
  private cardGroup = new THREE.Group();
  private sharedCardGeo: THREE.BoxGeometry;
  private sharedCardEdgeMat: THREE.MeshBasicMaterial;

  private phase: ScenePhase = "gate_closed";
  private prizeIndex = 0;
  private lastDrawToken = -1;
  private settledPrizeIndex = -1;
  private settledWinnersKey = "";
  private phaseElapsed = 0;
  private gateOpenProgress = 0;
  private gateOpenedFired = false;
  private drawCompleteFired = false;
  private fireworkTimer = 3.0;
  private disposed = false;
  private frameId = 0;
  private lastTime = 0;
  private elapsed = 0;
  private pointerX = 0;
  private pointerY = 0;
  private currentDrawPrize: PrizeCategory = PRIZES[0];

  private readonly gateZ = 24.5;
  private readonly vignetteRadius = 11.4;
  private readonly cameraRingRadius = 19.6;
  private readonly viewAngles: number[] = [];

  constructor(container: HTMLElement, callbacks: SceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.isSoftwareGl = (() => {
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: "high-performance",
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight,
    );
    container.appendChild(this.renderer.domElement);

    // Deep starry winter indigo-plum night fading into warm crimson courtyard mist
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1f1220);
    this.scene.fog = new THREE.FogExp2(0x361720, 0.0085);

    const aspect =
      (container.clientWidth || window.innerWidth) /
      Math.max(1, container.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(46, aspect, 0.1, 200);
    // Start hero camera looking squarely at the grand closed residence gatehouse with full lifted roof headroom
    this.camera.position.set(0, 4.1, this.gateZ + 14.8);
    _currentLook.set(0, 4.95, this.gateZ);
    this.camera.lookAt(_currentLook);

    // Studio environment map for burnished brass knockers, studs & golden accents
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    pmremGenerator.dispose();

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.textures = createProceduralTextures(
      maxAniso,
      LOTTERY_CONFIG.schoolName,
      LOTTERY_CONFIG.appYearDisplay,
    );
    this.mats = createMaterialLibrary(this.textures);

    // Crisp unlit bevel frame edge for zero glare on cards
    this.sharedCardGeo = new THREE.BoxGeometry(1.42, 0.78, 0.05);
    this.sharedCardEdgeMat = new THREE.MeshBasicMaterial({
      color: 0xe6be6c,
      toneMapped: false,
    });

    this.setupLighting();
    this.buildEnvironment();

    // Seamless classical residence gatehouse with continuous perimeter walls
    this.gate = createCourtyardGate(this.mats, this.textures);
    this.gate.group.position.set(0, 0, this.gateZ);
    this.scene.add(this.gate.group);

    // Grand central festive monument at (0, 0, 0)
    this.monument = createCentralMonument(this.mats, this.textures);
    this.scene.add(this.monument.group);

    // 8 inward-looking vignettes evenly arranged around the central monument
    this.buildVignettes();
    this.buildCourtyardFurnishings();
    this.buildSheep();

    // High-detail floating silk & Kongming lanterns drifting upward in the warm crimson sky
    this.skyLanterns = createSkyLanternField(28, this.mats);
    this.scene.add(this.skyLanterns.group);

    this.embers = this.buildEmbers();
    this.scene.add(this.embers);
    this.snowPoints = this.buildSnowfall();
    this.scene.add(this.snowPoints);
    this.scene.add(this.cardGroup);

    this.initFireworkPool(6);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.attachEvents();
    this.lastTime = performance.now();
    this.tick();
  }

  private setupLighting() {
    // Cool starry skylight from above paired with warm festive crimson ground bounce
    const hemi = new THREE.HemisphereLight(0xc8bedf, 0x76251f, 0.94);
    this.scene.add(hemi);

    // Warm golden festive key light keeping red walls, snow & tiles vibrant and dimensional
    const keyLight = new THREE.DirectionalLight(0xffe1b5, 1.52);
    keyLight.position.set(18, 28, 32);
    keyLight.castShadow = !this.isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 100;
    keyLight.shadow.camera.left = -38;
    keyLight.shadow.camera.right = 38;
    keyLight.shadow.camera.top = 38;
    keyLight.shadow.camera.bottom = -38;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    this.scene.add(keyLight);

    // Subtle cool starlight rim separating curved roof tiles, snowy pines & bamboo silhouettes
    const rimLight = new THREE.DirectionalLight(0x9fb0e0, 0.62);
    rimLight.position.set(-22, 16, -28);
    this.scene.add(rimLight);

    // Central monument radiant warm glow
    const centerLight = new THREE.PointLight(0xffbe68, 8.2, 34, 1.3);
    centerLight.position.set(0, 5.2, 0);
    this.scene.add(centerLight);

    // Warm lantern wash outside the residence gate
    const gateFrontLight = new THREE.PointLight(0xffcf94, 4.8, 22, 1.5);
    gateFrontLight.position.set(0, 5.0, this.gateZ + 5.8);
    this.scene.add(gateFrontLight);
  }

  private buildEnvironment() {
    // Deep starry winter night sky dome fading warmly into twilight-crimson horizon
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(115, 32, 20),
      new THREE.MeshBasicMaterial({
        map: this.textures.skyDome,
        side: THREE.BackSide,
        fog: false,
      }),
    );
    this.scene.add(sky);

    // Classical Chinese courtyard bluestone staggered brick paving (青砖错缝石板)
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xc2c6ce,
      map: this.textures.courtyardStone,
      roughness: 0.86,
      metalness: 0.03,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Seamless circular white-marble pavilion apron (大理石圆坪) with ZERO overlap against paths
    const marbleApron = new THREE.Mesh(
      new THREE.CircleGeometry(10.34, 72),
      this.mats.ivoryMarble,
    );
    marbleApron.rotation.x = -Math.PI / 2;
    marbleApron.position.y = 0.022;
    marbleApron.receiveShadow = true;
    this.scene.add(marbleApron);

    // Subtle concentric bluestone & antique-gold inlay rings defining the marble terrace
    const innerInlay = new THREE.Mesh(
      new THREE.RingGeometry(7.02, 7.22, 72),
      this.mats.bluestone,
    );
    innerInlay.rotation.x = -Math.PI / 2;
    innerInlay.position.y = 0.025;
    innerInlay.receiveShadow = true;
    this.scene.add(innerInlay);

    const midInlay = new THREE.Mesh(
      new THREE.RingGeometry(8.72, 8.84, 72),
      this.mats.bluestone,
    );
    midInlay.rotation.x = -Math.PI / 2;
    midInlay.position.y = 0.025;
    midInlay.receiveShadow = true;
    this.scene.add(midInlay);

    const goldLine = new THREE.Mesh(
      new THREE.RingGeometry(10.28, 10.35, 72),
      new THREE.MeshBasicMaterial({ color: 0xdfb462, side: THREE.DoubleSide }),
    );
    goldLine.rotation.x = -Math.PI / 2;
    goldLine.position.y = 0.029;
    this.scene.add(goldLine);

    const outerCurb = new THREE.Mesh(
      new THREE.RingGeometry(10.35, 10.66, 72),
      this.mats.bluestone,
    );
    outerCurb.rotation.x = -Math.PI / 2;
    outerCurb.position.y = 0.024;
    outerCurb.receiveShadow = true;
    this.scene.add(outerCurb);

    // Soft recessed mortar/earth bed backing the finely broken cobblestone paths (碎鹅卵石小径)
    const bedMat = new THREE.MeshStandardMaterial({
      color: 0x3b3d42,
      roughness: 0.96,
      metalness: 0.0,
    });

    // Deterministic lightweight PRNG so every cobblestone layout is consistent across reloads
    let seed = 202701;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    interface PebbleRecord {
      x: number;
      z: number;
      rx: number;
      ry: number;
      rz: number;
      rotY: number;
      colorHex: number;
    }
    const pebbles: PebbleRecord[] = [];
    const pebblePalette = [0x6e737c, 0x858890, 0x9aa0a8, 0x595d66, 0xa8a49c, 0x7b7873];

    // 1. Main South Gate entrance cobblestone path — stops cleanly at z=10.92 (OUTSIDE r=10.66 curb!)
    const mainStartZ = 10.92;
    const mainEndZ = this.gateZ - 1.35;
    const mainLen = Math.max(0.5, mainEndZ - mainStartZ);
    const mainHalfW = 1.65;

    const mainBed = new THREE.Mesh(new THREE.PlaneGeometry(mainHalfW * 2 + 0.24, mainLen), bedMat);
    mainBed.rotation.x = -Math.PI / 2;
    mainBed.position.set(0, 0.012, mainStartZ + mainLen * 0.5);
    mainBed.receiveShadow = true;
    this.scene.add(mainBed);

    // Subtle thin bluestone border edging rails flanking the main cobblestone walkway
    [-1, 1].forEach((side) => {
      const edgeRail = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.055, mainLen),
        this.mats.bluestone,
      );
      edgeRail.position.set(side * (mainHalfW + 0.12), 0.024, mainStartZ + mainLen * 0.5);
      edgeRail.receiveShadow = true;
      this.scene.add(edgeRail);
    });

    // Pack rounded river pebbles along the main entrance walkway
    const mainRows = Math.ceil(mainLen / 0.34);
    for (let rIdx = 0; rIdx < mainRows; rIdx++) {
      const zBase = mainStartZ + 0.17 + rIdx * 0.34;
      if (zBase > mainEndZ - 0.12) continue;
      const cols = 9;
      for (let cIdx = 0; cIdx < cols; cIdx++) {
        const u = (cIdx + 0.5) / cols - 0.5;
        const x = u * (mainHalfW * 1.92) + (rand() - 0.5) * 0.14;
        const z = zBase + (rand() - 0.5) * 0.16;
        // Skip directly under the few subtle smooth river stepping stones
        const rx = 0.12 + rand() * 0.075;
        const rz = 0.095 + rand() * 0.065;
        pebbles.push({
          x,
          z,
          rx,
          ry: 0.032 + rand() * 0.018,
          rz,
          rotY: rand() * Math.PI,
          colorHex: pebblePalette[Math.floor(rand() * pebblePalette.length)],
        });
      }
    }

    // Small organic flat smooth stepping stones lightly nestled flush into the main pebble path
    const stepCount = 6;
    for (let s = 0; s < stepCount; s++) {
      const t = (s + 0.5) / stepCount;
      const sz = mainStartZ + t * mainLen;
      const sx = Math.sin(s * 1.7) * 0.16;
      const stepStone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.5, 0.052, 9),
        s % 2 === 0 ? this.mats.ivoryMarble : this.mats.bluestone,
      );
      stepStone.scale.set(1.22 + (s % 2) * 0.12, 1, 0.78);
      stepStone.position.set(sx, 0.025, sz);
      stepStone.rotation.y = (s % 3 - 1) * 0.14;
      stepStone.receiveShadow = true;
      this.scene.add(stepStone);
    }

    // 2. Four winding curved cobblestone garden paths (碎鹅卵石曲径) starting outside r=10.92 curb
    const branchAngles = [0.68, 1.88, 3.48, 4.92];
    const branchCurvePts: THREE.Vector3[] = [];
    branchAngles.forEach((baseA, bi) => {
      branchCurvePts.length = 0;
      const segs = 36;
      for (let s = 0; s <= segs; s++) {
        const t = s / segs;
        const r = 10.92 + t * 14.2;
        const curve = Math.sin(t * Math.PI * 1.15 + bi * 1.4) * 0.16;
        const a = baseA + curve;
        const sx = Math.sin(a) * r;
        const sz = Math.cos(a) * r;
        if (Math.abs(sx) > 26.8 || sz < -26.8 || sz > this.gateZ - 2.4) break;
        branchCurvePts.push(new THREE.Vector3(sx, 0.012, sz));
      }

      for (let k = 0; k < branchCurvePts.length - 1; k++) {
        const p0 = branchCurvePts[k];
        const p1 = branchCurvePts[k + 1];
        const tx = p1.x - p0.x;
        const tz = p1.z - p0.z;
        const segLen = Math.hypot(tx, tz) || 0.001;
        const nx = -tz / segLen;
        const nz = tx / segLen;

        // Subtle dark mortar patch segment beneath pebbles
        const bedPatch = new THREE.Mesh(
          new THREE.CircleGeometry(0.95, 10),
          bedMat,
        );
        bedPatch.rotation.x = -Math.PI / 2;
        bedPatch.position.set(p0.x, 0.012, p0.z);
        this.scene.add(bedPatch);

        // Scatter ~6 rounded river pebbles across path width per step
        const pathHalfW = 0.86;
        for (let wIdx = 0; wIdx < 6; wIdx++) {
          const offset = ((wIdx + 0.5) / 6 - 0.5) * 2 * pathHalfW + (rand() - 0.5) * 0.14;
          const along = (rand() - 0.5) * segLen * 0.85;
          const px = p0.x + nx * offset + (tx / segLen) * along;
          const pz = p0.z + nz * offset + (tz / segLen) * along;
          // Ensure zero encroachment onto the circular marble apron
          if (Math.hypot(px, pz) < 10.78) continue;
          pebbles.push({
            x: px,
            z: pz,
            rx: 0.11 + rand() * 0.085,
            ry: 0.03 + rand() * 0.016,
            rz: 0.09 + rand() * 0.07,
            rotY: rand() * Math.PI,
            colorHex: pebblePalette[Math.floor(rand() * pebblePalette.length)],
          });
        }
      }
    });

    // Render all courtyard cobblestones in a SINGLE fast InstancedMesh draw call!
    const pebbleGeo = new THREE.SphereGeometry(1, 7, 5);
    const pebbleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.02,
      vertexColors: false,
    });
    const pebbleMesh = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbles.length);
    pebbleMesh.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const tmpColor = new THREE.Color();
    for (let i = 0; i < pebbles.length; i++) {
      const p = pebbles[i];
      dummy.position.set(p.x, p.ry * 0.62, p.z);
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.rx, p.ry, p.rz);
      dummy.updateMatrix();
      pebbleMesh.setMatrixAt(i, dummy.matrix);
      tmpColor.setHex(p.colorHex);
      pebbleMesh.setColorAt(i, tmpColor);
    }
    pebbleMesh.instanceMatrix.needsUpdate = true;
    if (pebbleMesh.instanceColor) pebbleMesh.instanceColor.needsUpdate = true;
    this.scene.add(pebbleMesh);

    // Subtle frosted winter-moss & pebble garden bed corners anchoring perimeter trees & rockeries
    const bedSpots: Array<{ x: number; z: number; rx: number; rz: number; rot: number }> = [
      { x: -24.2, z: -24.0, rx: 6.2, rz: 4.8, rot: 0.42 },
      { x: 24.4, z: -23.6, rx: 5.8, rz: 5.2, rot: -0.55 },
      { x: -25.4, z: 3.5, rx: 4.6, rz: 7.4, rot: 0.14 },
      { x: 25.4, z: -1.8, rx: 4.5, rz: 6.8, rot: -0.18 },
      { x: -24.0, z: 18.2, rx: 5.2, rz: 4.4, rot: -0.45 },
      { x: 23.8, z: 17.8, rx: 5.0, rz: 4.6, rot: 0.48 },
    ];
    bedSpots.forEach((b, bi) => {
      const bed = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1.03, 0.08, 16),
        this.mats.pebbleMoss,
      );
      bed.scale.set(b.rx, 1, b.rz);
      bed.position.set(b.x, 0.035, b.z);
      bed.rotation.y = b.rot;
      bed.receiveShadow = true;
      this.scene.add(bed);

      // Bluestone edging boulders & subtle frost/snow patches along bed edge
      const curbCount = 9;
      for (let c = 0; c < curbCount; c++) {
        const ca = (c / curbCount) * Math.PI * 2 + bi * 0.4;
        const lx = Math.cos(ca) * b.rx * 0.94;
        const lz = Math.sin(ca) * b.rz * 0.94;
        const wx = b.x + lx * Math.cos(b.rot) - lz * Math.sin(b.rot);
        const wz = b.z + lx * Math.sin(b.rot) + lz * Math.cos(b.rot);
        if (Math.abs(wx) > 29.8 || wz < -29.8 || wz > this.gateZ - 1.2) continue;
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.28 + (c % 3) * 0.09, 0),
          c % 4 === 0 ? this.mats.snowWhite : this.mats.bluestone,
        );
        rock.scale.set(1.25, 0.52, 0.95);
        rock.position.set(wx, 0.09, wz);
        rock.rotation.y = ca * 1.3;
        rock.receiveShadow = true;
        this.scene.add(rock);
      }
    });

    // High-detail North, East & West enclosing compound walls matching the shortened South gate wall
    this.scene.add(createEnclosingCompoundWalls(this.mats, this.gateZ));

    // Distant twilight plum-indigo mountain silhouettes pushed well behind the ±31m walls (zero clipping!)
    const ridgeMat = new THREE.MeshStandardMaterial({
      color: 0x281725,
      roughness: 0.96,
      metalness: 0.0,
    });
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + 0.08;
      const dist = 68 + (i % 3) * 10;
      const h = 14 + (i % 4) * 5.2;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(18 + (i % 3) * 4, h, 6), ridgeMat);
      peak.position.set(Math.sin(a) * dist, h * 0.36, Math.cos(a) * dist);
      peak.rotation.y = i * 0.7;
      this.scene.add(peak);
    }
  }

  private buildVignettes() {
    // 8 inward-looking viewpoints evenly orbiting the courtyard (skipping straight South gate)
    const startAngle = Math.PI * 0.24;
    const endAngle = Math.PI * 1.76;
    for (let i = 0; i < PRIZES.length; i++) {
      const t = PRIZES.length === 1 ? 0.5 : i / (PRIZES.length - 1);
      const angle = startAngle + (endAngle - startAngle) * t;
      this.viewAngles.push(angle);
      const vignette = createCornerVignette(
        PRIZES[i],
        angle,
        this.vignetteRadius,
        this.mats,
        this.textures,
      );
      this.scene.add(vignette);
    }
  }

  private buildCourtyardFurnishings() {
    // Helper keeping all interior trees/bamboo cleanly inside the ±31m compound walls (>=3m margin)
    const placeInsideCompound = (a: number, targetR: number, maxCoord = 27.0) => {
      let x = Math.sin(a) * targetR;
      let z = Math.cos(a) * targetR;
      x = THREE.MathUtils.clamp(x, -maxCoord, maxCoord);
      z = THREE.MathUtils.clamp(z, -maxCoord, this.gateZ - 3.2);
      return { x, z };
    };

    // 1. Asymmetric mid-ring furnishings placed between camera rays so every view stays unobstructed yet distinct
    const midAngles: number[] = [];
    for (let i = 0; i < this.viewAngles.length - 1; i++) {
      midAngles.push((this.viewAngles[i] + this.viewAngles[i + 1]) * 0.5);
    }
    midAngles.push(Math.PI * 0.14, Math.PI * 1.86);

    midAngles.forEach((a, i) => {
      // Subtle asymmetric radial & angular variation so views never feel cookie-cutter stamped
      const rTable = 14.3 + ((i * 3) % 4) * 0.42;
      const jitterA = a + ((i % 3) - 1) * 0.028;
      const tx = Math.sin(jitterA) * rTable;
      const tz = Math.cos(jitterA) * rTable;

      if (i === 2 || i === 5) {
        // Replace two table nooks with scholar-garden Taihu rockeries & lanterns for visual variety
        const rock = createTaihuRockery(this.mats, 70 + i * 19, 1.15);
        rock.position.set(tx, 0, tz);
        rock.rotation.y = i * 1.1;
        this.scene.add(rock);

        const sideGifts = createGiftAndFirecrackerCluster(this.mats, 0.9 + (i % 2) * 0.15);
        sideGifts.position.set(Math.sin(a + 0.1) * 15.8, 0, Math.cos(a + 0.1) * 15.8);
        sideGifts.rotation.y = -a + 0.6;
        this.scene.add(sideGifts);
      } else {
        const tableSet =
          i % 2 === 0
            ? createRosewoodTableSet(this.mats, 0.98 + (i % 3) * 0.04)
            : createStoneTableSet(this.mats, 1.0 + (i % 2) * 0.06);
        tableSet.position.set(tx, 0, tz);
        tableSet.rotation.y = -jitterA + ((i % 2) - 0.5) * 0.25;
        this.scene.add(tableSet);

        const offsetA = a + (i % 2 === 0 ? 0.09 : -0.09);
        const gifts = createGiftAndFirecrackerCluster(this.mats, 0.88 + (i % 3) * 0.1);
        gifts.position.set(Math.sin(offsetA) * 16.4, 0, Math.cos(offsetA) * 16.4);
        gifts.rotation.y = -offsetA + 0.45 * i;
        this.scene.add(gifts);
      }

      const vaseA = a + (i % 2 === 0 ? -0.088 : 0.088);
      const vase = createPorcelainPlumVase(this.mats, i % 3 === 1, 0.92 + (i % 3) * 0.08);
      vase.position.set(Math.sin(vaseA) * 15.6, 0, Math.cos(vaseA) * 15.6);
      this.scene.add(vase);

      // Moon-Gate Lattice Partition Screens behind selected alternate seating nooks
      if (i < 7 && (i === 0 || i === 3 || i === 6)) {
        const scr = createMoonGateScreen(this.mats, 1.02 + (i % 2) * 0.1);
        scr.position.set(Math.sin(a) * 18.2, 0, Math.cos(a) * 18.2);
        scr.lookAt(0, 0, 0);
        this.scene.add(scr);
      }
    });

    // 2. Festive welcome gifts, vases, rockery, and lantern posts flanking the South Gate entrance
    [-1, 1].forEach((side) => {
      const innerGifts = createGiftAndFirecrackerCluster(this.mats, side > 0 ? 1.12 : 0.96);
      innerGifts.position.set(side * (side > 0 ? 4.8 : 5.2), 0, this.gateZ - (side > 0 ? 2.5 : 3.0));
      innerGifts.rotation.y = side * -0.45;
      this.scene.add(innerGifts);

      const outerVase = createPorcelainPlumVase(this.mats, side > 0, side > 0 ? 1.18 : 1.06);
      outerVase.position.set(side * 5.8, 0, this.gateZ + 2.8);
      this.scene.add(outerVase);

      const outerGifts = createGiftAndFirecrackerCluster(this.mats, 0.95);
      outerGifts.position.set(side * 7.6, 0, this.gateZ + 2.6);
      outerGifts.rotation.y = side * 0.35;
      this.scene.add(outerGifts);

      const gatePine = createSnowyPineTree(
        this.mats,
        90 + side * 7,
        side > 0 ? 1.18 : 1.04,
        side > 0 ? "B" : "A",
      );
      gatePine.position.set(side * 10.8, 0, this.gateZ + 3.5);
      this.scene.add(gatePine);

      const gatePlum = createWinterPlumTree(
        this.mats,
        120 + side * 11,
        side > 0 ? 1.04 : 1.12,
        side > 0 ? "B" : "A",
      );
      gatePlum.position.set(side * 14.8, 0, this.gateZ + 3.1);
      this.scene.add(gatePlum);

      const post = createStandingLanternPost(this.mats);
      post.position.set(side * 3.6, 0, this.gateZ - 6.8);
      post.rotation.y = side > 0 ? Math.PI : 0;
      this.scene.add(post);

      const outerPost = createStandingLanternPost(this.mats);
      outerPost.position.set(side * 6.8, 0, this.gateZ + 4.8);
      outerPost.rotation.y = side > 0 ? Math.PI : 0;
      this.scene.add(outerPost);
    });

    // Asymmetric accent Taihu rockery outside west wing wall
    const gateRock = createTaihuRockery(this.mats, 333, 1.05);
    gateRock.position.set(-12.8, 0, this.gateZ + 2.8);
    this.scene.add(gateRock);

    // 3. Lush winter garden perimeter mixing modular A/B/C pine presets with natural height rhythm
    const pinePresets: PinePreset[] = ["B", "A", "C", "B", "C", "A", "B", "A", "C", "B", "A", "C", "B"];
    const pineScales = [1.22, 1.04, 0.92, 1.18, 0.88, 1.08, 1.28, 0.96, 1.02, 1.15, 0.94, 1.0, 1.25];
    const pineCount = 13;
    for (let i = 0; i < pineCount; i++) {
      const a = (i / pineCount) * Math.PI * 2 + 0.1;
      if (Math.abs(Math.sin(a)) < 0.36 && Math.cos(a) > 0.72) continue;
      const p = placeInsideCompound(a, 25.4 + (i % 3) * 0.9, 26.8);
      const pine = createSnowyPineTree(
        this.mats,
        200 + i * 17,
        pineScales[i % pineScales.length],
        pinePresets[i % pinePresets.length],
      );
      pine.position.set(p.x, 0, p.z);
      pine.rotation.y = i * 1.37;
      this.scene.add(pine);
    }

    const plumPresets: PlumPreset[] = ["A", "B", "C", "B", "A", "C", "A", "B", "C"];
    const plumCount = 9;
    for (let i = 0; i < plumCount; i++) {
      const a = (i / plumCount) * Math.PI * 2 + 0.28;
      if (Math.abs(Math.sin(a)) < 0.34 && Math.cos(a) > 0.72) continue;
      const p = placeInsideCompound(a, 23.6 + (i % 2) * 1.5, 25.6);
      const plum = createWinterPlumTree(
        this.mats,
        400 + i * 23,
        0.94 + (i % 2) * 0.16,
        plumPresets[i % plumPresets.length],
      );
      plum.position.set(p.x, 0, p.z);
      plum.rotation.y = i * 0.95;
      this.scene.add(plum);
    }

    const bambooCount = 11;
    for (let i = 0; i < bambooCount; i++) {
      const a = (i / bambooCount) * Math.PI * 2 + 0.17;
      if (Math.abs(Math.sin(a)) < 0.32 && Math.cos(a) > 0.72) continue;
      const p = placeInsideCompound(a, 26.2 + (i % 3) * 0.6, 27.6);
      const bamboo = createBambooGrove(this.mats, 600 + i * 19, 0.92 + (i % 2) * 0.14);
      bamboo.position.set(p.x, 0, p.z);
      this.scene.add(bamboo);
    }

    // 4 weathered corner scholar rockeries grounding the moss & pebble beds
    const cornerRocks: Array<[number, number, number, number]> = [
      [-23.2, -23.0, 401, 1.35],
      [23.8, -22.8, 409, 1.22],
      [-24.6, 3.8, 417, 1.15],
      [23.6, 17.2, 425, 1.08],
    ];
    cornerRocks.forEach(([rx, rz, seed, sc]) => {
      const cr = createTaihuRockery(this.mats, seed, sc);
      cr.position.set(rx, 0, rz);
      this.scene.add(cr);
    });

    // Ring of tall classical standing silk lantern posts casting festive warm rhythm around perimeter
    const postCount = 8;
    for (let i = 0; i < postCount; i++) {
      const a = (i / postCount) * Math.PI * 2 + Math.PI / 8;
      if (Math.abs(Math.sin(a)) < 0.32 && Math.cos(a) > 0.72) continue;
      const r = 21.4;
      const lp = createStandingLanternPost(this.mats);
      lp.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
      lp.lookAt(0, 0, 0);
      lp.rotateY(-Math.PI / 2);
      this.scene.add(lp);
    }
  }

  private buildSheep() {
    const apronY = 0.024;
    const sheepScales = [0.88, 1.1, 0.92];
    for (let i = 0; i < 3; i++) {
      const rig = createSpiritSheep(this.mats);
      const scale = sheepScales[i];
      rig.group.scale.setScalar(scale);
      rig.group.position.set((i - 1) * 1.45, apronY + 0.84 * scale, this.gateZ - 2.6 - i * 1.6);
      this.sheepRigs.push(rig);
      this.scene.add(rig.group);
    }
  }

  private buildEmbers(): THREE.Points {
    const count = 140;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 58;
      pos[i * 3 + 1] = 0.8 + Math.random() * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 58;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.44,
      map: this.textures.glowSprite,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xfad88b,
    });
    return new THREE.Points(geo, mat);
  }

  private buildSnowfall(): THREE.Points {
    const count = 380;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 2); // [fallSpeed, driftPhase]
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 66;
      pos[i * 3 + 1] = 0.4 + Math.random() * 24;
      pos[i * 3 + 2] = -32 + Math.random() * (this.gateZ + 48);
      vel[i * 2] = 0.95 + Math.random() * 1.15;
      vel[i * 2 + 1] = Math.random() * Math.PI * 2;
    }
    this.snowVelocities = vel;
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.34,
      map: this.textures.snowflakeSprite,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      color: 0xf6f8ff,
    });
    return new THREE.Points(geo, mat);
  }

  private updateSnowfall(dt: number, elapsed: number) {
    // Intermittent calm winter snowfall waves (隔三差五飘雪)
    const rawWave = Math.sin(elapsed * 0.27) * 0.65 + Math.sin(elapsed * 0.11 + 1.3) * 0.45;
    const normalized = THREE.MathUtils.clamp((rawWave + 0.15) / 0.85, 0, 1);
    const intensity = normalized * normalized * (3 - 2 * normalized);
    const mat = this.snowPoints.material as THREE.PointsMaterial;
    mat.opacity = intensity * 0.78;
    if (intensity < 0.015) {
      this.snowPoints.visible = false;
      return;
    }
    this.snowPoints.visible = true;

    const attr = this.snowPoints.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const windX = Math.sin(elapsed * 0.22) * 0.42 + 0.16;
    for (let i = 0; i < this.snowVelocities.length / 2; i++) {
      const fallSpeed = this.snowVelocities[i * 2];
      const phase = this.snowVelocities[i * 2 + 1];
      arr[i * 3] += (windX + Math.sin(elapsed * 0.9 + phase) * 0.28) * dt;
      arr[i * 3 + 1] -= fallSpeed * dt;
      arr[i * 3 + 2] += Math.cos(elapsed * 0.75 + phase) * 0.22 * dt;

      if (arr[i * 3 + 1] < 0.25) {
        arr[i * 3 + 1] = 22.5 + Math.random() * 2.5;
        arr[i * 3] = (Math.random() - 0.5) * 66;
        arr[i * 3 + 2] = -32 + Math.random() * (this.gateZ + 48);
      } else if (arr[i * 3] > 34) {
        arr[i * 3] = -34;
      } else if (arr[i * 3] < -34) {
        arr[i * 3] = 34;
      }
    }
    attr.needsUpdate = true;
  }

  private initFireworkPool(poolSize: number) {
    const sparksPerShell = 64;
    for (let s = 0; s < poolSize; s++) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(sparksPerShell * 3);
      const base = new Float32Array(sparksPerShell * 3);
      const vel = new Float32Array(sparksPerShell * 3);
      for (let i = 0; i < sparksPerShell; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 2.8 + Math.random() * 4.8;
        vel[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
        vel[i * 3 + 1] = Math.cos(phi) * speed + 1.2;
        vel[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * speed;
      }
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.88,
        map: this.textures.glowSprite,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        color: s % 2 === 0 ? 0xfad87e : 0xffefe0,
      });
      const points = new THREE.Points(geo, mat);
      points.visible = false;
      this.scene.add(points);
      this.fireworks.push({
        points,
        velocities: vel,
        basePositions: base,
        age: 0,
        lifetime: 2.6,
        active: false,
      });
    }
  }

  private spawnFirework(x: number, y: number, z: number) {
    const shell = this.fireworks.find((f) => !f.active);
    if (!shell) return;
    shell.active = true;
    shell.age = 0;
    shell.lifetime = 2.4 + Math.random() * 0.7;
    shell.points.visible = true;
    const posAttr = shell.points.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = x;
      arr[i + 1] = y;
      arr[i + 2] = z;
      shell.basePositions[i] = x;
      shell.basePositions[i + 1] = y;
      shell.basePositions[i + 2] = z;
    }
    posAttr.needsUpdate = true;
  }

  public updateState(state: SceneStateInput) {
    const prevPhase = this.phase;
    this.phase = state.phase;
    this.prizeIndex = Math.max(0, Math.min(PRIZES.length - 1, state.prizeIndex));
    this.currentDrawPrize = PRIZES[this.prizeIndex];

    if (prevPhase !== state.phase) {
      this.phaseElapsed = 0;
      if (state.phase === "gate_closed") {
        this.gateOpenProgress = 0;
        this.gateOpenedFired = false;
        this.clearCards();
      } else if (state.phase === "gate_opening") {
        this.gateOpenProgress = 0;
        this.gateOpenedFired = false;
        this.clearCards();
        this.spawnFirework(-10, 15, -6);
        this.spawnFirework(10, 16, -4);
      } else if (state.phase === "round_overview") {
        this.gateOpenProgress = 1;
        this.clearCards();
        this.spawnFirework(0, 15, -6);
      } else if (state.phase === "stage_idle") {
        this.gateOpenProgress = 1;
        this.clearCards();
      } else if (state.phase === "finale" || state.phase === "results_overview") {
        this.gateOpenProgress = 1;
        this.clearCards();
        this.spawnFirework(-12, 16, -8);
        this.spawnFirework(12, 17, -6);
        this.spawnFirework(0, 19, -12);
      }
    }

    if (
      state.phase === "draw_flying" &&
      state.drawToken !== this.lastDrawToken &&
      state.winners.length > 0
    ) {
      this.lastDrawToken = state.drawToken;
      this.drawCompleteFired = false;
      this.settledPrizeIndex = this.prizeIndex;
      this.settledWinnersKey = state.winners.join("\0");
      this.launchDrawCards(state.candidates, state.winners);
      // Celebratory golden burst erupting right from the pavilion spire tip
      this.spawnFirework(
        this.monument.spireOrigin.x,
        this.monument.spireOrigin.y + 0.35,
        this.monument.spireOrigin.z,
      );
    }

    // Render exact ordered curved-arc plaques when resuming or reviewing ANY previously drawn group!
    if (state.phase === "draw_settled" && state.winners.length > 0) {
      const winnersKey = state.winners.join("\0");
      const needsRebuild =
        this.activeCards.length === 0 ||
        this.settledPrizeIndex !== this.prizeIndex ||
        this.settledWinnersKey !== winnersKey;
      if (needsRebuild) {
        this.clearCards();
        this.spawnSettledCardsImmediately(state.winners);
        this.settledPrizeIndex = this.prizeIndex;
        this.settledWinnersKey = winnersKey;
      }
    }
  }

  private clearCards() {
    for (const c of this.activeCards) {
      this.cardGroup.remove(c.mesh);
      c.material.dispose();
      c.texture.dispose();
    }
    this.activeCards = [];
    this.settledPrizeIndex = -1;
    this.settledWinnersKey = "";
  }

  /** Computes the exact camera origin & look target for the active inward-looking view */
  private computeViewFrame(index: number, outPos: THREE.Vector3, outLook: THREE.Vector3) {
    const angle = this.viewAngles[index] ?? Math.PI;
    outPos.set(
      Math.sin(angle) * this.cameraRingRadius,
      4.55,
      Math.cos(angle) * this.cameraRingRadius,
    );
    // Aim slightly upward so both the 2027 pavilion and spire-tip fountain stay generously framed
    outLook.set(0, 4.25, 0);
  }

  /**
   * Computes camera-aligned basis vectors for the curved amphitheater plaque arc so cards
   * wrap smoothly around the viewer with ZERO overlap and ZERO glare.
   */
  private computeCardPlaneBasis(index: number) {
    const camPos = _v1;
    const camLook = _v2;
    this.computeViewFrame(index, camPos, camLook);

    _camForward.subVectors(camLook, camPos).normalize();
    _camRight.crossVectors(_camForward, THREE.Object3D.DEFAULT_UP).normalize();
    _camUp.crossVectors(_camRight, _camForward).normalize();

    const aspect = this.camera.aspect || 16 / 9;
    // Extra breathing room for the curved forward-sweeping outer wings on narrower screens
    const planeDist = aspect < 1.55 ? 13.0 : aspect < 1.7 ? 11.6 : 11.0;
    const anchor = camPos.clone().addScaledVector(_camForward, planeDist);
    // Position arc slightly above center to stay clear of bottom corner vases/plum blossoms and dock UI
    anchor.addScaledVector(_camUp, 0.22);

    const lookMatrix = new THREE.Matrix4().lookAt(camPos, anchor, _camUp);
    _cardQuat.setFromRotationMatrix(lookMatrix);
    return { anchor, camPos: camPos.clone() };
  }

  private createGlareFreeCardMesh(tex: THREE.CanvasTexture) {
    // Unlit MeshBasicMaterial with toneMapped:false guarantees crisp readable crimson & ivory
    // with ZERO distracting specular light glare from any direction!
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      toneMapped: false,
      transparent: true,
      opacity: 1,
    });
    const mesh = new THREE.Mesh(this.sharedCardGeo, [
      this.sharedCardEdgeMat,
      this.sharedCardEdgeMat,
      this.sharedCardEdgeMat,
      this.sharedCardEdgeMat,
      mat,
      mat,
    ]);
    return { mesh, mat };
  }

  private spawnSettledCardsImmediately(winners: string[]) {
    const { anchor } = this.computeCardPlaneBasis(this.prizeIndex);
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const slots = buildFormationSlots(winners.length, this.currentDrawPrize.formation);

    winners.forEach((name, idx) => {
      const slot = slots[idx] || { x: 0, y: 0, z: 0, yaw: 0, order: idx };
      const tex = createNamePlaqueTexture(name, maxAniso, true);
      const { mesh, mat } = this.createGlareFreeCardMesh(tex);
      const endPos = anchor
        .clone()
        .addScaledVector(_camRight, slot.x)
        .addScaledVector(_camUp, slot.y)
        .addScaledVector(_camForward, slot.z);

      const endQuat = _cardQuat
        .clone()
        .multiply(_yawQuat.setFromAxisAngle(_yAxis, slot.yaw));

      mesh.position.copy(endPos);
      mesh.quaternion.copy(endQuat);
      this.cardGroup.add(mesh);

      this.activeCards.push({
        mesh,
        texture: tex,
        material: mat,
        isWinner: true,
        startPos: endPos.clone(),
        ctrlPos1: endPos.clone(),
        ctrlPos2: endPos.clone(),
        endPos,
        startQuat: endQuat.clone(),
        endQuat,
        delay: 0,
        duration: 0,
        spinPhase: idx * 0.5,
        locked: true,
      });
    });
  }

  private launchDrawCards(candidates: string[], winners: string[]) {
    this.clearCards();
    // Launch directly from the top finial tip of the central 2027 pagoda pavilion!
    const origin = this.monument.spireOrigin.clone();
    const { anchor } = this.computeCardPlaneBasis(this.prizeIndex);
    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    const slots = buildFormationSlots(winners.length, this.currentDrawPrize.formation);

    // 6 brief golden anticipation cards spraying straight up out of the spire tip;
    // they completely fade out and are disposed BEFORE the big winner names erupt forward!
    const fillerCount = Math.min(6, Math.max(0, candidates.length));
    for (let i = 0; i < fillerCount; i++) {
      const name = candidates[i % candidates.length];
      const tex = createNamePlaqueTexture(name, maxAniso, false);
      const { mesh, mat } = this.createGlareFreeCardMesh(tex);
      mat.opacity = 0.0;
      mesh.position.copy(origin);
      mesh.quaternion.copy(_cardQuat);
      mesh.visible = false;
      this.cardGroup.add(mesh);

      const spread = ((i / Math.max(1, fillerCount - 1)) - 0.5) * 4.6;
      const apex = origin
        .clone()
        .addScaledVector(_camRight, spread * 0.55)
        .addScaledVector(_camUp, 1.8 + (i % 2) * 0.4);
      const fallEnd = origin
        .clone()
        .addScaledVector(_camRight, spread)
        .addScaledVector(_camUp, 0.35);

      this.activeCards.push({
        mesh,
        texture: tex,
        material: mat,
        isWinner: false,
        startPos: origin.clone(),
        ctrlPos1: apex,
        ctrlPos2: apex.clone().addScaledVector(_camRight, spread * 0.25),
        endPos: fallEnd,
        startQuat: _cardQuat.clone(),
        endQuat: _cardQuat.clone(),
        delay: i * 0.018,
        duration: 0.34,
        spinPhase: i * 0.5,
        locked: false,
      });
    }

    // Winning plaques erupt straight UP from the spire tip AFTER the anticipation burst clears
    // and glide cleanly into their exact curved-arc seats — ZERO stray filler cards behind them!
    winners.forEach((name, idx) => {
      const slot = slots[idx] || { x: 0, y: 0, z: 0, yaw: 0, order: idx };
      const tex = createNamePlaqueTexture(name, maxAniso, true);
      const { mesh, mat } = this.createGlareFreeCardMesh(tex);
      mesh.position.copy(origin);
      mesh.quaternion.copy(_cardQuat);
      mesh.scale.setScalar(0.2);
      mesh.visible = false;
      this.cardGroup.add(mesh);

      const endPos = anchor
        .clone()
        .addScaledVector(_camRight, slot.x)
        .addScaledVector(_camUp, slot.y)
        .addScaledVector(_camForward, slot.z);

      const endQuat = _cardQuat
        .clone()
        .multiply(_yawQuat.setFromAxisAngle(_yAxis, slot.yaw));

      // Fountain jet control points: shoot upward from spire tip first, then sweep forward onto the arc
      const liftVar = (idx % 3) * 0.36;
      const ctrlPos1 = origin
        .clone()
        .addScaledVector(_camUp, 1.85 + liftVar)
        .addScaledVector(_camRight, slot.x * 0.22);
      const ctrlPos2 = endPos
        .clone()
        .addScaledVector(_camUp, 1.45)
        .addScaledVector(_camForward, -1.1);

      this.activeCards.push({
        mesh,
        texture: tex,
        material: mat,
        isWinner: true,
        startPos: origin.clone(),
        ctrlPos1,
        ctrlPos2,
        endPos,
        startQuat: _cardQuat.clone(),
        endQuat,
        delay: 0.44 + idx * 0.055,
        duration: 1.0,
        spinPhase: idx * 0.55,
        locked: false,
      });
    });
  }

  private getTargetCameraPose(elapsed: number): { pos: THREE.Vector3; look: THREE.Vector3 } {
    const px = this.pointerX * 0.42;
    const py = this.pointerY * 0.22;

    if (this.phase === "gate_closed") {
      _targetPos.set(
        Math.sin(elapsed * 0.22) * 0.9 + px,
        4.1 + py * 0.3,
        this.gateZ + 14.8,
      );
      _targetLook.set(0, 4.95, this.gateZ);
      return { pos: _targetPos, look: _targetLook };
    }

    if (this.phase === "gate_opening") {
      const t = Math.min(1, this.phaseElapsed / 3.4);
      if (t < 0.58) {
        const sub = t / 0.58;
        const z = THREE.MathUtils.lerp(this.gateZ + 11.8, 14.5, sub);
        const y = THREE.MathUtils.lerp(3.5, 5.2, Math.sin(sub * Math.PI * 0.5));
        _targetPos.set(Math.sin(sub * Math.PI) * 1.4, y, z);
        _targetLook.set(0, 3.85, 0);
      } else {
        const sub = (t - 0.58) / 0.42;
        const smooth = sub * sub * (3 - 2 * sub);
        this.computeViewFrame(this.prizeIndex, _v1, _v2);
        _targetPos.lerpVectors(new THREE.Vector3(0.8, 5.2, 14.5), _v1, smooth);
        _targetLook.copy(_v2);
      }
      if (t >= 0.99 && !this.gateOpenedFired) {
        this.gateOpenedFired = true;
        this.callbacks.onGateOpened?.();
      }
      return { pos: _targetPos, look: _targetLook };
    }

    if (this.phase === "round_overview") {
      const angle = this.viewAngles[this.prizeIndex] + Math.sin(elapsed * 0.22) * 0.16;
      _targetPos.set(
        Math.sin(angle) * 23.0 + px,
        9.4 + Math.sin(elapsed * 0.28) * 0.45,
        Math.cos(angle) * 23.0,
      );
      _targetLook.set(0, 3.4, 0);
      return { pos: _targetPos, look: _targetLook };
    }

    if (
      this.phase === "stage_idle" ||
      this.phase === "draw_charging" ||
      this.phase === "draw_flying" ||
      this.phase === "draw_settled"
    ) {
      // Hold EXACT stable frame during draw_flying & draw_settled so plaques stay razor-sharp
      this.computeViewFrame(this.prizeIndex, _targetPos, _targetLook);
      if (this.phase === "draw_charging") {
        // Gentle anticipation push-in toward the central festive heart
        _targetPos.multiplyScalar(0.9);
        _targetPos.y = 4.1;
      } else if (this.phase === "stage_idle") {
        const sway = Math.sin(elapsed * 0.28) * 0.5;
        _camForward.subVectors(_targetLook, _targetPos).normalize();
        _camRight.crossVectors(_camForward, THREE.Object3D.DEFAULT_UP).normalize();
        _targetPos.addScaledVector(_camRight, sway + px * 0.5);
        _targetPos.y += py * 0.3;
      }
      return { pos: _targetPos, look: _targetLook };
    }

    // Finale / Results grand courtyard orbit circling around the glowing monument
    const orbitAngle = elapsed * 0.12;
    _targetPos.set(
      Math.sin(orbitAngle) * 24.5,
      12.8 + Math.sin(elapsed * 0.24) * 0.9,
      Math.cos(orbitAngle) * 24.5,
    );
    _targetLook.set(0, 3.6, 0);
    return { pos: _targetPos, look: _targetLook };
  }

  private updateGateAndSheep(dt: number, elapsed: number) {
    // Smooth outward opening of matte wooden double gate leaves
    const targetGateOpen = this.phase === "gate_closed" ? 0 : 1;
    this.gateOpenProgress = THREE.MathUtils.damp(
      this.gateOpenProgress,
      targetGateOpen,
      this.phase === "gate_opening" ? 2.0 : 3.5,
      dt,
    );
    this.gate.leftDoorPivot.rotation.y = this.gateOpenProgress * 1.82;
    this.gate.rightDoorPivot.rotation.y = -this.gateOpenProgress * 1.82;

    // Lifelike Spirit Sheep with velocity-locked 4-beat quadruped gait (ZERO sliding / floating!)
    const apronY = 0.024;
    const localHipToSole = 0.84; // Matches createSpiritSheep hip y=0.04, reach=0.88 -> sole at local y=-0.84
    const localLegReach = 0.88;
    const dutyFactor = 0.62; // Fraction of stride cycle each hoof stays planted flat on marble
    const maxSwingAngle = 0.27; // Graceful natural hip swing (~15.5 deg)

    const driveLeg = (
      leg: { upper: THREE.Group; lower: THREE.Group },
      cyclePhase: number,
      hipHeightWorld: number,
      legReachWorld: number,
      halfStrideWorld: number,
      isBack: boolean,
    ) => {
      const u = ((cyclePhase % 1) + 1) % 1;
      if (u < dutyFactor) {
        // STANCE PHASE: hoof sweeps backward at EXACT linear ground velocity -> zero skate/drift!
        const s = u / dutyFactor;
        const zFoot = halfStrideWorld * (1 - 2 * s);
        const targetAngle = Math.atan2(-zFoot, hipHeightWorld);
        leg.upper.rotation.x = targetAngle;
        // Subtle natural knee flex smoothing weight-bearing pass (keeps sole flush on marble)
        leg.lower.rotation.x = isBack
          ? -Math.max(0, 0.06 * Math.sin(s * Math.PI))
          : Math.max(0, 0.05 * Math.sin(s * Math.PI));
      } else {
        // SWING PHASE: hoof lifts smoothly forward with gentle bent knee/hock clearing the stone
        const sw = (u - dutyFactor) / (1 - dutyFactor);
        const ease = sw * sw * (3 - 2 * sw);
        const zFoot = -halfStrideWorld + halfStrideWorld * 2 * ease;
        const liftAngle = Math.atan2(-zFoot, legReachWorld);
        const kneeBend = Math.sin(sw * Math.PI);
        leg.upper.rotation.x = liftAngle - kneeBend * 0.16;
        leg.lower.rotation.x = isBack ? -kneeBend * 0.36 : kneeBend * 0.52;
      }
    };

    for (let i = 0; i < this.sheepRigs.length; i++) {
      const rig = this.sheepRigs[i];
      if (this.phase === "gate_closed") {
        rig.group.visible = false;
        continue;
      }
      rig.group.visible = true;

      const scale = rig.group.scale.x;
      const legReachWorld = localLegReach * scale;
      const standingHipY = localHipToSole * scale;
      const halfStrideWorld = legReachWorld * Math.sin(maxSwingAngle);
      const strideLengthWorld = halfStrideWorld * 2;
      // Exact world height keeping stance hooves kissing the marble apron without sinking
      const baseGroupY = apronY + standingHipY * Math.cos(maxSwingAngle * 0.52);

      let worldSpeed = 0.9;
      let cycleRate = 0.9;
      let gaitBase = 0;

      if (this.phase === "gate_opening") {
        const delay = i * 0.24;
        const dur = 2.6;
        const p = THREE.MathUtils.clamp((this.phaseElapsed - 0.3 - delay) / dur, 0, 1);
        const startX = (i - 1) * 1.45;
        const startZ = this.gateZ + 0.6;
        const endX = (i - 1) * 1.65;
        const endZ = [7.9, 8.95, 10.0][i];
        const distTotal = Math.hypot(endX - startX, endZ - startZ);
        worldSpeed = p > 0 && p < 1 ? distTotal / dur : 0.85;
        const arcX = THREE.MathUtils.lerp(startX, endX, p);
        const arcZ = THREE.MathUtils.lerp(startZ, endZ, p);
        const distSoFar = distTotal * p;
        // Exact arc-length driven gait phase so hooves NEVER slide while stepping through the gate
        gaitBase = distSoFar / (strideLengthWorld / dutyFactor) + i * 0.31;
        const stepBob = Math.abs(Math.sin(gaitBase * Math.PI * 2)) * 0.016 * scale;
        rig.group.position.set(arcX, baseGroupY + stepBob, arcZ);
        rig.group.rotation.set(0, Math.atan2(endX - startX, endZ - startZ), 0);
      } else {
        // Three strictly SEPARATED concentric lanes on the marble apron (ZERO interpenetration even at different speeds!)
        // Clearances vs pavilion plinth (r=7.35) & outer curb (r=10.66), including horn half-width:
        // Lane 0 (0.88): [7.56..8.24] | Lane 1 (1.10): [8.52..9.38] | Lane 2 (0.92): [9.64..10.36]
        const laneRadii = [7.9, 8.95, 10.0];
        const laneOmegas = [0.118, 0.1, 0.088];
        const walkRadius = laneRadii[i];
        const omega = laneOmegas[i];
        worldSpeed = walkRadius * omega;
        const cycleDuration = strideLengthWorld / (dutyFactor * worldSpeed);
        cycleRate = 1 / cycleDuration;
        gaitBase = elapsed * cycleRate + i * 0.37;

        const a = elapsed * omega + (i * Math.PI * 2) / 3;
        // Subtle natural two-beat weight-transfer bob aligned to stride phase
        const stepBob = Math.abs(Math.sin(gaitBase * Math.PI * 2)) * 0.015 * scale;
        rig.group.position.set(
          Math.sin(a) * walkRadius,
          baseGroupY + stepBob,
          Math.cos(a) * walkRadius,
        );
        // Pure Y-axis tangent heading (NEVER use lookAt()+rotation.x=0 which flips Z by PI on half the circle!)
        rig.group.rotation.set(0, a + Math.PI * 0.5, 0);
      }

      // 4-beat lateral sequence walk (FL -> BR -> FR -> BL) keeping 2-3 hooves grounded at all times
      driveLeg(rig.frontLegs[0], gaitBase + 0.0, standingHipY, legReachWorld, halfStrideWorld, false);
      driveLeg(rig.backLegs[1], gaitBase + 0.25, standingHipY, legReachWorld, halfStrideWorld, true);
      driveLeg(rig.frontLegs[1], gaitBase + 0.5, standingHipY, legReachWorld, halfStrideWorld, false);
      driveLeg(rig.backLegs[0], gaitBase + 0.75, standingHipY, legReachWorld, halfStrideWorld, true);

      // Gentle rhythmic nodding, curious head gaze & subtle ear flick
      rig.neckPivot.rotation.x = Math.sin(gaitBase * Math.PI * 2) * 0.045;
      rig.headPivot.rotation.y = Math.sin(elapsed * 0.92 + i * 2.1) * 0.28;
      rig.headPivot.rotation.x = Math.sin(gaitBase * Math.PI * 2 - 0.5) * 0.04;
      rig.ears[0].rotation.z = Math.sin(elapsed * 3.0 + i) * 0.1;
      rig.ears[1].rotation.z = -Math.sin(elapsed * 3.0 + i + 0.5) * 0.1;
      rig.tailPivot.rotation.y = Math.sin(gaitBase * Math.PI * 2 + i) * 0.16;
    }
  }

  private updateMonument(dt: number, elapsed: number) {
    const spinBoost =
      this.phase === "draw_charging" || this.phase === "draw_flying" ? 1.4 : 0.24;
    this.monument.crownGroup.rotation.y += dt * spinBoost;
    this.monument.crownGroup.position.y = 4.35 + Math.sin(elapsed * 1.1) * 0.12;

    // Gentle sway on the 4 detailed palace lanterns hanging on the central pavilion eaves
    for (let i = 0; i < this.monument.lanterns.length; i++) {
      const l = this.monument.lanterns[i];
      l.rotation.z = Math.sin(elapsed * 1.2 + i * 1.5) * 0.045;
    }
  }

  private updateFlyingCards(_dt: number) {
    if (this.activeCards.length === 0) return;

    let winnersTotal = 0;
    let winnersLocked = 0;

    // Hard-remove and dispose any completed filler cards so zero translucent cards ever linger behind winners!
    for (let i = this.activeCards.length - 1; i >= 0; i--) {
      const c = this.activeCards[i];
      if (!c.isWinner) {
        const localT = this.phaseElapsed - c.delay;
        if (this.phase === "draw_settled" || localT >= c.duration || this.phaseElapsed >= 0.44) {
          this.cardGroup.remove(c.mesh);
          c.material.dispose();
          c.texture.dispose();
          this.activeCards.splice(i, 1);
          continue;
        }
        if (localT < 0) {
          c.mesh.visible = false;
          continue;
        }
        const u = localT / c.duration;
        const ease = 1 - Math.pow(1 - u, 2.2);
        const inv = 1 - ease;
        _v1.set(0, 0, 0);
        _v1.addScaledVector(c.startPos, inv * inv * inv);
        _v1.addScaledVector(c.ctrlPos1, 3 * inv * inv * ease);
        _v1.addScaledVector(c.ctrlPos2, 3 * inv * ease * ease);
        _v1.addScaledVector(c.endPos, ease * ease * ease);
        c.mesh.position.copy(_v1);
        c.mesh.quaternion.copy(c.startQuat);
        const fade = u < 0.25 ? u / 0.25 : Math.max(0, 1 - (u - 0.25) / 0.75);
        c.material.opacity = fade * 0.55;
        c.mesh.scale.setScalar(0.24 + ease * 0.34);
        c.mesh.visible = fade > 0.03;
      }
    }

    for (let i = 0; i < this.activeCards.length; i++) {
      const c = this.activeCards[i];
      if (!c.isWinner) continue;
      const localT = this.phaseElapsed - c.delay;

      winnersTotal++;
      if (c.locked && this.phase === "draw_settled") {
        // Already settled on the curved arc — stay razor-sharp with gentle living float
        c.mesh.position.copy(c.endPos);
        c.mesh.position.y += Math.sin(this.elapsed * 1.1 + c.spinPhase) * 0.022;
        c.mesh.quaternion.copy(c.endQuat);
        c.mesh.scale.setScalar(1);
        c.mesh.visible = true;
        winnersLocked++;
        continue;
      }

      if (localT < 0) {
        // Stay tucked cleanly inside the spire tip until erupting upward
        c.mesh.visible = false;
      } else if (localT < c.duration) {
        c.mesh.visible = true;
        const u = localT / c.duration;
        const ease = 1 - Math.pow(1 - u, 3);
        const inv = 1 - ease;
        _v1.set(0, 0, 0);
        _v1.addScaledVector(c.startPos, inv * inv * inv);
        _v1.addScaledVector(c.ctrlPos1, 3 * inv * inv * ease);
        _v1.addScaledVector(c.ctrlPos2, 3 * inv * ease * ease);
        _v1.addScaledVector(c.endPos, ease * ease * ease);
        c.mesh.position.copy(_v1);

        // Smooth upright orientation transitioning cleanly into curved arc yaw — zero chaotic spinning!
        c.mesh.quaternion.slerpQuaternions(c.startQuat, c.endQuat, ease);
        c.mesh.scale.setScalar(THREE.MathUtils.lerp(0.2, 1.0, ease));
      } else {
        c.mesh.visible = true;
        c.mesh.position.copy(c.endPos);
        c.mesh.quaternion.copy(c.endQuat);
        c.mesh.scale.setScalar(1);

        if (!c.locked) {
          c.locked = true;
          this.callbacks.onCardLock?.(i);
        }
        winnersLocked++;
      }
    }

    if (
      this.phase === "draw_flying" &&
      winnersTotal > 0 &&
      winnersLocked === winnersTotal &&
      !this.drawCompleteFired
    ) {
      this.drawCompleteFired = true;
      this.callbacks.onDrawAnimationComplete?.();
    }
  }

  private updateParticles(dt: number, elapsed: number) {
    const emberPos = this.embers.geometry.attributes.position as THREE.BufferAttribute;
    const ea = emberPos.array as Float32Array;
    for (let i = 0; i < ea.length; i += 3) {
      ea[i + 1] += dt * (0.35 + (i % 5) * 0.1);
      ea[i] += Math.sin(elapsed * 0.55 + i) * dt * 0.14;
      if (ea[i + 1] > 21) ea[i + 1] = 0.6;
    }
    emberPos.needsUpdate = true;

    this.fireworkTimer -= dt;
    const interval =
      this.phase === "finale" || this.phase === "results_overview" ? 2.6 : 8.5;
    if (this.fireworkTimer <= 0 && this.phase !== "gate_closed") {
      this.fireworkTimer = interval;
      const a = Math.random() * Math.PI * 2;
      const r = 12 + Math.random() * 14;
      this.spawnFirework(Math.sin(a) * r, 13 + Math.random() * 6, Math.cos(a) * r);
    }

    for (const shell of this.fireworks) {
      if (!shell.active) continue;
      shell.age += dt;
      if (shell.age >= shell.lifetime) {
        shell.active = false;
        shell.points.visible = false;
        continue;
      }
      const p = shell.age / shell.lifetime;
      const posAttr = shell.points.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const drag = 1 - Math.exp(-2.2 * shell.age);
      for (let i = 0; i < arr.length; i += 3) {
        arr[i] = shell.basePositions[i] + shell.velocities[i] * drag * 0.9;
        arr[i + 1] =
          shell.basePositions[i + 1] +
          shell.velocities[i + 1] * drag * 0.85 -
          0.95 * shell.age * shell.age;
        arr[i + 2] = shell.basePositions[i + 2] + shell.velocities[i + 2] * drag * 0.9;
      }
      posAttr.needsUpdate = true;
      const mat = shell.points.material as THREE.PointsMaterial;
      mat.opacity = Math.max(0, Math.sin(p * Math.PI) * 0.78 * (1 - p * 0.35));
    }
  }

  private afterDraw(cb: () => void) {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    if (!sync) {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const poll = () => {
      if (this.disposed) {
        gl.deleteSync(sync);
        return;
      }
      const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = () => {
    if (this.disposed) return;

    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsed += dt;
    this.phaseElapsed += dt;

    const { pos, look } = this.getTargetCameraPose(this.elapsed);
    const camLambda = this.phase === "gate_opening" ? 2.5 : 2.3;
    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, pos.x, camLambda, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, pos.y, camLambda, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, pos.z, camLambda, dt);
    _currentLook.x = THREE.MathUtils.damp(_currentLook.x, look.x, 3.0, dt);
    _currentLook.y = THREE.MathUtils.damp(_currentLook.y, look.y, 3.0, dt);
    _currentLook.z = THREE.MathUtils.damp(_currentLook.z, look.z, 3.0, dt);
    this.camera.lookAt(_currentLook);

    this.updateGateAndSheep(dt, this.elapsed);
    this.updateMonument(dt, this.elapsed);
    this.skyLanterns.update(dt, this.elapsed);
    this.updateFlyingCards(dt);
    this.updateParticles(dt, this.elapsed);
    this.updateSnowfall(dt, this.elapsed);

    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = window.requestAnimationFrame(this.tick);
    }
  };

  private onResize = () => {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private onPointerMove = (e: PointerEvent) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.pointerX = (e.clientX / w) * 2 - 1;
    this.pointerY = (e.clientY / h) * 2 - 1;
  };

  private onContextLost = (e: Event) => {
    e.preventDefault();
    this.callbacks.onContextLost?.();
  };

  private attachEvents() {
    window.addEventListener("resize", this.onResize);
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    this.renderer.domElement.addEventListener("webglcontextlost", this.onContextLost);
  }

  public dispose() {
    this.disposed = true;
    window.cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    this.renderer.domElement.removeEventListener("webglcontextlost", this.onContextLost);

    this.clearCards();
    this.sharedCardGeo.dispose();
    this.sharedCardEdgeMat.dispose();
    this.textures.dispose();
    this.mats.dispose();

    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry?.dispose();
      }
    });
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
