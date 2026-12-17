// EVERY LAMP BETRAYS YOU — steal the lighthouse lens across
// a night quay where rotating beams move the shadow pools.
// Amber floor = lit and seen. Indigo pool = shadow, safe.
// Orange cone = a keeper's eyes. Cross, hide, cool, exit.
import { levelAt, campaignTotals } from './campaign-quays.js';
import { KEEPER_KINDS, keeperTag, stateIcon } from
  './keeper-kinds-and-tags.js';
import { beamAngle, litOrShadow, shadowQuad } from
  './rotating-beams-and-shadow-pools.js';
import { inCone, suspicionRate, patrolStep } from
  './guard-cones-and-suspicion.js';
import { TOOLS, applyTool } from './priced-lamp-tools.js';
import { nearMiss, recoveryLine, ghostOfLastSeen } from
  './shadow-cover-recovery.js';
import { makeBlocks, makeBeams, PALETTE } from
  './night-quay-scene.js';
import { almanacLines, resultsLines } from
  './almanac-and-results.js';
import { sfx } from './synthesized-audio.js';

const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
const W = 1024, H = 640;
const keys = {};
let state = null;

function newLevel(index) {
  const level = levelAt(index);
  const keepers = [];
  for (let i = 0; i < level.keepers; i++) {
    const y = 170 + (i % 3) * 150;
    keepers.push({
      x: 220 + i * 130, y, facing: 0, suspicion: 0,
      kind: KEEPER_KINDS[i % KEEPER_KINDS.length],
      waypoints: [[220 + i * 130, y], [760 - i * 60, y + 40]],
      wpIndex: 1, pauseLeft: 0, pauseFacing: 0,
      lookAwayIn: 3, dozing: i === 1, wakeIn: 4.0, seed: i * 3 + 1,
    });
  }
  state = { index, level, t: 0, x: 60, y: 330, purse: 160,
    spent: 0, peak: 0, hasLens: false, done: false,
    caught: false, screen: 'play', lastSeen: null,
    blocks: makeBlocks(level), beams: makeBeams(level),
    keepers, lampCutUntil: 0, bentUntil: 0, mothUntil: 0,
    cloakUntil: 0, uniformUntil: 0, frozenUntil: 0,
    medalsLost: 0, message: 'Steal the $' + level.lensDollars +
      ' lens. Amber floor means seen. Indigo shadow is safe.' };
}
newLevel(52); // Lantern Row turn 5: the cover situation

addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (!state) return;
  const tool = TOOLS.find(t => t.key === e.key);
  if (tool) state.message = applyTool(state, tool);
  if (e.key.toLowerCase() === 'a')
    state.screen = state.screen === 'almanac' ? 'play' : 'almanac';
  if (e.key.toLowerCase() === 'r') newLevel(state.index);
  if (e.key === 'Enter' && state.done)
    newLevel(Math.min(215, state.index + 1));
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  state.x = (e.clientX - r.left) * W / r.width;
  state.y = (e.clientY - r.top) * H / r.height;
});

function step(dt) {
  const s = state;
  if (s.screen !== 'play' || s.done) return;
  s.t += dt;
  const frozen = s.t < s.frozenUntil;
  const beamT = frozen ? s.frozenUntil - 5 : s.t;
  s.beams.forEach((b, i) => {
    b.on = !(i === 0 && s.t < s.lampCutUntil);
    b.angle = beamAngle(b, beamT) +
      (s.t < s.bentUntil ? 0.8 : 0);
  });
  let mx = 0, my = 0;
  if (keys.w || keys.arrowup) my -= 1;
  if (keys.s || keys.arrowdown) my += 1;
  if (keys.a || keys.arrowleft) mx -= 1;
  if (keys.d || keys.arrowright) mx += 1;
  const sprint = keys.shift;
  const cloaked = s.t < s.cloakUntil;
  const speed = (sprint ? 185 : 118) * (cloaked ? 0.8 : 1);
  if (mx || my) {
    const d = Math.hypot(mx, my);
    s.x = Math.max(24, Math.min(W - 24, s.x + mx / d * speed * dt));
    s.y = Math.max(96, Math.min(H - 84, s.y + my / d * speed * dt));
  }
  let light = litOrShadow(s.x, s.y, s.beams, s.blocks, beamT);
  if (cloaked && light === 'lit') light = 'shadow';
  if (s.t < s.uniformUntil) light = 'dark';
  s.light = light;
  for (const k of s.keepers) {
    if (s.t >= s.mothUntil) patrolStep(k, dt, s.t);
    const c = inCone(s.x, s.y, k);
    const before = k.suspicion;
    k.suspicion = Math.max(0, Math.min(100, k.suspicion +
      suspicionRate(light, c, !!(mx || my)) * dt));
    if (c > 0 && light === 'lit')
      s.lastSeen = { x: s.x, y: s.y };
    if (before < 70 && k.suspicion >= 70 && nearMiss(k.suspicion)) {
      sfx.bell();
      s.message = 'NEAR MISS ' + Math.round(k.suspicion) +
        '% — ' + recoveryLine(k.suspicion, 'shadow');
    }
    s.peak = Math.max(s.peak, k.suspicion);
    if (k.suspicion >= 100) {
      s.done = true; s.caught = true; sfx.caught();
      s.message = k.kind.name + ' names you in 2.4s. The $' +
        s.level.lensDollars + ' lens is hers. Press R.';
    }
  }
  if (!s.hasLens && Math.hypot(s.x - 512, s.y - 300) < 42) {
    s.hasLens = true; sfx.lens();
    s.message = 'Lens taken. Reach the EXIT boat unseen.';
  }
  if (s.hasLens && s.x > 930 && Math.abs(s.y - 330) < 70) {
    s.done = true; s.screen = 'results';
  }
}

function wedge(x, y, angle, reach, half, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(x, y);
  ctx.arc(x, y, reach, angle - half, angle + half);
  ctx.closePath(); ctx.fill();
}
function draw() {
  const s = state, tot = campaignTotals();
  ctx.fillStyle = PALETTE.stone; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = PALETTE.stoneLine;
  for (let x = 0; x < W; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 84); ctx.lineTo(x, H - 64);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.water; ctx.fillRect(0, H - 64, W, 64);
  // shadow pools first, then amber beams over them
  for (const block of s.blocks) for (const b of s.beams) {
    if (!b.on) continue;
    const q = shadowQuad(block, b);
    ctx.fillStyle = PALETTE.shadow; ctx.beginPath();
    q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath(); ctx.fill();
  }
  for (const b of s.beams) if (b.on)
    wedge(b.x, b.y, b.angle || 0, b.reach, b.halfWidth,
      PALETTE.beam);
  for (const k of s.keepers)
    wedge(k.x, k.y, k.facing, k.kind.cone, 0.62, PALETTE.cone);
  for (const block of s.blocks) {
    ctx.fillStyle = block.prop.roof;
    ctx.fillRect(block.x - block.w / 2, block.y - block.h / 2,
      block.w, block.h);
    ctx.fillStyle = PALETTE.ink; ctx.font = 'bold 15px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(block.prop.label, block.x, block.y + 5);
  }
  // lens vault + exit boat
  ctx.fillStyle = '#c99327'; ctx.beginPath();
  ctx.arc(512, 300, 26, 0, 7); ctx.fill();
  ctx.fillStyle = '#10222b'; ctx.font = 'bold 16px Georgia';
  ctx.fillText('LENS', 512, 306);
  ctx.fillStyle = '#1f7a4d'; ctx.fillRect(936, 286, 76, 88);
  ctx.fillStyle = '#fff'; ctx.fillText('EXIT', 974, 336);
  const ghost = ghostOfLastSeen(s);
  if (ghost && s.peak >= 70) {
    ctx.strokeStyle = '#fff'; ctx.setLineDash([6, 6]);
    ctx.strokeRect(ghost.x - 20, ghost.y - 20, 40, 40);
    ctx.setLineDash([]); ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Georgia';
    ctx.fillText(ghost.label, ghost.x, ghost.y - 30);
  }
  for (const k of s.keepers) {
    ctx.fillStyle = '#f2c14e'; ctx.beginPath();
    ctx.arc(k.x, k.y, 17, 0, 7); ctx.fill();
    ctx.fillStyle = '#10222b'; ctx.font = 'bold 18px Georgia';
    ctx.fillText(stateIcon(k), k.x, k.y + 6);
    ctx.strokeStyle = PALETTE.danger; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(k.x, k.y, 24, -Math.PI / 2,
      -Math.PI / 2 + k.suspicion / 100 * Math.PI * 2);
    ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(8,20,28,0.88)';
    const tag = keeperTag(k);
    ctx.font = 'bold 15px Georgia';
    const tw = ctx.measureText(tag).width + 16;
    ctx.fillRect(k.x - tw / 2, k.y - 58, tw, 24);
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(tag, k.x, k.y - 41);
  }
  // player: dark cloak, amber scarf, readable at sheet size
  ctx.fillStyle = '#1b2a6b'; ctx.beginPath();
  ctx.arc(s.x, s.y, 18, 0, 7); ctx.fill();
  ctx.fillStyle = PALETTE.accent; ctx.fillRect(s.x - 14, s.y - 6, 28, 7);
  ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Georgia';
  ctx.fillText(s.light === 'shadow' ? 'IN SHADOW — SAFE'
    : s.light === 'lit' ? 'LIT — SEEN' : 'DARK', s.x, s.y - 30);
  // headline + priced strip + footer counts
  ctx.fillStyle = 'rgba(8,20,28,0.94)'; ctx.fillRect(0, 0, W, 84);
  ctx.fillStyle = PALETTE.ink; ctx.textAlign = 'left';
  ctx.font = 'bold 27px Georgia';
  ctx.fillText('Cross Captain Quill\u2019s beam in 3s or lose ' +
    'the $640 lens', 18, 36);
  ctx.font = '19px Georgia'; ctx.fillStyle = PALETTE.accent;
  ctx.fillText(s.message.slice(0, 96), 18, 66);
  ctx.fillStyle = 'rgba(8,20,28,0.94)';
  ctx.fillRect(0, H - 58, W, 58);
  ctx.fillStyle = PALETTE.ink; ctx.font = 'bold 16px Georgia';
  ctx.fillText(TOOLS.map(t => t.key + ' ' + t.name + ' $' +
    t.price).join('  ·  '), 14, H - 34);
  ctx.font = '15px Georgia'; ctx.fillStyle = '#bcd6de';
  ctx.fillText(tot.levels + ' levels · ' + tot.medals +
    ' medals · 9 keeper kinds · ' + tot.shifts + ' shifts · ' +
    tot.hides + ' shadow hides · $' +
    tot.lens.toLocaleString() + ' of lenses · purse $' +
    s.purse + ' · ' + s.level.name, 14, H - 12);
  if (s.screen === 'almanac' || s.screen === 'results') {
    ctx.fillStyle = 'rgba(8,20,28,0.96)';
    ctx.fillRect(90, 110, W - 180, H - 230);
    ctx.fillStyle = PALETTE.accent; ctx.font = 'bold 30px Georgia';
    ctx.fillText(s.screen === 'almanac'
      ? 'KEEPER ALMANAC — 9 kinds' : 'NEAR MISS RESULTS', 130, 160);
    ctx.fillStyle = PALETTE.ink; ctx.font = '19px Georgia';
    const lines = s.screen === 'almanac'
      ? almanacLines() : resultsLines(s);
    lines.forEach((ln, i) => ctx.fillText(ln, 130, 205 + i * 34));
  }
}
let last = performance.now();
function frame(now) {
  step(Math.min(0.05, (now - last) / 1000));
  last = now; draw(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
