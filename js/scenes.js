/* Animated scenes (TK.anim), each computed from the inputs of its module.
   Harmonics building a pulse, a wave on a shield, a resonating cable, crosstalk, a clamped surge, a wave over a line. */
{
  const E = TK.emc, TAU = 2 * Math.PI, t = TK.t, td = TK.td;
  const S = (TK.scene = {});
  const skip = (host) => !host || TK._cap; // reference runs draw nothing
  const q = (stage, a) => stage.querySelector(a);
  const set = (el, o) => { for (const k in o) el.setAttribute(k, o[k]); };
  const line = (xs, f) => xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x, i).toFixed(1)}`).join('');
  const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${TK.esc(t(label))}">${body}</svg>`;
  const txt = (x, y, s, fit, o = '') => `<text x="${x}" y="${y}" data-fit="${fit}" ${o}>${s}</text>`;
  const arrow = (id, c) => `<marker id="${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="${c}"/></marker>`;

  /* ---------- a pulse built from its harmonics ---------- */
  /* complex Fourier coefficients of the trapezoid: value(t) = mean + Σ Re(c_n e^{j2πnt/T}) */
  S.coef = (w, n) => {
    const om = (TAU * n) / w.T, ds = [[w.amp / w.tr, 0], [-w.amp / w.tr, w.tr], [-w.amp / w.tf, w.tr + w.th], [w.amp / w.tf, w.tr + w.th + w.tf]];
    let re = 0, im = 0;
    for (const [s, x] of ds) { re += s * Math.cos(om * x); im -= s * Math.sin(om * x); }
    const k = -2 / (w.T * om * om);
    return [re * k, im * k];
  };
  S.partial = (w, N, x) => { let y = w.amp * w.duty; for (let n = 1; n <= N; n++) { const [a, b] = S.coef(w, n), p = (TAU * n * x) / w.T; y += a * Math.cos(p) - b * Math.sin(p); } return y; };
  S.shape = (w, x) => { const u = ((x % w.T) + w.T) % w.T, e = w.tr + w.th; return u < w.tr ? (w.amp * u) / w.tr : u < e ? w.amp : u < e + w.tf ? w.amp * (1 - (u - e) / w.tf) : 0; };
  S.spectrum = (host, w, unit) => {
    if (skip(host)) return;
    const card = host.closest('.card');
    if (card) card.hidden = !w.fits;
    if (!w.fits) return;
    const N = 40, x0 = 40, x1 = 300, yb = 170, yt = 50, b0 = 340, bw = 5.9, H = 125;
    const X = span(-0.15 * w.T, 1.35 * w.T, 260), sx = (x) => x0 + ((x + 0.15 * w.T) / (1.5 * w.T)) * (x1 - x0), sy = (y) => yb - (y / w.amp) * (yb - yt);
    const am = Array.from({ length: N }, (_, i) => E.harmonic(w, i + 1)), top = Math.max(...am);
    const h = (a) => Math.max(1, H * (1 + (20 * Math.log10(Math.max(a, 1e-30) / top)) / 60)); // 60 dB range
    const base = X.map(() => w.amp * w.duty), sums = [base];
    for (let n = 1; n <= N; n++) { const [a, b] = S.coef(w, n); sums.push(X.map((x, i) => sums[n - 1][i] + a * Math.cos((TAU * n * x) / w.T) - b * Math.sin((TAU * n * x) / w.T))); }
    const path = (ys) => ys.map((y, i) => `${i ? 'L' : 'M'}${sx(X[i]).toFixed(1)} ${sy(y).toFixed(1)}`).join('');
    const D = 12, at = (tt) => Math.min(N, Math.floor(Math.pow(tt / D, 1.6) * N + 1));
    TK.anim(host, {
      id: 'spectrum', dur: D, hold: 2,
      setup(st) {
        st.innerHTML = svg(600, 205, 'A clock pulse built up from its harmonics, next to the bars of its spectrum',
          txt(x0, 26, t('Sum of the harmonics so far'), 260) + txt(b0, 26, t('Harmonics, 60 dB range'), 240)
          + `<path d="M${x0} ${yb}H${x1}M${b0 - 4} ${yb}H${b0 + N * bw}" class="s-ink" style="stroke-width:1.2"/>
          <path d="${path(X.map((x) => S.shape(w, x)))}" fill="none" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="4 3"/>
          <path data-one fill="none" stroke="var(--s2)" stroke-width="1.4"/><path data-sum fill="none" stroke="var(--s1)" stroke-width="2.6" stroke-linejoin="round"/>
          ${am.map((a, i) => `<rect data-b="${i + 1}" x="${(b0 + i * bw).toFixed(1)}" y="${(yb - h(a)).toFixed(1)}" width="4.2" height="${h(a).toFixed(1)}" rx="1" fill="var(--line2)"/>`).join('')}`
          + txt(b0, 190, TK.si(1 / w.T, 'Hz'), 80, 'class="mt"') + txt(b0 + N * bw, 190, TK.si(N / w.T, 'Hz'), 80, 'class="mt" text-anchor="end"'));
        st._bars = st.querySelectorAll('[data-b]');
      },
      draw(tt, st) {
        const n = at(tt), [a, b] = S.coef(w, n);
        q(st, '[data-sum]').setAttribute('d', path(sums[n]));
        q(st, '[data-one]').setAttribute('d', path(X.map((x) => w.amp * w.duty + a * Math.cos((TAU * n * x) / w.T) - b * Math.sin((TAU * n * x) / w.T))));
        (st._bars || []).forEach((r, i) => r.setAttribute('fill', i + 1 === n ? 'var(--s2)' : i < n ? 'var(--s1)' : 'var(--line2)'));
      },
      label: (tt) => { const n = at(tt); return td(`harmonics 1 to ${n}`) + ` · ${TK.si(n / w.T, 'Hz')}`; },
    });
  };

  /* ---------- a wave meets the shield ---------- */
  S.shield = (host, o) => { // o: {f, SE, sheet, ap, delta, t, L}
    if (skip(host)) return;
    const wx = 270, ww = 26, lam = 88, D = 8, k = TAU / lam, w = (TAU * 2) / 2; // two seconds per... drawn period 1 s
    const amp = Math.pow(10, -Math.min(o.SE, 60) / 20), slot = Math.max(4, Math.min(70, (lam * o.L * o.f) / E.c0)), mid = 120;
    const lx = span(20, wx, 90), rx = span(wx + ww, 590, 110), vis = Math.max(0.12, Math.min(1, 1 - o.ap / 70));
    const tau = o.t / o.delta, show = Math.min(tau, 6); // the strip shows at most six skin depths
    TK.anim(host, {
      id: 'shield', dur: D, hold: 0,
      setup(st) {
        st.innerHTML = svg(600, 292, 'A wave comes in from the left, is reflected by the shield and leaks through the slot',
          `<defs>${arrow('sha', 'var(--s1)')}${arrow('shb', 'var(--s2)')}<clipPath id="shc"><rect x="${wx + ww}" y="10" width="${600 - wx - ww}" height="196"/></clipPath></defs>`
          + txt(20, 22, t('incoming wave'), 200) + txt(20, 202, t('reflected wave'), 200, 'class="mt"') + txt(590, 22, td(`behind the shield: −${TK.num(o.SE, 3)} dB`), 270, 'text-anchor="end"')
          + `<path data-in fill="none" stroke="var(--s1)" stroke-width="2.4"/><path data-re fill="none" stroke="var(--s2)" stroke-width="1.8"/>
          <path d="M150 34H190" stroke="var(--s1)" stroke-width="2" marker-end="url(#sha)"/><path d="M190 186H150" stroke="var(--s2)" stroke-width="2" marker-end="url(#shb)"/>
          <g clip-path="url(#shc)" data-rings>${[0, 1, 2, 3, 4].map(() => `<circle cx="${wx + ww}" cy="${mid}" r="0" fill="none" stroke="var(--s1)" stroke-width="2"/>`).join('')}</g>
          <path data-out fill="none" stroke="var(--s1)" stroke-width="2"/>
          <rect x="${wx}" y="10" width="${ww}" height="${(mid - slot / 2 - 10).toFixed(1)}" class="f-body"/><rect x="${wx}" y="${(mid + slot / 2).toFixed(1)}" width="${ww}" height="${(206 - mid - slot / 2).toFixed(1)}" class="f-body"/>`
          + txt(wx + ww + 10, 202, td(`slot ${TK.si(o.L, 'm')}, λ/2 = ${TK.si(E.c0 / (2 * o.f), 'm')}`), 290, 'class="mt"')
          + `<g transform="translate(20 222)"><rect x="0" y="0" width="560" height="42" class="f-body" style="stroke-width:1.2"/><path data-skin fill="var(--s1)" opacity=".55"/></g>`
          + txt(20, 284, td(`inside the metal, first ${TK.num(show, 2)} of ${TK.num(tau, 3)} skin depths: −${TK.num(8.69 * tau, 3)} dB over the whole thickness`), 560, 'class="mt"'));
      },
      draw(tt, st) {
        const p = w * tt;
        q(st, '[data-in]').setAttribute('d', line(lx, (x) => 80 - 26 * Math.cos(k * (x - wx) - p)));
        q(st, '[data-re]').setAttribute('d', line(lx, (x) => 152 + 20 * Math.cos(k * (x - wx) + p)));
        q(st, '[data-out]').setAttribute('d', line(rx, (x) => mid - 26 * amp * Math.cos(k * (x - wx - ww) - p)));
        const ph = (p / TAU) % 1;
        st.querySelectorAll('[data-rings] circle').forEach((c, i) => { const r = (i + ph) * lam; set(c, { r: r.toFixed(1), opacity: (vis * Math.max(0, 1 - r / 330) * 0.8).toFixed(3) }); });
        // field in the metal: e^(−x/δ), drawn over the full thickness, moving with its own phase
        const n = 140, xs = span(0, 560, n), y = (x) => 21 - 19 * Math.exp((-x / 560) * show) * Math.cos((x / 560) * show - p);
        q(st, '[data-skin]').setAttribute('d', line(xs, y) + `L560 21L0 21Z`);
      },
      label: () => td(`f = ${TK.si(o.f, 'Hz')}`) + ' · ' + t(o.ap < o.sheet ? 'the slot leaks more than the metal' : 'the metal leaks more than the slot'),
    });
  };

  /* ---------- a cable resonating: current along the cable and its radiation pattern while the frequency rises ---------- */
  S.fields = (host, o) => { // o: {L, I, r}
    if (skip(host)) return;
    const D = 16, u = (tt) => 0.1 * Math.pow(25, tt / D), cx = 110, y0 = 30, y1 = 230, px = 300, py = 130;
    const fOf = (x) => (x * E.c0) / o.L, us = TK.logspace(0.1, 2.5, 160), pk = us.map((x) => E.dBuV(E.cablePeak(fOf(x), o.L, o.I, o.r).E)), hi = Math.max(...pk), lo = hi - 45;
    const gx = (x) => 430 + (Math.log(x / 0.1) / Math.log(25)) * 155, gy = (d) => 190 - ((Math.max(lo, d) - lo) / (hi - lo)) * 130;
    const zs = span(-0.5, 0.5, 60);
    TK.anim(host, {
      id: 'fields', dur: D, hold: 1,
      setup(st) {
        st.innerHTML = svg(600, 262, 'The current along a cable, its radiation pattern and the strongest field while the frequency rises',
          txt(20, 18, t('current along the cable'), 180) + txt(px, 18, t('radiation pattern'), 170, 'text-anchor="middle"') + txt(590, 18, t('strongest field'), 150, 'text-anchor="end"')
          + `<path data-ip fill="var(--s2)" opacity=".18"/><path data-i fill="none" stroke="var(--s2)" stroke-width="2.4"/><path d="M${cx} ${y0}V${y1}" class="s-ink" style="stroke-width:4;stroke-linecap:round"/>
          <path d="M${px} ${py - 95}V${py + 95}M${px - 95} ${py}H${px + 95}" stroke="var(--line2)" stroke-dasharray="3 4"/><path d="M${px} ${py - 26}V${py + 26}" class="s-ink" style="stroke-width:3"/><path data-p fill="var(--s1)" fill-opacity=".2" stroke="var(--s1)" stroke-width="2"/>
          <path d="${us.map((x, i) => `${i ? 'L' : 'M'}${gx(x).toFixed(1)} ${gy(pk[i]).toFixed(1)}`).join('')}" fill="none" stroke="var(--s1)" stroke-width="1.8"/><path d="M430 190H585" class="s-ink" style="stroke-width:1.2"/>
          ${[0.5, 1, 1.5, 2].map((x) => `<path d="M${gx(x).toFixed(1)} 60V190" stroke="var(--line2)" stroke-dasharray="3 4"/>`).join('')}<circle data-d r="5" class="f-acc"/>`
          + txt(gx(0.5), 206, 'λ/2', 40, 'class="mt" text-anchor="middle"') + txt(gx(1), 206, 'λ', 30, 'class="mt" text-anchor="middle"') + txt(430, 236, td(`${TK.si(fOf(0.1), 'Hz')} to ${TK.si(fOf(2.5), 'Hz')}`), 160, 'class="mt"')
          + txt(20, 254, td(`cable length ${TK.si(o.L, 'm')}`), 200, 'class="mt"'));
      },
      draw(tt, st) {
        const x = Math.min(2.5, u(tt)), f = fOf(x), h = Math.PI * x, Im = 1 / Math.max(0.05, Math.max(...zs.map((z) => Math.abs(Math.sin(h * (1 - 2 * Math.abs(z))))))), cs = Math.cos(TAU * 0.8 * tt);
        const I = (z) => Im * Math.sin(h * (1 - 2 * Math.abs(z))), Y = (z) => y0 + (z + 0.5) * (y1 - y0);
        const d = (k) => zs.map((z, i) => `${i ? 'L' : 'M'}${(cx + 55 * k * I(z)).toFixed(1)} ${Y(z).toFixed(1)}`).join('');
        q(st, '[data-i]').setAttribute('d', d(cs)); q(st, '[data-ip]').setAttribute('d', d(1) + 'Z' + d(-1) + 'Z');
        const th = span(0, TAU, 180), e = th.map((a) => E.cableE(f, o.L, o.I, o.r, Math.acos(Math.cos(a)))), m = Math.max(...e) || 1;
        q(st, '[data-p]').setAttribute('d', th.map((a, i) => { const R = (88 * e[i]) / m; return `${i ? 'L' : 'M'}${(px + R * Math.sin(a)).toFixed(1)} ${(py - R * Math.cos(a)).toFixed(1)}`; }).join('') + 'Z');
        set(q(st, '[data-d]'), { cx: gx(x).toFixed(1), cy: gy(E.dBuV(E.cablePeak(f, o.L, o.I, o.r).E)).toFixed(1) });
      },
      label: (tt) => { const x = Math.min(2.5, u(tt)); return td(`L = ${TK.num(x, 2)} λ at ${TK.si(fOf(x), 'Hz')}`) + ' · ' + t(x < 0.35 ? 'short: a weak antenna, one broad lobe' : x < 0.65 ? 'half a wave: the cable resonates' : x < 1.1 ? 'the pattern narrows' : 'long: several lobes in different directions'); },
    });
  };

  /* ---------- an edge passes the neighbour ---------- */
  S.coupling = (host, o) => { // o: {tr, VL, x (crosstalk result)}
    if (skip(host)) return;
    const D = 7, x = o.x, m = Math.max(Math.abs(x.ne), Math.abs(x.fe), 1e-12), T = 3 * o.tr, big = Math.max(x.neC + x.neL, 1e-30);
    const on = (s) => s >= o.tr && s <= 2 * o.tr, xa = 130, xb = 470;
    const tx = (x0, s) => x0 + (s / T) * 100;
    const trace = (x0, v, s1) => { let d = `M${x0} 215`; for (const [a, y] of [[1, 0], [1, v], [2, v], [2, 0], [3, 0]]) { const s = Math.min(a * o.tr, s1); d += `L${tx(x0, s).toFixed(1)} ${(215 - (a * o.tr <= s1 || (a === 2 && y !== 0 && s1 > o.tr) || (a === 3 && s1 > 2 * o.tr) ? y / m : 0) * 32).toFixed(1)}`; if (a * o.tr > s1) break; } return d; };
    TK.anim(host, {
      id: 'coupling', dur: D, hold: 0.8,
      setup(st) {
        const arc = Array.from({ length: 7 }, (_, i) => `<path data-c d="M${160 + i * 46} 58V112" stroke="var(--s3)" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`).join('');
        st.innerHTML = svg(600, 262, 'A voltage step on one conductor pushes a pulse into its neighbour, seen at both ends',
          `<defs>${arrow('cpc', 'var(--s3)')}${arrow('cpl', 'var(--s4)')}</defs>`
          + txt(300, 22, t('source line: voltage and current step up'), 340, 'text-anchor="middle"') + `<path d="M${xa} 50H${xb}" stroke="var(--line2)" stroke-width="8" stroke-linecap="round"/><path data-src d="M${xa} 50H${xb}" stroke="var(--s1)" stroke-width="8" stroke-linecap="round" opacity="0"/>${arc}
          <path d="M${xa} 120H${xb}" stroke="var(--ink)" stroke-width="8" stroke-linecap="round" opacity=".55"/>`
          + `<g data-k opacity="0"><path d="M290 138H${(290 - 20 - 100 * Math.min(1, x.neC / big)).toFixed(0)}M310 138H${(330 + 100 * Math.min(1, x.neC / big)).toFixed(0)}" stroke="var(--s3)" stroke-width="3" marker-end="url(#cpc)" marker-start="none"/><path d="M350 152H${(330 - 160 * Math.min(1, x.neL / big)).toFixed(0)}" stroke="var(--s4)" stroke-width="3" marker-end="url(#cpl)"/></g>`
          + txt(xb + 12, 142, t('capacitive: both ways'), 115, 'style="fill:var(--s3)"') + txt(xb + 12, 158, t('inductive: one way'), 115, 'style="fill:var(--s4)"')
          + `<rect x="30" y="178" width="120" height="74" rx="6" class="f-body" style="stroke-width:1.2"/><rect x="450" y="178" width="120" height="74" rx="6" class="f-body" style="stroke-width:1.2"/><path data-ne fill="none" stroke="var(--s1)" stroke-width="2.4"/><path data-fe fill="none" stroke="var(--s2)" stroke-width="2.4"/>`
          + txt(160, 206, `${t('Near end')}: ${TK.si(x.ne, 'V')}`, 135) + txt(440, 240, `${t('Far end')}: ${TK.si(x.fe, 'V')}`, 135, 'text-anchor="end"'));
      },
      draw(tt, st) {
        const s = (tt / D) * T, r = Math.max(0, Math.min(1, s / o.tr - 1));
        q(st, '[data-src]').setAttribute('opacity', r.toFixed(2));
        q(st, '[data-k]').setAttribute('opacity', on(s) ? 1 : 0);
        st.querySelectorAll('[data-c]').forEach((c) => set(c, { 'stroke-dashoffset': (-tt * 26).toFixed(1), opacity: on(s) ? 1 : 0.2 }));
        q(st, '[data-ne]').setAttribute('d', trace(40, x.ne, s)); q(st, '[data-fe]').setAttribute('d', trace(460, x.fe, s));
      },
      label: (tt) => { const s = (tt / D) * T; return td(`t = ${TK.si(s, 's')}`) + ' · ' + t(s < o.tr ? 'steady: nothing couples' : s <= 2 * o.tr ? 'during the edge, current flows into the neighbour' : 'steady again: the crosstalk is over'); },
    });
  };

  /* ---------- a surge meets the clamp ---------- */
  S.suppressor = (host, r, o) => { // r: E.suppress result; o: {Vw, gdt}
    if (skip(host)) return;
    const D = 9, n = r.t.length - 1, Tm = r.t[n], idx = (tt) => Math.min(n, Math.round(Math.pow(tt / D, 2.2) * n)), vm = Math.max(...r.vo.map(Math.abs), o.Vw), im = r.ipk || 1;
    const x0 = 330, x1 = 585, gx = (s) => x0 + Math.pow(s / Tm, 1 / 2.2) * (x1 - x0), gy = (v) => 128 - (v / vm) * 92, pts = Array.from({ length: 221 }, (_, i) => Math.round(Math.pow(i / 220, 2.2) * n));
    const pth = (a, last) => { let d = ''; for (const i of pts) { if (i > last) break; d += `${d ? 'L' : 'M'}${gx(r.t[i]).toFixed(1)} ${gy(a[i]).toFixed(1)}`; } return d || 'M0 0'; };
    let run = 0, lt = 0;
    TK.anim(host, {
      id: 'suppressor', dur: D, hold: 1,
      setup(st) {
        run = 0;
        st.innerHTML = svg(600, 245, 'The surge current flows through the suppressor while the voltage across the protected circuit stays low',
          `<path d="M30 60H90M130 60H270V90M270 150V190H30V60M190 60V90M190 150V190" class="s-ink"/><rect x="90" y="50" width="40" height="20" class="f-body"/><circle cx="30" cy="125" r="18" class="f-body"/><path d="M20 130q5 -18 9 -8t11 6" class="s-acc"/>
          <rect data-dev x="174" y="90" width="32" height="60" rx="5" class="f-body"/><rect x="250" y="90" width="40" height="60" rx="4" class="f-body"/><g data-dots>${Array.from({ length: 16 }, () => '<circle r="4" fill="var(--s2)"/>').join('')}</g>`
          + txt(110, 40, t('source impedance'), 130, 'class="mt" text-anchor="middle"') + txt(182, 212, t('suppressor'), 100, 'text-anchor="middle"') + txt(290, 212, t('your circuit'), 100, 'text-anchor="end"')
          + txt(x0, 20, t('voltage without and with the suppressor'), 255)
          + `<path d="M${x0} 128H${x1}" class="s-ink" style="stroke-width:1.2"/><path d="M${x0} ${gy(o.Vw).toFixed(1)}H${x1}" stroke="var(--warn)" stroke-dasharray="6 4"/>`
          + txt(x1, (gy(o.Vw) - 5).toFixed(1), t('withstand level'), 130, 'text-anchor="end" style="fill:var(--warn)"')
          + `<path data-o fill="none" stroke="var(--mute)" stroke-width="1.6" stroke-dasharray="5 3"/><path data-c fill="none" stroke="var(--s1)" stroke-width="2.6"/><circle data-p r="4.5" class="f-acc"/>`);
      },
      draw(tt, st) {
        const i = idx(tt), f = r.ic[i] / im, a = Math.abs(f);
        if (tt > lt) run += Math.min(0.1, tt - lt) * f * 260; lt = tt;
        q(st, '[data-o]').setAttribute('d', pth(r.vo, i)); q(st, '[data-c]').setAttribute('d', pth(r.vc, i));
        set(q(st, '[data-p]'), { cx: gx(r.t[i]).toFixed(1), cy: gy(r.vc[i]).toFixed(1) });
        q(st, '[data-dev]').setAttribute('style', `fill:color-mix(in srgb,var(--s2) ${Math.round(a * 75)}%,var(--panel2))`);
        // loop: source → impedance → suppressor → back; 580 units long
        const P = 160 + 130 + 160 + 130;
        st.querySelectorAll('[data-dots] circle').forEach((c, k) => { const s = (((k * P) / 16 + run) % P + P) % P; const [x, y] = s < 160 ? [30 + s, 60] : s < 290 ? [190, s - 100] : s < 450 ? [190 - (s - 290), 190] : [30, 190 - (s - 450)]; set(c, { cx: x.toFixed(1), cy: y.toFixed(1), opacity: Math.min(1, a * 4).toFixed(2) }); });
      },
      label: (tt) => { const i = idx(tt); return `${td(`t = ${TK.si(r.t[i], 's')}`)} · ${TK.si(r.ic[i], 'A')} · ${TK.si(r.vc[i], 'V')}`; },
    });
  };

  /* ---------- a wave over a two-wire line ---------- */
  S.fieldline = (host, o) => { // o: {s, f, E, V: {a, b, c}}
    if (skip(host)) return;
    const D = 6, be = (TAU * o.f * o.s) / E.c0, x0 = 90, x1 = 480, n = 14, vm = Math.max(o.V.a, o.V.b, o.V.c, 1e-30);
    const kd = Math.min(be, 3 * TAU); // drawn phase along the line; more than three waves would only blur
    TK.anim(host, {
      id: 'fieldline', dur: D, hold: 0, modes: [['a', 'E vertical, wave from the side'], ['b', 'E vertical, wave along the line'], ['c', 'E along the wires, wave from above']],
      setup(st, mode) {
        st.innerHTML = svg(600, 215, 'Field arrows of a passing wave over a two-wire line, and the voltage they leave at the load',
          `<defs>${arrow('fla', 'var(--s2)')}</defs><path d="M${x0} 70H${x1}M${x0} 140H${x1}" class="s-ink" style="stroke-width:4"/><rect x="${x0 - 12}" y="80" width="24" height="50" class="f-body"/><rect x="${x1 - 12}" y="80" width="24" height="50" class="f-body"/>
          <g data-e>${Array.from({ length: n }, () => '<path stroke="var(--s2)" stroke-width="2" fill="none" marker-end="url(#fla)"/>').join('')}</g>`
          + txt(x0, 165, 'Z₁', 40, 'text-anchor="middle"') + txt(x1, 165, 'Z₂', 40, 'text-anchor="middle"')
          + `<rect x="525" y="40" width="26" height="130" rx="4" class="f-body" style="stroke-width:1.2"/><path d="M521 105H555" stroke="var(--mute)"/><rect data-v x="528" width="20" fill="var(--s1)"/>`
          + txt(538, 30, t('load voltage'), 110, 'text-anchor="middle"') + txt(538, 188, TK.si(o.V[mode || 'a'], 'V'), 110, 'text-anchor="middle"')
          + txt((x0 + x1) / 2, 200, td(`line ${TK.si(o.s, 'm')} = ${TK.num(o.s / E.lambda(o.f), 2)} λ`), 360, 'class="mt" text-anchor="middle"') + txt((x0 + x1) / 2, 26, t(mode === 'c' ? 'E along the wires: both wires get nearly the same push, only the difference counts' : mode === 'b' ? 'the wave runs along the line: the push arrives later at the far end' : 'the whole line is pushed at the same moment'), 400, 'text-anchor="middle"'));
      },
      draw(tt, st, mode) {
        const p = TAU * 0.5 * tt;
        st.querySelectorAll('[data-e] path').forEach((a, i) => {
          const u = (i + 0.5) / n, x = x0 + 14 + u * (x1 - x0 - 28);
          if (mode === 'c') { const w = 12 * Math.cos(p), y = i % 2 ? 56 : 154; a.setAttribute('d', `M${(x - w).toFixed(1)} ${y}H${(x + w).toFixed(1)}`); a.setAttribute('opacity', Math.min(1, Math.abs(w) / 4).toFixed(2)); return; }
          const w = 27 * Math.cos(p - (mode === 'b' ? kd * u : 0));
          a.setAttribute('d', `M${x.toFixed(1)} ${(105 + w).toFixed(1)}V${(105 - w).toFixed(1)}`); a.setAttribute('opacity', Math.min(1, Math.abs(w) / 6).toFixed(2));
        });
        const h = 62 * (o.V[mode || 'a'] / vm) * Math.cos(p); set(q(st, '[data-v]'), { y: (105 - Math.max(0, h)).toFixed(1), height: Math.abs(h).toFixed(1) });
      },
      label: () => td(`${TK.si(o.f, 'Hz')} at ${TK.si(o.E, 'V/m')}`),
    });
  };
}
