/* Module: ventilation grilles and the case around them (§14.2.3.2, Fig. 14.14, §14.1.3.1, eqs. 14.3–14.4) */
{
  const E = TK.emc, mm = 1e-3;
  const SHAPES = { rv: 'Round, staggered', rg: 'Round, in line', qg: 'Square, in line', hv: 'Hexagonal' };
  const sizeTxt = (x) => `${TK.num(x / mm, 3)} mm`;
  const pct = (x) => `${TK.num(x * 100, 3)} %`;
  /* the inputs of a pattern, applied through the input panel so that they are stored like a typed value */
  const setInputs = (el, vals) => {
    for (const [k, x] of Object.entries(vals)) {
      const inp = el.querySelector(`.inputs [data-k="${k}"]`);
      if (!inp || inp.disabled) return;
      inp.value = x;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };
  const patternInputs = (c) => ({ shape: c.shape, grid: c.grid, d: +(c.d / mm).toFixed(2), p: +(c.p / mm).toFixed(2) });

  /* the grille to scale, a close-up with the dimensions and a cross-section through the sheet */
  function grilleSVG(g, v, f, ok, pid) {
    const T = TK.td, s = Math.min(250 / v.W, 230 / v.H), pw = v.W * s, ph = v.H * s, px = 20 + (250 - pw) / 2, py = 22;
    const hole = (cx, cy, k) => {
      const d = g.d / mm * k;
      if (g.shape === 'r') return `<circle cx="${cx}" cy="${cy}" r="${d / 2}"/>`;
      if (g.shape === 'q') return `<rect x="${cx - d / 2}" y="${cy - d / 2}" width="${d}" height="${d}"/>`;
      if (g.shape === 'h') { const R = d / Math.sqrt(3); return `<polygon points="${[0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${cx + R * Math.cos(a)},${cy + R * Math.sin(a)}`; }).join(' ')}"/>`; }
      const L = g.sl / mm * k; return `<rect x="${cx - d / 2}" y="${cy - L / 2}" width="${d}" height="${L}" rx="${d / 2}"/>`;
    };
    // pattern tile: in line one hole; staggered rows half a pitch apart; slots in columns
    const P = (g.p / mm) * s, stag = g.grid === 'v' && g.shape !== 's';
    const tw = P, th = g.shape === 's' ? ((g.sl + Math.max(0, g.p - g.d)) / mm) * s : stag ? P * Math.sqrt(3) : P;
    const holesIn = stag ? [[0, 0], [tw, 0], [0, th], [tw, th], [tw / 2, th / 2]] : [[tw / 2, th / 2]];
    const small = (g.d / mm) * s < 0.8;
    let o = `<defs><pattern id="${pid}" patternUnits="userSpaceOnUse" x="${px}" y="${py}" width="${tw}" height="${th}">${holesIn.map(([x, y]) => hole(x, y, s)).join('')}</pattern>
      <clipPath id="${pid}c"><rect x="300" y="22" width="150" height="128" rx="8"/></clipPath></defs>`;
    o += `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" class="f-body" style="stroke:${ok ? 'var(--ok)' : 'var(--warn)'};stroke-width:3"/>`;
    o += small ? `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" style="fill:var(--bg);opacity:${Math.min(0.9, g.oa)}"/>`
      : `<rect x="${px}" y="${py}" width="${pw}" height="${ph}" style="fill:url(#${pid});--h:0" class="vt-holes"/>`;
    // the λ/2 patch that sets how many holes count
    const L2 = (E.lambda(f) / 2 / mm) * s;
    const dash = 'fill:none;stroke:var(--acc);stroke-width:2;stroke-dasharray:6 4', cy = Math.max(py + ph, 186) + 22;
    if (L2 < Math.min(pw, ph)) o += `<rect x="${px}" y="${py}" width="${L2}" height="${L2}" style="${dash}"/>`;
    o += `<text x="20" y="${cy}" class="mt">${TK.esc(T(`${TK.num(v.W, 4)} × ${TK.num(v.H, 4)} mm, ${g.nTot} holes`))}</text>`;
    o += L2 < Math.min(pw, ph) ? `<rect x="20" y="${cy + 7}" width="12" height="12" style="${dash}"/><text x="38" y="${cy + 18}" class="mt">${TK.esc(T(`λ/2 at ${TK.si(f, 'Hz')}`))}</text>`
      : `<text x="20" y="${cy + 18}" class="mt">${TK.esc(TK.t('λ/2 is larger than the grille: every hole counts'))}</text>`;
    if (small) o += `<text x="20" y="${cy + 36}" class="mt">${TK.esc(TK.t('Holes too small to draw at this scale'))}</text>`;
    // close-up
    const z = g.shape === 's' ? Math.min(140 / (2.6 * (g.p / mm)), 120 / (1.3 * (g.sl / mm + g.p / mm))) : 140 / (2.6 * (g.p / mm)), D = (g.d / mm) * z, PZ = (g.p / mm) * z;
    let cu = '';
    const rowH = g.shape === 's' ? ((g.sl + Math.max(0, g.p - g.d)) / mm) * z : stag ? (PZ * Math.sqrt(3)) / 2 : PZ;
    for (let r = -1; r < 4; r++) for (let c = -1; c < 5; c++) cu += hole(312 + D / 2 + c * PZ + (stag && r % 2 ? PZ / 2 : 0), 40 + D / 2 + r * rowH, z);
    o += `<rect x="300" y="22" width="150" height="128" rx="8" class="f-body" style="stroke-width:1"/><g clip-path="url(#${pid}c)" style="fill:var(--bg)">${cu}</g>`;
    const y0 = 40 + D / 2 + (g.shape === 's' ? 0 : 0);
    o += `<g class="vt-dim"><line x1="${312}" y1="${y0}" x2="${312 + D}" y2="${y0}"/><line x1="${312 + D / 2}" y1="${y0 + D / 2 + 8}" x2="${312 + D / 2 + PZ}" y2="${y0 + D / 2 + 8}"/></g>`;
    o += `<text x="304" y="166" class="mt">${TK.esc(`d = ${sizeTxt(g.d)} · p = ${sizeTxt(g.p)}`)}</text>`;
    o += `<text x="304" y="182" class="mt">${TK.esc(T(`web ${sizeTxt(g.p - g.d)}`))}</text>`;
    // cross-section through the sheet
    const tz = Math.max(4, Math.min(46, (g.t / mm) * z)), yc = 200;
    let cs = `<rect x="300" y="${yc}" width="150" height="${tz}" class="f-ink" style="opacity:.75"/>`;
    for (let c = 0; c < 6; c++) { const x = 312 + c * PZ; if (x + D < 450) cs += `<rect x="${x}" y="${yc - 1}" width="${D}" height="${tz + 2}" style="fill:var(--panel)"/>`; }
    o += cs + `<text x="304" y="${yc + tz + 16}" class="mt">${TK.esc(`t = ${sizeTxt(g.t)} · t/d = ${TK.num(g.t / g.d, 3)}`)}</text>`;
    return `<svg viewBox="0 0 460 ${cy + (small ? 44 : 26)}" role="img" aria-label="${TK.esc(TK.t('The grille to scale, a close-up and a cross-section through the sheet'))}">${o}</svg>`;
  }

  /* the case in perspective with the vent and the slot, and the field of its lowest resonance */
  function caseSVG(v, m1, box) {
    const T = TK.td, a = v.bx, b = v.by, d = v.bz, s = Math.min(190 / (a + 0.5 * d * 0.7), 170 / (b + 0.5 * d * 0.7));
    const W = a * s, H = b * s, dx = 0.5 * d * s * 0.7, dy = 0.5 * d * s * 0.7, x0 = 20, y0 = 30 + dy;
    let o = `<polygon points="${x0},${y0} ${x0 + dx},${y0 - dy} ${x0 + W + dx},${y0 - dy} ${x0 + W},${y0}" class="f-body" style="opacity:.6"/>`;
    o += `<polygon points="${x0 + W},${y0} ${x0 + W + dx},${y0 - dy} ${x0 + W + dx},${y0 + H - dy} ${x0 + W},${y0 + H}" class="f-body" style="opacity:.8"/>`;
    o += `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" class="f-body"/>`;
    const gw = Math.min(W * 0.9, v.W * s), gh = Math.min(H * 0.9, v.H * s);
    o += `<rect x="${x0 + (W - gw) / 2}" y="${y0 + (H - gh) / 2}" width="${gw}" height="${gh}" style="fill:var(--acc-soft);stroke:var(--acc);stroke-dasharray:3 2"/>`;
    if (box) {
      const sw = Math.min(W * 0.98, box.l / mm * s), sh = Math.max(1.5, Math.min(H * 0.98, box.w / mm * s));
      o += `<rect x="${x0 + (W - sw) / 2}" y="${y0 + (H - sh) / 2}" width="${sw}" height="${sh}" class="f-ink"/>`;
      const fr = box.p / box.d;
      o += `<circle cx="${x0 + W / 2 + dx * fr}" cy="${y0 + H / 2 - dy * fr}" r="4" style="fill:var(--s2)"/>`;
    }
    const fronts = [TK.t('Front: the grille (dashed) and the slot; dot: the point inside'), TK.t('Front: the grille (dashed)')];
    const capL = `${TK.esc(T(`${TK.num(a, 4)} × ${TK.num(b, 4)} × ${TK.num(d, 4)} mm`))}<br>${TK.esc(fronts[box ? 0 : 1])}`;
    // field of the lowest mode on a cut through the middle
    const idx = [['x', m1.k, a], ['y', m1.m, b], ['z', m1.n, d]], nz = idx.filter((x) => x[1] > 0).sort((p, q) => q[2] - p[2]).slice(0, 2);
    const [u, w] = nz[0][0] < nz[1][0] ? nz : [nz[1], nz[0]];
    const views = [TK.t('Electric field, seen from above'), TK.t('Electric field, seen from the front'), TK.t('Electric field, seen from the side')];
    const view = views[u[0] === 'x' && w[0] === 'z' ? 0 : u[0] === 'x' ? 1 : 2];
    const hs = Math.min(190 / u[2], 130 / w[2]), HW = u[2] * hs, HH = w[2] * hs, hx = 250 + (190 - HW) / 2, hy = 24;
    const NX = 28, NY = 18;
    let hm = '';
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
      const val = Math.abs(Math.sin((u[1] * Math.PI * (i + 0.5)) / NX) * Math.sin((w[1] * Math.PI * (j + 0.5)) / NY));
      hm += `<rect x="${hx + (i * HW) / NX}" y="${hy + (j * HH) / NY}" width="${HW / NX + 0.4}" height="${HH / NY + 0.4}" style="fill:var(--s2);opacity:${(0.06 + 0.9 * val * val).toFixed(3)}"/>`;
    }
    o += hm + `<rect x="${hx}" y="${hy}" width="${HW}" height="${HH}" style="fill:none;stroke:var(--ink)"/>`;
    const capR = `${TK.esc(T(`Lowest resonance ${TK.si(m1.f, 'Hz')}, mode (${m1.k}, ${m1.m}, ${m1.n})`))}<br>${TK.esc(view)}`;
    const Hh = Math.max(y0 + H + 8, hy + HH + 8);
    return `<svg viewBox="0 0 460 ${Hh}" role="img" aria-label="${TK.esc(TK.t('The case with its vent, and the electric field of its lowest resonance'))}">${o}</svg>
      <div class="vt-cap"><small>${capL}</small><small>${capR}</small></div>`;
  }

  TK.register({
    id: 'vent', short: 'Vents', title: 'Vent and grille designer', area: 'Shielding', chapter: '14.2.3, 14.1.3',
    blurb: 'Shielding of perforated sheet, mesh and honeycomb vents with hole size, pitch and thickness, the airflow they cost, a search for the most open pattern that meets a target, and the resonances of the case around them.',
    lede: 'Many small holes shield better than a few large ones, and a thick sheet better than a thin one. Find the most open grille that still meets your target, and see where the case itself resonates.',
    presets: [
      { name: 'Book: 100 holes of 4 mm', values: { shape: 'r', grid: 'g', d: 4, p: 6, t: 0.5, W: 60, H: 60, count: 'all', se: 20, f: 1000, Q: 10, ls: 0 } },
      { name: 'Desktop PC: rear 120 mm fan grille, Rv 5-6 in 0.8 mm steel', values: { shape: 'r', grid: 'v', d: 5, p: 6, t: 0.8, W: 115, H: 115, count: 'patch', se: 20, f: 3000, Q: 85, pf: 25, web: 1, dmin: 1, bx: 200, by: 450, bz: 450, ls: 0 } },
      { name: '1U server: front bezel with 3 mm hexagons in 1 mm steel', values: { shape: 'h', grid: 'v', d: 3, p: 3.8, t: 1, W: 430, H: 40, count: 'patch', se: 20, f: 6000, Q: 200, pf: 150, web: 0.6, dmin: 1, bx: 430, by: 44, bz: 600, ls: 0 } },
      { name: 'Honeycomb panel: 3.2 mm cells, 12.7 mm deep', values: { shape: 'h', grid: 'v', d: 3.2, p: 3.25, t: 12.7, W: 300, H: 300, count: 'patch', se: 80, f: 10000, Q: 500, pf: 100, web: 0.05, dmin: 0.2, ls: 0 } },
      { name: 'Book Fig. 14.3: 480 × 400 × 133 mm box, slot 100 × 20 mm', values: { shape: 'r', grid: 'v', d: 4, p: 6, t: 1.5, W: 60, H: 60, count: 'patch', se: 20, f: 1000, Q: 10, bx: 480, by: 133, bz: 400, ls: 100, ws: 20, pp: 120 } },
      { name: 'Robinson 1998: 300 × 120 × 300 mm box, slot 100 × 5 mm', values: { shape: 'r', grid: 'v', d: 4, p: 6, t: 1.5, W: 60, H: 60, count: 'patch', se: 20, f: 1000, Q: 10, bx: 300, by: 120, bz: 300, ls: 100, ws: 5, pp: 150 } },
    ],
    inputs: [
      { id: 'shape', label: 'Holes', type: 'select', value: 'r', options: [['r', 'Round'], ['q', 'Square'], ['h', 'Hexagonal (honeycomb)'], ['s', 'Slots']], group: 'Grille' },
      { id: 'grid', label: 'Arrangement', type: 'select', value: 'v', options: [['v', 'Staggered (60°)'], ['g', 'In line']] },
      { id: 'd', label: 'Hole size: diameter, side, across flats or slot width', unit: 'mm', value: 4, min: 0.3, max: 50, log: true },
      { id: 'sl', label: 'Slot length (slots only)', unit: 'mm', value: 20, min: 1, max: 300, log: true },
      { id: 'p', label: 'Pitch, centre to centre', unit: 'mm', value: 6, min: 0.4, max: 100, log: true },
      { id: 't', label: 'Sheet thickness (cell depth for honeycomb)', unit: 'mm', value: 1, min: 0.05, max: 50, log: true },
      { id: 'W', label: 'Grille width', unit: 'mm', value: 120, min: 5, max: 2000, log: true },
      { id: 'H', label: 'Grille height', unit: 'mm', value: 120, min: 5, max: 2000, log: true },
      { id: 'se', label: 'Shielding needed', unit: 'dB', value: 30, min: 0, max: 120, group: 'Target' },
      { id: 'f', label: 'Highest frequency to block', unit: 'MHz', value: 1000, min: 1, max: 20000, log: true },
      { id: 'count', label: 'Holes that add up', type: 'select', value: 'patch', options: [['patch', 'Those within λ/2 of each other (book)'], ['all', 'Every hole in the grille (worst case)']] },
      { id: 'Q', label: 'Fan airflow', unit: 'm³/h', value: 85, min: 1, max: 5000, log: true, group: 'Airflow' },
      { id: 'pf', label: 'Maximum static pressure of the fan', unit: 'Pa', value: 30, min: 1, max: 2000, log: true },
      { id: 'web', label: 'Smallest web between holes', unit: 'mm', value: 1, min: 0.05, max: 10, log: true, group: 'Pattern search' },
      { id: 'dmin', label: 'Smallest hole, as a multiple of the thickness', unit: '× t', value: 1, min: 0.1, max: 3 },
      { id: 'bx', label: 'Case width (face with the grille)', unit: 'mm', value: 200, min: 20, max: 3000, log: true, group: 'Case' },
      { id: 'by', label: 'Case height', unit: 'mm', value: 450, min: 20, max: 3000, log: true },
      { id: 'bz', label: 'Case depth', unit: 'mm', value: 450, min: 20, max: 3000, log: true },
      { id: 'ls', label: 'Slot or seam in that face: length (0 = none)', unit: 'mm', value: 0, min: 0, max: 1000 },
      { id: 'ws', label: 'Slot height', unit: 'mm', value: 2, min: 0.1, max: 200, log: true },
      { id: 'pp', label: 'Depth of the point inside the case', unit: 'mm', value: 100, min: 1, max: 3000, log: true },
    ],
    layout: `<div class="grid2"><div class="schem" id="vt-draw"></div><div class="fig tall" id="vt-se"></div></div>
      <div class="grid2"><div class="fig tall" id="vt-trade"></div><div class="table-wrap" id="vt-best"></div></div>
      <div class="grid2"><div class="schem" id="vt-case"></div><div class="table-wrap" id="vt-modes"></div></div>`,
    explain: `<div><h2>Holes in a sheet</h2>
      <p>A hole leaks like a slot of its longest dimension L: nothing useful at L = λ/2, and 6 dB more shielding for every halving of frequency below that. Close-together holes leak together, as the square root of their number. A thick sheet adds a third term: each hole is then a short tube, a waveguide below its cut-off frequency, and the field dies away along it.</p>
      <div class="eq"><div data-tex="SE=20\\log_{10}\\frac{\\lambda}{2L}-20\\log_{10}\\sqrt{n}+A_{depth},\\qquad A_{depth}=8.686\\,\\frac{2\\pi}{\\lambda_c}\\sqrt{1-\\left(\\frac{f}{f_c}\\right)^2}\\;t"></div></div>
      <p>For a round hole of diameter d the cut-off wavelength is λ<sub>c</sub> = πd/1.841 (f<sub>c</sub> = 176 GHz·mm / d), which gives about 32 dB for every diameter of depth; for a square hole of side w, λ<sub>c</sub> = 2w and about 27 dB per side. A hexagon counts as the round hole of the same area, and a slot as a rectangle of its length, so a slot gains little from depth. The book's rule t/w ≥ 4 for honeycomb gives over 100 dB from depth alone.</p>
      <p>Holes further apart than λ/2 do not add to the leakage of each other. Here n is the number of holes in a λ/2 × λ/2 patch of the grille, or all of them if you choose the worst case. At low frequencies the patch covers the whole grille. The shielding is never taken as worse than that of the bare opening.</p>
      <h3>Open area and airflow</h3>
      <div class="eq"><div data-tex="\\varphi_{round,\\,60°}=\\frac{\\pi}{2\\sqrt3}\\left(\\frac{d}{p}\\right)^2,\\qquad \\varphi_{round,\\,in\\ line}=\\frac{\\pi}{4}\\left(\\frac{d}{p}\\right)^2,\\qquad \\varphi_{square,\\ hexagon}=\\left(\\frac{d}{p}\\right)^2"></div>
      <div data-tex="\\Delta p=\\zeta\\,\\tfrac12\\rho v^2,\\qquad \\zeta=\\frac{\\left(1+0.707\\sqrt{1-\\varphi}-\\varphi\\right)^2}{\\varphi^2}"></div></div>
      <p>v is the airflow divided by the area of the grille. The loss coefficient is Idelchik's for a thin perforated plate; a thicker sheet loses somewhat less. Halving the open area roughly quadruples the pressure drop, which is why the most open pattern that still meets the target is the one to look for.</p>
      <h3>The search</h3>
      <p>The search tries standard hole sizes from 0.5 to 10 mm in each shape, and pitches in 0.1 mm steps from the hole size plus the smallest web up to three hole sizes. For each shape and size it keeps the tightest pitch that meets the target, and lists the five with the most open area. Holes smaller than the sheet thickness are hard to punch; change the multiple if your supplier can do better.</p></div>
      <div><h2>The case around the grille</h2>
      <p>A metal case is a cavity. At its resonances the field inside builds up, and the shielding of any aperture can become negative: the field inside is larger than outside.</p>
      <div class="eq"><div data-tex="f_{kmn}=150\\sqrt{\\left(\\frac{k}{l}\\right)^2+\\left(\\frac{m}{h}\\right)^2+\\left(\\frac{n}{w}\\right)^2}\\ \\text{MHz}"></div></div>
      <p>with the dimensions in metres and at most one of k, m, n zero. For a cube of side l the lowest is 212/l MHz.</p>
      <p>With a slot in the face, the case is modelled as Robinson's transmission line: the slot as a short coplanar strip line, the box as a waveguide shorted at the back. This gives the shielding at a point inside against frequency, and reproduces the book's Fig. 14.3(c). It covers one slot (a display window, a seam between panels) and one waveguide mode, so it is drawn up to 2.5 times the lowest resonance; a grille is not modelled inside the box, so use the resonances as a warning that the grille figure can be optimistic near them.</p>
      <h3>Design hints</h3><ul><li>For the same open area, smaller holes shield better: halving the hole size gains 6 dB for one hole but costs 6 dB for four times as many holes in the patch, so the gain comes from depth. Make the sheet at least as thick as the holes are wide.</li><li>When a perforated sheet cannot reach the target, a honeycomb panel can: it trades depth for shielding.</li><li>Bond the grille to the case all round. A grille held at a few points leaks through the seams around it, which are slots of the screw spacing.</li><li>Wire mesh works like perforated sheet only if the wires make contact at every crossing.</li><li>Keep cables away from the vent, and filter or bond them where they enter: a shield does not stop common-mode current on a cable that passes through it.</li></ul>
      <p class="note">These are estimates for a plane wave at normal incidence on a flat panel. Real grilles near cables, slots and seams can do worse; a measurement settles it.</p>
      <p class="ref-tag">Book: 14.2.3.2 (mesh and honeycomb, Fig. 14.14), 14.1.3.1 (box with a slot, Fig. 14.3), eqs. 14.3–14.4 (enclosure resonance). Box model: M. P. Robinson et al., IEEE Trans. EMC 40(3), 1998. Pressure drop: I. E. Idelchik, Handbook of Hydraulic Resistance, diagram 8-1.</p></div>`,
    init(el) {
      el.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('[data-use]');
        if (b && el._cands) { const c = el._cands[+b.dataset.use]; if (c) setInputs(el, patternInputs(c)); return; }
        const host = e.target.closest && e.target.closest('#vt-trade');
        if (!host || !host._map || !el._cands) return;
        const r = host.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, M = host._map;
        let best = null, bd = 22;
        el._cands.forEach((c) => { const dd = Math.hypot(M.tx(c.oa * 100) - mx, M.ty(c.se) - my); if (dd < bd) { bd = dd; best = c; } });
        if (best) setInputs(el, patternInputs(best));
      });
    },
    update(v, el) {
      const t = TK.t, f = v.f * 1e6, all = v.count === 'all';
      const g = E.grille({ shape: v.shape, grid: v.grid, d: v.d * mm, p: v.p * mm, sl: v.sl * mm, t: v.t * mm, W: v.W * mm, H: v.H * mm });
      const se = E.grilleSE(f, g, all), one = E.holeSE(f, g), dep = E.depthLoss(f, g), n = E.nEff(f, g, all);
      const vel = v.Q / 3600 / (g.W * g.H), dp = E.perfDP(g.oa, vel), ok = se >= v.se && g.fits;
      const opt = E.ventOptimize({ t: g.t, W: g.W, H: g.H, f, target: v.se, web: v.web * mm, dmin: v.dmin, all });
      el._cands = opt.all;
      const modes = E.cavityModes(v.bx * mm, v.by * mm, v.bz * mm, 8), m1 = modes[0];
      const box = v.ls > 0 ? { a: v.bx * mm, b: v.by * mm, d: v.bz * mm, l: Math.min(v.ls, v.bx * 0.98) * mm, w: Math.min(v.ws, v.by * 0.98) * mm, t: g.t, p: Math.min(v.pp, v.bz * 0.98) * mm } : null;

      // shielding against frequency
      const ff = TK.logspace(10e6, 20e9, 500);
      const cut = (a) => a.map((x) => (x > 200 ? NaN : x));
      const series = [
        { x: ff, y: cut(ff.map((x) => E.grilleSE(x, g, all))), name: 'Grille', width: 2.8 },
        { x: ff, y: cut(ff.map((x) => E.holeSE(x, g))), name: 'One hole', color: 'var(--s3)', dash: '6 3' },
      ];
      let bmin = null;
      const fBox = 2.5 * m1.f;
      if (box) {
        // one waveguide mode (TE10): shown up to 2.5 × the lowest resonance, where higher modes take over
        const bx = TK.logspace(10e6, fBox, 1500), by = bx.map((x) => E.boxSlotSE(x, box));
        series.push({ x: bx, y: by.map((x) => (x > 200 ? NaN : Math.max(-40, x))), name: 'Inside the case, through the slot', color: 'var(--s2)', width: 1.6 });
        bx.forEach((x, i) => { if (!bmin || by[i] < bmin[1]) bmin = [x, by[i]]; });
      }
      TK.plot(el.querySelector('#vt-se'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Shielding [dB]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} dB`, legend: true,
        yr: [box ? -30 : 0, Math.min(200, Math.max(v.se + 30, 80))], series,
        hlines: [{ y: v.se, label: `Target ${TK.num(v.se, 3)} dB` }],
        vlines: [{ x: f, label: TK.si(f, 'Hz') }, ...modes.filter((m) => m.f < 20e9).map((m, i) => ({ x: m.f, label: i ? '' : 'Lowest case resonance' }))],
      });

      // open area against shielding: the best any pattern of each shape gives
      const tr = Object.entries(opt.front).map(([k, fr], i) => ({ x: fr.x.map((x) => x * 100), y: fr.y, name: SHAPES[k], color: TK.palette[i] }));
      const pts = [{ x: g.oa * 100, y: se, label: 'Your grille' }];
      if (opt.best[0]) pts.push({ x: opt.best[0].oa * 100, y: opt.best[0].se, label: opt.best[0].name });
      TK.plot(el.querySelector('#vt-trade'), {
        xlabel: 'Open area [%]', ylabel: `Shielding at ${TK.si(f, 'Hz')} [dB]`, xname: 'Open area', xfmt: (x) => `${TK.num(x, 3)} %`, yfmt: (x) => `${TK.num(x, 3)} dB`, legend: true,
        xr: [0, Math.max(60, Math.min(100, Math.max(...tr.flatMap((s) => s.x)) + 5))], yr: [0, Math.min(200, Math.max(v.se + 30, se + 10, 60))],
        series: tr, points: pts, hlines: [{ y: v.se, label: `Target ${TK.num(v.se, 3)} dB` }],
      });

      // the five best patterns
      const rows = opt.best.map((c) => {
        const i = opt.all.indexOf(c), cdp = E.perfDP(c.oa, vel);
        return `<tr><td style="white-space:nowrap">${TK.esc(c.name)}</td><td class="n">${sizeTxt(c.d)}</td><td class="n">${sizeTxt(c.p)}</td><td class="n">${pct(c.oa)}</td><td class="n">${TK.num(c.se, 3)} dB</td><td class="n">${TK.num(cdp, 3)} Pa</td><td><button type="button" class="btn ghost" data-use="${i}">${t('Use')}</button></td></tr>`;
      }).join('');
      el.querySelector('#vt-best').innerHTML = `<h3>${t('Most open patterns that meet the target')}</h3>` + (rows
        ? `<table class="t"><thead><tr><th>${t('Pattern')}</th><th>${t('Hole')}</th><th>${t('Pitch')}</th><th>${t('Open area')}</th><th>${t('Shielding')}</th><th>${t('Pressure drop')}</th><th></th></tr></thead><tbody>${rows}</tbody></table>
          <p class="note">${t('Click a row’s button, or a point on the chart, to load that pattern. Rv and Rg are round holes staggered or in line, Qg square holes in line (DIN 24041 names: hole-pitch in mm).')}</p>`
        : `<p class="note">${t('No pattern in this sheet meets the target at this frequency. Use a thicker sheet, smaller holes on a wider pitch, or a honeycomb panel.')}</p>`);

      // the case
      el.querySelector('#vt-draw').innerHTML = grilleSVG(g, v, f, ok, el._pid || (el._pid = TK.uid('vp')));
      el.querySelector('#vt-case').innerHTML = caseSVG(v, m1, box);
      el.querySelector('#vt-modes').innerHTML = `<h3>${t('Case resonances (eq. 14.3)')}</h3><table class="t"><thead><tr><th>${t('Mode (k, m, n)')}</th><th>${t('Frequency')}</th><th></th></tr></thead><tbody>${modes.map((m) =>
        `<tr><td class="n">(${m.k}, ${m.m}, ${m.n})</td><td class="n">${TK.si(m.f, 'Hz')}</td><td>${m.f <= f ? t('below your highest frequency') : ''}</td></tr>`).join('')}</tbody></table>
        <p class="note">${t('k, m and n count half-waves across the width, the height and the depth.')}</p>`;

      const below = modes.filter((m) => m.f <= f).length, b0 = opt.best[0];
      const ro = [
        { label: 'Grille shielding', value: `${TK.num(se, 3)} dB`, big: true, warn: se < v.se, sub: `at ${TK.si(f, 'Hz')}; margin to the target ${TK.num(se - v.se, 3)} dB` },
        { label: 'Open area', value: pct(g.oa), warn: !g.fits, sub: g.fits ? `${g.nTot} holes, ${TK.num(n, 3)} of them in a λ/2 patch` : 'The pitch must be larger than the hole.' },
        { label: 'One hole', value: `${TK.num(one, 3)} dB`, sub: `longest dimension ${TK.si(g.Lmax, 'm')}; the number of holes costs ${TK.num(10 * Math.log10(n), 3)} dB` },
        { label: 'Depth (waveguide below cut-off)', value: `${TK.num(dep, 3)} dB`, sub: g.t / g.d < 0.3 ? `t/d = ${TK.num(g.t / g.d, 3)}: a thin sheet adds little; cut-off ${TK.si(g.fc, 'Hz')}` : `t/d = ${TK.num(g.t / g.d, 3)}; cut-off ${TK.si(g.fc, 'Hz')}` },
        { label: 'Pressure drop', value: `${TK.num(dp, 3)} Pa`, warn: dp > 0.5 * v.pf, sub: `face velocity ${TK.num(vel, 3)} m/s; ${TK.num((100 * dp) / v.pf, 3)} % of the fan’s maximum pressure` },
        b0 ? { label: 'Most open pattern that meets the target', value: b0.name, wide: true, rawSub: true, sub: `${t('open area')} ${pct(b0.oa)} · ${TK.num(b0.se, 3)} dB · ${TK.num(E.perfDP(b0.oa, vel), 3)} Pa` }
          : { label: 'Most open pattern that meets the target', value: 'none found', wide: true, warn: true, rawSub: true, sub: `${t('strongest found')}: ${TK.esc(opt.top ? opt.top.name : '—')}, ${TK.num(opt.top ? opt.top.se : NaN, 3)} dB` },
        { label: 'Lowest case resonance', value: TK.si(m1.f, 'Hz'), warn: m1.f <= f, sub: `mode (${m1.k}, ${m1.m}, ${m1.n}); ${below} of the first 8 below the highest frequency` },
      ];
      if (box) ro.push(f <= fBox ? { label: 'Inside the case, through the slot', value: `${TK.num(E.boxSlotSE(f, box), 3)} dB`, warn: bmin[1] < 0, sub: `at ${TK.si(f, 'Hz')}, ${TK.si(box.p, 'm')} deep; lowest ${TK.num(bmin[1], 3)} dB at ${TK.si(bmin[0], 'Hz')}` }
        : { label: 'Inside the case, through the slot', value: '—', warn: bmin[1] < 0, sub: `the model holds up to ${TK.si(fBox, 'Hz')}; lowest ${TK.num(bmin[1], 3)} dB at ${TK.si(bmin[0], 'Hz')}` });
      TK.readouts(el.querySelector('.readouts'), ro);
    },
  });
}
