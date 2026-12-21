import * as THREE from 'three';

export interface SimeonTextureSet {
  skinMap: THREE.CanvasTexture;
  tattooArmMap: THREE.CanvasTexture;
  shirtFrontMap: THREE.CanvasTexture;
  shirtBackMap: THREE.CanvasTexture;
  shortsMap: THREE.CanvasTexture;
  sockMap: THREE.CanvasTexture;
  sneakerMap: THREE.CanvasTexture;
  treadmillLogoMap: THREE.CanvasTexture;
  gymFloorMap: THREE.CanvasTexture;
  gymFloorRoughnessMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  wallMirrorLogoMap: THREE.CanvasTexture;
  dispose: () => void;
}

function drawSSwoosh(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  color = '#f8fafc'
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  // Stylized athletic 'S' swoosh matching the Simeon Fitness uniform logo
  ctx.beginPath();
  ctx.moveTo(18, -22);
  ctx.bezierCurveTo(6, -34, -22, -28, -24, -10);
  ctx.bezierCurveTo(-25, 4, -8, 6, 4, 10);
  ctx.bezierCurveTo(13, 13, 10, 22, -2, 22);
  ctx.bezierCurveTo(-12, 22, -18, 16, -24, 10);
  ctx.lineTo(-28, 22);
  ctx.bezierCurveTo(-18, 32, 12, 36, 22, 16);
  ctx.bezierCurveTo(28, 2, 12, -2, -2, -6);
  ctx.bezierCurveTo(-11, -9, -9, -18, 2, -18);
  ctx.bezierCurveTo(10, -18, 16, -13, 21, -8);
  ctx.closePath();
  ctx.fill();

  // Dynamic diagonal slash accent
  ctx.beginPath();
  ctx.moveTo(-26, 2);
  ctx.lineTo(-6, -2);
  ctx.lineTo(-10, 6);
  ctx.lineTo(-28, 9);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  isColor = true,
  repeat?: [number, number]
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.min(8, Math.max(1, anisotropy));
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createSimeonTextures(maxAnisotropy: number): SimeonTextureSet {
  // 1. Warm deep-brown athletic skin with subtle tonal variation
  const [skinC, sCtx] = makeCanvas(512, 512);
  const skinGrad = sCtx.createLinearGradient(0, 0, 0, 512);
  skinGrad.addColorStop(0, '#6a402a');
  skinGrad.addColorStop(0.5, '#5d3622');
  skinGrad.addColorStop(1, '#522f1d');
  sCtx.fillStyle = skinGrad;
  sCtx.fillRect(0, 0, 512, 512);
  // Subtle micro tonal depth
  for (let i = 0; i < 650; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197) % 512;
    const r = 1 + (i % 5);
    sCtx.fillStyle = i % 2 === 0 ? 'rgba(130, 82, 54, 0.06)' : 'rgba(42, 22, 12, 0.06)';
    sCtx.beginPath();
    sCtx.arc(x, y, r, 0, Math.PI * 2);
    sCtx.fill();
  }
  const skinMap = finalizeTexture(skinC, maxAnisotropy, true);

  // 2. Right arm tattoo sleeve texture (dark organic/floral/geometric sleeve matching reference photo)
  const [tatC, tCtx] = makeCanvas(512, 512);
  tCtx.drawImage(skinC, 0, 0);
  // Soft grey-black ink shading band across upper arm to forearm
  const inkBase = tCtx.createLinearGradient(0, 40, 0, 460);
  inkBase.addColorStop(0, 'rgba(20, 16, 14, 0.0)');
  inkBase.addColorStop(0.12, 'rgba(22, 18, 16, 0.36)');
  inkBase.addColorStop(0.65, 'rgba(18, 16, 15, 0.44)');
  inkBase.addColorStop(0.92, 'rgba(20, 17, 15, 0.25)');
  inkBase.addColorStop(1, 'rgba(20, 16, 14, 0.0)');
  tCtx.fillStyle = inkBase;
  tCtx.fillRect(0, 0, 512, 512);
  // Organic swirling botanical & geometric tattoo motifs
  tCtx.strokeStyle = 'rgba(15, 13, 12, 0.72)';
  tCtx.fillStyle = 'rgba(18, 15, 13, 0.55)';
  tCtx.lineWidth = 5;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = col * 102 + (row % 2) * 48 + 20;
      const cy = row * 78 + 90;
      const rad = 24 + ((row + col) % 3) * 10;
      tCtx.beginPath();
      tCtx.arc(cx, cy, rad, 0, Math.PI * 2);
      tCtx.stroke();
      tCtx.beginPath();
      tCtx.arc(cx + 8, cy - 6, rad * 0.45, 0, Math.PI * 1.4);
      tCtx.fill();
      // Fine linework fronds
      tCtx.lineWidth = 2.5;
      tCtx.beginPath();
      tCtx.moveTo(cx - rad, cy);
      tCtx.quadraticCurveTo(cx, cy - rad * 1.1, cx + rad, cy + 8);
      tCtx.stroke();
      tCtx.lineWidth = 4;
    }
  }
  const tattooArmMap = finalizeTexture(tatC, maxAnisotropy, true);

  // 3. Black compression t-shirt front with crisp white S swoosh + SIMEON FITNESS on upper right chest (viewer's left)
  const [sfC, sfCtx] = makeCanvas(512, 512);
  const fabricGrad = sfCtx.createLinearGradient(0, 0, 512, 512);
  fabricGrad.addColorStop(0, '#18191d');
  fabricGrad.addColorStop(0.5, '#111216');
  fabricGrad.addColorStop(1, '#1a1b20');
  sfCtx.fillStyle = fabricGrad;
  sfCtx.fillRect(0, 0, 512, 512);
  // Subtle micro compression knit ribbing
  sfCtx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  sfCtx.lineWidth = 1;
  for (let x = 0; x < 512; x += 6) {
    sfCtx.beginPath();
    sfCtx.moveTo(x, 0);
    sfCtx.lineTo(x, 512);
    sfCtx.stroke();
  }
  // Subtle athletic chest seam arcs
  sfCtx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  sfCtx.lineWidth = 2;
  sfCtx.beginPath();
  sfCtx.moveTo(60, 0);
  sfCtx.quadraticCurveTo(100, 180, 70, 512);
  sfCtx.stroke();
  sfCtx.beginPath();
  sfCtx.moveTo(452, 0);
  sfCtx.quadraticCurveTo(412, 180, 442, 512);
  sfCtx.stroke();
  // Crisp white logo placed on character's right chest (viewer's left = x ~178)
  drawSSwoosh(sfCtx, 178, 170, 0.85, '#f8fafc');
  sfCtx.fillStyle = '#f8fafc';
  sfCtx.font = '800 18px "Plus Jakarta Sans", Arial, sans-serif';
  sfCtx.textAlign = 'center';
  sfCtx.fillText('SIMEON FITNESS', 178, 212);
  const shirtFrontMap = finalizeTexture(sfC, maxAnisotropy, true);

  // 4. Black compression shirt back
  const [sbC, sbCtx] = makeCanvas(512, 512);
  sbCtx.fillStyle = '#141519';
  sbCtx.fillRect(0, 0, 512, 512);
  sbCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  sbCtx.lineWidth = 2;
  sbCtx.beginPath();
  sbCtx.moveTo(256, 30);
  sbCtx.lineTo(256, 480);
  sbCtx.stroke();
  drawSSwoosh(sbCtx, 256, 150, 1.0, 'rgba(248, 250, 252, 0.85)');
  sbCtx.fillStyle = 'rgba(248, 250, 252, 0.82)';
  sbCtx.font = '800 22px "Plus Jakarta Sans", Arial, sans-serif';
  sbCtx.textAlign = 'center';
  sbCtx.fillText('SIMEON FITNESS', 256, 200);
  const shirtBackMap = finalizeTexture(sbC, maxAnisotropy, true);

  // 5. Black athletic shorts with S logo + SIMEON FITNESS on lower left thigh hem
  const [shC, shCtx] = makeCanvas(512, 512);
  shCtx.fillStyle = '#17181c';
  shCtx.fillRect(0, 0, 512, 512);
  shCtx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  shCtx.lineWidth = 2;
  for (let y = 0; y < 512; y += 10) {
    shCtx.beginPath();
    shCtx.moveTo(0, y);
    shCtx.lineTo(512, y);
    shCtx.stroke();
  }
  // Waistband elastic band
  shCtx.fillStyle = '#0e0f12';
  shCtx.fillRect(0, 0, 512, 56);
  // Subtle lower thigh logo
  drawSSwoosh(shCtx, 256, 340, 1.1, '#f8fafc');
  shCtx.fillStyle = '#f8fafc';
  shCtx.font = '800 24px "Plus Jakarta Sans", Arial, sans-serif';
  shCtx.textAlign = 'center';
  shCtx.fillText('SIMEON FITNESS', 256, 392);
  const shortsMap = finalizeTexture(shC, maxAnisotropy, true);

  // 6. White athletic crew socks with black swoosh
  const [soC, soCtx] = makeCanvas(256, 256);
  soCtx.fillStyle = '#f1f5f9';
  soCtx.fillRect(0, 0, 256, 256);
  soCtx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
  soCtx.lineWidth = 2;
  for (let x = 0; x < 256; x += 8) {
    soCtx.beginPath();
    soCtx.moveTo(x, 0);
    soCtx.lineTo(x, 110);
    soCtx.stroke();
  }
  drawSSwoosh(soCtx, 128, 72, 0.65, '#0f172a');
  const sockMap = finalizeTexture(soC, maxAnisotropy, true);

  // 7. Athletic sneaker texture (white/grey/black matching reference photo)
  const [snC, snCtx] = makeCanvas(256, 256);
  snCtx.fillStyle = '#e5e7eb';
  snCtx.fillRect(0, 0, 256, 256);
  // Grey suede toe & heel overlay
  snCtx.fillStyle = '#9ca3af';
  snCtx.fillRect(0, 175, 256, 81);
  snCtx.fillRect(0, 0, 70, 256);
  // Crisp black swoosh side accent
  snCtx.fillStyle = '#111827';
  snCtx.beginPath();
  snCtx.moveTo(55, 130);
  snCtx.quadraticCurveTo(130, 155, 205, 85);
  snCtx.quadraticCurveTo(140, 120, 65, 112);
  snCtx.closePath();
  snCtx.fill();
  // Laces stripes
  snCtx.fillStyle = '#f8fafc';
  for (let i = 0; i < 4; i++) {
    snCtx.fillRect(96 + i * 24, 48, 12, 34);
  }
  const sneakerMap = finalizeTexture(snC, maxAnisotropy, true);

  // 8. Treadmill upright graphic matching reference photo ("S SIMEON FITNESS")
  const [tmC, tmCtx] = makeCanvas(256, 1024);
  tmCtx.fillStyle = '#14161a';
  tmCtx.fillRect(0, 0, 256, 1024);
  tmCtx.save();
  tmCtx.translate(128, 520);
  tmCtx.rotate(-Math.PI / 2);
  drawSSwoosh(tmCtx, -220, 0, 1.35, '#f8fafc');
  tmCtx.fillStyle = '#f8fafc';
  tmCtx.font = '900 54px "Plus Jakarta Sans", Arial, sans-serif';
  tmCtx.textAlign = 'left';
  tmCtx.textBaseline = 'middle';
  tmCtx.fillText('SIMEON FITNESS', -150, 0);
  tmCtx.restore();
  const treadmillLogoMap = finalizeTexture(tmC, maxAnisotropy, true);

  // 9. Dark speckled rubber gym floor (color + roughness)
  const [flC, flCtx] = makeCanvas(512, 512);
  flCtx.fillStyle = '#2a2d34';
  flCtx.fillRect(0, 0, 512, 512);
  // Subtle rubber tile grid seams
  flCtx.strokeStyle = 'rgba(12, 14, 18, 0.55)';
  flCtx.lineWidth = 4;
  flCtx.strokeRect(2, 2, 508, 508);
  flCtx.strokeRect(2, 2, 256, 256);
  flCtx.strokeRect(256, 256, 256, 256);
  // Fine rubber speckles
  for (let i = 0; i < 4200; i++) {
    const x = (i * 97 + (i % 13) * 19) % 512;
    const y = (i * 53 + (i % 7) * 41) % 512;
    const sz = 1 + (i % 3);
    flCtx.fillStyle =
      i % 9 === 0
        ? 'rgba(180, 188, 200, 0.22)'
        : i % 5 === 0
        ? 'rgba(120, 128, 140, 0.16)'
        : 'rgba(20, 22, 26, 0.35)';
    flCtx.fillRect(x, y, sz, sz);
  }
  const gymFloorMap = finalizeTexture(flC, maxAnisotropy, true, [4, 4]);

  const [flRC, flRCtx] = makeCanvas(256, 256);
  flRCtx.fillStyle = '#c4c4c4';
  flRCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 61) % 256;
    const y = (i * 113) % 256;
    flRCtx.fillStyle = i % 3 === 0 ? '#9a9a9a' : '#dedede';
    flRCtx.fillRect(x, y, 2, 2);
  }
  const gymFloorRoughnessMap = finalizeTexture(flRC, maxAnisotropy, false, [4, 4]);

  // 10. Soft radial contact shadow plane texture
  const [csC, csCtx] = makeCanvas(256, 256);
  const csGrad = csCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
  csGrad.addColorStop(0, 'rgba(6, 8, 12, 0.58)');
  csGrad.addColorStop(0.55, 'rgba(6, 8, 12, 0.25)');
  csGrad.addColorStop(1, 'rgba(6, 8, 12, 0.0)');
  csCtx.fillStyle = csGrad;
  csCtx.fillRect(0, 0, 256, 256);
  const contactShadowMap = finalizeTexture(csC, maxAnisotropy, true);

  // 11. Subtle gym wall motivational poster ("DISCIPLINE BUILDS FREEDOM" visible in reference photo)
  const [wmC, wmCtx] = makeCanvas(256, 384);
  wmCtx.fillStyle = '#18181b';
  wmCtx.fillRect(0, 0, 256, 384);
  wmCtx.strokeStyle = '#d4af37';
  wmCtx.lineWidth = 6;
  wmCtx.strokeRect(14, 14, 228, 356);
  wmCtx.fillStyle = '#f8fafc';
  wmCtx.font = '900 32px "Outfit", Arial, sans-serif';
  wmCtx.textAlign = 'center';
  wmCtx.fillText('DISCIPLINE', 128, 145);
  wmCtx.fillStyle = '#fb923c';
  wmCtx.fillText('BUILDS', 128, 198);
  wmCtx.fillStyle = '#f8fafc';
  wmCtx.fillText('FREEDOM', 128, 252);
  drawSSwoosh(wmCtx, 128, 315, 0.55, '#fb923c');
  const wallMirrorLogoMap = finalizeTexture(wmC, maxAnisotropy, true);

  return {
    skinMap,
    tattooArmMap,
    shirtFrontMap,
    shirtBackMap,
    shortsMap,
    sockMap,
    sneakerMap,
    treadmillLogoMap,
    gymFloorMap,
    gymFloorRoughnessMap,
    contactShadowMap,
    wallMirrorLogoMap,
    dispose: () => {
      skinMap.dispose();
      tattooArmMap.dispose();
      shirtFrontMap.dispose();
      shirtBackMap.dispose();
      shortsMap.dispose();
      sockMap.dispose();
      sneakerMap.dispose();
      treadmillLogoMap.dispose();
      gymFloorMap.dispose();
      gymFloorRoughnessMap.dispose();
      contactShadowMap.dispose();
      wallMirrorLogoMap.dispose();
    }
  };
}
