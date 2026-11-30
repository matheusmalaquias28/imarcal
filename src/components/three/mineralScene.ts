import * as THREE from "three";

/**
 * Cena 3D da IMARCAL: um bloco de calcário que, conforme o scroll, se fragmenta
 * em grãos (peneirado), grânulos (processado) e pó fino (micronizado).
 * Three.js puro, sem React, para manter o controle do loop e do descarte.
 */

export type MineralScene = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  start: () => void;
  stop: () => void;
  dispose: () => void;
};

type Options = {
  mobile: boolean;
  reduced: boolean;
  /** "process" = sequência completa (home). "powder" = só a nuvem de pó (Micronizado). */
  mode?: "process" | "powder";
  /** Deslocamento horizontal da cena em telas largas (fração da meia-largura visível). */
  offsetX?: number;
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIn = (t: number) => t * t;
const phase = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

/** Rocha: icosaedro deformado por ruído suave e cortado por planos (faces de clivagem). */
function makeRock(radius: number, detail: number, seed: number, cuts: number, rough: number) {
  const g = new THREE.IcosahedronGeometry(radius, detail);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const rnd = mulberry32(seed);
  const planes = Array.from({ length: cuts }, () => ({
    n: new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize(),
    d: radius * (0.55 + rnd() * 0.3),
  }));
  const o1 = rnd() * 10;
  const o2 = rnd() * 10;
  const o3 = rnd() * 10;
  const v = new THREE.Vector3();
  const dir = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    dir.copy(v).normalize();
    const n =
      Math.sin(dir.x * 2.3 + o1) * Math.sin(dir.y * 2.9 + o2) * Math.sin(dir.z * 2.1 + o3) * 0.5 +
      Math.sin(dir.x * 5.1 + dir.z * 4.3 + o2) * 0.2 +
      Math.sin(dir.y * 9.7 + dir.x * 7.1 + o3) * 0.07;
    v.multiplyScalar(1 + n * rough);
    for (const p of planes) {
      const dd = v.dot(p.n);
      if (dd > p.d) v.addScaledVector(p.n, p.d - dd);
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  // Variação sutil de tom por face: aspecto de mineral, não de plástico
  const colors = new Float32Array(pos.count * 3);
  for (let f = 0; f < pos.count; f += 3) {
    const shade = 0.84 + rnd() * 0.16;
    const warm = rnd() * 0.03;
    for (let k = 0; k < 3; k++) {
      colors[(f + k) * 3] = shade;
      colors[(f + k) * 3 + 1] = shade - warm * 0.4;
      colors[(f + k) * 3 + 2] = shade - warm;
    }
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.45, "rgba(255,255,255,0.85)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMineralScene(canvas: HTMLCanvasElement, opts: Options): MineralScene {
  const mode = opts.mode ?? "process";
  const rnd = mulberry32(2007);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.mobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.15, 8.6);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x3d6d63, 1.2));
  const key = new THREE.DirectionalLight(0xfff3e4, 3.1);
  key.position.set(-3, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xf26e36, 0.7);
  rim.position.set(-6, 1.5, -7);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xcde4e0, 0.55);
  fill.position.set(5, -1, 4);
  scene.add(fill);

  const material = new THREE.MeshStandardMaterial({
    color: 0xf3f1ea,
    roughness: 0.92,
    metalness: 0,
    flatShading: true,
    vertexColors: true,
  });
  const group = new THREE.Group();
  scene.add(group);

  // 1. Bloco
  const rockGeo = makeRock(1.2, 3, 7, 10, 0.26);
  rockGeo.scale(1.22, 0.86, 1.0);
  const rock = new THREE.Mesh(rockGeo, material);
  group.add(rock);

  // 2. Fragmentos (peneirado)
  const N1 = opts.mobile ? 26 : 44;
  const chunkGeo = makeRock(1, 1, 11, 6, 0.3);
  const chunks = new THREE.InstancedMesh(chunkGeo, material, N1);
  chunks.frustumCulled = false;
  group.add(chunks);
  const cHome: THREE.Vector3[] = [];
  const cTarget: THREE.Vector3[] = [];
  const cScale: number[] = [];
  const cAxis: THREE.Vector3[] = [];
  const cSpeed: number[] = [];
  const cNow: THREE.Vector3[] = [];
  for (let i = 0; i < N1; i++) {
    let p: THREE.Vector3;
    do {
      p = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
    } while (p.lengthSq() > 1);
    p.multiply(new THREE.Vector3(0.95, 0.72, 0.82));
    cHome.push(p);
    const dir = p.clone().normalize();
    if (dir.lengthSq() < 0.01) dir.set(1, 0, 0);
    cTarget.push(dir.multiplyScalar(1.5 + rnd() * 1.1).multiply(new THREE.Vector3(1.1, 0.75, 1)));
    cScale.push(0.3 + rnd() * 0.16);
    cAxis.push(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize());
    cSpeed.push(0.25 + rnd() * 0.6);
    cNow.push(new THREE.Vector3());
  }

  // 3. Grânulos (processado)
  const N2 = opts.mobile ? 240 : 520;
  const granGeo = makeRock(1, 0, 23, 2, 0.15);
  const grans = new THREE.InstancedMesh(granGeo, material, N2);
  grans.frustumCulled = false;
  group.add(grans);
  const gParent: number[] = [];
  const gOffset: THREE.Vector3[] = [];
  const gTarget: THREE.Vector3[] = [];
  const gScale: number[] = [];
  const gAxis: THREE.Vector3[] = [];
  const gNow: THREE.Vector3[] = [];
  for (let i = 0; i < N2; i++) {
    gParent.push(i % N1);
    gOffset.push(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.45));
    const a = rnd() * Math.PI * 2;
    const r = 1.6 + Math.pow(rnd(), 0.8) * 2.2;
    gTarget.push(new THREE.Vector3(Math.cos(a) * r, (rnd() - 0.5) * (1.6 - r * 0.18), Math.sin(a) * r * 0.85));
    gScale.push(0.045 + rnd() * 0.05);
    gAxis.push(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize());
    gNow.push(new THREE.Vector3());
  }

  // 4. Pó (micronizado)
  const N3 = opts.mobile ? 3800 : 9000;
  const pStart = new Float32Array(N3 * 3);
  const pAngle = new Float32Array(N3);
  const pRadius = new Float32Array(N3);
  const pY = new Float32Array(N3);
  const pParent = new Uint16Array(N3);
  for (let i = 0; i < N3; i++) {
    pParent[i] = i % N2;
    pStart[i * 3] = (rnd() - 0.5) * 0.12;
    pStart[i * 3 + 1] = (rnd() - 0.5) * 0.12;
    pStart[i * 3 + 2] = (rnd() - 0.5) * 0.12;
    pAngle[i] = rnd() * Math.PI * 2;
    pRadius[i] = 0.9 + Math.pow(rnd(), 0.7) * 3.6;
    const g = (rnd() + rnd() + rnd() - 1.5) * 0.75;
    pY[i] = g * (1.1 - pRadius[i] / 5.2);
  }
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(N3 * 3);
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  const tex = dotTexture();
  const pMat = new THREE.PointsMaterial({
    size: opts.mobile ? 0.07 : 0.06,
    color: 0xf4f2ec,
    map: tex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  group.add(points);

  const dummy = new THREE.Object3D();
  const tmp = new THREE.Vector3();
  let targetP = mode === "powder" ? 1 : 0;
  let p = targetP;
  let px = 0;
  let py = 0;
  let tx = 0;
  let ty = 0;
  let running = false;
  let raf = 0;
  let time = 0;
  let last = performance.now();
  let dirty = true;

  function layout(t: number) {
    const s1 = mode === "powder" ? 1 : phase(p, 0.18, 0.36);
    const s2 = mode === "powder" ? 1 : phase(p, 0.44, 0.62);
    const s3 = mode === "powder" ? 1 : phase(p, 0.68, 0.86);

    // bloco
    rock.visible = s1 <= 0;
    if (rock.visible) {
      const tension = phase(p, 0.08, 0.18);
      rock.scale.setScalar(1 + tension * 0.035);
      rock.rotation.set(Math.sin(t * 0.3) * 0.05, t * 0.08, 0);
    }

    // fragmentos
    const chunkFade = 1 - easeIn(phase(s2, 0, 0.55));
    chunks.visible = s1 > 0 && chunkFade > 0.001;
    if (chunks.visible) {
      const e = easeOut(s1);
      for (let i = 0; i < N1; i++) {
        cNow[i].lerpVectors(cHome[i], cTarget[i], e);
        cNow[i].y += Math.sin(t * 0.6 + i) * 0.04 * e;
        dummy.position.copy(cNow[i]);
        dummy.quaternion.setFromAxisAngle(cAxis[i], t * cSpeed[i] * 0.4 * e + i);
        dummy.scale.setScalar(cScale[i] * (1 - 0.12 * e) * chunkFade);
        dummy.updateMatrix();
        chunks.setMatrixAt(i, dummy.matrix);
      }
      chunks.instanceMatrix.needsUpdate = true;
    } else if (s1 > 0) {
      // mantém posições finais para os grânulos partirem delas
      for (let i = 0; i < N1; i++) cNow[i].copy(cTarget[i]);
    }

    // grânulos
    const granFade = 1 - easeIn(phase(s3, 0, 0.6));
    grans.visible = s2 > 0 && granFade > 0.001;
    if (grans.visible) {
      const e = easeOut(s2);
      const grow = clamp01(s2 * 3);
      for (let i = 0; i < N2; i++) {
        tmp.copy(cNow[gParent[i]]).add(gOffset[i]);
        gNow[i].lerpVectors(tmp, gTarget[i], e);
        gNow[i].y += Math.sin(t * 0.8 + i * 0.37) * 0.05 * e;
        dummy.position.copy(gNow[i]);
        dummy.quaternion.setFromAxisAngle(gAxis[i], t * 0.6 + i);
        dummy.scale.setScalar(gScale[i] * grow * granFade);
        dummy.updateMatrix();
        grans.setMatrixAt(i, dummy.matrix);
      }
      grans.instanceMatrix.needsUpdate = true;
    } else if (s2 > 0) {
      for (let i = 0; i < N2; i++) gNow[i].copy(gTarget[i]);
    }

    // pó
    points.visible = s3 > 0;
    if (points.visible) {
      const e = easeOut(s3);
      pMat.opacity = 0.92 * clamp01(s3 * 1.6);
      for (let i = 0; i < N3; i++) {
        const r = pRadius[i];
        const a = pAngle[i] + (t * 0.32) / (0.6 + r * 0.55);
        const tx3 = Math.cos(a) * r;
        const tz3 = Math.sin(a) * r * 0.85;
        const ty3 = pY[i] + Math.sin(t * 0.5 + a * 2) * 0.05;
        const g = gNow[pParent[i]];
        const sx = g.x + pStart[i * 3];
        const sy = g.y + pStart[i * 3 + 1];
        const sz = g.z + pStart[i * 3 + 2];
        pPos[i * 3] = sx + (tx3 - sx) * e;
        pPos[i * 3 + 1] = sy + (ty3 - sy) * e;
        pPos[i * 3 + 2] = sz + (tz3 - sz) * e;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    // câmera e grupo
    const spread = mode === "powder" ? 1 : easeOut(clamp01(s1 * 0.4 + s2 * 0.3 + s3 * 0.3));
    camera.position.z = (mode === "powder" ? 9.6 : 8.6 + spread * 2.2) * aspectBoost;
    group.rotation.y = t * 0.06 + p * 1.4 + px * 0.25;
    group.rotation.x = 0.16 + py * 0.14 + (mode === "powder" ? 0.35 : spread * 0.22);
    group.rotation.z = -0.06;
    // Em telas largas a cena ocupa a metade direita (o texto fica à esquerda)
    const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    group.position.x = camera.aspect > 1.15 ? halfW * (opts.offsetX ?? 0.4) : 0;
    group.position.y = camera.aspect > 1.15 ? 0 : 0.25;
  }

  let aspectBoost = 1;
  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Em telas estreitas (retrato) afasta a câmera para caber a nuvem
    aspectBoost = camera.aspect < 1 ? Math.min(1.7, 1 / camera.aspect) * 0.92 : 1;
    camera.updateProjectionMatrix();
    dirty = true;
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!opts.reduced) time += dt;
    const k = opts.reduced ? 1 : 1 - Math.pow(0.0015, dt);
    const dp = targetP - p;
    p += dp * k;
    px += (tx - px) * (opts.reduced ? 1 : 1 - Math.pow(0.02, dt));
    py += (ty - py) * (opts.reduced ? 1 : 1 - Math.pow(0.02, dt));
    if (opts.reduced && !dirty && Math.abs(dp) < 1e-4) return;
    layout(time);
    renderer.render(scene, camera);
    dirty = false;
  }

  resize();

  return {
    setProgress(v) {
      targetP = mode === "powder" ? 1 : clamp01(v);
      dirty = true;
    },
    setPointer(x, y) {
      tx = x;
      ty = y;
    },
    resize,
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
    },
    dispose() {
      cancelAnimationFrame(raf);
      running = false;
      rockGeo.dispose();
      chunkGeo.dispose();
      granGeo.dispose();
      pGeo.dispose();
      material.dispose();
      pMat.dispose();
      tex.dispose();
      renderer.dispose();
    },
  };
}
