/* Module: coupling and crosstalk between two conductors (§10.1, eqs. 10.1–10.8, App. D.5.1–D.5.2) */
{
  const E = TK.emc, mm = 1e-3;
  const section = (v) => {
    // cross-section: two wires of diameter d, spacing D, at height h over a ground plane (not to scale when extreme)
    const W = 420, H = 190, gy = 150, s = Math.min(150 / (v.D + v.d), 110 / (v.h + v.d / 2));
    const r = Math.max(3, (v.d / 2) * s), D = Math.max(2 * r + 4, v.D * s), h = Math.max(r + 4, v.h * s), cx = W / 2, cy = gy - h;
    const T = TK.td;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${TK.esc(TK.t('Cross-section of the source and victim conductors over the ground plane'))}">
      <rect x="20" y="${gy}" width="${W - 40}" height="10" class="f-ink"/>
      <text x="24" y="${gy + 26}" class="mt">${TK.esc(TK.t('Ground plane (return path)'))}</text>
      <circle cx="${cx - D / 2}" cy="${cy}" r="${r}" style="fill:var(--s1)"/><circle cx="${cx + D / 2}" cy="${cy}" r="${r}" style="fill:var(--s2)"/>
      <text x="${cx - D / 2}" y="${cy - r - 8}" text-anchor="middle" class="mt">${TK.esc(TK.t('Source'))}</text>
      <text x="${cx + D / 2}" y="${cy - r - 8}" text-anchor="middle" class="mt">${TK.esc(TK.t('Victim'))}</text>
      <line x1="${cx - D / 2}" y1="${cy + r + 10}" x2="${cx + D / 2}" y2="${cy + r + 10}" class="dim"/>
      <text x="${cx}" y="${cy + r + 24}" text-anchor="middle" class="mt">D = ${TK.esc(T(`${TK.num(v.D, 3)} mm`))}</text>
      <line x1="${cx + D / 2 + r + 14}" y1="${cy}" x2="${cx + D / 2 + r + 14}" y2="${gy}" class="dim"/>
      <text x="${cx + D / 2 + r + 20}" y="${(cy + gy) / 2 + 4}" class="mt">h = ${TK.esc(T(`${TK.num(v.h, 3)} mm`))}</text>
      <text x="${cx - D / 2 - r - 10}" y="${cy + 4}" text-anchor="end" class="mt">d = ${TK.esc(T(`${TK.num(v.d, 3)} mm`))}</text></svg>`;
  };
  TK.register({
    id: 'coupling', short: 'Crosstalk', title: 'Coupling and crosstalk', area: 'Coupling', chapter: '10.1, D.5',
    blurb: 'Capacitive and inductive coupling between two conductors over a ground plane, near-end and far-end crosstalk from a fast edge, and the noise across a shared ground connection.',
    lede: 'A fast edge on one wire induces a voltage on its neighbour, through the electric field (C·dV/dt) and the magnetic field (M·dI/dt). See which one dominates, how they add at the near end and cancel at the far end, and what spacing buys you.',
    presets: [
      { name: 'Book: two insulated wires 0.1 in apart (about 50 pF/m)', values: { d: 1, D: 2.54, h: 10, er: 2.8, l: 1000 } },
      { name: 'PCB tracks: 0.2 mm wide, 0.4 mm apart, 0.2 mm over the plane', values: { d: 0.2, D: 0.4, h: 0.2, er: 3.3, l: 100, V: 3.3, tr: 1, RS1: 30, RL1: 1e4, RS2: 30, RL2: 1e4 } },
      { name: 'Ribbon cable: signal next to a 5 V clock line', values: { d: 0.6, D: 1.27, h: 5, er: 2.5, l: 1000, V: 5, tr: 5, RS1: 30, RL1: 1e4, RS2: 50, RL2: 1e4 } },
      { name: 'Low-impedance victim: inductive coupling dominates', values: { d: 1, D: 3, h: 5, er: 1, l: 500, V: 12, tr: 50, RS1: 1, RL1: 6, RS2: 1, RL2: 10 } },
      { name: 'High-impedance sensor input next to a switching node', values: { d: 0.5, D: 2, h: 3, er: 2.5, l: 300, V: 300, tr: 20, RS1: 5, RL1: 1e4, RS2: 1e4, RL2: 1e6 } },
    ],
    inputs: [
      { id: 'd', label: 'Conductor diameter (or track width)', unit: 'mm', value: 0.5, min: 0.05, max: 10, log: true, group: 'Geometry' },
      { id: 'D', label: 'Spacing, centre to centre', unit: 'mm', value: 2, min: 0.1, max: 200, log: true },
      { id: 'h', label: 'Height over the ground plane', unit: 'mm', value: 2, min: 0.05, max: 200, log: true },
      { id: 'l', label: 'Length run side by side', unit: 'mm', value: 300, min: 1, max: 10000, log: true },
      { id: 'er', label: 'Relative permittivity of the insulation', unit: '', value: 1, min: 1, max: 10 },
      { id: 'V', label: 'Source voltage step', unit: 'V', value: 5, min: 0.1, max: 1000, log: true, group: 'Source circuit' },
      { id: 'tr', label: 'Rise time of the edge', unit: 'ns', value: 2, min: 0.1, max: 10000, log: true },
      { id: 'RS1', label: 'Source impedance', unit: 'Ω', value: 25, min: 0.1, max: 1e6, log: true },
      { id: 'RL1', label: 'Load impedance', unit: 'Ω', value: 100, min: 0.1, max: 1e7, log: true },
      { id: 'RS2', label: 'Victim: impedance at the near end', unit: 'Ω', value: 100, min: 0.1, max: 1e7, log: true, group: 'Victim circuit' },
      { id: 'RL2', label: 'Victim: impedance at the far end', unit: 'Ω', value: 1e4, min: 0.1, max: 1e7, log: true },
      { id: 'lg', label: 'Shared ground track: length (0 = separate grounds)', unit: 'mm', value: 20, min: 0, max: 1000, group: 'Common impedance' },
      { id: 'wg', label: 'Shared ground track: width', unit: 'mm', value: 0.5, min: 0.05, max: 20, log: true },
    ],
    layout: `<div class="card"><h3>An edge passes the neighbour</h3><div id="cp-an"></div><p class="an-cap">Coupling happens only while the voltage and current change. The capacitive current splits to both ends, the inductive voltage drives current one way, so the two add at the near end and subtract at the far end.</p></div><div class="grid2"><div class="schem" id="cp-sec"></div><div class="fig" id="cp-t"></div></div><div class="grid2"><div class="fig" id="cp-x"></div><div class="fig" id="cp-g"></div></div>`,
    explain: `<div><h2>Two ways a conductor couples to its neighbour</h2>
      <p>A changing current in the source sets up a magnetic field; it induces a voltage in series with the victim (eq. 10.2). A changing voltage sets up an electric field; it injects a current into the victim's impedance to ground (eq. 10.3). A common impedance, such as a shared ground track, adds a third path (eq. 10.1).</p>
      <div class="eq"><div data-tex="V_N=-L\\,\\frac{dI_L}{dt}\\ \\ (10.1),\\qquad V_M=M\\,\\frac{dI_L}{dt}\\ \\ (10.2),\\qquad I_C=C_C\\,\\frac{dV_L}{dt}\\ \\ (10.3)"></div></div>
      <h3>Near and far end</h3>
      <p>Over a short length (much less than a wavelength) the two parts add by superposition. The capacitive current divides between both ends with the same sign; the magnetically induced voltage is in series with the victim, so it appears with opposite signs at the two ends:</p>
      <div class="eq"><div data-tex="V_{NE}=\\left(I_C R_{L2}+V_M\\right)\\frac{R_{S2}}{R_{S2}+R_{L2}},\\qquad V_{FE}=\\left(I_C R_{S2}-V_M\\right)\\frac{R_{L2}}{R_{S2}+R_{L2}}\\qquad(10.7,\\ 10.8)"></div></div>
      <p>Capacitive coupling grows with the victim's impedance, inductive coupling does not: high-impedance circuits pick up electric fields, low-impedance circuits magnetic ones. Varying the victim's impedance while watching the noise tells you which one you have.</p>
      <h3>Coupling per length</h3>
      <div class="eq"><div data-tex="C=\\frac{\\pi\\,\\varepsilon_0\\,\\varepsilon_r}{\\cosh^{-1}(D/d)},\\qquad M=\\frac{\\mu_0}{4\\pi}\\ln\\left(1+\\left(\\frac{2h}{D}\\right)^2\\right)\\ \\ \\text{per metre}"></div></div>
      <p>The capacitance is that of two wires in free space, scaled by the permittivity of the insulation; the mutual inductance is that of two conductors over a ground plane that carries the return current (App. D.5). The chart reproduces Fig. 10.4: both fall steeply as the spacing grows, the inductance faster when the conductors are close to the plane.</p></div>
      <div><h3>Design hints</h3><ul><li>Spacing works best when it is large compared with the height over the plane: doubling D from h to 2h cuts M by more than half.</li><li>Bring every return close to its signal: a ground plane under the cable or tracks lowers M for all of them at once.</li><li>Slow the edges where you can. Both kinds of coupling scale with dV/dt or dI/dt.</li><li>A low-impedance victim (terminated, buffered) is safe from capacitive coupling; a high-impedance one (sensor inputs, reset and enable lines) needs screening or a filter at the input.</li><li>Keep separate ground returns for noisy and quiet circuits, joined at one point: a shared track of a few cm has tens of nH.</li></ul>
      <p class="note">This is the book's low-frequency model: valid while the coupled length is well below a tenth of a wavelength in the cable (the shaded band in the frequency chart). Above that the lines resonate and the coupling reaches a maximum with peaks and nulls (Fig. 10.6); use a transmission-line solver there. The time chart assumes a linear edge: the coupled voltage is a pulse for the duration of the edge.</p>
      <p class="ref-tag">Book: 10.1.1 (conducted, magnetic and electric coupling, eqs. 10.1–10.3), 10.1.1.5 (spacing, Fig. 10.4), 10.1.2.1 (distributed coupling, eqs. 10.4–10.8), App. D.5.1–D.5.2 (capacitance and inductance).</p></div>`,
    update(v, el) {
      const d = v.d * mm, D = Math.max(v.D * mm, d * 1.001), h = v.h * mm, l = v.l * mm, tr = v.tr * 1e-9;
      const C = E.Ctwin(d, D, v.er) * l, M = E.Mplane(D, h) * l;
      const I = v.V / (v.RS1 + v.RL1), VL = v.V * v.RL1 / (v.RS1 + v.RL1);
      const x = E.crosstalk({ VL: VL / tr, I: I / tr, C, M, RS2: v.RS2, RL2: v.RL2 });
      const fv = E.c0 / (Math.sqrt(v.er) * 10 * l);
      el.querySelector('#cp-sec').innerHTML = section(v) + `<p class="note" style="margin:6px 0 0">${TK.esc(TK.t('The cross-section of the two conductors (not to scale when the ratios are extreme)'))}</p>`;
      // time: the source edge and the crosstalk pulses during it
      const t = [], src = [], ne = [], fe = [];
      for (let k = 0; k <= 400; k++) { const tt = (k / 400) * 4 * tr, on = tt >= tr && tt <= 2 * tr; t.push(tt); src.push(VL * Math.min(1, Math.max(0, (tt - tr) / tr))); ne.push(on ? x.ne : 0); fe.push(on ? x.fe : 0); }
      TK.plot(el.querySelector('#cp-t'), {
        xlabel: 'Time [s]', ylabel: 'Voltage [V]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => TK.si(q, 'V'), legend: true,
        series: [{ x: t, y: src.map((q) => q * Math.max(Math.abs(x.ne), Math.abs(x.fe), 1e-12) / VL), name: `Source edge (scaled; ${TK.si(VL, 'V')} on the line)`, color: 'var(--mute)', dash: '4 3' },
          { x: t, y: ne, name: 'Near-end crosstalk', color: 'var(--s1)', width: 2.4 }, { x: t, y: fe, name: 'Far-end crosstalk', color: 'var(--s2)', width: 2 }],
      });
      // frequency: ratios to the line voltage
      const ff = TK.logspace(1e4, 1e9, 300), w = (f) => 2 * Math.PI * f;
      const rat = (f) => E.crosstalk({ VL: 1, I: 1 / v.RL1, C, M, RS2: v.RS2, RL2: v.RL2 }, w(f));
      const dB = (q) => 20 * Math.log10(Math.max(1e-12, Math.abs(q)));
      TK.plot(el.querySelector('#cp-x'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Crosstalk relative to the source line [dB]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dB`, legend: true, yr: [-140, 20],
        series: [{ x: ff, y: ff.map((f) => dB(rat(f).ne)), name: 'Near end', color: 'var(--s1)', width: 2.4 }, { x: ff, y: ff.map((f) => dB(rat(f).fe)), name: 'Far end', color: 'var(--s2)', width: 2 },
          { x: ff, y: ff.map((f) => dB(rat(f).neC)), name: 'Capacitive part', color: 'var(--s3)', dash: '5 3', width: 1.3 }, { x: ff, y: ff.map((f) => dB(rat(f).neL)), name: 'Inductive part (near end)', color: 'var(--s4)', dash: '2 3', width: 1.3 }],
        bands: fv < 1e9 ? [{ x0: fv, x1: 1e9, color: 'var(--warn)' }] : [], vlines: fv < 1e9 ? [{ x: fv, label: 'l = λ/10' }] : [],
      });
      // Fig. 10.4: C and M per cm against spacing
      const DD = TK.logspace(Math.max(d * 1.05, 1e-4), 0.1, 200);
      const cy = DD.map((q) => E.Ctwin(d, q, v.er) * 1e10), my = DD.map((q) => E.Mplane(q, h) * 1e7), ally = [...cy, ...my].filter((q) => q > 0);
      TK.plot(el.querySelector('#cp-g'), {
        xlog: true, ylog: true, yr: [Math.max(1e-4, Math.min(...ally)), Math.max(...ally) * 1.3], xlabel: 'Spacing D [m]', ylabel: 'Per cm: C [pF] · M [nH]', xname: 'D', xfmt: (q) => TK.si(q, 'm'), yfmt: (q) => TK.num(q, 3), legend: true,
        series: [{ x: DD, y: cy, name: 'Mutual capacitance [pF/cm]', color: 'var(--s1)' }, { x: DD, y: my, name: 'Mutual inductance [nH/cm]', color: 'var(--s2)' }],
        points: [{ x: D, y: E.Ctwin(d, D, v.er) * 1e10, label: TK.td(`${TK.num(E.Ctwin(d, D, v.er) * 1e10, 3)} pF/cm`) }, { x: D, y: E.Mplane(D, h) * 1e7, label: TK.td(`${TK.num(E.Mplane(D, h) * 1e7, 3)} nH/cm`) }],
      });
      TK.scene.coupling(el.querySelector('#cp-an'), { tr, VL, x });
      const Lg = v.lg > 0 ? E.Ltrack(v.lg * mm, v.wg * mm, 35e-6) : 0, Vg = Lg * I / tr;
      const capDom = Math.abs(x.neC) > Math.abs(x.neL);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Near-end crosstalk', value: TK.si(x.ne, 'V'), big: true, warn: Math.abs(x.ne) > 0.1 * VL, sub: `${TK.num(100 * Math.abs(x.ne) / VL, 3)} % of the edge, for ${TK.si(tr, 's')}; capacitive ${TK.si(x.neC, 'V')} + inductive ${TK.si(x.neL, 'V')}` },
        { label: 'Far-end crosstalk', value: TK.si(x.fe, 'V'), warn: Math.abs(x.fe) > 0.1 * VL, sub: `${TK.num(100 * Math.abs(x.fe) / VL, 3)} % of the edge; the inductive part subtracts here` },
        { label: 'Coupling capacitance', value: TK.si(C, 'F'), sub: `${TK.num(C / l * 1e12, 3)} pF/m; I = C·dV/dt = ${TK.si(x.IC, 'A')}` },
        { label: 'Mutual inductance', value: TK.si(M, 'H'), sub: `${TK.num(M / l * 1e9 / 100, 3)} nH/cm; V = M·dI/dt = ${TK.si(x.VM, 'V')}` },
        { label: 'Dominant coupling', value: capDom ? 'capacitive' : 'inductive', sub: capDom ? 'lower the victim impedance, screen it, or increase the spacing' : 'bring the return paths closer (a ground plane), or increase the spacing' },
        { label: 'Shared ground connection', value: v.lg > 0 ? TK.si(Vg, 'V') : '—', warn: Vg > 0.1, sub: v.lg > 0 ? `L = ${TK.si(Lg, 'H')}, V = L·dI/dt with ${TK.si(I, 'A')} in ${TK.si(tr, 's')}` : 'separate ground returns: no common impedance' },
        { label: 'Low-frequency model holds up to', value: TK.si(fv, 'Hz'), sub: `the coupled length is λ/10 there; edge content reaches about ${TK.si(1 / (Math.PI * tr), 'Hz')}`, warn: 1 / (Math.PI * tr) > fv },
      ]);
    },
  });
}
