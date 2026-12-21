import * as THREE from 'three';
import { SimeonTextureSet } from './simeonTextures';

export type MuscleGroupKey =
  | 'chest'
  | 'shoulders'
  | 'back'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves'
  | 'hips'
  | 'spine';

export type PropKey =
  | 'mat'
  | 'dumbbells'
  | 'kettlebell'
  | 'band'
  | 'bench'
  | 'jump_rope'
  | 'treadmill'
  | 'water_bottle'
  | 'barbell'
  | 'nutrition_bowl';

export interface SimeonRig {
  root: THREE.Group;
  hips: THREE.Group;
  spine: THREE.Group;
  chest: THREE.Group;
  neck: THREE.Group;
  head: THREE.Group;
  leftEyelid: THREE.Mesh;
  rightEyelid: THREE.Mesh;
  mouth: THREE.Mesh;
  // Arms
  leftShoulder: THREE.Group;
  leftElbow: THREE.Group;
  leftWrist: THREE.Group;
  rightShoulder: THREE.Group;
  rightElbow: THREE.Group;
  rightWrist: THREE.Group;
  // Legs
  leftHip: THREE.Group;
  leftKnee: THREE.Group;
  leftAnkle: THREE.Group;
  rightHip: THREE.Group;
  rightKnee: THREE.Group;
  rightAnkle: THREE.Group;
  // Muscle highlight overlays
  muscleMeshes: Record<MuscleGroupKey, THREE.Mesh[]>;
  // Attached hand props
  leftHandDumbbell: THREE.Group;
  rightHandDumbbell: THREE.Group;
  gobletDumbbell: THREE.Group;
  kettlebell: THREE.Group;
  waterBottle: THREE.Group;
  handBand: THREE.Mesh;
  leftGripRope: THREE.Group;
  rightGripRope: THREE.Group;
  barbell: THREE.Group;
  // Floor / studio props
  studioProps: Record<'mat' | 'bench' | 'treadmill' | 'kneeBand' | 'jumpRopeArc' | 'nutritionBowl', THREE.Object3D>;
  contactShadow: THREE.Mesh;
  // Setters
  setHighlightedMuscles: (muscles: MuscleGroupKey[], pulse01: number) => void;
  setActiveProps: (props: PropKey[]) => void;
  resetPose: () => void;
}

function makeMat(params: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial(params);
}

function createMuscleOverlayMat(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0xff5722,
    emissive: 0xff5722,
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0,
    roughness: 0.45,
    metalness: 0.05,
    depthWrite: false
  });
}

function createHexDumbbell(scale = 1): THREE.Group {
  const g = new THREE.Group();
  const metal = makeMat({ color: 0x9ca3af, metalness: 0.85, roughness: 0.25 });
  const rubber = makeMat({ color: 0x18181b, roughness: 0.82, metalness: 0.08 });
  const accent = makeMat({ color: 0xf97316, roughness: 0.4, metalness: 0.2 });

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.16, 12), metal);
  handle.rotation.z = Math.PI / 2;
  g.add(handle);

  const headGeo = new THREE.CylinderGeometry(0.058, 0.058, 0.068, 6);
  headGeo.rotateZ(Math.PI / 2);

  const leftHead = new THREE.Mesh(headGeo, rubber);
  leftHead.position.x = -0.1;
  leftHead.castShadow = true;
  g.add(leftHead);

  const rightHead = new THREE.Mesh(headGeo, rubber);
  rightHead.position.x = 0.1;
  rightHead.castShadow = true;
  g.add(rightHead);

  const ringGeo = new THREE.TorusGeometry(0.04, 0.005, 8, 6);
  ringGeo.rotateY(Math.PI / 2);
  const lRing = new THREE.Mesh(ringGeo, accent);
  lRing.position.x = -0.135;
  g.add(lRing);
  const rRing = new THREE.Mesh(ringGeo, accent);
  rRing.position.x = 0.135;
  g.add(rRing);

  g.scale.setScalar(scale);
  return g;
}

function createKettlebell(): THREE.Group {
  const g = new THREE.Group();
  const iron = makeMat({ color: 0x1f242c, metalness: 0.65, roughness: 0.42 });
  const ring = makeMat({ color: 0xf97316, roughness: 0.4, metalness: 0.2 });

  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 16), iron);
  ball.scale.set(1, 0.92, 1);
  ball.position.y = -0.12;
  ball.castShadow = true;
  g.add(ball);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.025, 16), iron);
  base.position.y = -0.21;
  g.add(base);

  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.017, 10, 20, Math.PI * 1.15), iron);
  handle.position.y = -0.025;
  handle.rotation.z = -Math.PI * 0.075;
  handle.castShadow = true;
  g.add(handle);

  const band = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.007, 8, 20), ring);
  band.rotation.x = Math.PI / 2;
  band.position.y = -0.09;
  g.add(band);

  return g;
}

function createWaterBottle(): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = makeMat({ color: 0x111827, roughness: 0.3, metalness: 0.2 });
  const accentMat = makeMat({ color: 0xf97316, roughness: 0.35, metalness: 0.1 });
  const waterMat = makeMat({ color: 0x38bdf8, roughness: 0.15, transparent: true, opacity: 0.8 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.038, 0.18, 16), bodyMat);
  body.castShadow = true;
  g.add(body);

  const strip = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.03, 16), waterMat);
  strip.position.y = 0.01;
  g.add(strip);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.038, 16), accentMat);
  cap.position.y = 0.105;
  g.add(cap);

  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.026, 10), bodyMat);
  spout.position.y = 0.132;
  g.add(spout);

  return g;
}

function createBarbell(): THREE.Group {
  const g = new THREE.Group();
  const chrome = makeMat({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.22 });
  const plateMat = makeMat({ color: 0x16181d, roughness: 0.65, metalness: 0.25 });
  const orangeRim = makeMat({ color: 0xf97316, roughness: 0.38, metalness: 0.18 });

  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.65, 14), chrome);
  bar.rotation.z = Math.PI / 2;
  bar.castShadow = true;
  g.add(bar);

  [-0.62, 0.62].forEach((x) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.045, 22), plateMat);
    plate.rotation.z = Math.PI / 2;
    plate.position.x = x;
    plate.castShadow = true;
    g.add(plate);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 8, 22), orangeRim);
    rim.rotation.y = Math.PI / 2;
    rim.position.x = x + (x > 0 ? 0.024 : -0.024);
    g.add(rim);

    const small = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.032, 20), plateMat);
    small.rotation.z = Math.PI / 2;
    small.position.x = x + (x > 0 ? 0.045 : -0.045);
    g.add(small);
  });

  return g;
}

export function createCoachSimeonRig(textures: SimeonTextureSet): SimeonRig {
  const root = new THREE.Group();
  root.name = 'CoachSimeonRoot';

  // Materials faithful to reference photo
  const skinMat = makeMat({
    map: textures.skinMap,
    roughness: 0.56,
    metalness: 0.04
  });
  const tattooMat = makeMat({
    map: textures.tattooArmMap,
    roughness: 0.58,
    metalness: 0.04
  });
  const shirtFrontMat = makeMat({
    map: textures.shirtFrontMap,
    roughness: 0.72,
    metalness: 0.06
  });
  const shirtBackMat = makeMat({
    map: textures.shirtBackMap,
    roughness: 0.72,
    metalness: 0.06
  });
  const shirtPlainMat = makeMat({
    color: 0x15161a,
    roughness: 0.72,
    metalness: 0.06
  });
  const shortsMat = makeMat({
    map: textures.shortsMap,
    roughness: 0.8,
    metalness: 0.04
  });
  const linerMat = makeMat({
    color: 0x0f1014,
    roughness: 0.76,
    metalness: 0.04
  });
  const hairMat = makeMat({
    color: 0x131110,
    roughness: 0.92,
    metalness: 0.02
  });
  const beardMat = makeMat({
    color: 0x12100e,
    roughness: 0.95,
    metalness: 0.02
  });
  const sockMat = makeMat({
    map: textures.sockMap,
    roughness: 0.88,
    metalness: 0.02
  });
  const sneakerMat = makeMat({
    map: textures.sneakerMap,
    roughness: 0.65,
    metalness: 0.05
  });
  const soleBlackMat = makeMat({
    color: 0x14161a,
    roughness: 0.82,
    metalness: 0.05
  });
  const soleWhiteMat = makeMat({
    color: 0xf1f5f9,
    roughness: 0.68,
    metalness: 0.04
  });
  const silverMat = makeMat({
    color: 0xd1d5db,
    metalness: 0.92,
    roughness: 0.2
  });
  const goldMat = makeMat({
    color: 0xd9a13b,
    metalness: 0.82,
    roughness: 0.28
  });

  // Track muscle overlays by group
  const muscleMeshes: Record<MuscleGroupKey, THREE.Mesh[]> = {
    chest: [],
    shoulders: [],
    back: [],
    biceps: [],
    triceps: [],
    forearms: [],
    abs: [],
    obliques: [],
    glutes: [],
    quads: [],
    hamstrings: [],
    calves: [],
    hips: [],
    spine: []
  };

  const addMuscleOverlay = (
    parent: THREE.Object3D,
    key: MuscleGroupKey,
    geo: THREE.BufferGeometry,
    pos: [number, number, number],
    rot?: [number, number, number],
    scale?: [number, number, number]
  ) => {
    const m = new THREE.Mesh(geo, createMuscleOverlayMat());
    m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    if (scale) m.scale.set(scale[0], scale[1], scale[2]);
    parent.add(m);
    muscleMeshes[key].push(m);
    return m;
  };

  // ========================================================
  // PELVIS / HIPS (y = 0.98 standing height -> feet flush at y = 0)
  // ========================================================
  const hips = new THREE.Group();
  hips.position.set(0, 0.98, 0);
  root.add(hips);

  // Pelvis / shorts waist block
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.168, 0.18, 22), linerMat);
  pelvis.scale.set(1.08, 1, 0.78);
  pelvis.castShadow = true;
  hips.add(pelvis);

  // Drawstring hint
  const drawstring = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.09, 6), linerMat);
  drawstring.position.set(-0.015, 0.02, 0.125);
  drawstring.rotation.z = 0.12;
  hips.add(drawstring);
  const drawstring2 = drawstring.clone();
  drawstring2.position.x = 0.015;
  drawstring2.rotation.z = -0.14;
  hips.add(drawstring2);

  // Glute overlays (posterior)
  addMuscleOverlay(hips, 'glutes', new THREE.SphereGeometry(0.095, 14, 12), [-0.08, -0.02, -0.085], undefined, [1, 1.05, 0.8]);
  addMuscleOverlay(hips, 'glutes', new THREE.SphereGeometry(0.095, 14, 12), [0.08, -0.02, -0.085], undefined, [1, 1.05, 0.8]);
  // Hip flexor overlays
  addMuscleOverlay(hips, 'hips', new THREE.CapsuleGeometry(0.032, 0.09, 6, 10), [-0.11, -0.02, 0.09], [0, 0, -0.25]);
  addMuscleOverlay(hips, 'hips', new THREE.CapsuleGeometry(0.032, 0.09, 6, 10), [0.11, -0.02, 0.09], [0, 0, 0.25]);

  // ========================================================
  // SPINE / WAIST / ABS
  // ========================================================
  const spine = new THREE.Group();
  spine.position.set(0, 0.09, 0);
  hips.add(spine);

  const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.15, 0.24, 22), shirtPlainMat);
  abdomen.scale.set(1.06, 1, 0.74);
  abdomen.position.y = 0.12;
  abdomen.castShadow = true;
  spine.add(abdomen);

  // Abs & obliques highlight overlays
  addMuscleOverlay(spine, 'abs', new THREE.BoxGeometry(0.13, 0.22, 0.035), [0, 0.13, 0.115]);
  addMuscleOverlay(spine, 'obliques', new THREE.CapsuleGeometry(0.035, 0.14, 6, 10), [-0.145, 0.12, 0.045]);
  addMuscleOverlay(spine, 'obliques', new THREE.CapsuleGeometry(0.035, 0.14, 6, 10), [0.145, 0.12, 0.045]);
  addMuscleOverlay(spine, 'spine', new THREE.CapsuleGeometry(0.035, 0.24, 6, 10), [0, 0.18, -0.115]);

  // ========================================================
  // CHEST / RIB CAGE (with crisp front SIMEON FITNESS logo!)
  // ========================================================
  const chest = new THREE.Group();
  chest.position.set(0, 0.22, 0);
  spine.add(chest);

  const torsoCore = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.162, 0.30, 24), shirtPlainMat);
  torsoCore.scale.set(1.12, 1, 0.72);
  torsoCore.position.y = 0.15;
  torsoCore.castShadow = true;
  chest.add(torsoCore);

  // Front branded chest panel curved flush over pecs
  const frontPanelGeo = new THREE.CylinderGeometry(0.208, 0.166, 0.29, 24, 1, true, -Math.PI * 0.42, Math.PI * 0.84);
  const frontPanel = new THREE.Mesh(frontPanelGeo, shirtFrontMat);
  frontPanel.scale.set(1.13, 1, 0.735);
  frontPanel.position.y = 0.15;
  chest.add(frontPanel);

  // Back branded panel
  const backPanelGeo = new THREE.CylinderGeometry(0.208, 0.166, 0.29, 24, 1, true, Math.PI * 0.58, Math.PI * 0.84);
  const backPanel = new THREE.Mesh(backPanelGeo, shirtBackMat);
  backPanel.scale.set(1.13, 1, 0.735);
  backPanel.position.y = 0.15;
  chest.add(backPanel);

  // Sculpted pectoral mass under compression shirt
  const pecGeo = new THREE.SphereGeometry(0.098, 16, 14);
  const leftPec = new THREE.Mesh(pecGeo, shirtPlainMat);
  leftPec.scale.set(1.15, 0.82, 0.65);
  leftPec.position.set(0.092, 0.20, 0.098);
  chest.add(leftPec);
  const rightPec = leftPec.clone();
  rightPec.position.x = -0.092;
  chest.add(rightPec);

  // Subtle compression shirt collar ring
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 10, 22), linerMat);
  collar.rotation.x = Math.PI / 2 - 0.12;
  collar.position.set(0, 0.30, 0.01);
  chest.add(collar);

  // Silver medallion pendant necklace matching reference photo!
  const cord = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.004, 8, 28, Math.PI * 1.15), linerMat);
  cord.position.set(0, 0.265, 0.06);
  cord.rotation.set(0.55, 0, Math.PI * 0.925);
  chest.add(cord);
  const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 20), silverMat);
  medallion.rotation.x = Math.PI / 2 - 0.2;
  medallion.position.set(0, 0.195, 0.155);
  chest.add(medallion);

  // Chest & Back muscle overlays
  addMuscleOverlay(chest, 'chest', new THREE.SphereGeometry(0.105, 14, 12), [-0.092, 0.205, 0.115], undefined, [1.18, 0.82, 0.56]);
  addMuscleOverlay(chest, 'chest', new THREE.SphereGeometry(0.105, 14, 12), [0.092, 0.205, 0.115], undefined, [1.18, 0.82, 0.56]);
  addMuscleOverlay(chest, 'back', new THREE.SphereGeometry(0.125, 14, 12), [-0.095, 0.19, -0.105], undefined, [1.05, 1.15, 0.58]);
  addMuscleOverlay(chest, 'back', new THREE.SphereGeometry(0.125, 14, 12), [0.095, 0.19, -0.105], undefined, [1.05, 1.15, 0.58]);

  // ========================================================
  // NECK & HEAD (Faithful Coach Simeon likeness!)
  // ========================================================
  const neck = new THREE.Group();
  neck.position.set(0, 0.30, 0.005);
  chest.add(neck);

  // Muscular traps
  const traps = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.165, 0.08, 16), shirtPlainMat);
  traps.scale.set(1.25, 1, 0.72);
  traps.position.y = 0.015;
  neck.add(traps);

  const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.076, 0.11, 18), skinMat);
  neckCyl.position.y = 0.055;
  neckCyl.castShadow = true;
  neck.add(neckCyl);

  const head = new THREE.Group();
  head.position.set(0, 0.11, 0.01);
  neck.add(head);

  // Cranium / face base
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.116, 26, 22), skinMat);
  skull.scale.set(0.92, 1.13, 0.98);
  skull.position.y = 0.095;
  skull.castShadow = true;
  head.add(skull);

  // Defined jawline
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.085, 0.135), skinMat);
  jaw.position.set(0, 0.032, 0.025);
  head.add(jaw);

  // Full neatly trimmed beard & mustache matching photo
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.106, 20, 16, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52), beardMat);
  beard.scale.set(0.92, 1.0, 0.96);
  beard.position.set(0, 0.045, 0.022);
  head.add(beard);

  const chinBeard = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.055, 0.07), beardMat);
  chinBeard.position.set(0, -0.002, 0.062);
  head.add(chinBeard);

  // Sideburn fades connecting beard to hair
  const sideburnGeo = new THREE.BoxGeometry(0.022, 0.095, 0.068);
  const leftSideburn = new THREE.Mesh(sideburnGeo, beardMat);
  leftSideburn.position.set(0.095, 0.068, 0.018);
  head.add(leftSideburn);
  const rightSideburn = leftSideburn.clone();
  rightSideburn.position.x = -0.095;
  head.add(rightSideburn);

  // Mustache
  const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.018, 0.03), beardMat);
  mustache.position.set(0, 0.052, 0.105);
  head.add(mustache);

  // Crisp low-cut fade hair cap
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.119, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  hairCap.scale.set(0.94, 1.08, 1.0);
  hairCap.position.set(0, 0.112, -0.006);
  hairCap.rotation.x = -0.2;
  head.add(hairCap);

  // Crisp front hairline band
  const hairline = new THREE.Mesh(new THREE.BoxGeometry(0.142, 0.025, 0.03), hairMat);
  hairline.position.set(0, 0.185, 0.088);
  hairline.rotation.x = -0.3;
  head.add(hairline);

  // Sculpted ears
  const earGeo = new THREE.SphereGeometry(0.026, 10, 10);
  const leftEar = new THREE.Mesh(earGeo, skinMat);
  leftEar.scale.set(0.42, 1.12, 0.8);
  leftEar.position.set(0.106, 0.095, -0.005);
  head.add(leftEar);
  const rightEar = leftEar.clone();
  rightEar.position.x = -0.106;
  head.add(rightEar);

  // Sculpted nose
  const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.056, 0.036), skinMat);
  noseBridge.position.set(0, 0.085, 0.105);
  noseBridge.rotation.x = 0.22;
  head.add(noseBridge);
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 10), skinMat);
  noseTip.scale.set(1.25, 0.8, 0.9);
  noseTip.position.set(0, 0.068, 0.118);
  head.add(noseTip);

  // Eyes (white sclera, dark brown iris, catchlight) + blinking eyelids
  const scleraMat = makeMat({ color: 0xf8fafc, roughness: 0.25 });
  const irisMat = makeMat({ color: 0x26150b, roughness: 0.15 });
  const lipMat = makeMat({ color: 0x5c2f24, roughness: 0.45 });

  [-0.036, 0.036].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 10), scleraMat);
    eye.position.set(ex, 0.112, 0.096);
    eye.scale.set(1.1, 0.72, 0.65);
    head.add(eye);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 10, 10), irisMat);
    iris.position.set(ex, 0.112, 0.105);
    head.add(iris);

    // Focused calm confident eyebrow
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.009, 0.014), beardMat);
    brow.position.set(ex, 0.132, 0.102);
    brow.rotation.z = ex < 0 ? -0.06 : 0.06;
    head.add(brow);
  });

  const eyelidGeo = new THREE.BoxGeometry(0.034, 0.022, 0.018);
  const rightEyelid = new THREE.Mesh(eyelidGeo, skinMat);
  rightEyelid.position.set(-0.036, 0.123, 0.102);
  rightEyelid.scale.y = 0.08;
  head.add(rightEyelid);
  const leftEyelid = new THREE.Mesh(eyelidGeo, skinMat);
  leftEyelid.position.set(0.036, 0.123, 0.102);
  leftEyelid.scale.y = 0.08;
  head.add(leftEyelid);

  // Expressive mouth
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.014, 0.018), lipMat);
  mouth.position.set(0, 0.036, 0.106);
  head.add(mouth);

  // ========================================================
  // ARMS (Note: character's RIGHT arm = -X side has tattoo sleeve + gold/black watch!)
  // ========================================================
  function buildArm(isRightArm: boolean) {
    const side = isRightArm ? -1 : 1;
    const armSkin = isRightArm ? tattooMat : skinMat;

    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.255, 0.25, 0);
    chest.add(shoulder);

    // Muscular rounded deltoid (under short sleeve)
    const delt = new THREE.Mesh(new THREE.SphereGeometry(0.086, 16, 14), shirtPlainMat);
    delt.scale.set(0.95, 1.05, 0.95);
    delt.castShadow = true;
    shoulder.add(delt);

    // Short compression sleeve cap
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.12, 16), shirtPlainMat);
    sleeve.position.y = -0.075;
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    // Upper arm (bicep/tricep)
    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.17, 8, 14), armSkin);
    upperArm.position.y = -0.185;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    // Muscle overlays
    addMuscleOverlay(shoulder, 'shoulders', new THREE.SphereGeometry(0.095, 12, 10), [0, 0.005, 0]);
    addMuscleOverlay(shoulder, 'biceps', new THREE.CapsuleGeometry(0.056, 0.12, 6, 10), [0, -0.19, 0.028]);
    addMuscleOverlay(shoulder, 'triceps', new THREE.CapsuleGeometry(0.054, 0.12, 6, 10), [0, -0.19, -0.03]);

    // Elbow pivot
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.30, 0);
    shoulder.add(elbow);

    const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), armSkin);
    elbow.add(elbowCap);

    // Muscular tapered forearm
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.038, 0.25, 14), isRightArm ? tattooMat : skinMat);
    forearm.position.y = -0.13;
    forearm.castShadow = true;
    elbow.add(forearm);

    addMuscleOverlay(elbow, 'forearms', new THREE.CylinderGeometry(0.056, 0.042, 0.19, 10), [0, -0.12, 0]);

    // Wrist pivot + watches/wraps matching reference photo
    const wrist = new THREE.Group();
    wrist.position.set(0, -0.26, 0);
    elbow.add(wrist);

    const bandColor = isRightArm ? linerMat : makeMat({ color: 0x262932, roughness: 0.7 });
    const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.034, 14), bandColor);
    wrap.position.y = 0.016;
    wrist.add(wrap);

    if (isRightArm) {
      const goldTrim = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.005, 6, 16), goldMat);
      goldTrim.rotation.x = Math.PI / 2;
      goldTrim.position.y = 0.02;
      wrist.add(goldTrim);
      const watchFace = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.03, 0.014), goldMat);
      watchFace.position.set(0, 0.02, 0.038);
      wrist.add(watchFace);
    }

    // Hand (palm + fingers sculpted block)
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.095, 0.072), skinMat);
    hand.position.set(0, -0.052, 0.006);
    hand.castShadow = true;
    wrist.add(hand);

    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.038, 4, 8), skinMat);
    thumb.position.set(side * -0.028, -0.042, 0.036);
    thumb.rotation.x = 0.5;
    wrist.add(thumb);

    return { shoulder, elbow, wrist };
  }

  const rightArm = buildArm(true);
  const leftArm = buildArm(false);

  // Hand-mounted props
  const rightHandDumbbell = createHexDumbbell(0.95);
  rightHandDumbbell.position.set(0, -0.06, 0.02);
  rightHandDumbbell.rotation.y = Math.PI / 2;
  rightHandDumbbell.visible = false;
  rightArm.wrist.add(rightHandDumbbell);

  const leftHandDumbbell = createHexDumbbell(0.95);
  leftHandDumbbell.position.set(0, -0.06, 0.02);
  leftHandDumbbell.rotation.y = Math.PI / 2;
  leftHandDumbbell.visible = false;
  leftArm.wrist.add(leftHandDumbbell);

  const gobletDumbbell = createHexDumbbell(1.15);
  gobletDumbbell.rotation.z = Math.PI / 2;
  gobletDumbbell.position.set(0, 0.14, 0.24);
  gobletDumbbell.visible = false;
  chest.add(gobletDumbbell);

  const kettlebell = createKettlebell();
  kettlebell.position.set(0, -0.05, 0.05);
  kettlebell.visible = false;
  rightArm.wrist.add(kettlebell);

  const waterBottle = createWaterBottle();
  waterBottle.position.set(0, -0.04, 0.05);
  waterBottle.visible = false;
  rightArm.wrist.add(waterBottle);

  const handBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.036, 0.014),
    makeMat({ color: 0xf97316, roughness: 0.65 })
  );
  handBand.position.set(0, 0.16, 0.34);
  handBand.visible = false;
  chest.add(handBand);

  const ropeHandleGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.13, 10);
  const ropeHandleMat = makeMat({ color: 0xf97316, roughness: 0.45 });
  const rightGripRope = new THREE.Group();
  const rgMesh = new THREE.Mesh(ropeHandleGeo, ropeHandleMat);
  rgMesh.rotation.x = Math.PI / 2;
  rightGripRope.add(rgMesh);
  rightGripRope.position.set(0, -0.05, 0.04);
  rightGripRope.visible = false;
  rightArm.wrist.add(rightGripRope);

  const leftGripRope = new THREE.Group();
  const lgMesh = new THREE.Mesh(ropeHandleGeo, ropeHandleMat);
  lgMesh.rotation.x = Math.PI / 2;
  leftGripRope.add(lgMesh);
  leftGripRope.position.set(0, -0.05, 0.04);
  leftGripRope.visible = false;
  leftArm.wrist.add(leftGripRope);

  const barbell = createBarbell();
  barbell.position.set(0, 0.28, -0.09);
  barbell.visible = false;
  chest.add(barbell);

  // ========================================================
  // LEGS (with shorts, black compression liner, quads, calves, white socks & sneakers!)
  // ========================================================
  function buildLeg(isRightLeg: boolean) {
    const side = isRightLeg ? -1 : 1;

    const hip = new THREE.Group();
    hip.position.set(side * 0.115, -0.06, 0);
    hips.add(hip);

    // Athletic shorts thigh shell
    const shortShell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.118, 0.128, 0.30, 18),
      isRightLeg ? linerMat : shortsMat
    );
    shortShell.position.y = -0.15;
    shortShell.castShadow = true;
    hip.add(shortShell);

    // Black compression inner liner peeking out underneath shorts hem (just like reference photo!)
    const innerLiner = new THREE.Mesh(
      new THREE.CylinderGeometry(0.092, 0.084, 0.10, 16),
      linerMat
    );
    innerLiner.position.y = -0.30;
    hip.add(innerLiner);

    // Lower thigh exposed skin
    const thighSkin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.083, 0.072, 0.14, 16),
      skinMat
    );
    thighSkin.position.y = -0.36;
    thighSkin.castShadow = true;
    hip.add(thighSkin);

    // Muscle overlays
    addMuscleOverlay(hip, 'quads', new THREE.CapsuleGeometry(0.068, 0.21, 6, 12), [0, -0.22, 0.048]);
    addMuscleOverlay(hip, 'hamstrings', new THREE.CapsuleGeometry(0.064, 0.20, 6, 12), [0, -0.22, -0.045]);

    // Knee pivot
    const knee = new THREE.Group();
    knee.position.set(0, -0.44, 0);
    hip.add(knee);

    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), skinMat);
    kneeCap.scale.set(1, 0.95, 0.92);
    knee.add(kneeCap);

    // Sculpted calf upper
    const calfUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.056, 0.20, 16), skinMat);
    calfUpper.position.y = -0.11;
    calfUpper.castShadow = true;
    knee.add(calfUpper);

    const calfMuscle = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 12), skinMat);
    calfMuscle.scale.set(0.95, 1.35, 1.05);
    calfMuscle.position.set(0, -0.115, -0.022);
    knee.add(calfMuscle);

    // Lower shin & white crew athletic sock
    const lowerShin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.046, 0.10, 14), skinMat);
    lowerShin.position.y = -0.24;
    knee.add(lowerShin);

    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.053, 0.048, 0.14, 16), sockMat);
    sock.position.y = -0.34;
    sock.castShadow = true;
    knee.add(sock);

    addMuscleOverlay(knee, 'calves', new THREE.SphereGeometry(0.068, 12, 10), [0, -0.125, -0.042], undefined, [0.95, 1.45, 0.9]);

    // Ankle & running sneaker (matching photo: white/grey/black low-top running shoe!)
    const ankle = new THREE.Group();
    ankle.position.set(0, -0.41, 0);
    knee.add(ankle);

    // Sole flush at ankle.y - 0.07 -> total height: 0.98 - 0.06 - 0.44 - 0.41 - 0.07 = 0.00!
    const sneakerUpper = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.075, 0.235), sneakerMat);
    sneakerUpper.position.set(0, -0.012, 0.05);
    sneakerUpper.castShadow = true;
    ankle.add(sneakerUpper);

    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), sneakerMat);
    toeCap.scale.set(1.0, 0.65, 1.1);
    toeCap.position.set(0, -0.022, 0.148);
    ankle.add(toeCap);

    const midsole = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.028, 0.258), soleWhiteMat);
    midsole.position.set(0, -0.048, 0.052);
    ankle.add(midsole);

    const outsole = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.016, 0.26), soleBlackMat);
    outsole.position.set(0, -0.062, 0.052);
    ankle.add(outsole);

    return { hip, knee, ankle };
  }

  const rightLeg = buildLeg(true);
  const leftLeg = buildLeg(false);

  // ========================================================
  // FLOOR / STUDIO PROPS (toggled dynamically per exercise!)
  // ========================================================
  // 1. Exercise Mat
  const mat = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.02, 2.05),
    makeMat({ color: 0x1e222a, roughness: 0.88, metalness: 0.04 })
  );
  mat.position.set(0, 0.01, 0.0);
  mat.receiveShadow = true;
  const matStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.022, 0.05),
    makeMat({ color: 0xf97316, roughness: 0.6 })
  );
  matStripe.position.set(0, 0.001, 0.88);
  mat.add(matStripe);
  mat.visible = false;
  root.add(mat);

  // 2. Adjustable Gym Bench
  const bench = new THREE.Group();
  const benchFrameMat = makeMat({ color: 0x111317, metalness: 0.65, roughness: 0.35 });
  const benchPadMat = makeMat({ color: 0x1f2329, roughness: 0.72, metalness: 0.08 });
  const benchLegF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.08), benchFrameMat);
  benchLegF.position.set(0, 0.21, 0.48);
  bench.add(benchLegF);
  const benchLegB = benchLegF.clone();
  benchLegB.position.z = -0.45;
  bench.add(benchLegB);
  const benchSpine = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 1.1), benchFrameMat);
  benchSpine.position.set(0, 0.1, 0);
  bench.add(benchSpine);
  const benchPad = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.065, 1.25), benchPadMat);
  benchPad.position.set(0, 0.44, 0);
  benchPad.castShadow = true;
  benchPad.receiveShadow = true;
  bench.add(benchPad);
  bench.visible = false;
  root.add(bench);

  // 3. Simeon Fitness Treadmill (matching the sleek treadmill right behind Coach Simeon in the photo!)
  const treadmill = new THREE.Group();
  const tmMat = makeMat({ color: 0x181a20, roughness: 0.55, metalness: 0.35 });
  const tmBeltMat = makeMat({ color: 0x0c0d10, roughness: 0.92, metalness: 0.05 });
  const tmDeck = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 1.78), tmMat);
  tmDeck.position.set(0, 0.07, 0);
  tmDeck.castShadow = true;
  tmDeck.receiveShadow = true;
  treadmill.add(tmDeck);

  const tmBelt = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 1.48), tmBeltMat);
  tmBelt.position.set(0, 0.145, -0.02);
  treadmill.add(tmBelt);

  const uprightMat = makeMat({ map: textures.treadmillLogoMap, roughness: 0.48, metalness: 0.3 });
  [-0.38, 0.38].forEach((ux) => {
    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.25, 0.16), [
      uprightMat,
      uprightMat,
      tmMat,
      tmMat,
      tmMat,
      tmMat
    ]);
    upright.position.set(ux, 0.68, 0.68);
    upright.rotation.x = 0.24;
    upright.castShadow = true;
    treadmill.add(upright);
  });

  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 0.34), tmMat);
  consoleBox.position.set(0, 1.28, 0.80);
  consoleBox.rotation.x = -0.35;
  treadmill.add(consoleBox);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.13, 0.02),
    makeMat({ color: 0x0f172a, emissive: 0xf97316, emissiveIntensity: 0.35, roughness: 0.2 })
  );
  screen.position.set(0, 1.32, 0.68);
  screen.rotation.x = -0.35;
  treadmill.add(screen);

  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.78, 12), tmMat);
  handlebar.rotation.z = Math.PI / 2;
  handlebar.position.set(0, 1.12, 0.62);
  treadmill.add(handlebar);

  treadmill.position.set(0, 0, 0);
  treadmill.visible = false;
  root.add(treadmill);

  // 4. Knee resistance loop band (monster walk)
  const kneeBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.022, 10, 28),
    makeMat({ color: 0xf97316, roughness: 0.58 })
  );
  kneeBand.rotation.x = Math.PI / 2;
  kneeBand.scale.set(1.22, 0.72, 1);
  kneeBand.position.set(0, 0.56, 0.04);
  kneeBand.visible = false;
  root.add(kneeBand);

  // 5. Spinning jump rope arc
  const jumpRopeArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.011, 8, 36, Math.PI * 1.18),
    makeMat({ color: 0xf97316, roughness: 0.4 })
  );
  jumpRopeArc.position.set(0, 0.88, 0);
  jumpRopeArc.rotation.z = Math.PI * 0.91;
  jumpRopeArc.visible = false;
  root.add(jumpRopeArc);

  // 6. Nutrition meal bowl (floating on sleek gym stool beside Coach Simeon for Nutrition tips)
  const nutritionBowl = new THREE.Group();
  const stool = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.24, 0.78, 18),
    makeMat({ color: 0x20242c, roughness: 0.55, metalness: 0.35 })
  );
  stool.position.y = 0.39;
  stool.castShadow = true;
  nutritionBowl.add(stool);
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.12, 0.05, 18),
    makeMat({ color: 0xf8fafc, roughness: 0.3 })
  );
  plate.position.y = 0.805;
  nutritionBowl.add(plate);
  const greens = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 10),
    makeMat({ color: 0x16a34a, roughness: 0.85 })
  );
  greens.scale.set(1, 0.5, 1);
  greens.position.set(-0.05, 0.835, 0.02);
  nutritionBowl.add(greens);
  const protein = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.04, 0.08),
    makeMat({ color: 0xb45309, roughness: 0.7 })
  );
  protein.position.set(0.05, 0.835, -0.02);
  nutritionBowl.add(protein);
  nutritionBowl.position.set(0.55, 0, 0.12);
  nutritionBowl.visible = false;
  root.add(nutritionBowl);

  // Soft contact shadow directly under character feet
  const contactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.15, 0.85),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false
    })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = 0.004;
  root.add(contactShadow);

  const resetPose = () => {
    root.position.set(0, 0, 0);
    root.rotation.set(0, 0, 0);
    hips.position.set(0, 0.98, 0);
    hips.rotation.set(0, 0, 0);
    spine.rotation.set(0, 0, 0);
    chest.rotation.set(0, 0, 0);
    neck.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    leftArm.shoulder.rotation.set(0, 0, 0.14);
    leftArm.elbow.rotation.set(-0.18, 0, 0);
    leftArm.wrist.rotation.set(0, 0, 0);
    rightArm.shoulder.rotation.set(0, 0, -0.14);
    rightArm.elbow.rotation.set(-0.18, 0, 0);
    rightArm.wrist.rotation.set(0, 0, 0);
    leftLeg.hip.rotation.set(0, 0, 0.03);
    leftLeg.knee.rotation.set(0, 0, 0);
    leftLeg.ankle.rotation.set(0, 0, 0);
    rightLeg.hip.rotation.set(0, 0, -0.03);
    rightLeg.knee.rotation.set(0, 0, 0);
    rightLeg.ankle.rotation.set(0, 0, 0);
    contactShadow.scale.set(1, 1, 1);
    contactShadow.position.set(0, 0.004, 0);
  };

  const setHighlightedMuscles = (muscles: MuscleGroupKey[], pulse01: number) => {
    const activeSet = new Set(muscles);
    const intensity = 0.55 + pulse01 * 0.9;
    const opacity = 0.28 + pulse01 * 0.26;
    (Object.keys(muscleMeshes) as MuscleGroupKey[]).forEach((key) => {
      const active = activeSet.has(key);
      for (const mesh of muscleMeshes[key]) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = active ? intensity : 0;
        mat.opacity = active ? opacity : 0;
        mesh.visible = active;
      }
    });
  };

  const setActiveProps = (props: PropKey[]) => {
    const set = new Set(props);
    mat.visible = set.has('mat');
    bench.visible = set.has('bench');
    treadmill.visible = set.has('treadmill');
    leftHandDumbbell.visible = set.has('dumbbells');
    rightHandDumbbell.visible = set.has('dumbbells');
    gobletDumbbell.visible = false;
    kettlebell.visible = set.has('kettlebell');
    waterBottle.visible = set.has('water_bottle');
    handBand.visible = set.has('band');
    kneeBand.visible = set.has('band');
    rightGripRope.visible = set.has('jump_rope');
    leftGripRope.visible = set.has('jump_rope');
    jumpRopeArc.visible = set.has('jump_rope');
    barbell.visible = set.has('barbell');
    nutritionBowl.visible = set.has('nutrition_bowl');
  };

  resetPose();
  setHighlightedMuscles([], 0);
  setActiveProps([]);

  return {
    root,
    hips,
    spine,
    chest,
    neck,
    head,
    leftEyelid,
    rightEyelid,
    mouth,
    leftShoulder: leftArm.shoulder,
    leftElbow: leftArm.elbow,
    leftWrist: leftArm.wrist,
    rightShoulder: rightArm.shoulder,
    rightElbow: rightArm.elbow,
    rightWrist: rightArm.wrist,
    leftHip: leftLeg.hip,
    leftKnee: leftLeg.knee,
    leftAnkle: leftLeg.ankle,
    rightHip: rightLeg.hip,
    rightKnee: rightLeg.knee,
    rightAnkle: rightLeg.ankle,
    muscleMeshes,
    leftHandDumbbell,
    rightHandDumbbell,
    gobletDumbbell,
    kettlebell,
    waterBottle,
    handBand,
    leftGripRope,
    rightGripRope,
    barbell,
    studioProps: {
      mat,
      bench,
      treadmill,
      kneeBand,
      jumpRopeArc,
      nutritionBowl
    },
    contactShadow,
    setHighlightedMuscles,
    setActiveProps,
    resetPose
  };
}
