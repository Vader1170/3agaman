import * as THREE from 'three';

const AR = window.AR;
const $ = (id) => document.getElementById(id);
const SP = 26, HW = 7, HD = 5, H = 3.4;
const PKS = ['p1', 'p2', 'p3', 'p4', 'p5', 'p7', 'p8', 'fin'];
const URLS = ['desk.html', 'records/', 'signal/', 'evidence/', 'witness/', 'night/', 'ricochet/', 'restoration/'];
const ROOMS = [
  { name: 'the night desk', loc: 'sub-level B1', time: '8:03 PM', mins: 237, obj: 'sit at the desk and use the terminal. find the one job whose date was edited by hand. then take the east door.', radio: 'the only terminal still on. it wants a name. give it one.', light: 0xff8fb0 },
  { name: 'the records office', loc: 'sub-level B1, window 3', time: '9:10 PM', mins: 170, obj: 'use window 3. open cabinet 3 with the four digits.', radio: 'cabinet 3 has been locked for a year. i lost the key. on purpose.', light: 0xffd9e2 },
  { name: 'the radio room', loc: 'sub-level B2', time: '10:15 PM', mins: 105, obj: 'use the radio console. tune to 3.141 and decode the message.', radio: 'the building talks to itself every night. tonight it is talking to you.', light: 0x8fe0ff },
  { name: 'the evidence room', loc: 'sub-level B3', time: '11:02 PM', mins: 58, obj: 'use the laptop on the table. find the writing on the back of the photos.', radio: 'those photos are mine. sorry about the writing on the back. i could not help it.', light: 0xd09bff },
  { name: 'the basement', loc: 'lowest level', time: '11:41 PM', mins: 19, obj: 'sit across from R. he is lying. when his story breaks, present the item that proves it.', radio: 'you found me. sit down. i will answer everything. most of it truthfully.', light: 0xff2f4d },
  { name: 'the late call', loc: 'archive annex', time: '11:52 PM', mins: 8, obj: 'pick up the phone. work out when the call ended.', radio: 'last file. i kept this one for myself.', light: 0x7fa6ff },
  { name: 'the vault', loc: 'sub-level B0', time: '11:55 PM', mins: 5, obj: 'use the pedestal. bounce the beam into the heart. four locks, each worse than the last.', radio: 'i made this one myself. at 3am. i was being dramatic.', light: 0xff3a3a },
  { name: 'the top floor', loc: 'roof level', time: '11:58 PM', mins: 2, obj: 'open the door at the end of the roof. say the sentence.', radio: 'go on. open it. i will wait right here.', light: 0xffd23f }
];
const TERM = [[0, -2.7], [3, -2.7], [0, -2.7], [3.4, 0], [0, 2.5], [0, -1.9], [0, 1.5], [0, -1.7]];
const TLAB = ['use the terminal', 'use the window 3 terminal', 'use the radio console', 'use the laptop', 'sit down across from R', 'pick up the phone', 'use the pedestal', 'open the door'];

const NOTES = [
  [0, 5.4, 1.1, -4.82, 0, 'post-it on the monitor', 'day 364. nothing deleted. i checked. i check every night. i do not know why i am telling a monitor.'],
  [0, -6.8, 1.3, -1, Math.PI / 2, 'folder: DO NOT OPEN', 'inside is one sheet. it says: she is stoopid. ruling: false. appealed 400 times. denied 400 times.'],
  [1, -2, 1.1, -4.82, 0, 'inside a drawer', 'notice taped inside: staff may give advice to visitors. under it, in pen: i would give her all of it.'],
  [1, 6.8, 1.2, 2, -Math.PI / 2, 'by the stamp pad', 'someone stamped a heart in the corner of every form. it is not an approved symbol. it is also not getting removed.'],
  [2, 4, 1.4, -4.82, 0, 'taped to the radio', 'the dial only works if you are patient. she is not patient. she is also never wrong. so this is a design problem.'],
  [2, -6.8, 1.2, 3, Math.PI / 2, 'scribbled sheet', '3.141 is the lock. i picked it because she would get it. also because it is a good number.'],
  [3, -6.8, 1.5, 2.4, Math.PI / 2, 'on a photo frame', 'i took this at the wrong angle on purpose so i would have to stand closer.'],
  [3, 6.8, 1.4, -3, -Math.PI / 2, 'label on the lamp', 'UV. do not shine at people. (i shined it at her photos. all of them.)'],
  [4, -6.8, 1.4, 3, Math.PI / 2, 'sticky on R\'s chair', 'nervous. do not tell her i am nervous. she is walking in. act normal. act normal.'],
  [4, 2.5, 1.0, -4.82, 0, 'scrap on the table', 'a list titled things i would say if i were braver. item 1 is crossed out. item 2 is crossed out. item 3 just says: ily.'],
  [5, 4.5, 1.2, -4.82, 0, 'next to the phone', 'i could not speak that night but i never stopped smiling. also i was cold. unrelated.'],
  [5, -4.5, 1.6, -4.82, 0, 'window sill', 'the moon was out. she probably did not notice. i did.'],
  [6, -6.8, 1.3, -2, Math.PI / 2, 'vault label', 'LASER LOCK. built at 3am. regret level: maximum. romance level: also maximum.'],
  [0, -5.5, 1.4, -4.82, 0, 'wall calendar', 'every square is crossed off except one. it just says: dec 8. a heart. a question mark. a second heart. (the question mark is for the cake.)'],
  [0, 2.9, 1.4, -4.82, 0, 'coffee mug', 'WORLD\'S OKAYEST INVESTIGATOR. underneath, in marker: you are the best one. ignore the mug.'],
  [1, -4.5, 1.3, -4.82, 0, 'form in triplicate', 'the third copy is always for her. nobody asked him to. he just photocopies his feelings.'],
  [1, -0.4, 1.4, -4.82, 0, 'sticky note', 'when she says one minute on a call, it is never one minute. he is not complaining. he is timing it and he is smiling.'],
  [2, 6.2, 1.3, -4.82, 0, 'static log', 'static. the loudest thing in this room is still quieter than how he feels about you.'],
  [2, -5.9, 1.3, -4.82, 0, 'under the mic', 'he whispered into this mic once, just to practice saying babyy. it came out wrong. he practiced more.'],
  [3, -4.5, 1.5, -4.82, 0, 'evidence tag', 'item: one (1) laugh. hers. cannot be stored in a box. he tried anyway.'],
  [3, 4.5, 1.5, -4.82, 0, 'photo caption', 'photo 4 is blurry because his hand shook. he blames the camera. it was not the camera.'],
  [4, -5.5, 1.2, -4.82, 0, 'a list', 'ways to say ily without saying it: 1. replying to gym pics. 2. sending food pics. 3. staying on the call. (she is better at all three.)'],
  [4, 5.5, 1.2, -4.82, 0, 'under R\'s chair', 'the chair squeaks. he fixed it. then he un-fixed it so he would have an excuse to look nervous.'],
  [5, 6, 1.3, -4.82, 0, 'by the phone', 'one contact is saved. it only says: my love. he will not say who. everyone knows.'],
  [5, -6, 1.3, -4.82, 0, 'bedside table', 'he could not talk that night so he typed. she waited. that is the whole story, and also the best part.'],
  [6, -4.5, 1.6, -4.82, 0, 'warning label', 'the lasers are fake. the heart is real. the stress was also real.'],
  [6, 4.5, 1.6, -4.82, 0, 'alarm panel', 'if you trip a beam, an alarm plays. it is a recording of him saying: oops.'],
  [7, -3, 1.3, -4.82, 0, 'roof notice', 'year two plan: more calls, more nights, same ruling: stoopid is false. still.'],
  [7, 6, 1.3, -4.82, 0, 'railing tag', 'one day this is a real roof and you are really on it with me. until then, the view is just a view.'],
  [2, -6, 1.3, -9.47, 0, 'FUTURE FILE 001', 'a couch. a blanket. a terrible movie. you steal the blanket. i let you. (i always let you.)'],
  [2, -4, 1.3, -9.47, 0, 'FUTURE FILE 002', 'a city we pick together. a tiny apartment. one plant we will definitely kill. we name it anyway.'],
  [2, -6.8, 1.3, -7.8, Math.PI / 2, 'FUTURE FILE 003', 'random games at 2am, in the same room, finally. you still win. i still blame the lag.'],
  [2, -6.8, 1.3, -6.2, Math.PI / 2, 'FUTURE FILE 004', 'a roof like the one upstairs and no purge countdown. nothing deleted, ever. that is the real ending, my love.'],
  [7, 3, 1.1, -4.82, 0, 'under the railing', 'you can see the whole city from here. i would still look at you.']
];
const LKS = [
  [0, -5.7, .3, 4.3], [0, -6.4, 2.15, -1], [1, -6.3, 2.1, 2.8], [1, 4.2, .15, 3.7], [2, -6.3, 1.5, 2], [2, 5.6, .15, 3.6],
  [3, 6.3, 1.45, -3.5], [3, .3, .12, 2.2], [4, -1.2, .12, -2.4], [4, 6.3, 1.8, 3], [5, -2.6, .12, -4.4], [5, 5, 1.12, -4.6], [6, 6, .12, -4.2], [7, -6.4, .95, 4.3]
];

/* ---------- renderer ---------- */
const canvas = $('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
if (!renderer) { $('nogl').hidden = false; $('start').hidden = true; throw new Error('no webgl'); }
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c0709);
scene.fog = new THREE.FogExp2(0x0c0709, 0.055);
const cam = new THREE.PerspectiveCamera(72, 1, 0.05, 90);
function resize() {
  const w = innerWidth, h = innerHeight, sc = Math.min(1, Math.max(0.35, 440 / h));
  renderer.setPixelRatio(1); renderer.setSize(Math.floor(w * sc), Math.floor(h * sc), false);
  cam.aspect = w / h; cam.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();
const amb = new THREE.AmbientLight(0x8a6070, 1.05); scene.add(amb);
const plights = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffffff, 28, 18, 1.4); scene.add(l); return l; });

let ac = null;
/* ---------- helpers ---------- */
const mats = {};
function mat(c) { return mats[c] || (mats[c] = new THREE.MeshLambertMaterial({ color: c, flatShading: true })); }
const emis = {};
function em(c) { return emis[c] || (emis[c] = new THREE.MeshBasicMaterial({ color: c })); }
const walls = [];
const GEO = new THREE.BoxGeometry(1, 1, 1);
function box(x, y, z, w, h, d, c, coll, emissive) {
  const m = new THREE.Mesh(GEO, emissive ? em(c) : mat(c));
  m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); scene.add(m);
  if (coll) walls.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, off: false });
  return m;
}
function texLabel(text, w, h, fg, bg, size) {
  const sc = w < 400 ? 2 : 1; w *= sc; h *= sc; size *= sc;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  let lines;
  for (;;) {
    g.font = 'bold ' + size + 'px Impact, "Arial Narrow Bold", sans-serif';
    const words = text.split(' '); lines = []; let cur = '';
    words.forEach((wd) => { const t = cur ? cur + ' ' + wd : wd; if (g.measureText(t).width > w - 24 && cur) { lines.push(cur); cur = wd; } else cur = t; });
    lines.push(cur);
    if ((lines.length * size * 1.15 <= h - 8 && lines.every((l) => g.measureText(l).width <= w - 20)) || size < 10) break; size -= 2;
  }
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * size * 1.15));
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; return t;
}
function sign(text, x, y, z, w, h, ry, fg, bg, size) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texLabel(text, 256, Math.round(256 * h / w), fg || '#f4ecec', bg || '#170d11', size || 30) }));
  m.position.set(x, y, z); m.rotation.y = ry || 0; scene.add(m); return m;
}
const anim = [];   // fn(t, dt)
const inter = [];  // {x,z,r,label,fn,on}

/* ---------- build rooms ---------- */
const doors = [];
const roomsB = [];
function wallZ(x, z0, z1, gap, color) { // wall along z at fixed x
  const segs = gap ? [[z0, -0.9], [0.9, z1]] : [[z0, z1]];
  segs.forEach(([a, b]) => box(x, 0, (a + b) / 2, 0.3, H, b - a, color, true));
  if (gap) box(x, 2.6, 0, 0.3, H - 2.6, 1.8, color, false);
}
function wallX(z, x0, x1, color) { box((x0 + x1) / 2, 0, z, x1 - x0, H, 0.3, color, true); }
function floorCeil(cx, x0, x1, z0, z1, fc, cc, ceil) {
  const f = box((x0 + x1) / 2, -0.2, (z0 + z1) / 2, x1 - x0, 0.2, z1 - z0, fc, false);
  if (ceil) box((x0 + x1) / 2, H, (z0 + z1) / 2, x1 - x0, 0.2, z1 - z0, cc, false);
}
const PAL = [
  [0x3a2b33, 0x1f161b, 0x2a1d24], [0x4a3a42, 0x2b2228, 0x34262d], [0x24303a, 0x161d24, 0x1c262f], [0x3a2e44, 0x1e1726, 0x261c30],
  [0x3a1c22, 0x1a0c10, 0x2a1217], [0x1c2338, 0x0f1220, 0x161b2e], [0x2a1519, 0x120808, 0x1f0e11], [0x1a1630, 0x15111f, 0x15111f]
];
for (let k = 0; k < 8; k++) {
  const cx = k * SP, [wc, fc, cc] = PAL[k], roof = k === 7;
  floorCeil(cx, cx - HW, cx + HW, -HD, HD, fc, cc, !roof);
  if (!roof) {
    if (k === 2) { wallX(-HD, cx - HW, cx - 5.5, wc); wallX(-HD, cx - 4.5, cx + HW, wc); box(cx - 5, 2.4, -HD, 1, H - 2.4, 0.3, wc, false); }
    else wallX(-HD, cx - HW, cx + HW, wc);
    wallX(HD, cx - HW, cx + HW, wc);
    wallZ(cx - HW, -HD, HD, k > 0, wc); wallZ(cx + HW, -HD, HD, k < 7, wc);
  } else {
    // railing
    [[-HD], [HD]].forEach(([z]) => { box(cx, 0, z, 14, 1, 0.12, 0x6a5a62, true); });
    box(cx + HW, 0, 0, 0.12, 1, 10, 0x6a5a62, true); wallZ(cx - HW, -HD, HD, true, wc);
  }
  // door in east wall
  if (k < 7) {
    const d = box(cx + HW, 0, 0, 0.3, 2.6, 1.8, 0xff2f6d, false);
    const aabb = { x0: cx + HW - 0.2, x1: cx + HW + 0.2, z0: -0.9, z1: 0.9, off: false };
    walls.push(aabb); doors.push({ mesh: d, aabb, open: 0, target: 0, k });
    box(cx + HW - 0.18, 1.5, -0.97, .06, .3, .06, 0xffd23f, false, true);
  }
  roomsB.push({ cx });
}
// corridors
for (let k = 0; k < 7; k++) {
  const x0 = k * SP + HW + 0.15, x1 = (k + 1) * SP - HW - 0.15, mid = (x0 + x1) / 2;
  floorCeil(0, x0, x1, -1.5, 1.5, 0x1d1217, 0x1a0f14, true);
  box(mid, 0, -1.5, x1 - x0, H, 0.3, 0x2f2229, true); box(mid, 0, 1.5, x1 - x0, H, 0.3, 0x2f2229, true);
  // corridor lights
  for (let i = 0; i < 3; i++) { const lx = x0 + (i + 0.5) * (x1 - x0) / 3; box(lx, H - 0.1, 0, 1.4, 0.06, 0.25, 0xffe6ee, false, true); }
  sign(ROOMS[k + 1].name + '  /  ' + ROOMS[k + 1].time, mid, 2.3, -1.34, 2.6, 0.55, 0, '#ffd23f', '#170d11', 26);
  box(mid - 2, 0, 1.2, 1.6, 0.45, 0.5, 0x4a3a42, true); // bench
  box(mid + 2.6, 0, -1.15, 0.5, 0.7, 0.5, 0x2b4a2f, true); box(mid + 2.6, 0.7, -1.15, 0.7, 0.6, 0.7, 0x3a6a3f, false);
}
// corridor vending machine with a note (between rooms 0 and 1)
{
  const mx = HW + 13 + 4.2; box(mx, 0, -1.1, 1.0, 2.1, 0.7, 0x7a1f3a, true); box(mx, 1.0, -0.74, 0.7, 1.0, 0.04, 0xffe6ee, false, true);
  inter.push({ x: mx, z: -0.2, r: 1.6, label: 'look at the vending machine', fn: () => note('vending machine', 'out of order. contents: one chocolate. reserved for her. do not touch. (the machine is also his friend. he talks to it.)') });
}

/* ---------- props per room (relative to cx) ---------- */
function P(k) {
  const cx = k * SP, b = (x, y, z, w, h, d, c, coll, e) => box(cx + x, y, z, w, h, d, c, coll, e);
  const lamp = (x, z, c) => b(x, H - 0.1, z, 1.6, 0.06, 0.3, c || 0xffe6ee, false, true);
  if (k === 0) {
    b(0, 0, -4, 3, .8, 1.2, 0x5a3b45, true); b(0, .8, -4.2, 1.1, .75, .12, 0x1a1a1f, false); const sc = b(0, .9, -4.12, .95, .58, .02, 0xff7a9c, false, true);
    anim.push((t) => { sc.material = em((Math.sin(t * 40) > .96) ? 0xffd6e2 : 0xff7a9c); });
    b(1.1, .8, -3.8, .5, .04, .6, 0xffd23f, false, true);           // folder
    inter.push({ x: cx + 1.1, z: -3, r: 1.6, label: 'open the folder with your name', fn: () => dossier() });
    b(-5, 0, 3, 2, .45, 1, 0x39424a, true); b(-5.7, .45, 3, .5, .15, .6, 0xe9e0e6, false); b(-4.2, .45, 3, .9, .12, .95, 0x5a2f3a, false);
    b(-6.45, 0, -1, .6, 2, 2, 0x2b1c22, true); b(-6.45, 1, -1, .6, .06, 2, 0x4a3a42, false);
    b(2.5, 0, 3.5, 1, .7, 1, 0x4a3a42, true);
    sign('EVERLAST RETENTION. we forget so you do not have to.', cx, 2.4, -4.82, 4, 0.9, 0, '#ff7a9c', '#170d11', 34);
    lamp(0, 0, 0xffe6ee); lamp(-4, 0);
    const tube = b(0, H - 0.1, 2, 2, 0.07, 0.3, 0xffffff, false, true);
    anim.push((t) => { const f = Math.sin(t * 7) * Math.sin(t * 13) > .85; tube.material = em(f ? 0x442b33 : 0xffe6ee); });
  } else if (k === 1) {
    for (let i = 0; i < 6; i++) { if (i === 2 || i === 3) continue; b(-6.3, 0, -4 + i * 1.5, .8, 2, 1.2, 0x4a4f58, true); b(-5.89, 1.2, -4 + i * 1.5, .02, .25, .5, 0xffd23f, false, true); }
    for (let i = 0; i < 3; i++) { b(-2.5 + i * 2.6, 0, 1.2, 1.2, 1.8, .8, 0x4a4f58, true); b(-2.5 + i * 2.6, 0, 3.4, 1.2, 1.8, .8, 0x4a4f58, true); }
    b(3, 0, -4, 4.5, 1.05, 1.1, 0x5a3b45, true); b(3, 1.05, -4.3, 1.1, .7, .12, 0x1a1a1f, false); b(3, 1.15, -4.23, .95, .5, .02, 0xffe6ee, false, true);
    sign('WINDOW 3', cx + 3, 2.4, -4.82, 2.2, .7, 0, '#ffd23f', '#170d11', 40);
    b(6.2, 0, -3.6, .8, 2.3, 1.5, 0x2a2f36, true); b(5.78, 1.3, -3.6, .03, .6, .7, 0xff2f6d, false, true);
    sign('CABINET 3', cx + 5.74, 2.55, -3.6, 1.4, .4, -Math.PI / 2, '#ff7a9c', '#170d11', 28);
    lamp(0, 0); lamp(-4, 3); lamp(4, -2);
  } else if (k === 2) {
    b(0, 0, -4.2, 6.2, 1, 1.2, 0x2a3640, true); b(0, 1, -4.5, 6.2, 1.2, .3, 0x1e2830, false);
    const blink = [];
    for (let i = 0; i < 14; i++) { const l = b(-2.8 + i * .43, 1.2 + (i % 3) * .3, -4.33, .2, .14, .03, [0x7cff9a, 0xff3a3a, 0xffd23f][i % 3], false, true); blink.push(l); }
    anim.push((t) => blink.forEach((l, i) => { l.visible = Math.sin(t * (2 + i * .7) + i) > -.2; }));
    b(0, 1, -4.0, 1.2, .08, .6, 0x1a1a1f, false); b(0, 1.08, -3.96, .8, .02, .3, 0x6ad6ff, false, true);
    b(5.5, 0, -3, .35, 3.4, .35, 0x7d8f9a, true); b(5.5, 2.4, -3, .06, .06, 2.2, 0x7d8f9a, false); b(5.5, 3.0, -3, .06, .06, 1.6, 0x7d8f9a, false);
    for (let i = 0; i < 4; i++) { if (i === 1 || i === 2) continue; b(-6.3, 0, -3 + i * 1.7, 1, 1.5 - i * .1, 1.2, 0x1c2229, true); }
    for (let i = 0; i < 6; i++) b(-2 + i * .9, .01, 1 + (i % 2) * .4, 3, .03, .08, 0x0f0f12, false);
    sign('ON AIR', cx, 2.5, -4.82, 1.8, .6, 0, '#ff3a3a', '#170d11', 40);
    lamp(0, 0, 0xd9f3ff); lamp(-4, 3, 0xd9f3ff);
  } else if (k === 3) {
    b(0, 0, 0, 5, .9, 2, 0x3a3340, true);
    for (let i = 0; i < 6; i++) { const ph = b(-2 + i * .8, .91, (i % 2 ? .3 : -.3), .55, .02, .7, 0xe9e0e6, false); ph.rotation.y = (i - 3) * .15; }
    b(2.2, .9, 0, .9, .06, .6, 0x1a1a1f, false); b(2.2, 1.0, -.2, .9, .6, .05, 0xd09bff, false, true);
    const wand = b(-1.4, .93, -.55, .08, .08, .7, 0xb36bff, false, true); anim.push((t) => { wand.scale.y = .08 + Math.sin(t * 3) * .005; });
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .9), new THREE.MeshBasicMaterial({ color: [0xe9e0e6, 0xd09bff, 0xffd6e2, 0xcfe6ff][i] })); f.position.set(cx - 6.8, 1.7, -3.6 + i * 2.4); f.rotation.y = Math.PI / 2; scene.add(f); }
    b(6.3, 0, -3.4, .8, 2.2, 3, 0x2a2430, true); for (let i = 0; i < 3; i++) b(6.1, .2 + i * .7, -3.4, .4, .4, 2.4, 0x5a4a66, false);
    b(-2.5, 0, 3.8, 1.5, .5, 1, 0x4a3a52, true);
    sign('EVIDENCE. do not touch. (he touched all of it.)', cx, 2.5, -4.82, 4, .8, 0, '#d09bff', '#170d11', 28);
    lamp(0, 0, 0xe9d6ff); lamp(-3, 3, 0xe9d6ff);
  } else if (k === 4) {
    // interrogation room
    b(0, 0, -0.2, 3.2, .85, 1.2, 0x3b3f46, true); b(0, .85, -.2, 3.3, .05, 1.3, 0x1f2328, false);
    const chair = (z, face) => { b(0, .42, z, .7, .07, .7, 0x2a2f35, false); [[-.3, -.3], [.3, -.3], [-.3, .3], [.3, .3]].forEach(([dx, dz]) => b(dx, 0, z + dz, .06, .42, .06, 0x15181c, false)); b(0, .5, z + face * .34, .7, .9, .06, 0x2a2f35, false); };
    chair(-1.45, -1); chair(1.25, 1); walls.push({ x0: cx - .4, x1: cx + .4, z0: .85, z1: 1.65, off: false });
    const R = new THREE.Group(); R.position.set(cx, 0, -1.45);
    const part = (x, y, z, w, h, d, c) => { const m = new THREE.Mesh(GEO, mat(c)); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); R.add(m); return m; };
    part(0, .5, 0, .7, .8, .4, 0xd8d0d6); part(0, 1.3, 0, .46, .46, .46, 0xe8b39b); part(0, 1.68, 0, .5, .12, .5, 0x1a1014);
    part(-.12, 1.45, .24, .07, .07, .03, 0x111111); part(.12, 1.45, .24, .07, .07, .03, 0x111111); part(0, 1.36, .24, .16, .03, .03, 0x7a2a2a);
    part(-.18, .42, .35, .22, .18, .6, 0x2a2f45); part(.18, .42, .35, .22, .18, .6, 0x2a2f45); part(-.18, 0, .62, .2, .45, .2, 0x2a2f45); part(.18, 0, .62, .2, .45, .2, 0x2a2f45);
    const armL = part(-.4, .72, .5, .14, .12, .95, 0xd8d0d6), armR = part(.4, .72, .5, .14, .12, .95, 0xd8d0d6);
    part(-.4, .66, .98, .18, .06, .12, 0x888f96); part(.4, .66, .98, .18, .06, .12, 0x888f96);
    scene.add(R); anim.push((t) => { R.rotation.z = Math.sin(t * 1.7) * .025; R.rotation.x = Math.sin(t * 2.9) * .012; armL.position.y = .78 + Math.abs(Math.sin(t * 6)) * .03 * (Math.sin(t * .5) > .3 ? 1 : 0); });
    b(-1.0, .9, -.1, .32, .1, .2, 0x15181c, false); const led = b(-1.0, 1.0, .0, .05, .03, .05, 0xff2222, false, true); anim.push((t) => { led.visible = Math.sin(t * 4) > -.3; });
    b(.3, .9, .15, .7, .03, .5, 0xd8c07a, false); b(.55, .93, .1, .5, .01, .3, 0xf1ead0, false);
    b(1.1, .9, -.4, .14, .16, .14, 0xe9e0e6, false); b(-.45, .9, .3, .14, .16, .14, 0xe9e0e6, false);
    b(1.1, 1.06, -.4, .025, .3, .025, 0x2e6b3a, false); b(1.1, 1.34, -.4, .12, .12, .12, 0xff2f4d, false);
    // one way mirror
    b(-6.78, .55, 0, .06, 1.8, 4.2, 0x0a1118, false); b(-6.73, .65, 0, .02, 1.6, 4.0, 0x16222d, false, true);
    b(-6.78, .5, 0, .1, .08, 4.4, 0x8a949c, false); b(-6.78, 2.35, 0, .1, .08, 4.4, 0x8a949c, false);
    sign('OBSERVATION', cx - 6.8, 2.7, 0, 1.6, .32, Math.PI / 2, '#8a949c', '#0a1118', 24);
    const rec = b(-6.7, 2.9, 2.3, .08, .08, .08, 0xff2222, false, true); anim.push((t) => { rec.visible = Math.sin(t * 2) > 0; });
    sign('INTERVIEW ROOM 2. all statements recorded.', cx + 4.4, 2.45, -4.82, 3, .6, 0, '#ff7a9c', '#170d11', 26);
    // evidence board
    for (let i = 0; i < 8; i++) { const ph = new THREE.Mesh(new THREE.PlaneGeometry(.7, .5), new THREE.MeshBasicMaterial({ color: 0xe9e0e6 })); ph.position.set(cx - 2.8 + (i % 4) * 1.9, 1.4 + ((i / 4) | 0) * .8, -4.8); ph.rotation.z = (i % 3 - 1) * .08; scene.add(ph); }
    for (let i = 0; i < 7; i++) b(-3 + i * 1, 1.6 - (i % 2) * .6, -4.78, 1.6, .02, .02, 0xff2f4d, false, true);
    b(6.3, 0, 2.7, .6, 2.6, 2.6, 0x2a1215, true);
    // hanging lamp, swinging, with shade and cone of light
    const L = new THREE.Group(); L.position.set(cx, H, -0.2); scene.add(L);
    const lm = (g, c, e) => new THREE.Mesh(g, e ? em(c) : mat(c));
    const rope = lm(new THREE.BoxGeometry(.03, 1.0, .03), 0x111111); rope.position.y = -.5; L.add(rope);
    const shade = lm(new THREE.CylinderGeometry(.14, .62, .34, 12, 1, true), 0x3a4a3a); shade.material = new THREE.MeshLambertMaterial({ color: 0x3a4a3a, side: THREE.DoubleSide }); shade.position.y = -1.15; L.add(shade);
    const bulb = lm(new THREE.BoxGeometry(.14, .14, .14), 0xfff2c8, true); bulb.position.y = -1.22; L.add(bulb);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.7, 1.9, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe9b8, transparent: true, opacity: .09, depthWrite: false, side: THREE.DoubleSide, fog: false })); cone.position.y = -2.1; L.add(cone);
    const sp = new THREE.SpotLight(0xfff0d0, 60, 10, .75, .55, 1.2); sp.position.set(0, -1.2, 0); const spt = new THREE.Object3D(); spt.position.set(0, -4, 0); L.add(spt); sp.target = spt; L.add(sp);
    anim.push((t) => { L.rotation.z = Math.sin(t * 1.25) * .07; L.rotation.x = Math.cos(t * .85) * .045; sp.intensity = 58 + Math.sin(t * 17) * 2 * (Math.sin(t * .4) > .8 ? 4 : 1); });
  } else if (k === 5) {
    b(0, 0, -3.6, 2.2, .5, 2.4, 0x2a3350, true); b(0, .5, -3.9, 2.2, .1, 1.7, 0x3a4570, false); b(0, .5, -2.9, 1.2, .18, .6, 0xdfe6ff, false);
    const ph = b(.2, .62, -3.7, .28, .04, .5, 0x9fbfff, false, true); anim.push((t) => { ph.material = em(Math.sin(t * 3) > 0 ? 0x9fbfff : 0xcfe0ff); });
    for (let i = 0; i < 6; i++) b(-3 + i * .6, 1.2, -4.96, .08, 1.4, .02, 0x7fa6ff, false, true);   // moonlight blinds
    b(-5.8, 0, 3.2, 1.2, .8, 1.2, 0x1e2644, true);
    b(5.3, 0, 3.2, 1, 1.6, 1, 0x1a2038, true);
    sign('call: 21:25 / 1 hr', cx + 3.5, 2.3, -4.82, 2.2, .5, 0, '#9fbfff', '#0f1220', 26);
  } else if (k === 6) {
    for (let i = 0; i < 6; i++) { const lz = -4 + i * 1.6, l = b(0, .4 + (i % 3) * .8, lz, 13.4, .05, .05, 0xff3a3a, false, true); anim.push((t) => { l.visible = Math.sin(t * 6 + i * 2) > -.7; }); }
    for (let i = 0; i < 5; i++) { const lx = -5.5 + i * 2.7; b(lx, 0, 0, .05, .05, 9.4, 0xff3a3a, false, true).position.y = 1.9 - (i % 2) * 1.2; }
    b(0, 0, 0, 1.4, 1, 1.4, 0x2a1519, true); const hr = b(0, 1.25, 0, .4, .4, .4, 0xff2f6d, false, true); anim.push((t) => { hr.rotation.y = t; hr.rotation.x = Math.sin(t) * .3; hr.position.y = 1.25 + .2 + Math.sin(t * 2) * .08; });
    [[-4, -3], [4, -3], [-4, 3], [4, 3]].forEach(([x, z], i) => { const m = b(x, 0, z, .12, 2, 1, 0xdfe6ff, true); anim.push((t) => { m.rotation.y = Math.sin(t * .7 + i) * 1.2; }); });
    sign('LASER LOCK', cx, 2.6, -4.82, 3, .7, 0, '#ff3a3a', '#170d11', 40);
  } else if (k === 7) {
    b(0, 0, -3.2, 2.2, 3, .5, 0x3a1a3a, true); b(0, 0, -2.9, 1.5, 2.4, .1, 0xffd23f, false, true);
    sign('THE TOP FLOOR DOOR', cx, 3.2, -2.9, 2.8, .5, 0, '#ffd23f', '#170d11', 30);
    b(5, 0, 3, 2.4, 2, 2.4, 0x3a3a4a, true); b(-4.5, 0, 3.4, 1.6, 1, 1.6, 0x4a4a5a, true);
    // big soldier statue
    const S = new THREE.Group(); S.position.set(cx - 4, 0, -2.5); scene.add(S);
    const sp = (x, y, z, w, h, d, c, e) => { const m = new THREE.Mesh(GEO, e ? em(c) : mat(c)); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); S.add(m); };
    sp(0, 0, 0, 1.3, 1.1, 1.3, 0x5c6b34); sp(0, 1.1, 0, 1, .4, 1, 0x3d4724); sp(0, 1.5, 0, .9, .8, .9, 0xe8b39b); sp(0, 2.15, 0, 1.1, .35, 1.1, 0x6b7d3b); sp(-.3, 1.7, .5, .45, .45, .5, 0x1b1b1f); sp(.3, 1.7, .5, .45, .45, .5, 0x1b1b1f);
    sp(-.3, 1.8, .78, .2, .2, .05, 0xff2f6d, true); sp(.3, 1.8, .78, .2, .2, .05, 0xff2f6d, true); S.rotation.y = Math.PI / 4;
    box(cx - 4, 0, -2.5, 1.5, 2.6, 1.5, 0, true).visible = false;
    sign('THE LOOKOUT', cx - 4, 0.1, -1.72, 1.6, .3, 0, '#ff7a9c', '#170d11', 28);
  }
}
for (let k = 0; k < 8; k++) P(k);
// stars + city
{
  const n = 500, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 30; pos[i * 3] = 7 * SP + Math.cos(a) * r; pos[i * 3 + 1] = 6 + Math.random() * 40; pos[i * 3 + 2] = Math.sin(a) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, fog: false })));
  for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, r = 22 + Math.random() * 18, h = 2 + Math.random() * 9; box(7 * SP + Math.cos(a) * r, -6, Math.sin(a) * r, 2 + Math.random() * 3, h + 6, 2 + Math.random() * 3, 0x1a1428, false); if (Math.random() > .4) box(7 * SP + Math.cos(a) * r, h - 1, Math.sin(a) * r + 1.2, .3, .3, .05, 0xffd23f, false, true); }
}


/* ---------- romantic decor ---------- */
const haloPts = [], haloCols = [];
function halo(x, y, z, c) { haloPts.push(x, y, z); const k = new THREE.Color(c); haloCols.push(k.r, k.g, k.b); }
const bulbs = []; // {x,y,z,c}
function strand(x0, z0, x1, z1, y, n, sag, c1, c2) {
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, yy = y - Math.sin(Math.PI * u) * sag; bulbs.push([x, yy, z, i % 2 ? c1 : c2]); halo(x, yy, z, i % 2 ? c1 : c2); }
  box((x0 + x1) / 2, y - sag * .5, (z0 + z1) / 2, Math.max(.02, Math.abs(x1 - x0)), .015, Math.max(.02, Math.abs(z1 - z0)), 0x2a1a20, false).visible = false;
}
function candle(x, y, z) {
  box(x, y, z, .08, .2, .08, 0xf4ead2, false); const f = box(x, y + .2, z, .045, .08, .045, 0xffc65a, false, true); halo(x, y + .27, z, 0xffb35a);
  const ph = Math.random() * 6; anim.push((t) => { f.scale.y = .08 * (1 + Math.sin(t * 11 + ph) * .35); f.position.x = x + Math.sin(t * 7 + ph) * .006; });
}
function vase(x, y, z) {
  box(x, y, z, .16, .2, .16, 0xcfd8e6, false); box(x, y + .2, z, .02, .25, .02, 0x2e6b3a, false);
  [[0, .5, 0], [-.07, .42, .03], [.07, .44, -.03], [.03, .38, .07]].forEach(([dx, dy, dz], i) => box(x + dx, y + dy, z + dz, .11, .11, .11, [0xff2f4d, 0xff7a9c, 0xc4143f, 0xff9fbd][i % 4], false));
}
function rug(x, z, w, d, c) { box(x, 0, z, w, .02, d, c, false); box(x, .01, z, w - .35, .02, d - .35, 0x1a0a12, false); box(x, .02, z, w - .7, .02, d - .7, c, false); }
function frameArt(x, y, z, ry, w, h, txt) {
  const g = box(x, y - h / 2, z, w + .12, h + .12, .05, 0xc9a24a, false); g.rotation.y = ry; g.position.set(x, y, z);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texLabel(txt, 128, Math.round(128 * h / w), '#ffd6e2', '#3a1a2a', 30) }));
  m.position.set(x + Math.sin(ry) * .04, y, z + Math.cos(ry) * .04); m.rotation.y = ry; scene.add(m);
}
function petals(x0, x1, z0, z1, n) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(.13, .01, .08), new THREE.MeshLambertMaterial({ color: 0xffffff }), n), d = new THREE.Object3D(), cols = [0xff2f4d, 0xc4143f, 0xff7a9c, 0xff9fbd];
  for (let i = 0; i < n; i++) { d.position.set(x0 + Math.random() * (x1 - x0), .015, z0 + Math.random() * (z1 - z0)); d.rotation.set(0, Math.random() * 6.28, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, new THREE.Color(cols[i % 4])); }
  scene.add(im);
}
function windowAt(x, y, z, ry) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 160; const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, '#0a0f2a'); gr.addColorStop(1, '#2a1a3a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 160);
  g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * 128, Math.random() * 120, 1.5, 1.5); g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(92, 38, 13, 0, 7); g.fill(); g.fillStyle = '#0a0f2a'; g.beginPath(); g.arc(98, 34, 12, 0, 7); g.fill();
  g.fillStyle = '#120a1c'; for (let i = 0; i < 9; i++) g.fillRect(i * 15, 125 - (i * 37 % 30), 12, 60);
  g.fillStyle = '#ffd23f'; for (let i = 0; i < 12; i++) g.fillRect((i * 29) % 128, 135 + (i * 7) % 20, 2, 2);
  const t = new THREE.CanvasTexture(c); t.magFilter = THREE.NearestFilter;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m);
  const fr = box(x, y, z, 1.8, 2.2, .04, 0x6a5a62, false); fr.position.set(x - Math.sin(ry) * .03, y, z - Math.cos(ry) * .03); fr.rotation.y = ry;
  [-1, 1].forEach((sd) => { const cu = box(x, y, z, .5, 2.7, .12, 0x7a1f3a, false); cu.position.set(x + Math.cos(ry) * sd * 1.05 + Math.sin(ry) * .05, y, z - Math.sin(ry) * sd * 1.05 + Math.cos(ry) * .05); cu.rotation.y = ry; });
}
const heartShape = new THREE.Shape(); heartShape.moveTo(.25, .25); heartShape.bezierCurveTo(.25, .25, .2, 0, 0, 0); heartShape.bezierCurveTo(-.3, 0, -.3, .35, -.3, .35); heartShape.bezierCurveTo(-.3, .55, -.1, .77, .25, .95); heartShape.bezierCurveTo(.6, .77, .8, .55, .8, .35); heartShape.bezierCurveTo(.8, .35, .8, 0, .5, 0); heartShape.bezierCurveTo(.35, 0, .25, .25, .25, .25);
const heartGeo = new THREE.ExtrudeGeometry(heartShape, { depth: .15, bevelEnabled: false }); heartGeo.translate(-.25, -.45, -.07); heartGeo.scale(.22, .22, .22);
const hearts = [];
function floatHearts(k, n, x0, x1, z0, z1, c) {
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(heartGeo, em(c || [0xff2f6d, 0xff7a9c, 0xffb3c9][i % 3])); const bx = k * SP + x0 + Math.random() * (x1 - x0), bz = z0 + Math.random() * (z1 - z0), ph = Math.random() * 20; m.position.set(bx, 1, bz); scene.add(m); hearts.push({ m, bx, bz, ph }); }
}
anim.push((t) => hearts.forEach((h) => { const u = ((t * .12 + h.ph) % 1); h.m.position.set(h.bx + Math.sin(t * .8 + h.ph) * .3, .5 + u * 2.6, h.bz + Math.cos(t * .6 + h.ph) * .2); h.m.rotation.y = t * .9 + h.ph; h.m.scale.setScalar(Math.sin(u * Math.PI) * .9 + .05); }));
// per room
{
  const W = 0xffd6a0, P = 0xff7a9c, Y = 0xffd23f, C = 0x9fe8ff;
  const R = (k) => k * SP;
  // 0 night desk
  candle(R(0) - 6.45, 2.0, -1.7); candle(R(0) - 6.45, 2.0, -.3); vase(R(0) - 1.25, .8, -3.6); rug(R(0), 2.4, 4, 2.4, 0x6a2438); strand(R(0) - 6.5, -4.7, R(0) + 6.5, -4.7, 3.1, 14, .3, W, P);
  strand(R(0) - 6.5, 4.7, R(0) + 6.5, 4.7, 3.1, 14, .3, P, W); petals(R(0) - 5, R(0) + 5, -1.8, 2, 40); frameArt(R(0) + 3.5, 1.9, 4.82, Math.PI, .8, 1.0, 'us'); frameArt(R(0) - 3, 1.9, 4.82, Math.PI, .8, 1.0, '08.12'); floatHearts(0, 4, -5, 5, -3, 3);
  // 1 records
  candle(R(1) + 1.3, 1.05, -3.8); candle(R(1) + 4.8, 1.05, -3.8); vase(R(1) + 5.1, 1.05, -3.3); rug(R(1) + 1, -1.6, 5, 1.8, 0x7a3447); strand(R(1) - 6.5, -4.7, R(1) + 6.5, -4.7, 3.1, 14, .3, W, P); strand(R(1) - 6.5, 4.7, R(1) + 6.5, 4.7, 3.1, 14, .3, P, W);
  petals(R(1) - 4, R(1) + 5, -3, 1, 40); frameArt(R(1) + 5, 1.9, 4.82, Math.PI, .8, 1.0, 'ily'); frameArt(R(1) - 4, 1.9, 4.82, Math.PI, .8, 1.0, 'mine'); floatHearts(1, 4, -4, 5, -3, 3);
  // 2 radio
  candle(R(2) - 2.9, 1.0, -4.0); candle(R(2) + 2.9, 1.0, -4.0); rug(R(2), .8, 4, 2.4, 0x2a4a5a); strand(R(2) - 6.5, 4.7, R(2) + 6.5, 4.7, 3.1, 14, .3, C, P); strand(R(2) - 6.5, -4.7, R(2) + 6.5, -4.7, 3.1, 14, .3, P, C);
  petals(R(2) - 4, R(2) + 5, -2, 3, 40); frameArt(R(2) + 3.5, 1.9, 4.82, Math.PI, .8, 1.0, 'tune in'); floatHearts(2, 4, -5, 5, -3, 3, 0x8fe0ff); windowAt(R(2) + 6.8 - .02, 1.9, 2.5, -Math.PI / 2);
  // 3 evidence
  candle(R(3) - 2.35, .9, .5); candle(R(3) - 2.35, .9, -.5); vase(R(3) + 2.1, .9, .6); strand(R(3) - 6.5, -4.7, R(3) + 6.5, -4.7, 3.1, 14, .3, 0xd09bff, P); strand(R(3) - 6.5, 4.7, R(3) + 6.5, 4.7, 3.1, 14, .3, P, 0xd09bff);
  petals(R(3) - 3, R(3) + 3, -1.8, 1.8, 40); frameArt(R(3) + 3, 1.9, 4.82, Math.PI, .8, 1.0, 'proof'); frameArt(R(3) - 3, 1.9, 4.82, Math.PI, .8, 1.0, 'of us'); floatHearts(3, 4, -5, 5, -3, 3, 0xd09bff);
  // 4 interrogation: only a little warmth
  candle(R(4) + 5.2, .0, 3.6); candle(R(4) + 5.4, .0, 3.9); petals(R(4) - .8, R(4) + .8, .9, 1.7, 8);
  // 5 late call
  candle(R(5) - 5.8, .8, 3.2); candle(R(5) + 5.3, 1.6, 3.2); candle(R(5) + 1.5, .5, -3.1); rug(R(5), 0, 4.5, 2.4, 0x2a3a6a); strand(R(5) - 6.5, -4.7, R(5) + 6.5, -4.7, 3.1, 14, .3, 0x9fbfff, P); strand(R(5) - 6.5, 4.7, R(5) + 6.5, 4.7, 3.1, 14, .3, P, 0x9fbfff);
  petals(R(5) - 2.5, R(5) + 2.5, -3.2, -1.0, 60); petals(R(5) - 4, R(5) + 4, -1, 3, 30); frameArt(R(5) - 3, 1.9, 4.82, Math.PI, .8, 1.0, 'goodnight'); floatHearts(5, 5, -4, 4, -3, 3, 0x9fbfff);
  // 6 vault
  candle(R(6) - .55, 1.0, .55); candle(R(6) + .55, 1.0, .55); candle(R(6) - .55, 1.0, -.55); candle(R(6) + .55, 1.0, -.55); petals(R(6) - 1.5, R(6) + 1.5, -1.5, 1.5, 50); strand(R(6) - 6.5, -4.7, R(6) + 6.5, -4.7, 3.1, 14, .3, 0xff3a3a, P); floatHearts(6, 6, -3, 3, -3, 3, 0xff2f6d);
  // 7 roof picnic
  rug(R(7) + 1, 2.4, 4, 2.4, 0xa82a4a); candle(R(7) - .6, .05, 2.4); candle(R(7) + 1.8, .05, 2.2); candle(R(7) + 3.0, .05, 3.1); vase(R(7) + 1, .05, 2.6); petals(R(7) - 1.5, R(7) + 4, 1, 4, 70);
  [[-5.8, -4.6], [5.8, -4.6], [-5.8, 4.6], [5.8, 4.6], [0, -4.6], [0, 4.6]].forEach(([x, z]) => box(R(7) + x, 0, z, .08, 3.3, .08, 0x2a1a20, false));
  strand(R(7) - 5.8, -4.6, R(7) + 5.8, 4.6, 3.3, 22, .5, W, P); strand(R(7) - 5.8, 4.6, R(7) + 5.8, -4.6, 3.3, 22, .5, P, Y); strand(R(7) - 5.8, -4.6, R(7) + 5.8, -4.6, 3.3, 16, .4, Y, W); strand(R(7) - 5.8, 4.6, R(7) + 5.8, 4.6, 3.3, 16, .4, W, Y); floatHearts(7, 8, -6, 6, -4, 4);
  // corridors
  const ph = ['us', 'always', 'mine', 'yours', 'forever', 'ily', 'home'];
  for (let k = 0; k < 7; k++) {
    const x0 = k * SP + HW + .3, x1 = (k + 1) * SP - HW - .3; strand(x0, -1.0, x1, -1.0, 3.2, 10, .2, W, P); strand(x0, 1.0, x1, 1.0, 3.2, 10, .2, P, W);
    petals(x0, x1, -1.2, 1.2, 34); frameArt((x0 + x1) / 2 + 3, 1.7, 1.34, Math.PI, .6, .8, ph[k]); candle((x0 + x1) / 2 - 2, .45, 1.2); candle((x0 + x1) / 2 - 1.8, .45, 1.2);
  }
}
{
  const n = bulbs.length, im = new THREE.InstancedMesh(GEO, new THREE.MeshBasicMaterial({ color: 0xffffff }), n), d = new THREE.Object3D();
  bulbs.forEach((b, i) => { d.position.set(b[0], b[1], b[2]); d.scale.set(.08, .08, .08); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, new THREE.Color(b[3])); }); scene.add(im);
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(haloPts, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(haloCols, 3));
  const hm = new THREE.PointsMaterial({ size: .55, map: new THREE.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: .8 });
  scene.add(new THREE.Points(geo, hm)); anim.push((t) => { hm.opacity = .65 + Math.sin(t * 2.3) * .15; });
}

/* ---------- secret room (north of the radio room) ---------- */
let crate = null, crateAabb = null;
{
  const cx = 2 * SP, wc = 0x3a2a3a;
  floorCeil(cx, cx - 7, cx - 3, -9.7, -5, 0x2a1822, 0x1a0f16, true);
  box(cx - 5, 0, -9.7, 4.3, H, .3, wc, true); box(cx - 7.15, 0, -7.35, .3, H, 4.7, wc, true); box(cx - 2.85, 0, -7.35, .3, H, 4.7, wc, true);
  crate = box(cx - 5, 0, -4.85, 1.0, 2.4, .5, 0x5a3b25, true); crateAabb = walls[walls.length - 1];
  box(cx - 5, 0, -8.5, 2.4, .5, 1.2, 0x7a3b55, true); box(cx - 5, .5, -8.7, 2.4, .5, .5, 0xffd6e2, false);
  for (let i = 0; i < 9; i++) box(cx - 7 + .7 + i * .45, 2.8 - Math.sin(i) * .1, -9.6, .12, .12, .05, [0xff7a9c, 0xffd23f, 0x9fe8ff][i % 3], false, true);
  sign('YEAR TWO (draft)', cx - 5, 2.5, -9.54, 2.8, .5, 0, '#ffd23f', '#170d11', 18);
  box(cx - 5, H - .1, -7.5, 1.4, .06, .3, 0xffd6e2, false, true);
  const l4 = new THREE.PointLight(0xffb3c9, 14, 9, 1.4); l4.position.set(cx - 5, 2.8, -7.5); scene.add(l4);
}

/* ---------- notes + lookouts ---------- */
const lkMeshes = [];
function getLk() { return (AR.load('lk') || '').split(',').filter(Boolean).map(Number); }
function setLkHud() { $('blk').textContent = 'lookouts ' + getLk().length + '/' + LKS.length; }
NOTES.forEach(([k, x, y, z, ry, ttl, txt]) => {
  const cx = k * SP, m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshBasicMaterial({ color: 0xffd23f }));
  m.position.set(cx + x, y, z); m.rotation.y = ry; scene.add(m); anim.push((t) => { m.scale.setScalar(1 + Math.sin(t * 3 + x) * .05); });
  const px = cx + x + (ry === Math.PI / 2 ? 1 : ry === -Math.PI / 2 ? -1 : 0), pz = z + (ry === 0 ? 1 : 0);
  inter.push({ x: cx + x - (ry === Math.PI / 2 ? -0.8 : ry === -Math.PI / 2 ? 0.8 : 0), z: z + (ry === 0 ? .8 : 0), r: 1.7, label: 'read the note', fn: () => note(ttl, txt) });
});
LKS.forEach(([k, x, y, z], i) => {
  const g = new THREE.Group(); g.position.set(k * SP + x, y, z); scene.add(g);
  const s = (px, py, pz, w, h, d, c, e) => { const m = new THREE.Mesh(GEO, e ? em(c) : mat(c)); m.scale.set(w, h, d); m.position.set(px, py + h / 2, pz); g.add(m); };
  s(0, 0, 0, .14, .14, .1, 0x5c6b34); s(0, .14, 0, .1, .1, .1, 0xe8b39b); s(0, .24, 0, .12, .05, .12, 0x6b7d3b); s(-.03, .17, .06, .04, .04, .03, 0xff2f6d, true); s(.03, .17, .06, .04, .04, .03, 0xff2f6d, true);
  g.scale.setScalar(1.6); g.userData = { i, k };
  lkMeshes.push(g);
  anim.push((t) => { if (g.visible) { g.rotation.y = Math.sin(t * 1.5 + i) * .6; } });
  inter.push({ x: k * SP + x, z, r: 1.4, label: 'a tiny lookout. take him', lk: i, fn: () => { const a = getLk(); if (a.indexOf(i) < 0) { a.push(i); AR.save('lk', a.join(',')); } g.visible = false; setLkHud(); toast('lookout ' + getLk().length + ' of ' + LKS.length + '. he is with you now. (he is also watching.)'); } });
});
function syncLk() { const a = getLk(); lkMeshes.forEach((g) => { g.visible = a.indexOf(g.userData.i) < 0; }); setLkHud(); }


/* ---------- easter eggs ---------- */
const EG_TOTAL = 11;
function getEg() { return (AR.load('eg') || '').split(',').filter(Boolean); }
function egFound(id) { const a = getEg(); if (a.indexOf(id) < 0) { a.push(id); AR.save('eg', a.join(',')); return true; } return false; }
function beep(seq) {
  if (!ac) return; let t = ac.currentTime + .05;
  seq.forEach((d) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 660; g.gain.value = .06; o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d + .08; });
}
function egg(id, k, x, y, z, r, label, title, text, extra) {
  const m = box(k * SP + x, y, z, .16, .16, .16, 0xff9fbd, false, true); anim.push((t) => { m.material = em(Math.sin(t * 2.2 + x) > .55 ? 0xffd6e2 : 0x8a4a5e); });
  inter.push({ x: k * SP + x, z: z + (z < -4 ? .8 : 0), r, label, egg: id, fn: () => {
    if (extra) extra(); const isNew = egFound(id); note(title, text);
    if (isNew) setTimeout(() => toast('secret ' + getEg().length + ' of ' + EG_TOTAL + '. nobody told you about that one.'), 400);
  } });
}
egg('btn', 0, 6.6, 1.2, -3.4, 1.7, 'a red button. it says do not press.', 'DO NOT PRESS', 'you pressed it. nothing happened. somewhere a printer printed one line: she pressed it. of course she did.');
egg('drawer', 1, -5.4, .9, 0.6, 1.8, 'pull the drawer', 'cabinet drawer', 'inside: 365 paper hearts, folded very badly. one for every day. he is not good at origami and he refused to stop.');
egg('spk', 2, -5.6, 1.5, -3, 1.9, 'tap the speaker', 'the speaker beeps', 'three little beeps in morse: dot dot, dot dash dot dot, dash dot dash dash. i. l. y. (he checked it twice.)', () => beep([.1, .1, .1, .3, .1, .1, .1, .3, .1, .3, .1, .3]));
egg('uv', 3, -1.4, 1.0, -1.6, 1.8, 'shine the UV wand', 'under UV', 'the whole table lights up with tiny writing, over and over: still yours. still here. still obsessed.');
egg('plant', 4, 2.3, .1, 1.0, 1.7, 'look under the table', 'taped under the table', 'a crumpled speech: hi. you look nice. i missed you. (he practiced it on a plant. the plant said nothing. good audience.)');
egg('blind', 5, -3, 1.6, -4.2, 1.9, 'peek through the blinds', 'the blinds', 'the moon again. below it, a tiny sign in the dark: wave. so you wave. nobody is there. you feel better anyway.');
egg('mirror', 6, 4.5, 1.0, 2.2, 1.8, 'look in the dusty mirror', 'the mirror', 'it is just a mirror. you are in it. he built a lethal laser maze, and still wanted you to see yourself, because you are the prettiest hazard in the building.');
egg('salute', 7, -4, 2.5, -0.9, 2.2, 'salute the statue', 'the statue', 'he salutes back. you did not see it move. the lookout on the statue is going to claim it did not.');
egg('plantc', 2, 13 + 2.6, 0, 0.8, 1.7, 'talk to the plant', 'the plant', 'it is a very real plant. he waters it. he talks to it about you. it is thriving. it has never been told to calm down.');
egg('clk', 4, 13, 2.0, -1.2, 2, 'look at the wall clock', 'the wall clock', 'it runs three minutes fast so he is never late to you. (it has never worked. he is still never late.)');
// crate -> secret room
inter.push({ x: 2 * SP - 5, z: -3.9, r: 1.9, label: 'push the crates aside', crate: 1, fn: () => {
  if (crate.visible) { crate.visible = false; crateAabb.off = true; toast('the crates slide. there was a room behind them the whole time.'); }
} });
// typed codes (desktop)
const CODES = { stoopid: 'ruling: false. (still.)', vader: 'vader_117 has entered the building. he is, tragically, on time.', aishu: 'a. i. s. h. u. he types it 300 times a day. it never gets old.' };
let typed = '';
addEventListener('keydown', (e) => {
  if (!S.started || S.ov || e.key.length !== 1) return; typed = (typed + e.key.toLowerCase()).slice(-12);
  for (const c in CODES) if (typed.endsWith(c)) { typed = ''; toast(CODES[c]); }
});
function checkSecretEntry() { if (S.room === 2 && S.z < -5.6 && egFound('secret')) setTimeout(() => toast('secret ' + getEg().length + ' of ' + EG_TOTAL + '. the future files room. read them all.'), 300); }

/* ---------- terminals ---------- */
let curRoomOpen = -1;
function termFn(k) { return () => { if (k > 0 && AR.load(PKS[k - 1]) !== '1' && false) return; openPuzzle(k); }; }
for (let k = 0; k < 8; k++) inter.push({ x: k * SP + TERM[k][0], z: TERM[k][1], r: 1.9, label: TLAB[k], fn: termFn(k), term: k });
doors.forEach((d) => inter.push({ x: d.k * SP + HW - 1.1, z: 0, r: 1.6, label: 'door', door: d, fn: () => { if (!d.target) toast('the door is sealed. finish this room first.'); } }));

/* ---------- state ---------- */
const S = { focus: null, blend: 0, x: -4, z: 0, yaw: -Math.PI / 2, pitch: 0, started: false, room: -1, paused: true, ov: null, fwd: 0, str: 0, bob: 0, intro: 0 };
S.yaw = -Math.PI / 2;  // looking toward +x
function solved(i) { return AR.load(PKS[i]) === '1'; }
function syncDoors(instant) { doors.forEach((d) => { if (solved(d.k)) { d.target = 1; if (instant) d.open = 1; } }); }
function keysCount() { return ['p1', 'p2', 'p3', 'p4', 'p5', 'p7'].filter((k) => AR.load(k) === '1').length; }
function hudUpdate() {
  $('bkeys').textContent = 'keys ' + keysCount() + '/6';
  const h = Math.max(3, 15 - (parseInt(AR.load('hints'), 10) || 0)); $('rec').textContent = 'records ' + h + '/15';
}

/* ---------- ui ---------- */
let toastT = 0;
function toast(msg) { $('tt').textContent = msg; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 5200); }
function note(k, t) { $('nk').textContent = k; $('nt').textContent = t; $('note').hidden = false; S.paused = true; }
$('nx').onclick = () => { $('note').hidden = true; if (!S.ov) S.paused = false; };
function dossier() {
  const html = '<table><tr><td>subject</td><td>A</td></tr><tr><td>known as</td><td>honey / babyy / my love / aishu</td></tr><tr><td>self reported intelligence</td><td>"stoopid"</td></tr><tr><td>ruling</td><td style="color:#c4143f">false</td></tr><tr><td>last seen</td><td>smiling at a phone</td></tr><tr><td>other roles</td><td style="color:#c4143f">[sealed]</td></tr></table>';
  $('nk').textContent = 'your file'; $('nt').innerHTML = html; $('note').hidden = false; S.paused = true;
}
const FOC = [[[0, 1.5, -2.3], [0, 1.3, -4.1]], [[3, 1.6, -2.4], [3, 1.4, -4.2]], [[0, 1.75, -2.0], [0, 1.1, -4.0]], [[3.6, 1.55, 0.2], [2.2, 1.2, -0.2]], [[0, 1.42, 1.3], [0, 1.15, -1.4]], [[.2, 1.5, -2.2], [.2, .6, -3.7]], [[0, 1.75, 2.4], [0, 1.3, 0]], [[0, 1.6, -.6], [0, 1.5, -2.9]]];
function openPuzzle(k) {
  AR.save('intro', '1');
  const f = FOC[k]; S.focus = { p: [k * SP + f[0][0], f[0][1], f[0][2]], l: [k * SP + f[1][0], f[1][1], f[1][2]] }; S.blend = 1.6; if (k === 4 && innerWidth / innerHeight > 1.3) S.focus.l[0] += 1.25;
  $('ov').classList.toggle('wit', k === 4); document.body.classList.add('ovo');
  S.ov = { k, pk: PKS[k] }; S.paused = true; $('ovt').textContent = ROOMS[k].name; $('ov').hidden = false;
  $('frame').src = URLS[k] + (URLS[k].indexOf('?') > -1 ? '&' : '?') + 'e=1';
  if (document.pointerLockElement) document.exitPointerLock();
}
function openKeep(url, title) { $('ov').classList.remove('wit'); document.body.classList.add('ovo'); S.ov = { k: -1, pk: null }; S.paused = true; $('ovt').textContent = title; $('ov').hidden = false; $('frame').src = url + '?e=1'; if (document.pointerLockElement) document.exitPointerLock(); }
function closeOv() {
  const kk = S.ov ? S.ov.k : -1;
  ovxReset();
  $('ov').hidden = true; $('ov').classList.remove('wit'); document.body.classList.remove('ovo'); S.focus = null; S.blend = 1.2; $('frame').src = 'about:blank'; S.ov = null; S.paused = false; try { document.activeElement && document.activeElement.blur(); window.focus(); } catch (e) {} syncDoors(false); hudUpdate(); finaleCheck();
  if (kk >= 0 && kk < 7 && solved(kk)) toast('click. the door to the east opens.');
}
$('ovx').onclick = closeOv;
const ovxReset = () => { $('ovx').textContent = 'close'; $('ovx').style.background = ''; $('ovx').style.color = ''; };
addEventListener('message', (e) => { if (e.data && e.data.ar === 'next' && S.ov) closeOv(); });
setInterval(() => {
  if (!S.ov || S.ov.k < 0) return; const k = S.ov.k;
  if (solved(k) && !S.ov.done) { S.ov.done = true; syncDoors(false); hudUpdate(); if (k < 7) { $('ovx').textContent = 'leave the terminal'; $('ovx').style.background = '#ffd23f'; $('ovx').style.color = '#1a0f00'; } }
  hudUpdate();
}, 500);
$('bkeys').onclick = () => openKeep('keepsakes/', 'keys and keepsakes');
$('bkeep').onclick = () => openKeep('keepsakes/', 'keepsakes');
$('blk').onclick = () => { const n = getLk().length; note('lookouts and secrets', n + ' of ' + LKS.length + ' lookouts found. ' + getEg().length + ' of ' + EG_TOTAL + ' secrets found. both kinds are hiding in every room. one of the walls is lying.'); };
function showCard(k) {
  const r = ROOMS[k]; $('cn').textContent = k === 7 ? 'FINAL CHAPTER' : 'CHAPTER ' + (k + 1); $('ct').textContent = r.name; $('cm').textContent = r.loc + '. ' + r.time + '.';
  const c = $('card'); c.hidden = false; c.classList.remove('out'); S.paused = true;
  const go = () => { c.classList.add('out'); setTimeout(() => { c.hidden = true; if (!S.ov && $('note').hidden) S.paused = false; toast(r.radio); }, 650); c.onclick = null; };
  c.onclick = go; setTimeout(() => { if (!c.hidden && !c.classList.contains('out')) go(); }, 2600);
}
function enterRoom(k) {
  S.room = k; const r = ROOMS[k]; $('ot').textContent = r.obj; $('clk').textContent = r.time + ' / dec 8';
  const left = r.mins; $('prg').textContent = 'purge in ' + Math.floor(left / 60) + 'h ' + String(left % 60).padStart(2, '0') + 'm';
  if (!sessionStorage.getItem('w.card.' + k)) { sessionStorage.setItem('w.card.' + k, '1'); showCard(k); }
}

/* ---------- finale ---------- */
const fw = [];
let fwOn = false;
function startFireworks() {
  if (fwOn) return; fwOn = true;
  const cx = 7 * SP;
  setInterval(() => {
    const n = 90, pos = new Float32Array(n * 3), vel = [], col = new THREE.Color().setHSL(Math.random(), 1, .65);
    const ox = cx + (Math.random() - .5) * 14, oy = 12 + Math.random() * 6, oz = -8 - Math.random() * 14;
    for (let i = 0; i < n; i++) { pos[i * 3] = ox; pos[i * 3 + 1] = oy; pos[i * 3 + 2] = oz; const a = Math.random() * 6.28, b = Math.random() * 3.14, s = 2 + Math.random() * 3; vel.push([Math.cos(a) * Math.sin(b) * s, Math.cos(b) * s, Math.sin(a) * Math.sin(b) * s]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size: .45, fog: false, transparent: true })); scene.add(p); fw.push({ p, vel, t: 0, pos });
  }, 700);
  const msg = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.4), new THREE.MeshBasicMaterial({ map: texLabel('HAPPY ANNIVERSARY AISHU', 512, 140, '#ffd23f', '#000000', 54), transparent: false, fog: false }));
  msg.position.set(cx, 5.2, -8); scene.add(msg);
  const m2 = new THREE.Mesh(new THREE.PlaneGeometry(9, 1), new THREE.MeshBasicMaterial({ map: texLabel('08.12.2025  to  08.12.2026  and on', 512, 60, '#ff7a9c', '#000000', 30), fog: false })); m2.position.set(cx, 3.8, -8); scene.add(m2);
}
function finaleCheck() {
  if (AR.load('fin') === '1') {
    startFireworks();
    if (!sessionStorage.getItem('w.end')) {
      sessionStorage.setItem('w.end', '1');
      const all = getLk().length >= LKS.length && getEg().length >= EG_TOTAL;
      setTimeout(() => {
        $('eh').textContent = 'case closed';
        $('ep').textContent = all ? 'you found all ' + LKS.length + ' lookouts and all ' + EG_TOTAL + ' secrets. he was watching over you from every room, and every single one of them says the same thing: ily. happy anniversary, aishu. go find the soldier on the roof.' : 'happy anniversary, aishu. the roof is yours. there are ' + (LKS.length - getLk().length) + ' tiny lookouts still hiding in the building if you want to find them.';
        $('end').hidden = false; S.paused = true;
      }, 1200);
    }
  }
}
$('ex').onclick = () => { $('end').hidden = true; S.paused = false; };

/* ---------- input ---------- */
const keys = {};
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'KeyE' || e.code === 'Enter') { if (!S.paused) useNear(); }
  if (e.code === 'Escape') { if (S.ov) closeOv(); else if (!$('note').hidden) $('nx').onclick(); }
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
let lockedMouse = false;
canvas.addEventListener('click', () => { if (!S.paused && matchMedia('(pointer:fine)').matches && !document.pointerLockElement) canvas.requestPointerLock && canvas.requestPointerLock(); });
document.addEventListener('pointerlockchange', () => { lockedMouse = document.pointerLockElement === canvas; });
document.addEventListener('mousemove', (e) => { if (lockedMouse && !S.paused) { S.yaw -= e.movementX * 0.0024; S.pitch = Math.max(-1.2, Math.min(1.2, S.pitch - e.movementY * 0.0024)); } });
// touch: left half stick, right half look
const stick = $('stick'), knob = $('knob');
let sId = null, lId = null, lastLX = 0, lastLY = 0;
addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' || S.paused) return;
  if (e.target.closest && e.target.closest('button,#ov,#note')) return;
  if (e.clientX < innerWidth * 0.45 && sId === null) { sId = e.pointerId; }
  else if (lId === null) { lId = e.pointerId; lastLX = e.clientX; lastLY = e.clientY; }
});
addEventListener('pointermove', (e) => {
  if (e.pointerId === sId) {
    const r = stick.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy), m = 50;
    if (d > m) { dx *= m / d; dy *= m / d; } S.str = dx / m; S.fwd = -dy / m; knob.style.transform = `translate(${dx}px,${dy}px)`;
  } else if (e.pointerId === lId) {
    S.yaw -= (e.clientX - lastLX) * 0.006; S.pitch = Math.max(-1.2, Math.min(1.2, S.pitch - (e.clientY - lastLY) * 0.006)); lastLX = e.clientX; lastLY = e.clientY;
  }
});
function endPtr(e) { if (e.pointerId === sId) { sId = null; S.str = 0; S.fwd = 0; knob.style.transform = ''; } if (e.pointerId === lId) lId = null; }
addEventListener('pointerup', endPtr); addEventListener('pointercancel', endPtr);

/* ---------- interaction ---------- */
let near = null;
function findNear() {
  let best = null, bd = 1e9;
  for (const it of inter) { if (it.lk !== undefined && !lkMeshes[it.lk].visible) continue; if (it.crate && !crate.visible) continue; const d = Math.hypot(S.x - it.x, S.z - it.z); if (d < it.r && d < bd) { bd = d; best = it; } }
  return best;
}
function useNear() { if (near) near.fn(); }
$('use').addEventListener('click', useNear);

/* ---------- loop ---------- */
const clock = new THREE.Clock();
const tc = new THREE.PerspectiveCamera();
const R_ = 0.32;
function tryMove(dx, dz) {
  for (const axis of [0, 1]) {
    const nx = S.x + (axis === 0 ? dx : 0), nz = S.z + (axis === 1 ? dz : 0); let hit = false;
    for (const a of walls) { if (a.off) continue; if (nx + R_ > a.x0 && nx - R_ < a.x1 && nz + R_ > a.z0 && nz - R_ < a.z1) { hit = true; break; } }
    if (!hit) { S.x = nx; S.z = nz; }
  }
}
let T = 0;
function frame() {
  const dt = Math.min(0.05, clock.getDelta()); T += dt;
  if (!S.paused && S.started) {
    let f = S.fwd, s = S.str;
    if (keys.KeyW || keys.ArrowUp) f += 1; if (keys.KeyS || keys.ArrowDown) f -= 1; if (keys.KeyD) s += 1; if (keys.KeyA) s -= 1;
    if (keys.ArrowLeft) S.yaw += 1.8 * dt; if (keys.ArrowRight) S.yaw -= 1.8 * dt;
    const L = Math.hypot(f, s); if (L > 1) { f /= L; s /= L; }
    const sp = 3.3, sy = Math.sin(S.yaw), cy = Math.cos(S.yaw);
    const dx = (-sy * f + cy * s) * sp * dt, dz = (-cy * f - sy * s) * sp * dt;
    tryMove(dx, dz); checkSecretEntry(); S.bob += Math.hypot(f, s) * dt * 9;
    const r = Math.max(0, Math.min(7, Math.round(S.x / SP))); const inRoom = Math.abs(S.x - r * SP) < HW - 0.4;
    if (inRoom && r !== S.room) enterRoom(r);
  }
  // doors
  doors.forEach((d) => { d.open += (d.target - d.open) * Math.min(1, dt * 2.2); d.mesh.position.y = 1.3 + d.open * 2.7; if (d.open > .6) d.aabb.off = true; });
  // lights follow nearest rooms
  const order = ROOMS.map((_, i) => i).sort((a, b) => Math.abs(S.x - a * SP) - Math.abs(S.x - b * SP));
  plights.forEach((l, i) => { const k = order[i]; l.position.set(k * SP, 2.9, 0); l.color.set(ROOMS[k].light); l.intensity = k === 4 ? 5 : 26 + Math.sin(T * 9 + k) * (k === 0 ? 2 : .5); });
  amb.intensity += ((S.room === 4 ? .3 : 1.05) - amb.intensity) * Math.min(1, dt * 2.5);
  anim.forEach((fn) => fn(T, dt));
  fw.forEach((f, i) => { f.t += dt; const a = f.p.geometry.attributes.position; for (let j = 0; j < f.vel.length; j++) { a.array[j * 3] += f.vel[j][0] * dt; a.array[j * 3 + 1] += (f.vel[j][1] - f.t * 4) * dt; a.array[j * 3 + 2] += f.vel[j][2] * dt; } a.needsUpdate = true; f.p.material.opacity = Math.max(0, 1 - f.t / 2.2); if (f.t > 2.3) { scene.remove(f.p); f.p.geometry.dispose(); fw.splice(i, 1); } });
  // intro wake-up
  if (S.intro > 0) { S.intro = Math.max(0, S.intro - dt); S.pitch = -1.1 * (S.intro / 2.4); }
  // prompt
  near = (!S.paused && S.started) ? findNear() : null;
  const u = $('use'); if (near) { u.hidden = false; u.textContent = near.label + (matchMedia('(pointer:fine)').matches ? '  [E]' : ''); } else u.hidden = true;
  if (S.focus) { tc.position.set(S.focus.p[0], S.focus.p[1] + Math.sin(T * 1.1) * .008, S.focus.p[2]); tc.lookAt(S.focus.l[0], S.focus.l[1], S.focus.l[2]); }
  else { tc.position.set(S.x, 1.62 + Math.sin(S.bob) * .035, S.z); tc.rotation.set(S.pitch, S.yaw, 0, 'YXZ'); }
  if (S.blend > 0) { S.blend -= dt; const k = 1 - Math.exp(-dt * 5.5); cam.position.lerp(tc.position, k); cam.quaternion.slerp(tc.quaternion, k); }
  else { cam.position.copy(tc.position); cam.quaternion.copy(tc.quaternion); }
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}

/* ---------- intro + start ---------- */
const BEATS = [
  ['dec 8. 8:01 pm.', '<p>you wake up at a metal desk. it is cold. a tube light is buzzing over your head.</p><p>your phone says <em>NO SERVICE</em>.</p>'],
  ['where', '<p>a basement. concrete walls, steel doors, a sign: <em>EVERLAST RETENTION. we forget so you do not have to.</em></p><p>a terminal glows on the desk. it is the only thing in the building that is on.</p>'],
  ['the badge', '<p>there is a badge by the keyboard. one letter on it: <em>A</em>.</p><p>under it, small print: INVESTIGATOR. CLEARANCE B1. next to it, a folder with your name on the tab.</p>'],
  ['the rule', '<p>everything that ever happens gets filed in this building.</p><p>exactly <em>365 days</em> later, it is deleted. no exceptions. tonight at midnight, the yearly purge runs.</p>'],
  ['the problem', '<p><em>15 records</em> should be gone already. every night the scheduler deletes them. every morning they are back.</p><p>someone signs for them once a day, for a whole year. the signature says <em>R</em>. nobody has seen R since.</p>'],
  ['the speaker', '<p>the wall speaker clicks on. a voice, too close to the mic, trying not to laugh:</p><span class="say">"hi. do not be scared. i know how this looks. sit down, i will explain everything. ...mostly."</span><p>it cuts out. a clock starts counting down: <em>3 hours 57 minutes</em>.</p>'],
  ['your job', '<p>find out who is keeping the 15 records alive, and why. <em>before midnight.</em></p><p>8 rooms. a locked door at the end of each. every room has a terminal. solve it, the door opens. look around, tap things, collect the tiny lookouts.</p><p>nothing can go wrong. take your time.</p>']
];
function begin() {
  AR.save('intro', '1');
  const sp = Math.min(...PKS.map((k, i) => (AR.load(k) === '1' ? 99 : i)));
  const first = PKS.findIndex((k) => AR.load(k) !== '1'); const startRoom = first < 0 ? 7 : first;
  S.x = startRoom * SP - 4.5; S.z = 0; S.yaw = -Math.PI / 2; S.started = true; S.paused = false; S.room = -1;
  syncDoors(true); syncLk(); hudUpdate(); finaleCheck();
  if (startRoom === 0 && !AR.load('woke')) { AR.save('woke', '1'); S.intro = 2.4; S.pitch = -1.1; }
  try { audio(); } catch (e) {}
}
function audio() {
  const C = window.AudioContext || window.webkitAudioContext; if (!C || ac) return; ac = new C();
  const g = ac.createGain(); g.gain.value = 0.035; g.connect(ac.destination);
  [55, 82.5].forEach((f, i) => { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 180; o.connect(lp); lp.connect(g); o.start(); });
}
$('start').onclick = () => {
  $('title').hidden = true;
  if (AR.load('intro3d') === '1') { $('beats').hidden = true; begin(); return; }
  let i = 0; $('beats').hidden = false;
  const show = () => { $('bk').textContent = BEATS[i][0]; $('bt').innerHTML = BEATS[i][1]; $('bgo').textContent = i === BEATS.length - 1 ? 'wake up' : 'next'; };
  show();
  $('bgo').onclick = () => { i++; if (i >= BEATS.length) { AR.save('intro3d', '1'); $('beats').hidden = true; begin(); } else show(); };
};
$('title').addEventListener('keydown', () => {});

/* saved progress: offer continue or start over */
(function () {
  let has = false; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('cf1208.') === 0 && !/\.(intro|intro3d|woke|nocard|noreveal)$/.test(k)) { has = true; break; } } } catch (e) {}
  if (!has) return;
  $('start').textContent = 'continue'; const f = $('fresh'); f.hidden = false; let armed = false;
  f.onclick = () => {
    if (!armed) { armed = true; f.textContent = 'tap again to erase progress'; setTimeout(() => { armed = false; f.textContent = 'start over'; }, 4000); return; }
    try { const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('cf1208.') === 0) ks.push(k); } ks.forEach((k) => localStorage.removeItem(k)); sessionStorage.clear(); } catch (e) {}
    location.reload();
  };
})();
window.__w = { getEg, egFound, crate, crateAabb, S, ROOMS, tp(i) { S.x = i * SP - 4.5; S.z = 0; S.yaw = -Math.PI / 2; S.pitch = 0; S.intro = 0; }, begin, solve(k) { AR.save(PKS[k], '1'); syncDoors(true); }, doors, inter, walls, openPuzzle, closeOv, scene, cam, renderer, LKS, getLk, finaleCheck };
renderer.render(scene, cam);
requestAnimationFrame(frame);
