import * as THREE from "three";

export interface ProceduralTextureSet {
  skyDome: THREE.CanvasTexture;
  courtyardStone: THREE.CanvasTexture;
  crimsonWall: THREE.CanvasTexture;
  matteRedWood: THREE.CanvasTexture;
  lanternSilkMap: THREE.CanvasTexture;
  goldScreen: THREE.CanvasTexture;
  plaqueHeader: THREE.CanvasTexture;
  centerpieceSign: THREE.CanvasTexture;
  foldingFanArt: THREE.CanvasTexture;
  fireworkBoxMap: THREE.CanvasTexture;
  mattePaperRedMap: THREE.CanvasTexture;
  fuMedallionMap: THREE.CanvasTexture;
  wallLatticeMap: THREE.CanvasTexture;
  snowflakeSprite: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(
  maxAnisotropy: number,
  schoolLabel: string,
  yearStr: string,
): ProceduralTextureSet {
  const textures: THREE.CanvasTexture[] = [];

  const register = (tex: THREE.CanvasTexture, srgb = true) => {
    tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
    if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    textures.push(tex);
    return tex;
  };

  // 1. Poetic winter starry night sky dome (deep indigo-plum zenith -> warm twilight-crimson horizon)
  const skyCanvas = document.createElement("canvas");
  skyCanvas.width = 1024;
  skyCanvas.height = 512;
  const sk = skyCanvas.getContext("2d")!;
  const sg = sk.createLinearGradient(0, 0, 0, 512);
  sg.addColorStop(0.0, "#0c0f20");
  sg.addColorStop(0.24, "#161730");
  sg.addColorStop(0.46, "#2c1b2f");
  sg.addColorStop(0.62, "#591d22");
  sg.addColorStop(0.76, "#7b261f");
  sg.addColorStop(1.0, "#471414");
  sk.fillStyle = sg;
  sk.fillRect(0, 0, 1024, 512);

  // Subtle warm festive horizon glow behind courtyard silhouettes
  const aura = sk.createRadialGradient(512, 345, 24, 512, 345, 380);
  aura.addColorStop(0, "rgba(255,180,108,0.24)");
  aura.addColorStop(0.55, "rgba(186,62,48,0.14)");
  aura.addColorStop(1, "rgba(50,18,24,0)");
  sk.fillStyle = aura;
  sk.fillRect(0, 0, 1024, 512);

  // Soft diagonal Milky Way haze across upper starry dome
  sk.save();
  sk.translate(512, 130);
  sk.rotate(-0.18);
  const mw = sk.createLinearGradient(0, -68, 0, 68);
  mw.addColorStop(0, "rgba(190,206,255,0)");
  mw.addColorStop(0.5, "rgba(218,210,248,0.08)");
  mw.addColorStop(1, "rgba(190,206,255,0)");
  sk.fillStyle = mw;
  sk.fillRect(-600, -68, 1200, 136);
  sk.restore();

  // Crisp multi-scale winter starfield concentrated in upper 62% of dome
  for (let i = 0; i < 460; i++) {
    const sx = ((i * 7919) % 1024);
    const sy = Math.pow(((i * 3571) % 1000) / 1000, 1.35) * 305;
    const r = i % 29 === 0 ? 1.85 : i % 9 === 0 ? 1.25 : 0.72;
    const alpha = 0.35 + ((i * 17) % 65) / 100;
    const tint = i % 11 === 0 ? `rgba(255,232,175,${alpha})` : i % 7 === 0 ? `rgba(210,226,255,${alpha})` : `rgba(255,250,240,${alpha})`;
    sk.fillStyle = tint;
    sk.beginPath();
    sk.arc(sx, sy, r, 0, Math.PI * 2);
    sk.fill();
  }
  const skyDome = register(new THREE.CanvasTexture(skyCanvas));

  // 2. Classical Chinese bluestone courtyard paving (青砖错缝石板肌理 + 暖光霜点)
  const stoneCanvas = document.createElement("canvas");
  stoneCanvas.width = 512;
  stoneCanvas.height = 512;
  const sctx = stoneCanvas.getContext("2d")!;
  // Mortar bed (deep weathered warm-slate)
  sctx.fillStyle = "#2b2a2d";
  sctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const cols = 4;
  const brickW = 512 / cols;
  const brickH = 512 / rows;
  for (let row = 0; row < rows; row++) {
    const offset = row % 2 === 0 ? 0 : brickW * 0.5;
    for (let col = -1; col <= cols; col++) {
      const bx = col * brickW + offset;
      const by = row * brickH;
      const seed = (row * 13 + col * 29 + 100) % 24;
      const r = 74 + (seed % 16) + (row % 3 === 0 ? 6 : 0);
      const g = 70 + (seed % 12);
      const b = 74 + ((seed * 3) % 14);
      sctx.fillStyle = `rgb(${r},${g},${b})`;
      sctx.fillRect(bx + 3, by + 3, brickW - 6, brickH - 6);

      // Subtle bevel edge highlight along top/left of each stone slab
      sctx.strokeStyle = "rgba(225,212,196,0.12)";
      sctx.lineWidth = 2;
      sctx.beginPath();
      sctx.moveTo(bx + 4, by + brickH - 4);
      sctx.lineTo(bx + 4, by + 4);
      sctx.lineTo(bx + brickW - 4, by + 4);
      sctx.stroke();

      // Natural mineral grain & light winter frost flecks
      for (let i = 0; i < 42; i++) {
        const gx = bx + 4 + Math.random() * (brickW - 8);
        const gy = by + 4 + Math.random() * (brickH - 8);
        sctx.fillStyle =
          i % 7 === 0
            ? "rgba(235,232,240,0.08)"
            : i % 2 === 0
              ? "rgba(255,222,190,0.045)"
              : "rgba(22,18,22,0.12)";
        sctx.fillRect(gx, gy, 2 + Math.random() * 4, 2 + Math.random() * 3);
      }
    }
  }
  const courtyardStone = register(new THREE.CanvasTexture(stoneCanvas));
  courtyardStone.wrapS = THREE.RepeatWrapping;
  courtyardStone.wrapT = THREE.RepeatWrapping;
  courtyardStone.repeat.set(20, 20);

  // 3. Classical red-plaster courtyard enclosing wall
  const wallCanvas = document.createElement("canvas");
  wallCanvas.width = 512;
  wallCanvas.height = 256;
  const wl = wallCanvas.getContext("2d")!;
  const wg = wl.createLinearGradient(0, 0, 0, 256);
  wg.addColorStop(0, "#8f221d");
  wg.addColorStop(0.75, "#7e1d19");
  wg.addColorStop(1, "#5c1714");
  wl.fillStyle = wg;
  wl.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 420; i++) {
    wl.fillStyle =
      i % 2 === 0 ? "rgba(255,220,190,0.035)" : "rgba(40,8,6,0.055)";
    wl.fillRect(Math.random() * 512, Math.random() * 256, 4 + Math.random() * 14, 3);
  }
  wl.fillStyle = "#5c4d48";
  wl.fillRect(0, 206, 512, 50);
  wl.strokeStyle = "#3f3430";
  wl.lineWidth = 2;
  for (let bx = 0; bx < 512; bx += 64) {
    wl.strokeRect(bx, 206, 64, 50);
  }
  const crimsonWall = register(new THREE.CanvasTexture(wallCanvas));
  crimsonWall.wrapS = THREE.RepeatWrapping;
  crimsonWall.wrapT = THREE.ClampToEdgeWrapping;
  crimsonWall.repeat.set(6, 1);

  // 4. Matte oiled vermilion wood grain
  const woodCanvas = document.createElement("canvas");
  woodCanvas.width = 256;
  woodCanvas.height = 512;
  const wctx = woodCanvas.getContext("2d")!;
  const wGrad = wctx.createLinearGradient(0, 0, 256, 0);
  wGrad.addColorStop(0, "#7b1d19");
  wGrad.addColorStop(0.5, "#8b231e");
  wGrad.addColorStop(1, "#701916");
  wctx.fillStyle = wGrad;
  wctx.fillRect(0, 0, 256, 512);
  for (let px = 0; px <= 256; px += 64) {
    wctx.strokeStyle = "rgba(38,6,5,0.42)";
    wctx.lineWidth = 2;
    wctx.beginPath();
    wctx.moveTo(px, 0);
    wctx.lineTo(px, 512);
    wctx.stroke();
  }
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * 256;
    wctx.strokeStyle =
      i % 4 === 0 ? "rgba(255,205,155,0.035)" : "rgba(45,8,6,0.12)";
    wctx.lineWidth = 1 + Math.random() * 1.5;
    wctx.beginPath();
    wctx.moveTo(x, 0);
    wctx.bezierCurveTo(x + 5, 160, x - 5, 340, x, 512);
    wctx.stroke();
  }
  const matteRedWood = register(new THREE.CanvasTexture(woodCanvas));
  matteRedWood.wrapS = THREE.RepeatWrapping;
  matteRedWood.wrapT = THREE.RepeatWrapping;

  // 5. Classical Chinese ribbed silk lantern texture
  const lanCanvas = document.createElement("canvas");
  lanCanvas.width = 512;
  lanCanvas.height = 256;
  const lc = lanCanvas.getContext("2d")!;
  const lg = lc.createLinearGradient(0, 0, 0, 256);
  lg.addColorStop(0, "#b82218");
  lg.addColorStop(0.28, "#e6482a");
  lg.addColorStop(0.5, "#ffba59");
  lg.addColorStop(0.72, "#e6482a");
  lg.addColorStop(1, "#a61c15");
  lc.fillStyle = lg;
  lc.fillRect(0, 0, 512, 256);
  for (let x = 0; x < 512; x += 32) {
    lc.strokeStyle = "rgba(110, 20, 12, 0.42)";
    lc.lineWidth = 3;
    lc.beginPath();
    lc.moveTo(x, 0);
    lc.lineTo(x, 256);
    lc.stroke();
  }
  lc.strokeStyle = "rgba(248, 218, 138, 0.85)";
  lc.lineWidth = 4;
  lc.strokeRect(0, 16, 512, 224);
  lc.strokeRect(0, 28, 512, 200);
  const lanternSilkMap = register(new THREE.CanvasTexture(lanCanvas));

  // 6. Gilded crimson folding screen (山水祥云屏风)
  const scrCanvas = document.createElement("canvas");
  scrCanvas.width = 512;
  scrCanvas.height = 384;
  const gctx = scrCanvas.getContext("2d")!;
  const bg = gctx.createLinearGradient(0, 0, 0, 384);
  bg.addColorStop(0, "#751a16");
  bg.addColorStop(0.55, "#591310");
  bg.addColorStop(1, "#3d0c0a");
  gctx.fillStyle = bg;
  gctx.fillRect(0, 0, 512, 384);

  const sun = gctx.createRadialGradient(256, 136, 14, 256, 136, 130);
  sun.addColorStop(0, "rgba(255,232,175,0.92)");
  sun.addColorStop(0.45, "rgba(232,182,92,0.45)");
  sun.addColorStop(1, "rgba(232,182,92,0)");
  gctx.fillStyle = sun;
  gctx.fillRect(0, 0, 512, 384);

  const drawRidge = (yBase: number, amp: number, fill: string, stroke: string) => {
    gctx.beginPath();
    gctx.moveTo(0, 384);
    for (let x = 0; x <= 512; x += 8) {
      const t = x / 512;
      const y =
        yBase -
        Math.sin(t * Math.PI * 2.1 + yBase * 0.04) * amp -
        Math.cos(t * Math.PI * 5.0 + yBase) * (amp * 0.22);
      gctx.lineTo(x, y);
    }
    gctx.lineTo(512, 384);
    gctx.closePath();
    gctx.fillStyle = fill;
    gctx.fill();
    gctx.strokeStyle = stroke;
    gctx.lineWidth = 2;
    gctx.stroke();
  };
  drawRidge(248, 52, "rgba(88,20,16,0.9)", "rgba(244,210,130,0.62)");
  drawRidge(292, 42, "rgba(62,14,12,0.94)", "rgba(244,210,130,0.72)");
  drawRidge(336, 26, "rgba(42,10,9,0.98)", "rgba(244,210,130,0.5)");
  gctx.strokeStyle = "#e6c37a";
  gctx.lineWidth = 6;
  gctx.strokeRect(12, 12, 488, 360);
  gctx.lineWidth = 2;
  gctx.strokeRect(24, 24, 464, 336);
  const goldScreen = register(new THREE.CanvasTexture(scrCanvas));

  // 7. Prominent classical gate plaque ("东北育才新年联欢 · 2027")
  const plaqueCanvas = document.createElement("canvas");
  plaqueCanvas.width = 768;
  plaqueCanvas.height = 240;
  const pctx = plaqueCanvas.getContext("2d")!;
  pctx.fillStyle = "#5c110f";
  pctx.fillRect(0, 0, 768, 240);
  pctx.strokeStyle = "#f0cb78";
  pctx.lineWidth = 10;
  pctx.strokeRect(12, 12, 744, 216);
  pctx.lineWidth = 3;
  pctx.strokeRect(26, 26, 716, 188);
  drawKeyFretCorner(pctx, 26, 26, 1, 1, "#f0cb78", 24);
  drawKeyFretCorner(pctx, 742, 26, -1, 1, "#f0cb78", 24);
  drawKeyFretCorner(pctx, 26, 214, 1, -1, "#f0cb78", 24);
  drawKeyFretCorner(pctx, 742, 214, -1, -1, "#f0cb78", 24);
  pctx.fillStyle = "#fbe5b0";
  pctx.textAlign = "center";
  pctx.textBaseline = "middle";
  pctx.font = '700 66px "Noto Serif SC", "Songti SC", serif';
  pctx.fillText(`${schoolLabel}新年联欢`, 384, 96);
  pctx.fillStyle = "#f5d380";
  pctx.font = '700 44px "Noto Serif SC", "Songti SC", serif';
  pctx.fillText(yearStr, 384, 170);
  const plaqueHeader = register(new THREE.CanvasTexture(plaqueCanvas));

  // 8. Centerpiece glowing Chinese New Year Lantern Plaque ("2027 / 新年快乐")
  const csCanvas = document.createElement("canvas");
  csCanvas.width = 512;
  csCanvas.height = 512;
  const cs = csCanvas.getContext("2d")!;
  const csBg = cs.createRadialGradient(256, 240, 24, 256, 256, 300);
  csBg.addColorStop(0, "#b8251e");
  csBg.addColorStop(0.65, "#871713");
  csBg.addColorStop(1, "#5c0f0d");
  cs.fillStyle = csBg;
  cs.fillRect(0, 0, 512, 512);

  // Subtle concentric gold cloud halo
  cs.strokeStyle = "rgba(245, 211, 128, 0.25)";
  cs.lineWidth = 3;
  cs.beginPath();
  cs.arc(256, 256, 210, 0, Math.PI * 2);
  cs.stroke();
  cs.beginPath();
  cs.arc(256, 256, 192, 0, Math.PI * 2);
  cs.stroke();

  // Outer double gold frame + 回纹 corners
  cs.strokeStyle = "#f2cc79";
  cs.lineWidth = 10;
  cs.strokeRect(18, 18, 476, 476);
  cs.lineWidth = 3;
  cs.strokeRect(34, 34, 444, 444);
  drawKeyFretCorner(cs, 34, 34, 1, 1, "#f2cc79", 34);
  drawKeyFretCorner(cs, 478, 34, -1, 1, "#f2cc79", 34);
  drawKeyFretCorner(cs, 34, 478, 1, -1, "#f2cc79", 34);
  drawKeyFretCorner(cs, 478, 478, -1, -1, "#f2cc79", 34);

  // Decorative stylized clouds top & bottom
  drawCloudScroll(cs, 128, 92, 1.0);
  drawCloudScroll(cs, 384, 92, -1.0);
  drawCloudScroll(cs, 128, 420, 1.0);
  drawCloudScroll(cs, 384, 420, -1.0);

  // Crisp glowing "2027" + "新年快乐"
  cs.fillStyle = "#ffeab6";
  cs.textAlign = "center";
  cs.textBaseline = "middle";
  cs.font = '700 132px "Noto Serif SC", "Songti SC", serif';
  cs.fillText(yearStr, 256, 206);

  cs.fillStyle = "#f4cb6e";
  cs.fillRect(140, 286, 232, 3);

  cs.fillStyle = "#fff7e6";
  cs.font = '700 72px "Noto Serif SC", "Songti SC", serif';
  cs.fillText("新年快乐", 256, 350);
  const centerpieceSign = register(new THREE.CanvasTexture(csCanvas));

  // 9. Folding fan gilded silk painting
  const fanCanvas = document.createElement("canvas");
  fanCanvas.width = 512;
  fanCanvas.height = 256;
  const fc = fanCanvas.getContext("2d")!;
  const fg = fc.createLinearGradient(0, 0, 512, 256);
  fg.addColorStop(0, "#f5ead2");
  fg.addColorStop(0.5, "#f0dfc0");
  fg.addColorStop(1, "#e5cfa2");
  fc.fillStyle = fg;
  fc.fillRect(0, 0, 512, 256);
  // Subtle ink mountain wash + red plum blossom dots
  fc.fillStyle = "rgba(85, 72, 65, 0.25)";
  fc.beginPath();
  fc.moveTo(0, 256);
  fc.quadraticCurveTo(140, 130, 290, 200);
  fc.quadraticCurveTo(400, 110, 512, 180);
  fc.lineTo(512, 256);
  fc.closePath();
  fc.fill();
  fc.fillStyle = "#c4382c";
  [[160, 110], [182, 92], [208, 122], [320, 88], [344, 108], [362, 78]].forEach(([bx, by]) => {
    fc.beginPath();
    fc.arc(bx, by, 7, 0, Math.PI * 2);
    fc.fill();
  });
  fc.strokeStyle = "#b88a3a";
  fc.lineWidth = 4;
  fc.strokeRect(4, 4, 504, 248);
  const foldingFanArt = register(new THREE.CanvasTexture(fanCanvas));

  // 10. Red & gold New Year firework drum / gift wrap texture
  const fwCanvas = document.createElement("canvas");
  fwCanvas.width = 256;
  fwCanvas.height = 256;
  const fw = fwCanvas.getContext("2d")!;
  fw.fillStyle = "#b4241e";
  fw.fillRect(0, 0, 256, 256);
  fw.fillStyle = "#f0c86e";
  fw.fillRect(0, 28, 256, 22);
  fw.fillRect(0, 206, 256, 22);
  fw.strokeStyle = "rgba(248, 222, 152, 0.5)";
  fw.lineWidth = 3;
  for (let x = 24; x < 256; x += 64) {
    fw.beginPath();
    fw.arc(x, 128, 20, 0, Math.PI * 2);
    fw.stroke();
    fw.fillStyle = "#f2cc79";
    fw.beginPath();
    fw.arc(x, 128, 5, 0, Math.PI * 2);
    fw.fill();
  }
  const fireworkBoxMap = register(new THREE.CanvasTexture(fwCanvas));

  // 11. Carved brick/wood garden wall window lattice (漏窗冰裂花格)
  const latCanvas = document.createElement("canvas");
  latCanvas.width = 256;
  latCanvas.height = 256;
  const lt = latCanvas.getContext("2d")!;
  lt.fillStyle = "#2b1212";
  lt.fillRect(0, 0, 256, 256);
  lt.strokeStyle = "#8a756c";
  lt.lineWidth = 18;
  lt.strokeRect(9, 9, 238, 238);
  lt.strokeStyle = "#d9b46c";
  lt.lineWidth = 6;
  lt.strokeRect(24, 24, 208, 208);
  // Classical diamond + octagon fretwork lattice
  lt.strokeStyle = "#e0c286";
  lt.lineWidth = 5;
  lt.beginPath();
  lt.moveTo(128, 24);
  lt.lineTo(232, 128);
  lt.lineTo(128, 232);
  lt.lineTo(24, 128);
  lt.closePath();
  lt.stroke();
  lt.beginPath();
  lt.arc(128, 128, 48, 0, Math.PI * 2);
  lt.stroke();
  lt.beginPath();
  lt.moveTo(24, 128);
  lt.lineTo(232, 128);
  lt.moveTo(128, 24);
  lt.lineTo(128, 232);
  lt.stroke();
  const wallLatticeMap = register(new THREE.CanvasTexture(latCanvas));

  // 12. Soft crystalline winter snowflake sprite
  const snowCanvas = document.createElement("canvas");
  snowCanvas.width = 64;
  snowCanvas.height = 64;
  const sn = snowCanvas.getContext("2d")!;
  const sng = sn.createRadialGradient(32, 32, 1, 32, 32, 28);
  sng.addColorStop(0, "rgba(255,253,250,0.98)");
  sng.addColorStop(0.35, "rgba(240,242,250,0.72)");
  sng.addColorStop(0.7, "rgba(220,224,240,0.22)");
  sng.addColorStop(1, "rgba(255,255,255,0)");
  sn.fillStyle = sng;
  sn.fillRect(0, 0, 64, 64);
  const snowflakeSprite = register(new THREE.CanvasTexture(snowCanvas));

  // 13. Soft golden-amber glow sprite
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = 128;
  glowCanvas.height = 128;
  const lctx = glowCanvas.getContext("2d")!;
  const lgrad = lctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  lgrad.addColorStop(0, "rgba(255,244,210,1)");
  lgrad.addColorStop(0.32, "rgba(248,188,92,0.72)");
  lgrad.addColorStop(0.68, "rgba(218,78,42,0.22)");
  lgrad.addColorStop(1, "rgba(0,0,0,0)");
  lctx.fillStyle = lgrad;
  lctx.fillRect(0, 0, 128, 128);
  const glowSprite = register(new THREE.CanvasTexture(glowCanvas));

  // 13. Tactile matte red handmade wrapping/Xuan paper texture (zero plastic sheen)
  const paperCanvas = document.createElement("canvas");
  paperCanvas.width = 256;
  paperCanvas.height = 256;
  const pp = paperCanvas.getContext("2d")!;
  pp.fillStyle = "#a8241e";
  pp.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const px = Math.random() * 256;
    const py = Math.random() * 256;
    const w = 1 + Math.random() * 8;
    const h = 1 + Math.random() * 1.5;
    pp.fillStyle = i % 3 === 0 ? "rgba(230,192,126,0.12)" : i % 2 === 0 ? "rgba(70,12,10,0.16)" : "rgba(245,215,180,0.08)";
    pp.fillRect(px, py, w, h);
  }
  const mattePaperRedMap = register(new THREE.CanvasTexture(paperCanvas));
  mattePaperRedMap.colorSpace = THREE.SRGBColorSpace;
  mattePaperRedMap.wrapS = THREE.RepeatWrapping;
  mattePaperRedMap.wrapT = THREE.RepeatWrapping;

  // 14. Crisp double-sided golden calligraphic "福" medallion for rotating open pavilion centerpiece
  const fuCanvas = document.createElement("canvas");
  fuCanvas.width = 512;
  fuCanvas.height = 512;
  const fuCtx = fuCanvas.getContext("2d")!;
  fuCtx.clearRect(0, 0, 512, 512);
  const fuGrad = fuCtx.createRadialGradient(256, 236, 24, 256, 256, 240);
  fuGrad.addColorStop(0, "#b82820");
  fuGrad.addColorStop(0.7, "#821814");
  fuGrad.addColorStop(1, "#4e0d0b");
  fuCtx.fillStyle = fuGrad;
  fuCtx.beginPath();
  fuCtx.arc(256, 256, 244, 0, Math.PI * 2);
  fuCtx.fill();

  fuCtx.strokeStyle = "#f2c86a";
  fuCtx.lineWidth = 14;
  fuCtx.beginPath();
  fuCtx.arc(256, 256, 224, 0, Math.PI * 2);
  fuCtx.stroke();

  fuCtx.strokeStyle = "rgba(242,200,106,0.65)";
  fuCtx.lineWidth = 4;
  fuCtx.setLineDash([12, 8]);
  fuCtx.beginPath();
  fuCtx.arc(256, 256, 198, 0, Math.PI * 2);
  fuCtx.stroke();
  fuCtx.setLineDash([]);

  fuCtx.fillStyle = "#ffe296";
  fuCtx.textAlign = "center";
  fuCtx.textBaseline = "middle";
  fuCtx.shadowColor = "rgba(24,4,4,0.65)";
  fuCtx.shadowBlur = 16;
  fuCtx.font = '700 264px "Noto Serif SC", "Songti SC", "SimSun", serif';
  fuCtx.fillText("福", 256, 270);
  const fuMedallionMap = register(new THREE.CanvasTexture(fuCanvas));
  fuMedallionMap.colorSpace = THREE.SRGBColorSpace;
  fuMedallionMap.anisotropy = Math.min(8, maxAnisotropy);

  return {
    skyDome,
    courtyardStone,
    crimsonWall,
    matteRedWood,
    lanternSilkMap,
    goldScreen,
    plaqueHeader,
    centerpieceSign,
    foldingFanArt,
    fireworkBoxMap,
    mattePaperRedMap,
    fuMedallionMap,
    wallLatticeMap,
    snowflakeSprite,
    glowSprite,
    dispose: () => textures.forEach((t) => t.dispose()),
  };
}

function drawKeyFretCorner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
  color: string,
  size: number,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + dx * size, y);
  ctx.lineTo(x + dx * size, y + dy * (size * 0.55));
  ctx.lineTo(x + dx * (size * 0.45), y + dy * (size * 0.55));
  ctx.lineTo(x + dx * (size * 0.45), y + dy * size);
  ctx.lineTo(x, y + dy * size);
  ctx.stroke();
  ctx.restore();
}

function drawCloudScroll(ctx: CanvasRenderingContext2D, x: number, y: number, flip: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.strokeStyle = "rgba(245, 211, 128, 0.72)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(-18, 0, 10, Math.PI * 0.5, Math.PI * 1.9);
  ctx.arc(0, -4, 14, Math.PI, Math.PI * 2);
  ctx.arc(18, 2, 9, Math.PI * 1.2, Math.PI * 0.6);
  ctx.stroke();
  ctx.restore();
}

/**
 * Authentic Chinese vermilion-and-gold silk token plaque (红底烫金回纹签).
 * Rendered with unlit MeshBasicMaterial (toneMapped: false) for ZERO glare.
 */
export function createNamePlaqueTexture(
  name: string,
  maxAnisotropy: number,
  isWinner = true,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 212;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 384, 212);
  if (isWinner) {
    grad.addColorStop(0, "#9e1f1b");
    grad.addColorStop(0.5, "#871815");
    grad.addColorStop(1, "#6b110e");
  } else {
    grad.addColorStop(0, "#661816");
    grad.addColorStop(1, "#4d110f");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 384, 212);

  ctx.strokeStyle = isWinner ? "rgba(244,212,138,0.09)" : "rgba(244,212,138,0.04)";
  ctx.lineWidth = 1.5;
  for (let gx = -20; gx < 420; gx += 48) {
    for (let gy = -20; gy < 240; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, gy + 24);
      ctx.lineTo(gx + 24, gy);
      ctx.lineTo(gx + 48, gy + 24);
      ctx.lineTo(gx + 24, gy + 48);
      ctx.closePath();
      ctx.stroke();
    }
  }

  const gold = isWinner ? "#f2cc79" : "rgba(242,204,121,0.52)";
  ctx.strokeStyle = gold;
  ctx.lineWidth = isWinner ? 8 : 4;
  ctx.strokeRect(8, 8, 368, 196);
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 344, 172);

  if (isWinner) {
    drawKeyFretCorner(ctx, 20, 20, 1, 1, "#f2cc79", 22);
    drawKeyFretCorner(ctx, 364, 20, -1, 1, "#f2cc79", 22);
    drawKeyFretCorner(ctx, 20, 192, 1, -1, "#f2cc79", 22);
    drawKeyFretCorner(ctx, 364, 192, -1, -1, "#f2cc79", 22);

    ctx.fillStyle = "#c93828";
    ctx.fillRect(36, 94, 18, 24);
    ctx.strokeStyle = "#f2cc79";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 94, 18, 24);
    ctx.fillStyle = "#fce7b2";
    ctx.font = '700 13px "Noto Serif SC", serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("福", 45, 107);
  }

  ctx.fillStyle = isWinner ? "#fff7e6" : "rgba(255,245,225,0.72)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const fontSize = name.length >= 4 ? 62 : name.length === 3 ? 76 : 84;
  ctx.font = `700 ${fontSize}px "Noto Serif SC", "Songti SC", "PingFang SC", serif`;
  ctx.fillText(name, isWinner ? 200 : 192, 110);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}
