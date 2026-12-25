(() => {
'use strict';
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const seg = (id, fn) => { const bs = [...$(id).children]; bs.forEach((b, i) => b.onclick = () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); fn(i); }); };
const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; c.width = w * d; c.height = h * d; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; };
const css = getComputedStyle(document.documentElement), col = n => css.getPropertyValue('--' + n).trim();
const C = { stage: col('stage'), sup: col('sup'), frozen: col('frozen'), line: col('line'), mute: col('mute') };

/* Exact rectified-flow velocity E[a - z0 | z_t = z] when targets are a Gaussian mixture. */
function velocity(z, t, targets, s) {
  const D = z.length, v = (1 - t) ** 2 + t * t * s * s, lw = targets.map(a => { let q = 0; for (let d = 0; d < D; d++) q += (z[d] - t * a[d]) ** 2; return -q / (2 * v); });
  const m = Math.max(...lw), w = lw.map(x => Math.exp(x - m)), W = w.reduce((a, b) => a + b, 0), out = new Array(D).fill(0);
  targets.forEach((a, k) => { for (let d = 0; d < D; d++) out[d] += w[k] / W * (a[d] + (t * s * s - (1 - t)) / v * (z[d] - t * a[d])); });
  return out;
}
function path(z0, L, targets, s) {
  const p = [z0]; let z = z0;
  for (let l = 0; l < L; l++) { const u = velocity(z, l / L, targets, s); z = z.map((x, d) => x + u[d] / L); p.push(z); }
  return p;
}
const at = (p, t) => { const f = t * (p.length - 1), i = Math.min(Math.floor(f), p.length - 2), r = f - i; return p[i].map((x, d) => x + (p[i + 1][d] - x) * r); };

/* ---------- Hero ---------- */
{
  const r = rng(7), modes = [[-2.1], [-.95], [.1], [1.0], [2.2]], S = 90;
  const ps = Array.from({ length: 150 }, () => path([normal(r)], S, modes, .1)), ph = ps.map(() => r());
  const c = $('river'); let g, w, h, bg, on = true;
  const X = t => w * (.03 + .94 * t), Y = y => h / 2 + y * h * .19;
  const size = () => {
    [g, w, h] = fit(c); bg = document.createElement('canvas'); bg.width = c.width; bg.height = c.height;
    const b = bg.getContext('2d'); b.setTransform(g.getTransform()); b.lineWidth = 1; b.globalAlpha = .3;
    const gr = b.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#aab4af'); gr.addColorStop(1, C.stage); b.strokeStyle = gr;
    ps.forEach(p => { b.beginPath(); p.forEach((z, i) => b.lineTo(X(i / S), Y(z[0]))); b.stroke(); });
  };
  const draw = now => {
    g.clearRect(0, 0, w, h); g.drawImage(bg, 0, 0, w, h); g.fillStyle = C.stage;
    ps.forEach((p, i) => { const t = still ? 1 : (now / 7000 + ph[i]) % 1; g.globalAlpha = still ? 1 : Math.min(1, t * 6, (1 - t) * 12); g.beginPath(); g.arc(X(t), Y(at(p, t)[0]), 2.3, 0, 7); g.fill(); });
    g.globalAlpha = 1;
  };
  size(); addEventListener('resize', () => { size(); draw(0); });
  const loop = n => { if (!on) return; draw(n); requestAnimationFrame(loop); };
  if (still) draw(0); else new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; requestAnimationFrame(loop); } else on = v; }).observe(c), requestAnimationFrame(loop);
}

/* ---------- Step 1 ---------- */
for (let y = 0; y < 10; y++) for (let x = 0; x < 33; x++) $('episode').append(el('i', x === 0 ? 'sup' : x === 1 || x === 12 ? '' : x < 12 ? 'fit' : 'qry'));

/* ---------- Step 2: factor ambiguity ---------- */
{
  const r = rng(21), mk = (n, m) => Array.from({ length: n }, () => Array.from({ length: m }, () => normal(r)));
  const mul = (P, Q) => P.map(p => Q[0].map((_, j) => p.reduce((s, x, k) => s + x * Q[k][j], 0)));
  const B0 = mk(6, 2), A0 = mk(2, 8); A0[0] = A0[0].map(x => x * 1.5);
  const svd2 = W => { // top two singular triplets by power iteration with deflation
    let M = W.map(x => x.slice()); const B = W.map(() => []), A = [];
    for (let k = 0; k < 2; k++) {
      let v = M[0].map((_, i) => 1 + i * .13), u, s;
      for (let n = 0; n < 300; n++) { u = M.map(x => x.reduce((a, b, j) => a + b * v[j], 0)); s = Math.hypot(...u); u = u.map(x => x / s); v = v.map((_, j) => M.reduce((a, x, i) => a + x[j] * u[i], 0)); s = Math.hypot(...v); v = v.map(x => x / s); }
      const piv = u.reduce((a, b) => Math.abs(b) > Math.abs(a) ? b : a); if (piv < 0) { u = u.map(x => -x); v = v.map(x => -x); }
      u.forEach((x, i) => B[i].push(x * Math.sqrt(s))); A.push(v.map(x => x * Math.sqrt(s)));
      M = M.map((x, i) => x.map((y, j) => y - s * u[i] * v[j]));
    }
    return [B, A];
  };
  const heat = (id, M, max) => {
    const c = $(id), n = M.length, m = M[0].length, u = 32; c.width = m * u; c.height = n * u; const g = c.getContext('2d');
    M.forEach((row, i) => row.forEach((x, j) => { const a = Math.min(1, Math.abs(x) / max), t = x < 0 ? [42, 98, 201] : [194, 87, 12]; g.fillStyle = `rgb(${t.map(q => Math.round(255 + (q - 255) * a))})`; g.fillRect(j * u + 1, i * u + 1, u - 2, u - 2); }));
  };
  const draw = () => {
    const a = $('rot').value * Math.PI / 180, k = 2 ** ($('scl').value / 100), cs = Math.cos(a), sn = Math.sin(a);
    const B = mul(B0, [[cs * k, -sn * k], [sn * k, cs * k]]), A = mul([[cs / k, sn / k], [-sn / k, cs / k]], A0), W = mul(B, A), [CB, CA] = svd2(W);
    heat('mB', B, 2.6); heat('mA', A, 2.6); heat('mW', W, 4); heat('mCB', CB, 1.9); heat('mCA', CA, 1.9);
    $('rotOut').value = $('rot').value + '°'; $('sclOut').value = k.toFixed(1) + '×';
  };
  $('rot').oninput = $('scl').oninput = draw; draw();
}

/* ---------- Steps 3 and 4: 2-D flow ---------- */
{
  const T = [{ a: [[1.7, 1.1], [2.5, .3], [1.5, -.2]], best: [2.3, .5] }, { a: [[-2.2, 1.1], [-1.4, 1.7], [-2.5, .1]], best: [-1.6, 1.5] }, { a: [[-.8, -1.7], [.5, -1.9], [1.5, -1.5]], best: [.4, -1.7] }];
  const NS = [1, 2, 4, 8, 16, 96]; let task = 0, seed = 3, ps, loss, pick, raf;
  const c = $('flow');
  const calc = () => {
    const r = rng(seed), L = NS[$('steps').value]; $('stepOut').value = L;
    ps = Array.from({ length: 16 }, () => path([normal(r) * .9, normal(r) * .9], L, T[task].a, .2));
    loss = ps.map(p => { const e = p[p.length - 1]; return .1 + Math.hypot(e[0] - T[task].best[0], e[1] - T[task].best[1]); });
    pick = loss.indexOf(Math.min(...loss));
    const m = Math.max(...loss); $('losses').replaceChildren(...loss.map((l, i) => { const e = el('i', i === pick ? 'on' : ''); e.style.height = l / m * 100 + '%'; return e; }));
  };
  const draw = () => {
    const [g, w, h] = fit(c), t = $('time').value / 100, k = Math.min(w / 7.2, h / 5.4), P = z => [w / 2 + z[0] * k, h / 2 - z[1] * k];
    $('tOut').value = t.toFixed(2);
    g.font = '13px "IBM Plex Sans",sans-serif';
    T.forEach((q, i) => q.a.forEach(a => { const [x, y] = P(a); g.beginPath(); g.arc(x, y, .42 * k, 0, 7); g.fillStyle = i === task ? '#08764f1c' : '#0000000a'; g.fill(); }));
    g.fillStyle = C.mute; g.textAlign = 'left'; g.fillText('shaded: adapters fitted for task ' + 'ABC'[task], 12, h - 12);
    const N = 96, line = (p, i) => { g.beginPath(); for (let n = 0; n <= N * t; n++) g.lineTo(...P(at(p, n / N))); g.lineTo(...P(at(p, t))); g.strokeStyle = i === pick && t === 1 ? C.sup : C.stage; g.globalAlpha = i === pick && t === 1 ? 1 : .3; g.lineWidth = i === pick && t === 1 ? 2 : 1.2; g.stroke(); g.globalAlpha = 1; };
    ps.forEach(line);
    ps.forEach((p, i) => { const s = i === pick && t === 1, a = P(p[0]), b = P(at(p, t)); g.fillStyle = '#b8c3bd'; g.beginPath(); g.arc(...a, 2.5, 0, 7); g.fill(); if (!s) { g.fillStyle = C.stage; g.beginPath(); g.arc(...b, 4.5, 0, 7); g.fill(); } });
    if (t === 1) { const [x, y] = P(at(ps[pick], 1)); g.fillStyle = C.sup; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); g.textAlign = 'center'; g.font = '600 13px "IBM Plex Sans",sans-serif'; g.lineWidth = 4; g.strokeText('selected', x, y - 14); g.fillText('selected', x, y - 14); }
  };
  const play = () => { cancelAnimationFrame(raf); calc(); if (still) { $('time').value = 100; return draw(); } const s = performance.now(); const f = n => { const q = Math.max(0, Math.min(1, (n - s) / 2200)); $('time').value = Math.round(q * 100); draw(); if (q < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
  seg('taskSeg', i => { task = i; play(); }); $('steps').oninput = play; $('resample').onclick = () => { seed++; play(); };
  $('time').oninput = () => { cancelAnimationFrame(raf); draw(); }; addEventListener('resize', draw);
  calc(); draw(); let seen = false;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !seen) { seen = true; o.disconnect(); play(); } }, { threshold: .5 }).observe(c);
}

/* ---------- Data (arXiv:2612.32024) ---------- */
// Tables 3 and 19. sel/mean/best at 1K, 10K, 50K, 100K. base: p-diff, RPG, DWFlow, DnD, FLoWN, HyperTune.
// Table 34. lat: Support LoRA, 96 steps, 1 step as [accuracy, ms].
const IMG = [
  { ds: 'CIFAR-100', n: 'ViT-S/16', f: 81.64, mean: [79.99, 84.58, 91.65, 93.68], sel: [83.03, 89.84, 94.00, 95.08], tgt: 95.56, best: [84.40, 91.47, 95.53, 96.52], base: [65.99, 73.47, 75.81, 95.84, 80.12, 93.78], sl: 95.47, sft: 91.51, lat: [[95.47, 47.0], [95.08, 983.1], [95.25, 12.8]] },
  { ds: 'CIFAR-100', n: 'EfficientNet-V2-S', f: 86.91, mean: [87.38, 91.25, 93.58, 94.25], sel: [87.77, 91.64, 93.86, 94.28], tgt: 93.78, best: [88.19, 92.67, 95.13, 95.64], base: [87.35, 87.25, 87.62, 90.79, 89.30, 90.23], sl: 93.95, sft: 90.34, lat: [[93.95, 47.0], [94.28, 597.7], [92.71, 10.8]] },
  { ds: 'CIFAR-100', n: 'ConvNeXt-V2 Tiny', f: 81.05, mean: [79.89, 80.57, 86.79, 91.97], sel: [82.05, 89.46, 91.55, 93.43], tgt: 92.96, best: [85.46, 91.30, 94.42, 95.87], base: [58.71, 31.87, 39.20, 95.11, 88.05, 91.36], sl: 94.70, sft: 84.00, lat: [[94.70, 12.2], [93.43, 567.7], [93.71, 9.4]] },
  { ds: 'Tiny-ImageNet', n: 'ViT-S/16', f: 80.12, mean: [74.90, 75.28, 77.99, 83.61], sel: [79.92, 81.59, 85.62, 90.04], tgt: 94.73, best: [81.97, 83.79, 88.41, 91.68], base: [56.92, 54.66, 78.33, 93.92, 75.82, 84.23], sl: 94.34, sft: 87.58, lat: [[94.34, 46.9], [90.04, 552.7], [90.32, 8.6]] },
  { ds: 'Tiny-ImageNet', n: 'EfficientNet-V2-S', f: 79.52, mean: [79.36, 81.98, 82.32, 82.17], sel: [79.37, 81.98, 82.36, 82.21], tgt: 84.02, best: [79.93, 82.69, 83.14, 83.19], base: [79.33, 61.64, 77.75, 81.33, 81.07, 81.61], sl: 84.04, sft: 79.52, lat: [[84.04, 46.1], [82.21, 600.5], [82.13, 11.1]] },
  { ds: 'Tiny-ImageNet', n: 'ConvNeXt-V2 Tiny', f: 81.17, mean: [82.11, 84.52, 84.73, 85.02], sel: [82.16, 84.58, 84.78, 85.15], tgt: 88.15, best: [82.52, 85.05, 85.28, 85.58], base: [81.42, 81.18, 81.41, 84.65, 83.95, 84.80], sl: 91.17, sft: 87.73, lat: [[91.17, 12.3], [85.15, 571.1], [84.87, 10.0]] }
];
// Table 21, at 200, 1K, 5K, 10K, 20K adapters per dataset.
const TXB = [
  { n: 'ART', f: 68.71, mean: [68.91, 71.04, 71.38, 71.43, 71.47], sel: [68.81, 71.12, 71.33, 71.58, 71.66], best: [71.11, 73.57, 73.93, 74.03, 74.17] },
  { n: 'PIQA', f: 70.05, mean: [71.60, 74.21, 74.76, 74.87, 74.98], sel: [72.01, 74.10, 74.69, 74.80, 75.16], best: [74.11, 77.05, 77.56, 77.55, 77.67] },
  { n: 'ECQA', f: 65.82, mean: [65.50, 67.67, 68.30, 68.44, 68.59], sel: [65.47, 67.62, 68.42, 68.56, 68.67], best: [67.58, 70.25, 70.94, 71.12, 71.34] },
  { n: 'e-SNLI', f: 56.16, mean: [63.32, 87.53, 87.75, 87.77, 87.82], sel: [69.74, 87.50, 87.81, 87.84, 87.88], best: [71.01, 89.70, 89.84, 89.89, 89.97] },
  { n: 'CommonGen', ds: 'BLEU-4', f: 15.23, mean: [15.63, 22.93, 22.90, 22.86, 22.96], sel: [16.93, 24.21, 24.01, 23.79, 23.91], best: [17.61, 25.84, 25.81, 25.75, 25.93] }
];
// Table 4: frozen, STAGE support-selected, DnD, LoRAGen, Target LoRA, Full SFT.
const TXT = { Commonsense: [['ART', 68.71, 71.61, 67.97, 64.37, 69.27, 79.62], ['PIQA', 70.05, 75.14, 73.43, 70.67, 72.42, 81.10], ['ECQA', 65.82, 68.67, 65.60, 65.08, 65.55, 72.94], ['e-SNLI', 56.16, 87.84, 55.14, 82.54, 84.66, 91.44], ['CommonGen', 15.23, 23.91, 15.11, 16.97, 30.85, 25.02]],
  Math: [['GSM8K', 76.47, 76.86, 77.08, 26.62, 76.70, 80.64], ['MATH', 62.17, 65.61, 62.25, 11.58, 65.81, 71.21], ['MetaMathQA', 79.17, 80.34, 86.56, 48.40, 75.19, 83.61]],
  SQL: [['gretel', 54.10, 59.02, 55.24, 47.40, 55.33, 72.54], ['Spider', 38.73, 46.84, 44.96, 42.90, 44.61, 65.51], ['WikiSQL', 53.25, 75.16, 58.22, 47.80, 72.85, 90.07]],
  Python: [['KodCode-Filter', 22.22, 27.34, 23.07, 16.95, 24.52, 39.09], ['KodCode-Leetcode', 16.31, 17.02, 17.75, 8.46, 14.53, 35.56], ['KodCode-Contest', 25.50, 38.96, 25.93, 26.43, 34.37, 53.99]] };
// Figure 4, tasks T1-T3, samples a and b.
const SIM = [
  [[1, .62, -.04, .01, .01, -.02], [.62, 1, -.01, .02, .01, 0], [-.04, -.01, 1, .64, .02, .08], [.01, .02, .64, 1, .03, .05], [.01, .01, .02, .03, 1, .55], [-.02, 0, .08, .05, .55, 1]],
  [[1, .88, .23, .23, .28, .30], [.88, 1, .27, .28, .32, .33], [.23, .27, 1, .87, .33, .33], [.23, .28, .87, 1, .33, .32], [.28, .32, .33, .33, 1, .87], [.30, .33, .33, .32, .87, 1]],
  [[1, .63, .34, .34, .23, .22], [.63, 1, .33, .32, .25, .23], [.34, .33, 1, .68, .32, .36], [.34, .32, .68, 1, .31, .36], [.23, .25, .32, .31, 1, .58], [.22, .23, .36, .36, .58, 1]]
];

/* ---------- Dot rows ---------- */
const signed = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1);
function row(name, sub, f, lo, hi) {
  const e = el('div', 'row'), tr = el('div', 'track'), bar = el('i', 'bar'), o = el('i', 'dot d-other'), a = el('i', 'dot d-frozen'), b = el('i', 'dot d-stage'), v = el('div', 'val'), p = x => (x - lo) / (hi - lo) * 100;
  a.style.left = p(f) + '%'; o.style.opacity = 0; o.style.left = p(f) + '%'; tr.append(bar, a, b, o); e.append(el('div', 'name', name + (sub ? `<small>${sub}</small>` : '')), tr, v);
  return { e, set(x, y) {
    b.style.left = p(x) + '%'; bar.style.left = p(Math.min(x, f)) + '%'; bar.style.width = p(Math.max(x, f)) - p(Math.min(x, f)) + '%';
    const g = +(x - f).toFixed(2), n = g < 0; bar.classList.toggle('neg', n); v.classList.toggle('neg', n); v.textContent = signed(g);
    o.style.opacity = y == null ? 0 : 1; if (y != null) o.style.left = p(y) + '%';
    tr.title = `${name}: frozen ${f.toFixed(2)}, STAGE ${x.toFixed(2)}` + (y == null ? '' : `, compared method ${y.toFixed(2)}`);
  } };
}
function axis(ticks, lo, hi) { const e = el('div', 'row axis'), t = el('div', 'track'); ticks.forEach(x => { const s = el('span', '', x); s.style.left = (x - lo) / (hi - lo) * 100 + '%'; t.append(s); }); e.append(el('div', 'name'), t, el('div', 'val', 'gain')); return e; }

/* ---------- Scaling ---------- */
{
  const M = [
    { d: IMG, lo: 73, hi: 98, ticks: [75, 80, 85, 90, 95], n: ['1,000', '10,000', '50,000', '100,000'], cells: [1, 10, 50, 100], sub: 'adapters per dataset and backbone' },
    { d: TXB, lo: 10, hi: 95, ticks: [20, 40, 60, 80], n: ['200', '1,000', '5,000', '10,000', '20,000'], cells: [1, 5, 25, 50, 100], sub: 'adapters per dataset, five datasets' }];
  const keys = ['sel', 'mean', 'best'], grid = $('bankGrid'), bank = $('bank'); let m = 0, k = 0, rows, timer;
  for (let i = 0; i < 100; i++) grid.append(el('i'));
  const upd = () => {
    const q = M[m], b = +bank.value, key = keys[k];
    [...grid.children].forEach((c, i) => c.classList.toggle('on', i < q.cells[b]));
    $('bankN').textContent = q.n[b]; $('bankSub').textContent = q.sub + '. One square is 1,000 adapters.';
    bank.setAttribute('aria-valuetext', q.n[b] + ' adapters'); rows.forEach((r, i) => r.set(q.d[i][key][b]));
    const up = q.d.filter(d => d[key][b] > d.f).length;
    $('scaleNote').textContent = `${q.n[b]} adapters: ahead of the frozen model in ${up} of ${q.d.length} settings.` + (m ? ' For text, most of the gain arrives by 1,000 adapters per dataset.' : ' For images, accuracy at 100,000 is higher than at 1,000 in every setting.') + (k === 2 ? ' Best of 16 picks with query labels, so it is a ceiling and not available at deployment.' : '');
  };
  const build = () => { const q = M[m]; rows = q.d.map(d => row(d.n, d.ds, d.f, q.lo, q.hi)); $('scaleChart').replaceChildren(...rows.map(r => r.e), axis(q.ticks, q.lo, q.hi)); bank.max = q.n.length - 1; upd(); };
  const stop = () => { clearInterval(timer); timer = 0; $('bankPlay').textContent = 'Play'; };
  const play = () => { if (timer) return stop(); bank.value = 0; upd(); $('bankPlay').textContent = 'Pause'; timer = setInterval(() => { if (bank.value === bank.max) return stop(); bank.value = +bank.value + 1; upd(); }, 1100); };
  seg('modeSeg', i => { stop(); m = i; bank.value = 0; build(); play(); }); seg('metricSeg', i => { k = i; upd(); });
  bank.oninput = () => { stop(); upd(); }; $('bankPlay').onclick = play; bank.value = 3; build();
  if (!still) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .6 }).observe($('scaleChart'));
}

/* ---------- Text results ---------- */
{
  const names = ['', 'DnD', 'LoRAGen', 'Target LoRA', 'Full fine-tuning'], all = [], box = $('textChart');
  const extra = ['Gains range from 0.4 points on GSM8K to 31.7 on e-SNLI.', 'DnD uses the same LoRA bank and support examples.', 'LoRAGen uses the same LoRA bank and support examples.', 'Target LoRA is fitted with gradients on 100 examples per task, including the 10 that STAGE sees.', 'Full fine-tuning updates every parameter on each dataset’s whole training pool, so it uses far more data.'];
  for (const [g, ds] of Object.entries(TXT)) { box.append(el('div', 'group', g)); ds.forEach(d => { const r = row(d[0], '', d[1], 5, 95); all.push([r, d]); box.append(r.e); }); }
  box.append(axis([20, 40, 60, 80], 5, 95));
  const show = i => {
    all.forEach(([r, d]) => r.set(d[2], i ? d[2 + i] : null)); $('cmpLegend').hidden = !i; $('cmpName').textContent = names[i];
    $('cmpNote').textContent = (i ? `STAGE scores higher than ${names[i]} on ${all.filter(([, d]) => d[2] > d[2 + i]).length} of 14 datasets. ` : '') + extra[i];
  };
  seg('cmpSeg', show); show(0);
}

/* ---------- Image table ---------- */
{
  const h = ['Dataset and backbone', 'Frozen', 'p-diff', 'RPG', 'DWFlow', 'DnD', 'FLoWN', 'HyperTune', 'STAGE', 'Support LoRA', 'Full SFT'];
  $('imgTable').innerHTML = '<thead><tr>' + h.map((x, i) => `<th scope="col"${i === 8 ? ' class="ours"' : ''}>${x}</th>`).join('') + '</tr></thead><tbody>' + IMG.map(d => { const v = [d.f, ...d.base, d.sel[3], d.sl, d.sft], m = Math.max(...v); return `<tr><td>${d.n} <small>${d.ds}</small></td>` + v.map((x, i) => `<td class="${i === 7 ? 'ours ' : ''}${x === m ? 'best' : ''}">${x.toFixed(2)}</td>`).join('') + '</tr>'; }).join('') + '</tbody>';
}

/* ---------- Full result tables (paper Tables 1 and 2) ---------- */
{
  // Generated mean and best of 16 for each text dataset, in the order of TXT.
  const MB = [[71.48, 74.17], [74.98, 77.67], [68.59, 71.35], [87.82, 89.98], [22.96, 26.09], [76.57, 80.44], [65.15, 68.99], [80.20, 84.00], [58.70, 62.49], [46.16, 52.01], [74.91, 77.82], [27.23, 30.36], [16.94, 20.16], [38.83, 42.03]];
  const head = n => '<thead><tr>' + [n, 'Frozen', 'Average candidate', 'STAGE', 'Gain', 'Best of 16 (oracle)', 'Target LoRA', 'Full SFT'].map((x, i) => `<th scope="col"${i === 3 ? ' class="ours"' : ''}>${x}</th>`).join('') + '</tr></thead>';
  const line = (name, f, mean, s, best, t, sft, gain = s - f) => {
    const m = Math.max(f, mean, s, t, sft), c = (x, k = '') => `<td class="${k}${x === m ? ' best' : ''}">${x.toFixed(2)}</td>`;
    return `<tr><td>${name}</td>${c(f)}${c(mean)}${c(s, 'ours')}<td class="gain">+${gain.toFixed(2)}</td><td class="oracle">${best.toFixed(2)}</td>${c(t)}${c(sft)}</tr>`;
  };
  let i = 0;
  $('textTable').innerHTML = head('Dataset') + Object.entries(TXT).map(([g, ds]) => `<tbody><tr class="grp"><th colspan="8" scope="rowgroup">${g}</th></tr>` + ds.map(d => { const [mean, best] = MB[i++]; return line(d[0] + (d[0] === 'CommonGen' ? ' <small>BLEU-4</small>' : ''), d[1], mean, d[2], best, d[5], d[6]); }).join('') + '</tbody>').join('');
  // The paper reports +13.43 for the first row, computed before rounding.
  $('mainTable').innerHTML = head('Dataset and backbone') + '<tbody>' + IMG.map((d, k) => line(`${d.n} <small>${d.ds}</small>`, d.f, d.mean[3], d.sel[3], d.best[3], d.tgt, d.sft, k ? undefined : 13.43)).join('') + '</tbody>';
}

/* ---------- Similarity ---------- */
{
  const box = $('sim'), L = ['1a', '1b', '2a', '2b', '3a', '3b'], cells = []; let cur = 0;
  box.append(el('div', 'h'), ...L.map(x => el('div', 'h', x)));
  L.forEach((l, i) => { box.append(el('div', 'h', l)); L.forEach((_, j) => { const c = el('div', 'c'); c.onmouseenter = () => { const s = i >> 1 === j >> 1; $('simNote').textContent = i === j ? 'An adapter compared with itself: 1.' : `Task ${L[i][0]} sample ${L[i][1]} and task ${L[j][0]} sample ${L[j][1]}: ${SIM[cur][i][j].toFixed(2)} (${s ? 'same task' : 'different tasks'}).`; }; cells.push([c, i, j]); box.append(c); }); });
  const show = n => { cur = n; cells.forEach(([c, i, j]) => { const x = SIM[n][i][j], a = Math.max(0, x); c.textContent = i === j ? '1' : x.toFixed(2); c.style.background = `rgb(${[8, 118, 79].map(q => Math.round(243 + (q - 243) * a))})`; c.style.color = a > .5 ? '#fff' : '#17211d'; }); };
  seg('simSeg', show); show(0);
}

/* ---------- Latency ---------- */
{
  const s = $('latSel'), N = ['Support LoRA, gradient fit', 'STAGE, 96 steps', 'STAGE, 1 step'], box = $('lat');
  IMG.forEach((d, i) => s.append(new Option(`${d.ds}, ${d.n}`, i)));
  const rows = [2, 0, 1].map(k => { const e = el('div', 'l'), t = el('span'), b = el('div', 'b'), i = el('i', k ? '' : 'g'), v = el('span'); b.append(i, v); e.append(t, b); box.append(e); return { k, t, i, v }; });
  const show = () => rows.forEach(r => { const [a, ms] = IMG[s.value].lat[r.k]; r.t.innerHTML = `${N[r.k]}<small>${a.toFixed(2)}% accuracy</small>`; r.i.style.width = ms / 1000 * 82 + '%'; r.v.textContent = ms + ' ms'; });
  s.onchange = show; show();
}

/* ---------- Copy ---------- */
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('bibtex').textContent); $('copy').textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('bibtex')); $('copy').textContent = 'Selected'; }
  setTimeout(() => $('copy').textContent = 'Copy', 1600);
};
})();
