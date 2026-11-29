// Orb Studio passport dancer v2: procedural silver robot (no external model), full body, driven by the score JSON.
// Upper body = score keyframes (Microsoft Labanotation JSON). Legs/hips/torso = score.body pattern. All motion computed in the browser.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Reflector } from "three/addons/objects/Reflector.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), DOWN = V(0, -1, 0);
const H = { Forward: [0,0,1], Back: [0,0,-1], Right: [-1,0,0], Left: [1,0,0], RightForward: [-1,0,1], LeftForward: [1,0,1], RightBack: [-1,0,-1], LeftBack: [1,0,-1] };
function dirVec(d, l) {
  if (d === "Place") return V(0, l === "High" ? 1 : -1, 0);
  const h = V(...(H[d] || H.Forward)).normalize(); const y = l === "High" ? 1 : l === "Low" ? -1 : 0;
  return h.add(V(0, y, 0)).normalize();
}
const PARTS = ["head", "relbow", "rwrist", "lelbow", "lwrist"];
const REST = { head: V(0,0,1), relbow: V(-0.12,-1,0).normalize(), rwrist: V(-0.05,-1,0.12).normalize(), lelbow: V(0.12,-1,0).normalize(), lwrist: V(0.05,-1,0.12).normalize() };
const clamp01 = (x) => Math.max(0, Math.min(1, x)), lerp = (a, b, t) => a + (b - a) * t;
const sineIO = (p) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(p));
const backOut = (p, s) => { const x = clamp01(p) - 1; return 1 + x * x * ((s + 1) * x + s); };
const slerpV = (a, b, t) => { if (a.dot(b) < -0.999) b = b.clone().add(V(0, 0, 0.02)).normalize(); const q = new THREE.Quaternion().setFromUnitVectors(a, b); return a.clone().applyQuaternion(new THREE.Quaternion().slerp(q, t)); };
const HIPY = 0.95, L1 = 0.42, L2 = 0.42, ANKLE = 0.075, BEAT = 667;

// ---------- geometry & materials
function limbGeo(r1, r2, len) {
  const pts = [], cap = 6, mid = 10;
  for (let i = 0; i <= cap; i++) { const a = (i / cap) * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r1, Math.cos(a) * r1 * 0.7)); }
  for (let i = 1; i < mid; i++) { const t = i / mid; pts.push(new THREE.Vector2(r1 + (r2 - r1) * t + 0.14 * r1 * Math.sin(Math.PI * t) * (1 - t), -len * t)); }
  for (let i = 0; i <= cap; i++) { const a = (i / cap) * Math.PI / 2; pts.push(new THREE.Vector2(Math.max(0, Math.cos(a) * r2), -len - Math.sin(a) * r2 * 0.7)); }
  return new THREE.LatheGeometry(pts.reverse(), 18);
}
function radialTex(stops, size = 128) {
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d");
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(([o, col]) => gr.addColorStop(o, col));
  g.fillStyle = gr; g.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let G = null;
function geos() {
  if (G) return G;
  G = { sph: new THREE.SphereGeometry(1, 28, 18), sphLo: new THREE.SphereGeometry(1, 12, 8), torus: new THREE.TorusGeometry(1, 0.2, 8, 28), cyl: new THREE.CylinderGeometry(1, 1, 1, 16),
    box: new THREE.BoxGeometry(1, 1, 1), visor: new THREE.SphereGeometry(1, 28, 14, Math.PI / 2 - 0.95, 1.9, 0.95, 0.85),
    ua: limbGeo(0.046, 0.036, 0.25), fa: limbGeo(0.038, 0.027, 0.23), th: limbGeo(0.07, 0.048, 0.39), sh: limbGeo(0.052, 0.033, 0.38),
    f1: limbGeo(0.0085, 0.0075, 0.03), f2: limbGeo(0.0075, 0.0065, 0.024), th1: limbGeo(0.01, 0.008, 0.028) };
  return G;
}
function buildRobot(M, ghost) {
  const g = geos(), mk = (geo, mat, s, p, r) => { const m = new THREE.Mesh(geo, ghost ? M.ghost : mat); if (s) Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); if (p) m.position.set(...p); if (r) m.rotation.set(...r); return m; };
  const R = { root: new THREE.Group(), arms: {}, legs: {} };
  const hips = new THREE.Group(); hips.position.y = HIPY; R.root.add(hips); R.hips = hips;
  hips.add(mk(g.sph, M.silver, [0.15, 0.085, 0.1]), mk(g.torus, M.black, [0.13, 0.13 * 0.75, 0.13], [0, 0.065, 0], [Math.PI / 2, 0, 0]));
  const waist = new THREE.Group(); waist.position.y = 0.07; hips.add(waist); R.waist = waist;
  [0.1, 0.092, 0.087, 0.09, 0.098, 0.108].forEach((r, i) => waist.add(mk(g.torus, M.black, [r, r * 0.72, r], [0, 0.015 + i * 0.033, 0], [Math.PI / 2, 0, 0])));
  waist.add(mk(g.cyl, M.black, [0.075, 0.2, 0.055], [0, 0.1, 0]));
  const chest = new THREE.Group(); chest.position.y = 0.2; waist.add(chest); R.chest = chest;
  chest.add(mk(g.sph, M.silver, [0.172, 0.19, 0.108], [0, 0.11, 0]), mk(g.box, M.black, [0.006, 0.16, 0.02], [0, 0.11, 0.1]), mk(g.torus, M.black, [0.055, 0.055, 0.055], [0, 0.285, 0], [Math.PI / 2, 0, 0]));
  const neck = new THREE.Group(); neck.position.y = 0.285; chest.add(neck); R.neck = neck;
  neck.add(mk(g.cyl, M.black, [0.034, 0.08, 0.034], [0, 0.04, 0]), mk(g.torus, M.black, [0.036, 0.036, 0.036], [0, 0.03, 0], [Math.PI / 2, 0, 0]), mk(g.torus, M.black, [0.036, 0.036, 0.036], [0, 0.055, 0], [Math.PI / 2, 0, 0]));
  const head = new THREE.Group(); head.position.y = 0.085; neck.add(head); R.head = head;
  head.add(mk(g.sph, M.silver, [0.105, 0.125, 0.115], [0, 0.075, 0]), mk(g.visor, M.visor, [0.108, 0.128, 0.118], [0, 0.075, 0]));
  for (const s of [-1, 1]) {
    head.add(mk(g.cyl, M.black, [0.032, 0.02, 0.032], [s * 0.104, 0.075, 0], [0, 0, Math.PI / 2]));
    const eye = mk(g.sphLo, M.eye, [0.017, 0.01, 0.006], [s * 0.035, 0.08, 0.112], [0, s * 0.32, 0]); head.add(eye);
    if (!ghost) { const sp = new THREE.Sprite(M.glow); sp.scale.setScalar(0.06); sp.position.set(s * 0.035, 0.08, 0.12); head.add(sp); }
  }
  for (const [k, s] of [["r", -1], ["l", 1]]) {
    const sh = new THREE.Group(); sh.position.set(s * 0.2, 0.2, 0); chest.add(sh);
    sh.add(mk(g.sph, M.black, 0.05), mk(g.sph, M.silver, [0.07, 0.06, 0.066], [s * 0.012, 0.028, 0]));
    const upper = new THREE.Group(); sh.add(upper); upper.add(mk(g.ua, M.silver));
    const elbow = new THREE.Group(); elbow.position.y = -0.27; upper.add(elbow); elbow.add(mk(g.sph, M.black, 0.037));
    const fore = new THREE.Group(); elbow.add(fore); fore.add(mk(g.fa, M.silver));
    const wrist = new THREE.Group(); wrist.position.y = -0.25; fore.add(wrist); wrist.add(mk(g.sph, M.black, 0.026));
    const hand = new THREE.Group(); hand.position.y = -0.012; wrist.add(hand); hand.add(mk(g.sph, M.silver, [0.022, 0.045, 0.04], [0, -0.04, 0]));
    const fingers = [];
    [0.027, 0.009, -0.009, -0.027].forEach((z, i) => { const b = new THREE.Group(); b.position.set(0, -0.08, z); hand.add(b); b.add(mk(g.sphLo, M.black, 0.009), mk(g.f1, M.silver)); const m2 = new THREE.Group(); m2.position.y = -0.035; b.add(m2); m2.add(mk(g.sphLo, M.black, 0.0075), mk(g.f2, M.silver)); fingers.push({ b, m2, index: i === 0 }); });
    const thumb = new THREE.Group(); thumb.position.set(0, -0.03, 0.04); thumb.rotation.x = 0.7; hand.add(thumb); thumb.add(mk(g.sphLo, M.black, 0.01), mk(g.th1, M.silver));
    R.arms[k] = { s, upper, fore, hand, fingers, thumb };
    const hj = new THREE.Group(); hj.position.set(s * 0.095, -0.03, 0); hips.add(hj); hj.add(mk(g.sph, M.black, 0.055));
    const thigh = new THREE.Group(); hj.add(thigh); thigh.add(mk(g.th, M.silver));
    const knee = new THREE.Group(); knee.position.y = -L1; thigh.add(knee); knee.add(mk(g.sph, M.black, 0.048), mk(g.sph, M.silver, [0.036, 0.042, 0.02], [0, 0, 0.038]));
    const shin = new THREE.Group(); knee.add(shin); shin.add(mk(g.sh, M.silver));
    const ankle = new THREE.Group(); ankle.position.y = -L2; shin.add(ankle); ankle.add(mk(g.sph, M.black, 0.032));
    const foot = new THREE.Group(); ankle.add(foot); foot.add(mk(g.sph, M.silver, [0.046, 0.036, 0.105], [0, -0.03, 0.045]), mk(g.box, M.black, [0.085, 0.014, 0.2], [0, -0.067, 0.045]));
    R.legs[k] = { s, thigh, shin, foot };
  }
  if (ghost) R.root.traverse((o) => o.layers.set(1));
  return R;
}

// ---------- pose = plain numbers + direction vectors (root frame: dancer faces +z, dancer's right = -x)
function basePose() { return { x: 0, z: 0, yaw: 0, shift: 0, drop: 0.01, roll: 0, hipYaw: 0, twist: 0, lean: 0, nod: 0, fr: V(-0.11, ANKLE, 0), fl: V(0.11, ANKLE, 0), frP: 0, flP: 0, curlR: 0.35, curlL: 0.35, pointR: 0, pointL: 0, arms: {} }; }
function blendPose(a, b, w) {
  const o = basePose();
  for (const k of ["x","z","yaw","shift","drop","roll","hipYaw","twist","lean","nod","frP","flP","curlR","curlL","pointR","pointL"]) o[k] = lerp(a[k], b[k], w);
  o.fr = a.fr.clone().lerp(b.fr, w); o.fl = a.fl.clone().lerp(b.fl, w);
  for (const p of PARTS) o.arms[p] = a.arms[p].clone().lerp(b.arms[p], w).normalize();
  return o;
}
function clonePose(p) { const o = blendPose(p, p, 0); return o; }

function armsFromScore(sc, t) {
  const kf = sc.keyframes, loop = kf[kf.length - 1].time || 1, tt = t % loop;
  let i = 0; while (i < kf.length - 2 && kf[i + 1].time <= tt) i++;
  const a = kf[i], b = kf[i + 1], p = Math.min(1, (tt - a.time) / Math.max(1, b.time - a.time));
  const e = sc.effort, sudden = (e.time.value + 1) / 2, bound = Math.max(0, e.flow.value), strong = Math.max(0, e.weight.value);
  const pb = Math.max(0, (p - 0.15 * bound) / (1 - 0.15 * bound));
  const ease = (1 - sudden) * sineIO(pb) + sudden * (pb < 1 / 3 ? backOut(pb * 3, 1.7 * strong) : 1);
  const amp = 0.75 + 0.4 * sc.playback.amplitude.value, out = {};
  for (const part of PARTS) out[part] = slerpV(REST[part], slerpV(dirVec(a[part].dir, a[part].lvl), dirVec(b[part].dir, b[part].lvl), ease), amp);
  return out;
}
function bodyPose(sc, t, real) {
  const P = basePose(), B = sc.body || {}, pat = (B.pattern && B.pattern.value) || "stand";
  const stride = (B.stride && B.stride.value) || 0, knee = (B.knee_bend && B.knee_bend.value) || 0.02, turn = (B.torso_turn && B.torso_turn.value) || 0;
  P.arms = armsFromScore(sc, t);
  if (pat === "step_touch") {
    const b = t / BEAT, f = b % 1, side = Math.floor(b) % 2, lift = (0.04 + stride * 0.2) * Math.sin(Math.PI * f);
    const foot = side === 0 ? P.fr : P.fl, s = side === 0 ? -1 : 1;
    foot.y += lift; foot.z += 0.05 * Math.sin(Math.PI * f); foot.x += s * stride * 0.35 * Math.sin(Math.PI * f);
    if (side === 0) P.frP = -0.25 * Math.sin(Math.PI * f); else P.flP = -0.25 * Math.sin(Math.PI * f);
    P.shift = 0.035 * Math.sin(Math.PI * b); P.roll = P.shift * 2.2; P.drop = 0.01 + knee * (0.5 - 0.5 * Math.cos(2 * Math.PI * b));
    P.twist = 0.12 * Math.sin(Math.PI * b / 2); P.hipYaw = -0.08 * Math.sin(Math.PI * b / 2); P.lean = 0.03; P.nod = 0.05 * Math.sin(2 * Math.PI * b);
  } else if (pat === "lunge_return") {
    const loop = sc.keyframes[sc.keyframes.length - 1].time, tt = t % loop;
    let spread = tt < 222 ? backOut(tt / 222, 1.2) : tt < 667 ? 1 : tt < 1334 ? 1 - sineIO((tt - 667) / 667) : 0;
    const w = 0.11 + stride * 0.6 * spread; P.fr.x = -w; P.fl.x = w;
    if (tt >= 667 && tt < 1334) { const p = (tt - 667) / 667; if (p < 0.5) P.fr.y += 0.06 * Math.sin(2 * Math.PI * p); else P.fl.y += 0.06 * Math.sin(2 * Math.PI * (p - 0.5)); }
    P.drop = 0.012 + (0.05 + knee) * spread; P.twist = tt < 667 ? 0.32 * spread * Math.cos(tt / 667 * 2 * Math.PI) : 0; P.hipYaw = -P.twist * 0.4;
    P.lean = -0.06 * spread; P.nod = tt < 667 ? -0.12 * spread : 0; P.curlR = P.curlL = 0.35 - 0.3 * spread;
    if (tt >= 1334) { P.shift = 0.008 * Math.sin(real / 1300); P.drop += 0.004 * Math.sin(real / 1100); }
  } else if (pat === "step_toward_source") {
    const loop = sc.keyframes[sc.keyframes.length - 1].time, tt = t % loop;
    const s = tt < 1334 ? sineIO(tt / 1334) : tt < 2668 ? 1 : tt < 3335 ? 1 - sineIO((tt - 2668) / 667) : 0;
    const moving = (tt < 1334 || (tt >= 2668 && tt < 3335)) ? Math.sin(Math.PI * (tt < 1334 ? tt / 1334 : (tt - 2668) / 667)) : 0;
    P.fl.x = 0.11 + stride * s; P.fl.z = 0.1 * s; P.fl.y += 0.05 * moving; P.flP = -0.2 * moving;
    P.shift = 0.09 * s; P.roll = -0.03 * s; P.twist = turn * s; P.hipYaw = 0.12 * s; P.yaw = 0.08 * s; P.drop = 0.01 + knee * 0.6 * s;
    P.pointL = s; P.curlL = 0.35 + 0.9 * s;
  } else if (pat === "step_hold") {
    const loop = sc.keyframes[sc.keyframes.length - 1].time, tt = t % loop;
    const p = tt < 667 ? sineIO(tt / 667) : tt < 1334 ? 1 : tt < 2001 ? 1 - sineIO((tt - 1334) / 667) : 0;
    const moving = tt < 667 ? Math.sin(Math.PI * tt / 667) : (tt >= 1334 && tt < 2001) ? Math.sin(Math.PI * (tt - 1334) / 667) : 0;
    P.fr.z = 0.2 * p; P.fr.y += 0.05 * moving; P.frP = -0.2 * moving; P.shift = -0.02 * p; P.lean = 0.05 * p; P.drop = 0.01 + knee * p; P.twist = -0.12 * p; P.hipYaw = 0.1 * p;
  } else { // stand: almost still, light sway
    P.shift = 0.012 * Math.sin(real / 1500); P.roll = P.shift * 1.5; P.drop = 0.006 + 0.003 * Math.sin(real / 1100); P.twist = 0.025 * Math.sin(real / 2300); P.curlR = P.curlL = 0.5;
  }
  return P;
}
// Intro (same for every state, carries no meaning): dance pose -> walk toward camera -> waist-up close shot -> back to full body
const INTRO = { pose: 900, walkEnd: 4300, closeEnd: 5000, blendEnd: 5700, camEnd: 6400 };
function introPose(it) {
  const A = basePose();
  A.arms = { head: V(0.15, 0.1, 1).normalize(), relbow: V(-0.15, 1, 0.05).normalize(), rwrist: V(-0.05, 1, 0.1).normalize(), lelbow: V(0.35, -0.75, 0.3).normalize(), lwrist: V(0.45, -0.6, 0.5).normalize() };
  A.fr.set(0.04, ANKLE, 0.1); A.fl.set(0.12, ANKLE, -0.04); A.frP = -0.35; A.twist = -0.18; A.roll = 0.06; A.shift = 0.04; A.drop = 0.03; A.pointR = 1; A.curlR = 1.2; A.z = -1.6;
  A.shift += 0.006 * Math.sin(it / 300); if (it < INTRO.pose) return A;
  const W = basePose(), T = 1050, v = 1.6 / (INTRO.walkEnd - INTRO.pose), Ls = v * 0.6 * T;
  const wt = Math.min(it, INTRO.walkEnd) - INTRO.pose; W.z = -1.6 + v * wt;
  const fz = (ph) => ph < 0.6 ? Ls / 2 - Ls * (ph / 0.6) : -Ls / 2 + Ls * sineIO((ph - 0.6) / 0.4), fy = (ph) => ph < 0.6 ? 0 : 0.07 * Math.sin(Math.PI * (ph - 0.6) / 0.4);
  const pr = (wt / T) % 1, pl = (pr + 0.5) % 1, zr = fz(pr), zl = fz(pl);
  W.fr.set(-0.1, ANKLE + fy(pr), zr); W.fl.set(0.1, ANKLE + fy(pl), zl); W.frP = pr >= 0.6 ? -0.3 * Math.sin(Math.PI * (pr - 0.6) / 0.4) : 0; W.flP = pl >= 0.6 ? -0.3 * Math.sin(Math.PI * (pl - 0.6) / 0.4) : 0;
  const ar = -0.42 * (zr / (Ls / 2)), al = -0.42 * (zl / (Ls / 2));
  W.arms = { head: V(0, -0.05, 1).normalize(), relbow: V(-0.13, -Math.cos(ar), Math.sin(ar)).normalize(), rwrist: V(-0.06, -Math.cos(ar + 0.4), Math.sin(ar + 0.4)).normalize(), lelbow: V(0.13, -Math.cos(al), Math.sin(al)).normalize(), lwrist: V(0.06, -Math.cos(al + 0.4), Math.sin(al + 0.4)).normalize() };
  W.hipYaw = 0.14 * (zr / (Ls / 2)); W.twist = -0.1 * (zr / (Ls / 2)); W.roll = 0.04 * Math.sin(2 * Math.PI * pr); W.shift = 0.025 * Math.sin(2 * Math.PI * pr); W.drop = 0.025 + 0.015 * Math.cos(4 * Math.PI * pr);
  if (it >= INTRO.walkEnd) { const s = sineIO((it - INTRO.walkEnd) / 500); const S = basePose(); S.z = 0; S.arms = { head: V(0, 0.05, 1).normalize(), relbow: REST.relbow, rwrist: REST.rwrist, lelbow: REST.lelbow, lwrist: REST.lwrist }; return blendPose(W, S, s); }
  return blendPose(A, W, sineIO((it - INTRO.pose) / 400));
}

// ---------- apply pose to rig (IK for legs, direction targets for arms)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
function qFrom(v) { return new THREE.Quaternion().setFromUnitVectors(DOWN, v.clone().normalize()); }
function legIK(hip, foot, pole) {
  const d = foot.clone().sub(hip); let dist = d.length(); dist = Math.min(Math.max(dist, 0.1), L1 + L2 - 0.002); const dn = d.normalize();
  const a = Math.acos(Math.min(1, Math.max(-1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist))));
  const axis = dn.clone().cross(pole).normalize(); const thighDir = dn.clone().applyAxisAngle(axis, a);
  const knee = hip.clone().addScaledVector(thighDir, L1); const shinDir = hip.clone().addScaledVector(dn, dist).sub(knee).normalize();
  return { thighDir, shinDir };
}
function applyPose(R, P, breath) {
  R.root.position.set(P.x, 0, P.z); R.root.rotation.y = P.yaw;
  R.hips.position.set(P.shift, HIPY - P.drop, 0); R.hips.rotation.set(0, P.hipYaw, P.roll);
  R.waist.rotation.set(P.lean * 0.6, P.twist * 0.5, -P.roll * 0.6); R.chest.rotation.set(P.lean * 0.4, P.twist * 0.5, -P.roll * 0.35);
  R.chest.scale.set(1, 1 + breath, 1 + breath * 1.5);
  const qH = R.hips.quaternion.clone(), qC = qH.clone().multiply(R.waist.quaternion).multiply(R.chest.quaternion), qCi = qC.clone().invert();
  const hd = P.arms.head.clone().applyQuaternion(qCi); R.neck.rotation.set(-hd.y * 0.25 + P.nod * 0.5, Math.atan2(hd.x, hd.z) * 0.4, 0); R.head.rotation.set(-hd.y * 0.45 + P.nod, Math.atan2(hd.x, hd.z) * 0.6, 0);
  for (const k of ["r", "l"]) {
    const A = R.arms[k], qU = qFrom(P.arms[k + "elbow"]), qF = qFrom(P.arms[k + "wrist"]);
    A.upper.quaternion.copy(qCi).multiply(qU); A.fore.quaternion.copy(qU.clone().invert()).multiply(qF);
    const curl = k === "r" ? P.curlR : P.curlL, point = k === "r" ? P.pointR : P.pointL, s = A.s;
    A.hand.rotation.set(0.15, 0, -s * 0.1);
    for (const f of A.fingers) { const c = f.index ? curl * (1 - point) : curl; f.b.rotation.z = -s * c * 0.9; f.m2.rotation.z = -s * c * 0.8; }
    A.thumb.rotation.z = -s * curl * 0.4;
  }
  const pole = V(0, 0, 1);
  for (const k of ["r", "l"]) {
    const Lg = R.legs[k], hip = R.hips.position.clone().add(V(Lg.s * 0.095, -0.03, 0).applyQuaternion(qH));
    const { thighDir, shinDir } = legIK(hip, k === "r" ? P.fr : P.fl, pole.clone().add(V(Lg.s * 0.12, 0, 0)).normalize());
    const qT = qFrom(thighDir), qS = qFrom(shinDir);
    Lg.thigh.quaternion.copy(qH.clone().invert()).multiply(qT); Lg.shin.quaternion.copy(qT.clone().invert()).multiply(qS);
    const qFoot = new THREE.Quaternion().setFromEuler(_e.set(k === "r" ? P.frP : P.flP, 0, 0)); Lg.foot.quaternion.copy(qS.clone().invert()).multiply(qFoot);
  }
}

// ---------- scene
export function createDancer(canvas, opts = {}) {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  let pr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2); renderer.setPixelRatio(pr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x050a1e); scene.fog = new THREE.Fog(0x050a1e, 6, 15);
  const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.75;
  const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 40); cam.layers.enable(1);
  const glowTex = radialTex([[0, "rgba(255,255,255,1)"], [0.25, "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,0)"]], 64);
  const M = {
    silver: new THREE.MeshPhysicalMaterial({ color: 0xdfe3ea, metalness: 1, roughness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.08 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0d0f14, metalness: 0.7, roughness: 0.32 }),
    visor: new THREE.MeshPhysicalMaterial({ color: 0x020306, metalness: 0.2, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.02 }),
    eye: new THREE.MeshBasicMaterial({ color: 0x7fd8ff }),
    glow: new THREE.SpriteMaterial({ map: glowTex, color: 0x3fb6ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
    ghost: new THREE.MeshBasicMaterial({ color: 0x8fb4ff, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending })
  };
  const robot = buildRobot(M, false), ghost = buildRobot(M, true); scene.add(robot.root, ghost.root); ghost.root.visible = false;
  // lights: blue + purple spots from above, cool key, rim
  const mkSpot = (col, x, int) => { const s = new THREE.SpotLight(col, int, 0, 0.55, 0.7, 0); s.position.set(x, 5, 1.2); s.target = robot.hips; scene.add(s); return s; };
  mkSpot(0x4a7dff, -2.2, 9); mkSpot(0xa45cff, 2.2, 9);
  const key = new THREE.DirectionalLight(0xdfe8ff, 1.2); key.position.set(0.5, 3, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8a6bff, 1.4); rim.position.set(0, 3, -4); scene.add(rim); scene.add(new THREE.HemisphereLight(0x223366, 0x05060c, 0.4));
  // visible light cones
  const coneMat = (col, op) => new THREE.ShaderMaterial({ uniforms: { color: { value: new THREE.Color(col) }, op: { value: op } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: "varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }",
    fragmentShader: "uniform vec3 color; uniform float op; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge=pow(abs(dot(vN,vV)),1.5); float a=(0.22+0.78*vUv.y)*op*(0.35+0.65*edge)*1.3; gl_FragColor=vec4(color*a,a);}" });
  const coneGeo = new THREE.CylinderGeometry(0.06, 1.25, 5, 40, 1, true);
  for (const [col, x, rz, op] of [[0x3d6bff, -0.8, -0.16, 0.7], [0x9b52ff, 0.8, 0.16, 0.7], [0x5a8cff, 0, 0, 0.25]]) { const c = new THREE.Mesh(coneGeo, coneMat(col, op)); c.position.set(x, 2.5, -0.9); c.rotation.z = rz; scene.add(c); }
  // wet reflective floor: real reflection (Reflector) under a translucent navy layer that fades to the edges
  const refl = new Reflector(new THREE.CircleGeometry(9, 48), { textureWidth: small ? 512 : 1024, textureHeight: small ? 512 : 1024, color: 0x737c92, clipBias: 0.003, multisample: 0 });
  refl.rotation.x = -Math.PI / 2; scene.add(refl);
  const floorTex = radialTex([[0, "rgba(8,12,30,0.4)"], [0.25, "rgba(6,10,28,0.65)"], [0.55, "rgba(5,10,30,0.95)"], [1, "rgba(5,10,30,1)"]], 256);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.002; scene.add(floor);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: radialTex([[0, "rgba(0,0,0,.65)"], [1, "rgba(0,0,0,0)"]], 64), transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.004; scene.add(blob);
  // bokeh particles
  const parts = [];
  for (const [n, size, op] of [[small ? 90 : 150, 0.05, 0.9], [small ? 24 : 40, 0.2, 0.35]]) {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), c1 = new THREE.Color(0x6a5cff), c2 = new THREE.Color(0x3fa0ff);
    for (let i = 0; i < n; i++) { pos.set([(Math.random() - 0.5) * 8, 0.2 + Math.random() * 4, -4 + Math.random() * 5.5], i * 3); const c = Math.random() < 0.5 ? c1 : c2; col.set([c.r, c.g, c.b], i * 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: glowTex, vertexColors: true, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(pts); parts.push(pts);
  }
  const beamGeo = new THREE.BufferGeometry().setFromPoints([V(0,0,0), V(0,0,0)]);
  const beam = new THREE.Line(beamGeo, new THREE.LineDashedMaterial({ color: 0x7fd8ff, dashSize: 0.06, gapSize: 0.05, transparent: true, opacity: 0.9 })); beam.visible = false; scene.add(beam);

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let score = null, start = performance.now(), stateStart = 0, paused = false, pausedAt = 0, visible = true, introOn = !opts.skipIntro && !reduce;
  let clock = null, onFrame = null, beatOffset = 0; const hist = [], frameTimes = []; let quality = "high", last = performance.now();
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(canvas); resize();
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(canvas);
  function fullDist() { const vf = THREE.MathUtils.degToRad(cam.fov) / 2, hf = Math.atan(Math.tan(vf) * cam.aspect); return Math.max(1.12 / Math.tan(vf), 0.85 / Math.tan(hf)); }
  function camAt(real) {
    const full = fullDist(), breathe = reduce ? 0 : 0.06 * (0.5 - 0.5 * Math.cos(real / 9000 * 2 * Math.PI));
    const F = { z: full * (1 - breathe), y: 1.15, ly: 0.93, lz: 0 };
    if (!introOn) return F; const it = real;
    if (it >= INTRO.camEnd) return F;
    const W = { z: -1.6 + full * 1.25, y: 1.35, ly: 0.95, lz: -1.6 }, vf = THREE.MathUtils.degToRad(cam.fov) / 2, hf = Math.atan(Math.tan(vf) * cam.aspect), C = { z: Math.max(0.55 / Math.tan(vf), 0.42 / Math.tan(hf)), y: 1.32, ly: 1.27, lz: 0 };
    const mix = (a, b, t) => ({ z: lerp(a.z, b.z, t), y: lerp(a.y, b.y, t), ly: lerp(a.ly, b.ly, t), lz: lerp(a.lz, b.lz, t) });
    if (it < INTRO.pose) return W; if (it < INTRO.walkEnd) return mix(W, C, sineIO((it - INTRO.pose) / (INTRO.walkEnd - INTRO.pose)));
    if (it < INTRO.closeEnd) return C; return mix(C, F, sineIO((it - INTRO.closeEnd) / (INTRO.camEnd - INTRO.closeEnd)));
  }
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!score || !visible) return;
    const real = paused ? pausedAt : now - start;
    // adaptive quality: if the first ~90 frames are slow, drop pixel ratio and the mirror reflection
    if (quality === "high" && !paused) { frameTimes.push(dt); if (frameTimes.length === 90) { const avg = frameTimes.reduce((a, b) => a + b, 0) / 90; if (avg > 0.03) { quality = "low"; renderer.setPixelRatio(1); refl.visible = false; floor.material.opacity = 1; resize(); } } }
    const stateReal = Math.max(0, real - (introOn ? INTRO.closeEnd : 0) - stateStart); let t = stateReal * score.playback.speed.value;
    const beats = clock ? clock() : null; // music on: timeline follows the track (speed snapped to 1/4, 1/2, 1, 2)
    if (beats != null && !paused) { const sp = score.playback.speed.value, q = sp < 0.375 ? 0.25 : sp < 0.75 ? 0.5 : sp < 1.5 ? 1 : 2; t = Math.max(0, beats - beatOffset) * BEAT * q; }
    let P = bodyPose(score, t, real);
    if (introOn && real < INTRO.blendEnd) { const I = introPose(real); P = real < INTRO.closeEnd ? I : blendPose(I, P, sineIO((real - INTRO.closeEnd) / (INTRO.blendEnd - INTRO.closeEnd))); }
    applyPose(robot, P, 0.008 * Math.sin(real / 900)); blob.position.set(P.x + P.shift, 0.004, P.z);
    hist.push({ t: real, P: clonePose(P) }); while (hist.length > 2 && hist[0].t < real - 3000) hist.shift();
    if (score.echo && score.echo.on && !(introOn && real < INTRO.blendEnd)) {
      const d = score.echo.delay_ms / score.playback.speed.value; let h = hist[0]; for (const x of hist) { if (x.t <= real - d) h = x; else break; }
      const G2 = clonePose(h.P); G2.x += 0.28; G2.z -= 0.45; applyPose(ghost, G2, 0); ghost.root.visible = true; M.ghost.opacity = score.echo.opacity * 0.6;
    } else ghost.root.visible = false;
    if (score.gesture_target && P.pointL > 0.6) { robot.arms.l.hand.updateWorldMatrix(true, false); const hp = V(0, -0.1, 0).applyMatrix4(robot.arms.l.hand.matrixWorld); beamGeo.setFromPoints([hp, hp.clone().add(V(2.4, 0.05, 0.4))]); beam.computeLineDistances(); beam.visible = true; } else beam.visible = false;
    for (const pts of parts) { const a = pts.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + dt * 0.06; if (y > 4.2) y = 0.2; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(real / 2000 + i) * dt * 0.02); } a.needsUpdate = true; }
    const C = camAt(real); cam.position.set(0, C.y, C.z); cam.lookAt(0, C.ly, C.lz);
    if (onFrame) onFrame(score, t, P);
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  const api = {
    setScore(s) { const real = performance.now() - start; score = s; if (clock) { const b = clock(); beatOffset = b != null ? Math.ceil(b) : 0; } stateStart = Math.max(0, real - (introOn ? INTRO.closeEnd : 0)); hist.length = 0; },
    togglePause() { if (paused) { start = performance.now() - pausedAt; paused = false; } else { pausedAt = performance.now() - start; paused = true; } return paused; },
    replayIntro() { introOn = true; start = performance.now(); stateStart = 0; hist.length = 0; paused = false; },
    freezeState(ms) { paused = true; pausedAt = (introOn ? INTRO.closeEnd : 0) + stateStart + ms / (score ? score.playback.speed.value : 1); },
    freezeIntro(ms) { introOn = true; stateStart = 0; paused = true; pausedAt = ms; },
    setClock(fn) { clock = fn; const b = fn ? fn() : null; beatOffset = b != null ? Math.ceil(b) : 0; },
    setOnFrame(fn) { onFrame = fn; },
    info: () => ({ quality, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, pixelRatio: renderer.getPixelRatio() })
  };
  window.__orbDance = api; return api;
}
