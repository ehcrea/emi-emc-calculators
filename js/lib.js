/* EMI/EMC Design Calculators — shared library (from the ehcrea Mechatronics Design Toolkit)
   Complex maths, transfer functions, SVG plots, input UI, design files, share links, references. */
(function () {
  'use strict';
  const TK = (window.TK = { modules: [], byId: {} });
  /* interface translations: js/i18n/<lang>.js fill window.TK_I18N[lang] = { "English": "translation" } */
  const LANGS = ['en', 'de', 'nl', 'tr', 'es'];
  TK.langs = LANGS;
  TK.lang = (() => {
    let l = null;
    try { l = localStorage.getItem('ehcrea.lang'); } catch (e) { /* private mode */ }
    if (!LANGS.includes(l)) l = ((typeof navigator !== 'undefined' && navigator.language) || 'en').slice(0, 2).toLowerCase();
    return LANGS.includes(l) ? l : 'en';
  })();
  /* key = FNV-1a hash of the English text, base 36 (see tools/i18n-strings.js) */
  TK.key = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  /* labels with a value in them ("Transmissibility @ 50.0 Hz") are looked up as a template ("Transmissibility @ #") */
  const NUM = /[-−]?\d+(?:\.\d+)?(?:e[-+]?\d+)?(?:\s[TGMkmµunpf]?(?:Hz|m\/N|m\/s|m|s|V|W|N|A|K|rad|Ω)(?![A-Za-z²³]))?/g;
  TK.tpl = (s) => s.replace(NUM, '#');
  /* collection mode (tools/i18n-strings.js): every string looked up is recorded; dynamic ones (TK.td) as templates */
  TK._collect = null;
  TK.t = (s) => { if (TK._collect && typeof s === 'string') TK._collect.add(s); return look(s); };
  TK.td = (s) => { if (TK._collect && typeof s === 'string') TK._collect.add(/\d/.test(s) ? TK.tpl(s) : s); return look(s); };
  /* HTML: each leaf block (a heading, paragraph, list item, table cell or SVG text with no block inside)
     is translated as a whole, its inline tags and data-tex math included */
  const BLOCK = 'h1|h2|h3|h4|p|li|td|th|figcaption|caption|text|summary|option|small';
  const LEAF = new RegExp(`(<(${BLOCK})\\b[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g');
  const HASBLOCK = new RegExp(`<(?:${BLOCK}|div|ul|ol|table|tr|svg)\\b`);
  TK.tHTML = (html, dyn) => (typeof html !== 'string' ? html : dyn && !HASBLOCK.test(html) ? tWhole(html) : html.replace(LEAF, (all, open, tag, inner, close) => {
    if (HASBLOCK.test(inner)) return open + TK.tHTML(inner, dyn) + close;
    const k = inner.trim().replace(/\s+/g, ' ');
    if (!/[A-Za-z]{2}/.test(k.replace(/<[^>]*>/g, ''))) return all;
    const x = (dyn ? TK.td : TK.t)(k);
    return x === k ? all : open + x + close;
  }));
  // dynamic HTML with no block element in it (a note, a bar label) is translated as one string
  const tWhole = (html) => { const k = html.trim().replace(/\s+/g, ' '); if (!/[A-Za-z]{2}/.test(k.replace(/<[^>]*>/g, ''))) return html; const x = TK.td(k); return x === k ? html : x; };
  function look(s) {
    const d = (window.TK_I18N || {})[TK.lang];
    if (!d || typeof s !== 'string') return s;
    const x = d[TK.key(s)];
    if (x || !/\d/.test(s)) return x || s;
    const y = d[TK.key(TK.tpl(s))], nums = s.match(NUM);
    let i = 0;
    return y ? y.replace(/#/g, () => nums[i++] ?? '#') : s;
  };
  const TAU = 2 * Math.PI;
  TK.TAU = TAU;
  TK.mu0 = 4e-7 * Math.PI;
  TK.eps0 = 8.8541878128e-12;
  TK.kB = 1.380649e-23;

  /* ---------- complex numbers as [re, im] ---------- */
  const C = (TK.C = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
    mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
    div: (a, b) => {
      const d = b[0] * b[0] + b[1] * b[1];
      return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    },
    abs: (a) => Math.hypot(a[0], a[1]),
    arg: (a) => Math.atan2(a[1], a[0]),
    expj: (th) => [Math.cos(th), Math.sin(th)],
    scale: (a, k) => [a[0] * k, a[1] * k],
  });

  /* ---------- polynomials, descending powers of s ---------- */
  const P = (TK.P = {
    mul(a, b) {
      const r = new Array(a.length + b.length - 1).fill(0);
      for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
      return r;
    },
    add(a, b) {
      const n = Math.max(a.length, b.length), r = new Array(n).fill(0);
      for (let i = 0; i < a.length; i++) r[n - a.length + i] += a[i];
      for (let i = 0; i < b.length; i++) r[n - b.length + i] += b[i];
      return r;
    },
    trim(a) { let i = 0; while (i < a.length - 1 && Math.abs(a[i]) === 0) i++; return a.slice(i); },
    evalC(a, s) { let r = [0, 0]; for (const c of a) r = C.add(C.mul(r, s), [c, 0]); return r; },
    /* Durand–Kerner roots, with frequency scaling w0 for conditioning */
    roots(a, w0 = 1) {
      a = P.trim(a);
      const n = a.length - 1;
      if (n < 1) return [];
      const b = a.map((c, i) => c * Math.pow(w0, n - i));
      const lead = b[0], m = b.map((c) => c / lead);
      let z = Array.from({ length: n }, (_, i) => C.scale(C.expj((TAU * i) / n + 0.4), 1 + 0.05 * i / n));
      for (let it = 0; it < 800; it++) {
        let delta = 0;
        for (let i = 0; i < n; i++) {
          let den = [1, 0];
          for (let j = 0; j < n; j++) if (j !== i) den = C.mul(den, C.sub(z[i], z[j]));
          const step = C.div(P.evalC(m, z[i]), den);
          z[i] = C.sub(z[i], step);
          delta = Math.max(delta, C.abs(step) / (1 + C.abs(z[i])));
        }
        if (delta < 1e-13) break;
      }
      return z.map((r) => C.scale(r, w0));
    },
  });

  /* ---------- transfer functions {num, den, delay} ---------- */
  TK.tf = (num, den, delay = 0) => ({ num, den, delay });
  TK.series = (...tfs) => tfs.reduce((a, b) => TK.tf(P.mul(a.num, b.num), P.mul(a.den, b.den), (a.delay || 0) + (b.delay || 0)));
  TK.evalTF = (g, w) => {
    const s = [0, w];
    let h = C.div(P.evalC(g.num, s), P.evalC(g.den, s));
    if (g.delay) h = C.mul(h, C.expj(-w * g.delay));
    return h;
  };
  TK.logspace = (f0, f1, n) => {
    const a = Math.log10(f0), b = Math.log10(f1), r = [];
    for (let i = 0; i < n; i++) r.push(Math.pow(10, a + ((b - a) * i) / (n - 1)));
    return r;
  };
  /* frequency response over Hz vector → {f, H, mag, db, ph(unwrapped deg)} */
  TK.freqResp = (g, f) => {
    const H = f.map((fi) => (typeof g === 'function' ? g(TAU * fi) : TK.evalTF(g, TAU * fi)));
    return TK.respFromH(f, H);
  };
  TK.respFromH = (f, H) => {
    const mag = H.map(C.abs), db = mag.map((m) => 20 * Math.log10(m));
    const ph = [];
    let prev = 0, off = 0;
    H.forEach((h, i) => {
      let p = (C.arg(h) * 180) / Math.PI;
      if (i) { while (p + off - prev > 180) off -= 360; while (p + off - prev < -180) off += 360; }
      prev = p + off; ph.push(prev);
    });
    return { f, H, mag, db, ph };
  };
  TK.copyBtn = (btn, getText) => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(getText()); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Copy blocked: select the text manually'; }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  });
  TK.pade2 = (T) => TK.tf([T * T / 12, -T / 2, 1], [T * T / 12, T / 2, 1]);

  /* ---------- formatting ---------- */
  const PFX = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']];
  TK.si = (v, unit = '', d = 3) => {
    if (unit === 'kg' && isFinite(v) && Math.abs(v) < 1 && v !== 0) return TK.si(v * 1000, 'g', d);
    if (v === null || v === undefined || !isFinite(v)) return '—';
    if (v === 0) return '0 ' + unit;
    const a = Math.abs(v);
    for (const [k, p] of PFX) if (a >= k * 0.9995) return trimNum(v / k, d) + ' ' + p + unit;
    return v.toExponential(d - 1) + ' ' + unit;
  };
  const trimNum = (x, d) => {
    const a = Math.abs(x), dec = Math.max(0, d - 1 - Math.floor(Math.log10(a || 1)));
    return x.toFixed(Math.min(dec, 6));
  };
  TK.num = (v, d = 3) => (isFinite(v) ? (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(d - 1) : trimNum(v, d)) : '—');
  TK.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- SVG plotting ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const niceTicksLin = (a, b, n = 6) => {
    const span = b - a || 1, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => span / s <= n) || 10 * mag;
    const t = [];
    for (let v = Math.ceil(a / step) * step; v <= b + step * 1e-9; v += step) t.push(+v.toPrecision(12));
    return t;
  };
  /* digits after the point that the ticks of a linear axis need in exponent form, so that no two labels read the same */
  const tickDigits = (t) => { for (let d = 0; d < 4; d++) if (t.every((v) => Math.abs(+v.toExponential(d) - v) <= 1e-6 * Math.abs(v))) return d; return 4; };
  TK.tickLabels = (t, log) => { const d = log ? 0 : tickDigits(t); return t.map((v) => fmtTick(v, log, d)); };
  const fmtTick = (v, log, d = 0) => {
    if (log) {
      const e = Math.round(Math.log10(v));
      if (Math.abs(v - Math.pow(10, e)) / v < 1e-6) {
        if (e >= -2 && e <= 3) return String(+Math.pow(10, e).toPrecision(3));
        return '10' + String(e).replace('-', '−').split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)] || (c === '−' ? '⁻' : c)).join('');
      }
      return '';
    }
    const a = Math.abs(v);
    if (a !== 0 && (a >= 1e5 || a < 1e-3)) return v.toExponential(d);
    return String(+v.toPrecision(4));
  };
  /* axes in base units: ticks and titles with kHz, MHz, ns, … instead of powers of ten */
  const AXU = / ?\[(Hz|s|Ω|F|H|V|A|m|W)\](?=$| \()/;
  TK.axisUnit = (label) => (AXU.exec(label || '') || [])[1] || null;
  const axPfx = (a, unit) => PFX.find(([k]) => a >= k * 0.9995 && !(unit === 's' && k > 1)) || PFX[PFX.length - 1];
  const siTick = (v, unit) => { if (!v) return '0'; const [k, p] = axPfx(Math.abs(v), unit); return `${String(+(v / k).toPrecision(4)).replace('-', '−')} ${p}${unit}`; };
  /* ticks of an axis over r = [from, to], len pixels long; size(label) is the room a label needs along it.
     Returns { t: values, l: labels, title: the axis title to show } */
  TK.axis = (r, log, title, len, size) => {
    const unit = TK.axisUnit(title);
    if (!unit) return null;
    if (!log) {
      const t = niceTicksLin(r[0], r[1], Math.max(3, Math.min(8, Math.floor(len / size('−0.25'))))), [k, p] = axPfx(Math.max(...t.map(Math.abs), 0) || 1, unit);
      return k === 1 ? null : { t, l: t.map((v) => String(+(v / k).toPrecision(4)).replace('-', '−')), title: title.replace(AXU, ` [${p}${unit}]`) };
    }
    const L0 = Math.log10(r[0]), D = Math.log10(r[1]) - L0, got = [];
    // decades first (left out where they would touch); then 3, then 5 and 2, each only if all of its labels fit, so that the steps stay even
    for (const q of D > 3.5 ? [1] : D > 2 ? [1, 3] : [1, 3, 5, 2]) {
      const add = [], free = (x) => [...got, ...add].every((g) => Math.abs(g.at - x.at) >= g.w + x.w);
      let all = true;
      for (let e = Math.floor(L0); e <= Math.ceil(L0 + D); e++) {
        const v = +(q * Math.pow(10, e)).toPrecision(3);
        if (v < r[0] * 0.999 || v > r[1] * 1.001) continue;
        const l = siTick(v, unit), x = { v, l, at: ((Math.log10(v) - L0) / D) * len, w: size(l) / 2 };
        if (free(x)) add.push(x); else all = false;
      }
      if (q === 1 || all) got.push(...add);
    }
    got.sort((a, b) => a.v - b.v);
    return got.length > 1 ? { t: got.map((g) => g.v), l: got.map((g) => g.l), title: title.replace(AXU, '') } : null;
  };
  /* a chart in words, for screen readers: axes, range, the highest and lowest point of each curve and the marked values */
  TK.plotAlt = (cfg, xr, yr) => {
    const t = TK.t, ux = TK.axisUnit(cfg.xlabel), fx = cfg.xfmt || ((v) => (ux ? siTick(v, ux) : TK.num(v, 3))), fy = cfg.yfmt || ((v) => TK.num(v, 3));
    const plain = (s) => String(s).replace(/<[^>]*>/g, ''), out = [`${t('Chart')}: ${[cfg.title, cfg.ylabel, `${cfg.xlabel || cfg.xname || 'x'} (${fx(xr[0])} – ${fx(xr[1])})`].filter(Boolean).join('; ')}`];
    cfg.series.filter((s) => !s.noTip).forEach((s) => {
      let hi = -1, lo = -1;
      for (let k = 0; k < s.x.length; k++) { if (!(s.x[k] >= xr[0] && s.x[k] <= xr[1] && s.y[k] >= yr[0] && s.y[k] <= yr[1])) continue; if (hi < 0 || s.y[k] > s.y[hi]) hi = k; if (lo < 0 || s.y[k] < s.y[lo]) lo = k; }
      if (hi < 0) return;
      out.push(`${s.name ? s.name + ': ' : ''}${s.y[hi] === s.y[lo] ? fy(s.y[hi]) : `${t('highest')} ${fy(s.y[hi])} (${fx(s.x[hi])}), ${t('lowest')} ${fy(s.y[lo])} (${fx(s.x[lo])})`}`);
    });
    const marks = [...(cfg.vlines || []), ...(cfg.hlines || []), ...(cfg.points || [])].map((o) => o.label).filter(Boolean);
    if (marks.length) out.push(`${t('Marked')}: ${marks.join(', ')}`);
    return plain(out.join('. ')) + '.';
  };
  TK.palette = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)'];

  /* cfg: {xlog, ylog, xlabel, ylabel, series:[{x,y,name,color,dash,width}], xr:[a,b], yr:[a,b], vlines:[{x,label}], hlines:[{y,label}], points:[{x,y,label}], height} */
  /* plot texts through the translation (labels with values as templates) */
  TK.tPlot = (cfg) => {
    const tl = (a) => (a || []).map((o) => (o.label ? { ...o, label: TK.td(o.label) } : o));
    return { ...cfg, title: cfg.title && TK.td(cfg.title), xlabel: cfg.xlabel && TK.td(cfg.xlabel), ylabel: cfg.ylabel && TK.td(cfg.ylabel), xname: cfg.xname && TK.td(cfg.xname),
      series: cfg.series.map((x) => (x.name ? { ...x, name: TK.td(x.name) } : x)), vlines: tl(cfg.vlines), hlines: tl(cfg.hlines), points: tl(cfg.points) };
  };
  /* plotted data as CSV: one x column when all series share x, else one row per point */
  TK.plotCSV = (cfg) => {
    const S = cfg.series.filter((x) => x.x && x.x.length);
    const q = (x) => (/[",\n]/.test(x) ? `"${String(x).replace(/"/g, '""')}"` : String(x));
    const f = (v) => (isFinite(v) ? String(+(+v).toPrecision(8)) : '');
    const xh = cfg.xlabel || cfg.xname || 'x', names = S.map((x, i) => x.name || cfg.ylabel || `y${i + 1}`);
    if (!S.length) return xh + '\n';
    const same = S.every((x) => x.x.length === S[0].x.length && x.x.every((v, i) => v === S[0].x[i]));
    const rows = same ? [[xh, ...names].map(q).join(','), ...S[0].x.map((x, i) => [x, ...S.map((y) => y.y[i])].map(f).join(','))]
      : [['series', xh, cfg.ylabel || 'y'].map(q).join(','), ...S.flatMap((x, k) => x.x.map((v, i) => [q(names[k]), f(v), f(x.y[i])].join(',')))];
    return rows.join('\n') + '\n';
  };
  TK.download = (name, text, type) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  let uidN = 0;
  TK.uid = (p) => `${p}-${++uidN}`;
  const REFDASH = ['2 4', '8 4', '1 3'];
  TK.refName = (k, n) => (n > 1 ? TK.td(`Reference ${k + 1}`) : TK.t('Reference'));
  TK.plot = (host, cfg) => {
    if (!host) return;
    cfg = TK.tPlot(cfg);
    if (TK._cap) { TK._cap.plots[host.id] = cfg; return; } // reference run: keep the curves only
    // reference curves (TK._ref: one capture per reference) are added only when both runs use the same axes and units
    (TK._ref || []).forEach((cap, k, all) => {
      const R = cap.plots[host.id];
      if (!R || R.xlabel !== cfg.xlabel || R.ylabel !== cfg.ylabel || !!R.xlog !== !!cfg.xlog || !!R.ylog !== !!cfg.ylog) return;
      const nm = TK.refName(k, all.length);
      cfg = { ...cfg, legend: true, series: [...cfg.series, ...R.series.filter((x) => !x.noTip).map((x, i) => ({ ...x, name: `${nm}${x.name ? ' · ' + x.name : ''}`, color: x.color || TK.palette[i % 6], dash: REFDASH[k % 3], width: 1.6, fill: undefined }))] };
    });
    host.classList.add('plot');
    let svg = host.querySelector('svg');
    if (!svg) {
      svg = document.createElementNS(NS, 'svg'); host.appendChild(svg);
      const tip = document.createElement('div'); tip.className = 'tip'; host.appendChild(tip);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'csv'; b.textContent = 'CSV'; b.title = TK.t('Download the plotted data as CSV');
      b.addEventListener('click', () => TK.download(`${host.id || 'plot'}.csv`, TK.plotCSV(host._cfg), 'text/csv'));
      host.appendChild(b);
    }
    host._cfg = cfg;
    if (!host._ro) {
      host._ro = new ResizeObserver(() => draw(host));
      host._ro.observe(host);
      host.addEventListener('pointermove', (ev) => hover(host, ev));
      host.addEventListener('pointerleave', () => { host.querySelector('.tip').style.display = 'none'; const c = host.querySelector('.cross'); if (c) c.style.display = 'none'; });
    }
    draw(host);
  };
  function extent(arrs, log) {
    let lo = Infinity, hi = -Infinity;
    for (const a of arrs) for (const v of a) if (isFinite(v) && (!log || v > 0)) { if (v < lo) lo = v; if (v > hi) hi = v; }
    if (!isFinite(lo)) return [log ? 1 : 0, log ? 10 : 1];
    if (lo === hi) { if (log) { lo /= 10; hi *= 10; } else { lo -= 1; hi += 1; } }
    return [lo, hi];
  }
  function draw(host) {
    const cfg = host._cfg, svg = host.querySelector('svg');
    const W = host.clientWidth; let H = host.clientHeight;
    if (!W || !H) return;
    const narrow = W < 440;
    const m = { l: narrow ? 44 : 58, r: 12, t: cfg.title ? 24 : 10, b: cfg.xlabel ? 38 : 22 };
    // the legend has its own space above the plot, so that it hides no curve and no label
    let lg = host.querySelector('.legend');
    const named = cfg.series.filter((s) => s.name);
    if (!cfg.noLegend && (named.length > 1 || cfg.legend)) {
      if (!lg) { lg = document.createElement('div'); lg.className = 'legend'; host.appendChild(lg); }
      lg.innerHTML = cfg.series.map((s, i) => (s.name ? `<span><i style="background:${s.color || TK.palette[i % 6]}"></i>${TK.esc(s.name)}</span>` : '')).join('');
      const above = true;
      lg.classList.toggle('above', above);
      lg.style.left = m.l + (above ? -8 : 8) + 'px'; lg.style.top = m.t + (above ? -2 : 6) + 'px';
      const room = above ? lg.offsetHeight + 4 : 0;
      if ((host._room || 0) !== room) { host._room = room; host.style.minHeight = ''; if (room) host.style.minHeight = parseFloat(getComputedStyle(host).minHeight) + room + 'px'; }
      if (above) { m.t += room; H = host.clientHeight; }
    } else if (lg) lg.remove();
    let iw = W - m.l - m.r; const ih = H - m.t - m.b;
    let xr = cfg.xr || extent(cfg.series.map((s) => s.x), cfg.xlog);
    let yr = cfg.yr || extent(cfg.series.map((s) => s.y), cfg.ylog);
    if (!cfg.yr && !cfg.ylog) { const pad = (yr[1] - yr[0]) * 0.06; yr = [yr[0] - pad, yr[1] + pad]; }
    if (!cfg.yr && cfg.ylog) {
      // clamp dynamic range to keep plot readable
      if (yr[1] / yr[0] > 1e12) yr[0] = yr[1] / 1e12;
      yr = [yr[0] / 1.5, yr[1] * 1.5];
    }
    const ticks = (r, log, n) => {
      if (!log) return niceTicksLin(r[0], r[1], n);
      const t = [], e0 = Math.floor(Math.log10(r[0])), e1 = Math.ceil(Math.log10(r[1]));
      const stepE = Math.max(1, Math.ceil((e1 - e0) / n));
      for (let e = e0; e <= e1; e += stepE) { const v = Math.pow(10, e); if (v >= r[0] * 0.999 && v <= r[1] * 1.001) t.push(v); }
      return t;
    };
    const ay = TK.axis(yr, cfg.ylog, cfg.ylabel, ih, () => (cfg.ylog ? 22 : 42));
    const yt = ay ? ay.t : ticks(yr, cfg.ylog, Math.max(3, Math.floor(ih / 42))), yl = ay ? ay.l : TK.tickLabels(yt, cfg.ylog);
    // wide tick labels push the plot to the right, clear of the axis title
    const need = (cfg.ylabel ? 26 : 10) + 7 * Math.max(0, ...yl.map((x) => x.length));
    if (need > m.l) { m.l = need; iw = W - m.l - m.r; if (lg && lg.isConnected) lg.style.left = m.l + (lg.classList.contains('above') ? -8 : 8) + 'px'; }
    const tx = (v) => m.l + (cfg.xlog ? (Math.log10(v) - Math.log10(xr[0])) / (Math.log10(xr[1]) - Math.log10(xr[0])) : (v - xr[0]) / (xr[1] - xr[0])) * iw;
    const ty = (v) => m.t + ih - (cfg.ylog ? (Math.log10(v) - Math.log10(yr[0])) / (Math.log10(yr[1]) - Math.log10(yr[0])) : (v - yr[0]) / (yr[1] - yr[0])) * ih;
    host._map = { tx, ty, xr, yr, m, iw, ih, cfg };
    let o = '';
    const ax = TK.axis(xr, cfg.xlog, cfg.xlabel || (cfg.xlog && cfg.xname === 'f' ? '[Hz]' : ''), iw, (l) => 7.4 * l.length + 12);
    const xt = ax ? ax.t : ticks(xr, cfg.xlog, narrow ? 4 : 8), xl = ax ? ax.l : TK.tickLabels(xt, cfg.xlog);
    // minor log grid
    if (cfg.xlog) {
      const e0 = Math.floor(Math.log10(xr[0])), e1 = Math.ceil(Math.log10(xr[1]));
      if (e1 - e0 <= 8) for (let e = e0; e <= e1; e++) for (let k = 2; k < 10; k++) { const v = k * Math.pow(10, e); if (v > xr[0] && v < xr[1]) o += `<line class="gm" x1="${tx(v)}" x2="${tx(v)}" y1="${m.t}" y2="${m.t + ih}"/>`; }
    }
    xt.forEach((v, i) => { const x = tx(v); o += `<line class="g" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/><text class="tk" x="${Math.max(ax ? m.l - 14 + 3.6 * xl[i].length : 0, Math.min(x, W - 2 - 3.7 * xl[i].length))}" y="${m.t + ih + 15}" text-anchor="middle">${xl[i]}</text>`; });
    yt.forEach((v, i) => { const y = ty(v); o += `<line class="g" x1="${m.l}" x2="${m.l + iw}" y1="${y}" y2="${y}"/><text class="tk" x="${m.l - 6}" y="${y + 4}" text-anchor="end">${yl[i]}</text>`; });
    o += `<rect class="frame" x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/>`;
    const cp = host._cp || (host._cp = TK.uid('cp')); // unique: the same module can be on the page twice (combined report)
    o += `<clipPath id="${cp}"><rect x="${m.l}" y="${m.t}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#${cp})">`;
    (cfg.bands || []).forEach((b) => { o += `<rect class="band-fill" x="${tx(b.x0)}" y="${m.t}" width="${Math.max(0, tx(b.x1) - tx(b.x0))}" height="${ih}" style="fill:${b.color || 'var(--acc)'}"/>`; });
    (cfg.hlines || []).forEach((h) => { const y = ty(h.y); o += `<line class="ref" x1="${m.l}" x2="${m.l + iw}" y1="${y}" y2="${y}"/>`; });
    (cfg.vlines || []).forEach((v) => { const x = tx(v.x); o += `<line class="ref" x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t + ih}"/>`; });
    cfg.series.forEach((s, i) => {
      let d = '', pen = false;
      for (let k = 0; k < s.x.length; k++) {
        const xv = s.x[k], yv = s.y[k];
        if (!isFinite(yv) || !isFinite(xv) || (cfg.ylog && yv <= 0) || (cfg.xlog && xv <= 0)) { pen = false; continue; }
        let py = ty(yv); py = Math.max(-1e4, Math.min(1e4, py));
        d += (pen ? 'L' : 'M') + tx(xv).toFixed(1) + ' ' + py.toFixed(1); pen = true;
      }
      o += `<path d="${d}" fill="${s.fill ? s.fill : 'none'}" stroke="${s.color || TK.palette[i % 6]}" stroke-width="${s.width || 2}"${s.opacity ? ` stroke-opacity="${s.opacity}"` : ''} ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} stroke-linejoin="round"/>`;
    });
    (cfg.points || []).forEach((p) => { o += `<circle class="pt" cx="${tx(p.x)}" cy="${ty(p.y)}" r="4.5"/>`; });
    o += '</g>';
    // marker labels: a label that would touch another one moves down a row
    const rows = [];
    (cfg.vlines || []).filter((v) => v.label).map((v) => ({ v, x: tx(v.x) })).filter(({ x }) => x > m.l && x < m.l + iw).sort((p, q) => p.x - q.x).forEach(({ v, x }) => {
      const w = 6.8 * String(v.label).length, left = x + 4 + w > W && x - m.l > W - x, x0 = left ? x - 4 - w : x + 4;
      let k = 0; while (rows[k] && rows[k].some(([p, q]) => x0 < q + 4 && x0 + w > p - 4)) k++;
      (rows[k] = rows[k] || []).push([x0, x0 + w]);
      o += `<text class="rl" x="${left ? x - 4 : x + 4}" y="${m.t + 12 + 14 * k}"${left ? ' text-anchor="end"' : ''}>${TK.esc(v.label)}</text>`;
    });
    (cfg.hlines || []).forEach((h) => { if (h.label) { const y = ty(h.y); if (y > m.t && y < m.t + ih) o += `<text class="rl" x="${m.l + iw - 4}" y="${y - 4}" text-anchor="end">${TK.esc(h.label)}</text>`; } });
    (cfg.points || []).forEach((p) => { if (p.label) { const x = tx(p.x), y = ty(p.y); if (x > m.l && x < m.l + iw && y > m.t && y < m.t + ih) o += `<text class="rl" x="${x + 7}" y="${y - 7}">${TK.esc(p.label)}</text>`; } });
    if (cfg.title) o += `<text class="pt-title" x="${m.l}" y="15">${TK.esc(cfg.title)}</text>`;
    if (cfg.xlabel) o += `<text class="al" x="${m.l + iw / 2}" y="${H - 6}" text-anchor="middle">${TK.esc(ax ? ax.title : cfg.xlabel)}</text>`;
    if (cfg.ylabel) o += `<text class="al" transform="translate(12 ${m.t + ih / 2}) rotate(-90)" text-anchor="middle">${TK.esc(ay ? ay.title : cfg.ylabel)}</text>`;
    o += `<line class="cross" x1="0" x2="0" y1="${m.t}" y2="${m.t + ih}" style="display:none"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', TK.plotAlt(cfg, xr, yr));
    svg.innerHTML = o;
    // a long title shrinks to stay clear of the CSV button
    const ti = svg.querySelector('.pt-title'), room = W - m.l - 48, len = ti && ti.getComputedTextLength ? ti.getComputedTextLength() : 0;
    if (len > room) ti.style.fontSize = Math.max(10, (parseFloat(getComputedStyle(ti).fontSize) * room) / len) + 'px';
  }
  function hover(host, ev) {
    const mp = host._map; if (!mp) return;
    const r = host.getBoundingClientRect(), px = ev.clientX - r.left;
    const tip = host.querySelector('.tip'), cross = host.querySelector('.cross');
    if (px < mp.m.l || px > mp.m.l + mp.iw) { tip.style.display = 'none'; cross.style.display = 'none'; return; }
    const fr = (px - mp.m.l) / mp.iw;
    const xv = mp.cfg.xlog ? Math.pow(10, Math.log10(mp.xr[0]) + fr * (Math.log10(mp.xr[1]) - Math.log10(mp.xr[0]))) : mp.xr[0] + fr * (mp.xr[1] - mp.xr[0]);
    const lines = mp.cfg.series.filter((s) => !s.noTip).map((s, i) => {
      let k = 0, best = Infinity;
      for (let j = 0; j < s.x.length; j++) { const d = Math.abs(s.x[j] - xv); if (d < best) { best = d; k = j; } }
      const fy = mp.cfg.yfmt || ((v) => TK.num(v, 4));
      return `<div><i style="background:${s.color || TK.palette[i % 6]}"></i>${s.name ? TK.esc(s.name) + ': ' : ''}<b>${fy(s.y[k])}</b></div>`;
    });
    const fx = mp.cfg.xfmt || ((v) => TK.num(v, 4));
    tip.innerHTML = `<div class="tx">${TK.esc(mp.cfg.xname || 'x')} = ${fx(xv)}</div>` + lines.join('');
    tip.style.display = 'block';
    const left = px + 14 + tip.offsetWidth > r.width ? px - 14 - tip.offsetWidth : px + 14;
    tip.style.left = left + 'px'; tip.style.top = mp.m.t + 8 + 'px';
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.style.display = '';
  }

  /* Bode helper: host gets two stacked plots */
  TK.bode = (host, cfg) => {
    if (!host.querySelector('.bm')) host.innerHTML = `<div class="bm fig" id="${host.id}-m"></div><div class="bp fig short" id="${host.id}-p"></div>`;
    const fmtF = (v) => TK.si(v, 'Hz', 3);
    const magAbs = cfg.abs;
    TK.plot(host.querySelector('.bm'), {
      title: cfg.title, xlog: true, ylog: magAbs, xr: cfg.xr, yr: cfg.yr,
      ylabel: cfg.ylabel || (magAbs ? 'Magnitude' : 'Magnitude [dB]'), xname: 'f', xfmt: fmtF,
      yfmt: magAbs ? (v) => TK.num(v, 3) : (v) => TK.num(v, 3) + ' dB',
      series: cfg.series.map((s) => ({ ...s, x: s.r.f, y: magAbs ? s.r.mag : s.r.db })),
      vlines: cfg.vlines, hlines: cfg.hlines, points: cfg.points, bands: cfg.bands, legend: cfg.legend,
    });
    TK.plot(host.querySelector('.bp'), {
      xlog: true, xr: cfg.xr, yr: cfg.phr, xlabel: 'Frequency [Hz]', ylabel: 'Phase [°]', xname: 'f', xfmt: fmtF,
      yfmt: (v) => TK.num(v, 3) + '°',
      series: cfg.series.map((s) => ({ ...s, name: s.name, x: s.r.f, y: s.r.ph })), vlines: cfg.vlines, hlines: cfg.phlines, noLegend: true,
    });
  };

  /* ---------- module registration & UI ---------- */
  TK.register = (m) => { TK.modules.push(m); TK.byId[m.id] = m; };
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('emc:' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('emc:' + k, JSON.stringify(v)); } catch (e) {} },
  };
  TK.store = store;

  /* ---------- whole design as a JSON file ---------- */
  const DESIGN = 'emi-emc-calculators';
  const EXTRA = (TK.extra = {}); // state that is not a module's input: key → function that returns the valid part, or null
  TK.designData = () => {
    const data = {};
    for (const m of TK.modules) { const v = store.get(m.id); if (v && typeof v === 'object') data[m.id] = v; }
    for (const k of Object.keys(EXTRA)) { const v = store.get(k); if (v !== null && v !== undefined) data[k] = v; }
    return { format: DESIGN, version: 1, saved: new Date().toISOString(), data };
  };
  /* checks a design file and stores what is valid; returns { applied: [...], skipped: [...] } */
  TK.designApply = (obj) => {
    if (!obj || obj.format !== DESIGN || typeof obj.data !== 'object' || !obj.data) throw new Error(TK.t('This is not an EMI/EMC Design Calculators file.'));
    const applied = [], skipped = [];
    for (const [k, val] of Object.entries(obj.data)) {
      const m = TK.byId[k];
      if (m) {
        const r = TK.cleanInputs(m, val);
        skipped.push(...r.skipped);
        if (!r.clean) continue;
        store.set(k, { ...(store.get(k) || {}), ...r.clean }); applied.push(k);
      } else if (EXTRA[k]) {
        const ok = EXTRA[k](val);
        if (ok) { store.set(k, ok); applied.push(k); } else skipped.push(k);
      } else skipped.push(k);
    }
    return { applied, skipped };
  };
  TK.designSave = () => {
    const blob = new Blob([JSON.stringify(TK.designData(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `emc-design-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  /* share link: #<module>?s=<base64url(JSON)> with all inputs of the module and the extra state it needs */
  const SHARE_EXTRA = {};
  const b64e = (str) => { const b = new TextEncoder().encode(str); let bin = ''; b.forEach((x) => (bin += String.fromCharCode(x))); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const b64d = (str) => { const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))); };
  TK.moduleValues = (id) => { const m = TK.byId[id]; return { ...Object.fromEntries(m.inputs.map((d) => [d.id, d.value])), ...(store.get(id) || {}) }; };
  TK.shareHash = (id) => {
    const v = TK.moduleValues(id), data = { [id]: v };
    for (const k of (SHARE_EXTRA[id] || (() => []))(v)) { const x = store.get(k); if (x !== null && x !== undefined) data[k] = x; }
    return `#${id}?s=${b64e(JSON.stringify(data))}`;
  };
  /* applies the inputs carried by a share link; returns the module id or null */
  TK.shareApply = (hash) => {
    const m = /^#?([a-z0-9]+)\?s=([A-Za-z0-9_-]+)$/.exec(hash || '');
    if (!m || !TK.byId[m[1]]) return null;
    const data = JSON.parse(b64d(m[2]));
    const own = data[m[1]];
    if (own && typeof own === 'object') store.set(m[1], {}); // a share link sets every input, not a mix with yours
    for (const k of Object.keys(EXTRA)) if (!(SHARE_EXTRA[m[1]] || (() => []))(own || {}).includes(k)) delete data[k]; // a link to a calculator leaves the checklist alone
    TK.designApply({ format: DESIGN, version: 1, data });
    return m[1];
  };
  /* table of a module's inputs, for the printed report */
  TK.inputsSummary = (id) => {
    const m = TK.byId[id], v = TK.moduleValues(id), t = TK.t;
    return `<table class="t"><tbody>${m.inputs.map((d) => {
      const val = d.type === 'select' ? t((d.options.find((o) => o[0] === v[d.id]) || [, v[d.id]])[1]) : `${TK.num(+v[d.id], 4)} ${d.unit || ''}`;
      return `<tr><td>${t(d.label)}</td><td class="n">${TK.esc(val)}</td></tr>`;
    }).join('')}</tbody></table>`;
  };
  TK.designOpen = () => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.addEventListener('change', async () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      try {
        const obj = JSON.parse(await f.text());
        if (!confirm(`Replace the inputs of all modules with the design in "${f.name}"?`)) return;
        const r = TK.designApply(obj);
        if (r.skipped.length) alert(`Loaded ${r.applied.length} modules. Skipped values that were not valid: ${r.skipped.join(', ')}.`);
        location.reload();
      } catch (e) { alert(`Could not open "${f.name}": ${e.message}`); }
    });
    inp.click();
  };

  /* Build input panel. inputs: [{id,label,unit,value,min,max,step,log,type:'select',options,group,help}] */
  TK.inputs = (host, mod, onChange) => {
    const saved = store.get(mod.id) || {};
    const vals = {};
    mod.inputs.forEach((d) => { vals[d.id] = saved[d.id] !== undefined && saved[d.id] !== null ? saved[d.id] : d.value; });
    let html = '';
    const t = TK.t;
    if (mod.presets) html += `<label class="fld preset"><span>${t('Preset')}</span><select data-preset>${[`<option value="">${t('Choose a preset…')}</option>`].concat(mod.presets.map((p, i) => `<option value="${i}">${TK.esc(t(p.name))}</option>`)).join('')}</select></label>`;
    const more = (TK.more && TK.more[mod.id]) || null;
    if (more) html += '<button type="button" class="btn ghost more" data-more></button>';
    let grp = null;
    mod.inputs.forEach((d) => {
      if (d.group && d.group !== grp) { grp = d.group; html += `<h4>${TK.esc(t(grp))}</h4>`; }
      const id = `in-${mod.id}-${d.id}`;
      if (d.type === 'select') {
        html += `<label class="fld" data-f="${d.id}" for="${id}"><span>${t(d.label)}</span><select id="${id}" data-k="${d.id}">${d.options.map((o) => `<option value="${o[0]}">${TK.esc(t(o[1]))}</option>`).join('')}</select></label>`;
      } else {
        html += `<div class="fld num" data-f="${d.id}"><label for="${id}">${t(d.label)}${d.help ? ` <small>${t(d.help)}</small>` : ''}</label><div class="nr"><input id="${id}" data-k="${d.id}" type="number" inputmode="decimal" step="any"><em>${d.unit || ''}</em></div>${d.min !== undefined ? `<input type="range" data-r="${d.id}" min="0" max="1000" aria-label="${TK.esc(t(d.label).replace(/<[^>]+>/g, ''))}">` : ''}</div>`;
      }
    });
    html += `<button class="btn ghost" data-reset>${t('Reset to defaults')}</button>
      <div class="design-io"><button class="btn ghost" data-design-save title="${t('Download the inputs of every module as one JSON file')}">${t('Save design')}</button><button class="btn ghost" data-design-open title="${t('Load a design file saved earlier')}">${t('Open design')}</button></div>`;
    host.innerHTML = html;
    const def = Object.fromEntries(mod.inputs.map((d) => [d.id, d]));
    const toR = (d, v) => (d.log ? (Math.log(v / d.min) / Math.log(d.max / d.min)) * 1000 : ((v - d.min) / (d.max - d.min)) * 1000);
    const fromR = (d, r) => { let v = d.log ? d.min * Math.pow(d.max / d.min, r / 1000) : d.min + ((d.max - d.min) * r) / 1000; return +v.toPrecision(3); };
    const sync = () => {
      mod.inputs.forEach((d) => {
        const el = host.querySelector(`[data-k="${d.id}"]`);
        if (document.activeElement !== el) el.value = vals[d.id];
        const r = host.querySelector(`[data-r="${d.id}"]`);
        if (r) { r.value = Math.max(0, Math.min(1000, toR(d, +vals[d.id]))); said(d); }
      });
      fold();
    };
    // the slider runs from 0 to 1000 inside: say the value and unit instead
    const said = (d) => { const r = host.querySelector(`[data-r="${d.id}"]`); if (r) r.setAttribute('aria-valuetext', `${vals[d.id]} ${d.unit || ''}`.trim()); };
    /* short form (TK.more): inputs that keep a sensible default stay out of the way until they are asked for, changed or needed */
    const fold = () => {
      if (!more) return;
      const all = !!store.get('allInputs'), was = document.activeElement;
      let n = 0;
      const shut = (d) => { const q = more[d.id]; return q === undefined ? false : typeof q === 'function' ? !q(vals) : String(vals[d.id]) === String(d.value); };
      mod.inputs.forEach((d) => { const f = host.querySelector(`[data-f="${d.id}"]`), s = shut(d) && !f.contains(was); if (s) n++; f.hidden = s && !all; });
      host.querySelectorAll('h4').forEach((h) => { let e = h.nextElementSibling, on = false; while (e && e.dataset.f) { if (!e.hidden) on = true; e = e.nextElementSibling; } h.hidden = !on; });
      const b = host.querySelector('[data-more]');
      b.hidden = !all && !n; b.setAttribute('aria-expanded', all); b.textContent = all ? t('Show fewer inputs') : TK.td(`Show all inputs (+${n})`);
    };
    if (more) {
      host.querySelector('[data-more]').addEventListener('click', () => { store.set('allInputs', !store.get('allInputs')); document.dispatchEvent(new CustomEvent('emc-inputs')); });
      document.addEventListener('emc-inputs', fold);
    }
    let raf = 0;
    const fire = () => { clearTimeout(raf); raf = setTimeout(() => { store.set(mod.id, vals); onChange({ ...vals }); }, 16); };
    host.addEventListener('input', (e) => {
      const k = e.target.dataset.k, r = e.target.dataset.r;
      if (k) {
        const d = def[k];
        if (d.type === 'select') vals[k] = e.target.value;
        else { const v = parseFloat(e.target.value); if (!isFinite(v)) return; vals[k] = v; const rr = host.querySelector(`[data-r="${k}"]`); if (rr) rr.value = toR(d, v); said(d); }
        fold(); fire();
      } else if (r) { vals[r] = fromR(def[r], +e.target.value); host.querySelector(`[data-k="${r}"]`).value = vals[r]; said(def[r]); fold(); fire(); }
    });
    host.addEventListener('change', (e) => {
      if (e.target.dataset.preset !== undefined && e.target.value !== '') {
        Object.assign(vals, mod.presets[+e.target.value].values); sync(); fire(); e.target.value = '';
      }
    });
    host.querySelector('[data-reset]').addEventListener('click', () => { mod.inputs.forEach((d) => (vals[d.id] = d.value)); sync(); fire(); });
    host.querySelector('[data-design-save]').addEventListener('click', TK.designSave);
    host.querySelector('[data-design-open]').addEventListener('click', TK.designOpen);
    sync();
    host._set = (o) => { Object.assign(vals, o); sync(); fire(); }; // set inputs from outside (experiments, worked example)
    return vals;
  };

  /* readouts: [{label, value(string), sub, big, warn}] */
  /* whole numbers for estimates: "≈ −11 dB" */
  TK.int = (x) => String(Math.round(x) || 0).replace('-', '−');
  TK.dBr = (x) => `≈ ${TK.int(x)} dB`;
  /* r.exact: the unrounded value behind a rounded one, for the experiments, which compare two designs; r.verdict: a line in plain words */
  TK.tRO = (r) => ({ ...r, verdict: r.verdict && TK.td(r.verdict), label: r.noT ? r.label : TK.td(r.label), sub: r.sub && (r.rawSub ? r.sub : TK.td(r.sub)), value: typeof r.value === 'string' && /[A-Za-z]{2}/.test(r.value.replace(/<[^>]*>/g, '')) ? TK.td(r.value) : r.value });
  TK.readouts = (host, list) => {
    if (TK._cap) { const w = (TK._cap.warn = TK._cap.warn || {}); const sh = (TK._cap.show = TK._cap.show || {}); list.forEach((r) => { sh[r.label] = TK.tRO(r).value; TK._cap.ro[r.label] = r.exact || sh[r.label]; w[r.label] = !!r.warn; }); return; }
    const R = TK._ref || [];
    host.innerHTML = list.map((r0) => { const r = TK.tRO(r0);
      const refs = R.map((cap, k) => { const rv = (cap.show || cap.ro)[r0.label]; return rv != null ? `<small class="refv r${k}">${TK.refName(k, R.length)}: ${rv}</small>` : ''; }).join('');
      return `<div class="ro${r.big ? ' big' : ''}${r.wide ? ' wide' : ''}${r.warn ? ' warn' : ''}${r.ok ? ' ok' : ''}"><span>${r.label}</span><b>${r.value}</b>${r.verdict ? `<em>${r.verdict}</em>` : ''}${r.sub ? `<small>${r.sub}</small>` : ''}${refs}</div>`; }).join('');
  };
  /* reference designs (up to 3): the module runs again on a detached copy for each stored set of inputs;
     plots then show their curves dashed and readouts their values (TK._ref = [capture, …]) */
  TK.REFMAX = 3;
  TK.refGet = (id) => { const r = store.get('ref:' + id); return Array.isArray(r) ? r.filter((x) => x && typeof x === 'object') : r && typeof r === 'object' ? [r] : []; };
  TK.refSet = (id, list) => { try { if (list && list.length) store.set('ref:' + id, list.slice(-TK.REFMAX)); else localStorage.removeItem('emc:ref:' + id); } catch (e) { /* ignore */ } };
  TK.refAdd = (id, v) => TK.refSet(id, [...TK.refGet(id), v]);
  TK.refRun = (m, ghost) => {
    const refs = TK.refGet(m.id);
    if (!refs.length || !ghost) return null;
    const def = Object.fromEntries(m.inputs.map((d) => [d.id, d.value]));
    return refs.map((ref) => {
      const cap = { plots: {}, ro: {} };
      TK._cap = cap;
      try { m.update({ ...def, ...ref }, ghost); } catch (e) { console.error(e); } finally { TK._cap = null; }
      return cap;
    });
  };
  /* a module's inputs from a design file or share data, checked like designApply */
  TK.cleanInputs = (m, val) => {
    const clean = {}, skipped = [];
    if (!val || typeof val !== 'object' || Array.isArray(val)) return { clean: null, skipped: [m.id] };
    for (const d of m.inputs) {
      const x = val[d.id];
      if (x === undefined) continue;
      if (d.type === 'select') { if (d.options.some((o) => o[0] === x)) clean[d.id] = x; else skipped.push(`${m.id}.${d.id}`); }
      else if (typeof x === 'number' && isFinite(x)) clean[d.id] = x;
      else skipped.push(`${m.id}.${d.id}`);
    }
    return { clean, skipped };
  };
  /* reference from a design file: the module's inputs in that file */
  TK.refFromDesign = (id, obj) => {
    if (!obj || obj.format !== DESIGN || typeof obj.data !== 'object' || !obj.data) throw new Error(TK.t('This is not an EMI/EMC Design Calculators file.'));
    const r = TK.cleanInputs(TK.byId[id], obj.data[id]);
    if (!r.clean) throw new Error(TK.t('This file has no inputs for this module.'));
    TK.refAdd(id, { ...TK.moduleDefaults(id), ...r.clean });
    return r;
  };
  TK.moduleDefaults = (id) => Object.fromEntries(TK.byId[id].inputs.map((d) => [d.id, d.value]));

  /* ---------- animation player ----------
     TK.anim(host, {dur, hold, modes:[[id, label]], setup(stage, mode), draw(t, stage, mode), label(t, mode)}):
     a stage and a bar (play/pause, scrubber, speed, optional mode). t runs 0…dur seconds of animation, holds, then loops.
     It plays only while on screen, never starts by itself under prefers-reduced-motion or in the combined report,
     and keeps its time, mode and play state when the inputs change (the module calls TK.anim again on every update). */
  const reduceMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  TK.anim = (host, o) => {
    if (!host || TK._cap) return null;
    let A = host._an;
    if (!A) {
      host.classList.add('anim');
      host.innerHTML = `<div class="an-stage"></div><div class="an-bar"><button type="button" class="an-play"></button>
        <input type="range" class="an-pos" min="0" max="1000" step="1" value="0" aria-label="${TK.esc(TK.t('Animation time'))}">
        <span class="an-t" aria-live="off"></span><select class="an-mode" hidden aria-label="${TK.esc(TK.t('What the animation shows'))}"></select>
        <select class="an-sp" aria-label="${TK.esc(TK.t('Animation speed'))}">${[0.25, 0.5, 1, 2, 4].map((s) => `<option value="${s}"${s === 1 ? ' selected' : ''}>${s}×</option>`).join('')}</select></div>`;
      A = host._an = { t: 0, user: null, vis: false, raf: 0, last: 0, sp: 1, mode: null, stage: host.querySelector('.an-stage'),
        btn: host.querySelector('.an-play'), pos: host.querySelector('.an-pos'), lab: host.querySelector('.an-t'), sel: host.querySelector('.an-mode') };
      A.auto = !reduceMotion() && !host.closest('.rep-mod');
      A.btn.addEventListener('click', () => { const p = !on(); if (p && A.t >= dur()) A.t = 0; A.user = p; A.last = 0; paint(); loop(); });
      A.pos.addEventListener('input', () => { A.user = false; A.t = (A.pos.value / 1000) * dur(); paint(); });
      host.querySelector('.an-sp').addEventListener('change', (e) => { A.sp = +e.target.value; });
      A.sel.addEventListener('change', () => { A.mode = A.sel.value; A.t = 0; if (A.o.setup) A.o.setup(A.stage, A.mode); paint(); });
      if (typeof IntersectionObserver === 'function') new IntersectionObserver((es) => { A.vis = es[es.length - 1].isIntersecting; A.last = 0; loop(); }).observe(host);
    }
    const dur = () => (typeof A.o.dur === 'function' ? A.o.dur(A.mode) : A.o.dur);
    const on = () => (A.user ?? A.auto);
    function paint() {
      const D = dur(), t = Math.min(A.t, D);
      A.o.draw(t, A.stage, A.mode);
      // a text marked data-fit="w" shrinks to w user units when it is wider (long translations, larger type on phones)
      A.stage.querySelectorAll('text[data-fit]').forEach((x) => {
        const w = +x.dataset.fit, l = x.getComputedTextLength ? x.getComputedTextLength() : 0;
        if (l > w) x.style.fontSize = (parseFloat(getComputedStyle(x).fontSize) * w) / l + 'px';
      });
      A.pos.value = Math.round((t / D) * 1000);
      A.lab.textContent = A.o.label ? A.o.label(t, A.mode) : '';
      const p = on();
      A.btn.textContent = p ? '❚❚' : '▶';
      A.btn.setAttribute('aria-label', TK.t(p ? 'Pause' : 'Play'));
      A.btn.title = A.btn.getAttribute('aria-label');
    }
    function tick(now) {
      A.raf = 0;
      if (!host.isConnected || !on() || !A.vis) { A.last = 0; return; }
      if (A.last) A.t += Math.min(0.1, (now - A.last) / 1000) * A.sp;
      A.last = now;
      if (A.t > dur() + (A.o.hold || 0)) A.t = 0;
      paint();
      A.raf = requestAnimationFrame(tick);
    }
    function loop() { if (!A.raf && on() && A.vis) A.raf = requestAnimationFrame(tick); }
    A.o = o;
    const modes = o.modes || [];
    if (!modes.some((m) => m[0] === A.mode)) A.mode = modes.length ? modes[0][0] : null;
    A.sel.hidden = !modes.length;
    A.sel.innerHTML = modes.map((m) => `<option value="${m[0]}"${m[0] === A.mode ? ' selected' : ''}>${TK.esc(TK.t(m[1]))}</option>`).join('');
    if (o.setup) o.setup(A.stage, A.mode);
    A.t = Math.min(A.t, dur());
    paint();
    loop();
    return A;
  };

  TK.tex = (root) => {
    if (!window.katex) return;
    root.querySelectorAll('[data-tex]').forEach((el) => {
      if (el.dataset.done) return;
      try { katex.render(el.dataset.tex, el, { displayMode: el.tagName === 'DIV', throwOnError: false }); el.dataset.done = 1; } catch (e) {}
    });
  };
})();
