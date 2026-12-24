/* Module: mains filter in differential and common mode between the LISN and the equipment (§13.2.3, Figs. 13.25 and 13.27) */
{
  const E = TK.emc;
  const schem = (v) => {
    const t = TK.t, S = (x, u) => TK.esc(TK.si(x, u));
    const cap = (x, y1, y2) => `<path d="M${x} ${y1} V${(y1 + y2) / 2 - 5} M${x - 10} ${(y1 + y2) / 2 - 5} h20 M${x - 10} ${(y1 + y2) / 2 + 5} h20 M${x} ${(y1 + y2) / 2 + 5} V${y2}" class="wire"/>`;
    const coil = (x, y) => `<path d="M${x} ${y} q6 -12 12 0 q6 -12 12 0 q6 -12 12 0 q6 -12 12 0" class="wire"/>`;
    return `<svg viewBox="0 0 560 240" role="img" aria-label="${TK.esc(t('Mains filter: X capacitors across the line, a common-mode choke, and Y capacitors to earth'))}">
      <text x="10" y="54">L</text><text x="10" y="114">N</text><text x="10" y="174">E</text>
      <text x="40" y="22" class="mt">${TK.esc(t('LISN side'))}</text><text x="520" y="22" text-anchor="end" class="mt">${TK.esc(t('Equipment side'))}</text>
      <path d="M24 50 H230 M278 50 H540 M24 110 H230 M278 110 H540 M24 170 H540" class="wire"/>
      ${cap(110, 50, 110)}<text x="124" y="84" class="mt">C<tspan baseline-shift="sub" font-size="9">X1</tspan> ${S(v.Cx1 * 1e-6, 'F')}</text>
      ${coil(230, 50)}${coil(230, 110)}<path d="M228 70 H282 M228 90 H282" class="dim"/>
      <text x="254" y="36" text-anchor="middle" class="mt">L ${S(v.L * 1e-3, 'H')}</text><text x="254" y="134" text-anchor="middle" class="mt">L<tspan baseline-shift="sub" font-size="9">lkg</tspan> ${S(v.Llk * 1e-6, 'H')}</text>
      ${cap(350, 50, 110)}<text x="364" y="84" class="mt">C<tspan baseline-shift="sub" font-size="9">X2</tspan> ${S(v.Cx2 * 1e-6, 'F')}</text>
      ${cap(440, 50, 170)}${cap(470, 110, 170)}<text x="455" y="192" text-anchor="middle" class="mt">C<tspan baseline-shift="sub" font-size="9">Y</tspan> ${S(v.Cy * 1e-9, 'F')}</text>
      <rect x="520" y="60" width="30" height="100" rx="6" class="f-body"/><text x="552" y="228" text-anchor="end" class="mt">R<tspan baseline-shift="sub" font-size="9">DM</tspan> ${TK.esc(TK.td(`${TK.num(v.Rdm, 3)} Ω`))}, C<tspan baseline-shift="sub" font-size="9">CM</tspan> ${S(v.Ccm * 1e-12, 'F')}</text></svg>`;
  };
  TK.register({
    id: 'mainsfilter', short: 'Mains filter', title: 'Mains filter: differential and common mode', area: 'Filtering', chapter: '13.2.3',
    blurb: 'Insertion loss of a mains filter in differential and common mode between the CISPR 16 LISN and the real impedances of the equipment, and the conducted emissions it leaves against the limits.',
    lede: 'A filter specified between 50 Ω on both sides behaves differently in the product: the LISN is 50 Ω with 50 µH, the equipment a few ohms in differential mode and a few hundred picofarads in common mode.',
    presets: [
      { name: 'Typical one-stage filter, 100 W converter', values: { Cx1: 0.47, Cx2: 0.47, Cy: 4.7, L: 4.7, Llk: 100, Cw: 20, esl: 10, Rdm: 2, Ccm: 300, dm0: 90, dmS: -40, cm0: 80, cmS: -20, fs: 150, lim: 'c32b', margin: 6 } },
      { name: 'Medical: Y capacitors limited to 470 pF', values: { Cx1: 0.47, Cx2: 0.47, Cy: 0.47, L: 10, Llk: 100, Cw: 25, esl: 10, Rdm: 2, Ccm: 300, dm0: 90, dmS: -40, cm0: 80, cmS: -20, fs: 150, lim: 'c32b', margin: 6 } },
      { name: 'Small X capacitors and only the leakage inductance', values: { Cx1: 0.1, Cx2: 0.1, Cy: 4.7, L: 4.7, Llk: 20, Cw: 20, esl: 10, Rdm: 2, Ccm: 300, dm0: 90, dmS: -40, cm0: 80, cmS: -20, fs: 150, lim: 'c32b', margin: 6 } },
      { name: 'Class A industrial drive, 1 kW', values: { Cx1: 0.47, Cx2: 1, Cy: 10, L: 2.2, Llk: 15, Cw: 30, esl: 15, Rdm: 0.5, Ccm: 1000, dm0: 100, dmS: -40, cm0: 90, cmS: -20, fs: 150, lim: 'c32a', margin: 6 } },
      { name: '28 V military supply, 100 kHz, against CE102', values: { Cx1: 4.7, Cx2: 10, Cy: 47, L: 1, Llk: 10, Cw: 20, esl: 10, Rdm: 0.5, Ccm: 500, dm0: 100, dmS: -40, cm0: 80, cmS: -20, fs: 100, lim: 'ce28', margin: 6 } },
    ],
    inputs: [
      { id: 'Cx1', label: 'C<sub>X1</sub>, mains side', unit: 'µF', value: 0.47, min: 0.001, max: 10, log: true, group: 'Filter' },
      { id: 'Cx2', label: 'C<sub>X2</sub>, equipment side', unit: 'µF', value: 0.47, min: 0.001, max: 10, log: true },
      { id: 'Cy', label: 'C<sub>Y</sub>, each line to earth', unit: 'nF', value: 4.7, min: 0.01, max: 100, log: true },
      { id: 'L', label: 'Common-mode choke, inductance', unit: 'mH', value: 4.7, min: 0.01, max: 100, log: true },
      { id: 'Llk', label: 'Differential inductance in each line (choke leakage)', unit: 'µH', value: 100, min: 0.1, max: 1000, log: true },
      { id: 'Cw', label: 'Choke winding capacitance', unit: 'pF', value: 20, min: 0.1, max: 1000, log: true },
      { id: 'esl', label: 'Series inductance of each capacitor', unit: 'nH', value: 10, min: 0.1, max: 200, log: true },
      { id: 'Rdm', label: 'Differential-mode impedance of the equipment', unit: 'Ω', value: 2, min: 0.01, max: 1000, log: true, group: 'Equipment' },
      { id: 'Ccm', label: 'Stray capacitance to earth (common-mode source)', unit: 'pF', value: 300, min: 1, max: 10000, log: true },
      { id: 'dm0', label: 'Unfiltered differential mode at 150 kHz', unit: 'dBµV', value: 90, min: 20, max: 160, group: 'Emissions without the filter (at the LISN)' },
      { id: 'dmS', label: 'its slope', unit: 'dB/dec', value: -40, min: -60, max: 20 },
      { id: 'cm0', label: 'Unfiltered common mode at 150 kHz', unit: 'dBµV', value: 80, min: 20, max: 160 },
      { id: 'cmS', label: 'its slope', unit: 'dB/dec', value: -20, min: -60, max: 20 },
      { id: 'fs', label: 'Lowest noise frequency', unit: 'kHz', value: 150, min: 10, max: 5000, log: true, help: 'Usually the switching frequency. The margin is checked from here up; CISPR limits start at 150 kHz, CE102 at 10 kHz.' },
      { id: 'lim', label: 'Limit', type: 'select', value: 'c32b', options: E.condOptions },
      { id: 'margin', label: 'Design margin', unit: 'dB', value: 6, min: 0, max: 20 },
    ],
    layout: `<div class="schem" id="mf-c"></div><div class="grid2"><div class="fig" id="mf-il"></div><div class="fig" id="mf-e"></div></div>`,
    explain: `<div><h2>Two circuits in one</h2>
      <p>The filter works on two kinds of noise (Fig. 13.25). Differential-mode noise flows out on L and back on N; it sees C<sub>X1</sub>, C<sub>X2</sub> and the leakage inductance of the choke, whose main inductance cancels for it. Common-mode noise flows out on L and N together and back through earth; it sees the full inductance of the choke and the two Y capacitors in parallel.</p>
      <p>The terminations are those of a compliance test (Fig. 13.27): on the mains side, the two 50 Ω // 50 µH arms of the CISPR 16 LISN, in series for differential mode (100 Ω // 100 µH) and in parallel for common mode (25 Ω // 25 µH). On the equipment side, a differential-mode source of a few ohms (the reservoir capacitor and the rectifier) and a common-mode source behind the stray capacitance to earth, typically 100–1000 pF.</p>
      <div class="eq"><div data-tex="IL=20\\log_{10}\\left|\\frac{V_{LISN}\\ \\text{without filter}}{V_{LISN}\\ \\text{with filter}}\\right|"></div></div>
      <p>Each circuit is solved as a chain of series and shunt impedances. The choke has its winding capacitance across it, and each capacitor a series inductance, so the loss levels off and falls at high frequency as it does in a real filter.</p>
      <h3>Emissions after the filter</h3>
      <p>You enter the unfiltered differential- and common-mode levels at the LISN, from a measurement with a mode separator or an estimate, as a level at 150 kHz and a slope. The filter's loss is subtracted from each, and the two are added in amplitude, which is the worst case for the voltage one LISN arm sees.</p></div>
      <div><h3>Design hints</h3><ul><li>C<sub>Y</sub> is limited by the earth leakage current (see the mains-port page); a few nanofarads give only 15–20 dB. Get the common-mode loss from the choke, or from two chokes in series if C<sub>Y</sub> must be small.</li><li>A 0.1 µF C<sub>X</sub> is about 10 Ω at 150 kHz, no lower than the source impedance of a larger supply: the differential loss at the bottom of the band needs microfarads or more leakage inductance.</li><li>The winding capacitance sets the choke's self-resonance; above it the choke is a capacitor. Sectioned windings or a small second choke help above 10 MHz.</li><li>Filter performance above 1 MHz is mostly layout: mount the filter where the cable enters, bond its case to the chassis, and keep the input and output wiring apart.</li><li>To design the corner frequency from a required attenuation A at frequency F, ω<sub>n</sub> = 2πF / 10<sup>A/40</sup> (App. D.6.1); the filter page does this for an LC.</li></ul>
      <p class="note">The model is linear: the core of a real choke loses inductance with DC or mains current through an unbalanced winding, and with temperature. The LISN arms are taken as ideal 50 Ω // 50 µH; the equipment impedances are fixed values, and in reality vary with load and frequency.</p>
      <p class="ref-tag">Book: 13.2.3.2 (typical mains filter, Fig. 13.25, Fig. 13.26), 13.2.3.4 (insertion loss against impedance, Fig. 13.27), App. D.6 (filters). LISN: CISPR 16-1-2. CE102: MIL-STD-461H, Figure CE102-1.</p></div>`,
    update(v, el) {
      const o = { Cx1: v.Cx1 * 1e-6, Cx2: v.Cx2 * 1e-6, Cy: v.Cy * 1e-9, L: v.L * 1e-3, Llk: v.Llk * 1e-6, Cw: v.Cw * 1e-12, esl: v.esl * 1e-9, Rdm: v.Rdm, Ccm: v.Ccm * 1e-12 };
      el.querySelector('#mf-c').innerHTML = schem(v);
      const ff = TK.logspace(1e4, 3e7, 300), IL = ff.map((f) => E.mainsFilterIL(o, f));
      const raw = (L0, S, f) => L0 + S * Math.log10(f / 150e3);
      const qp = (f) => E.condLimit(v.lim, f, 'qp'), av = (f) => E.condLimit(v.lim, f, 'av');
      const ce = !!E.LIMITS[v.lim].peakOnly, f0 = Math.max(ce ? 10e3 : 150e3, v.fs * 1e3), f1 = ce ? 10e6 : 30e6;
      const fb = [f0, ...ff.filter((f) => f > f0 && f < f1), f1];
      const after = (f, il) => 20 * Math.log10(Math.pow(10, (raw(v.dm0, v.dmS, f) - il.dm) / 20) + Math.pow(10, (raw(v.cm0, v.cmS, f) - il.cm) / 20));
      const need = (L0, S) => fb.map((f) => raw(L0, S, f) - av(f) + v.margin);
      TK.plot(el.querySelector('#mf-il'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Insertion loss [dB]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dB`, legend: true,
        series: [
          { x: ff, y: IL.map((x) => x.dm), name: 'Differential mode', width: 2.4 }, { x: ff, y: IL.map((x) => x.cm), name: 'Common mode', color: 'var(--s2)', width: 2.4 },
          { x: fb, y: need(v.dm0, v.dmS), name: 'Needed, differential', dash: '5 3', width: 1.4, color: 'var(--s1)', noTip: true }, { x: fb, y: need(v.cm0, v.cmS), name: 'Needed, common', dash: '5 3', width: 1.4, color: 'var(--s2)', noTip: true },
        ],
        vlines: [{ x: f0, label: TK.si(f0, 'Hz') }],
      });
      const lq = E.condCurve(v.lim, 'qp'), la = E.condCurve(v.lim, 'av');
      const ILb = fb.map((f) => E.mainsFilterIL(o, f));
      const em = fb.map((f, i) => after(f, ILb[i]));
      TK.plot(el.querySelector('#mf-e'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Level at the LISN [dBµV]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dBµV`, legend: true, xr: [ce ? 1e4 : 150e3, 3e7],
        series: [
          { x: fb, y: em, name: 'With the filter', width: 2.4 },
          { x: fb, y: fb.map((f) => after(f, { dm: 0, cm: 0 })), name: 'Without', color: 'var(--mute)', dash: '4 3', width: 1.4 },
          ...(ce ? [{ x: lq.x, y: lq.y, name: 'CE102 limit', color: 'var(--warn)', width: 1.6 }]
            : [{ x: lq.x, y: lq.y, name: 'Quasi-peak limit', color: 'var(--warn)', width: 1.6 }, { x: la.x, y: la.y, name: 'Average limit', color: 'var(--warn)', dash: '6 3', width: 1.4 }]),
        ],
      });
      let wm = Infinity, wf = 0; fb.forEach((f, i) => { const m = av(f) - em[i]; if (m < wm) { wm = m; wf = f; } });
      const at = (f) => E.mainsFilterIL(o, f), i150 = at(150e3), i1 = at(1e6), i10 = at(1e7);
      const fres = 1 / (2 * Math.PI * Math.sqrt(o.L * o.Cw)), leak = E.leakage(250, 50, o.Cy);
      TK.readouts(el.querySelector('.readouts'), [
        { label: ce ? 'Worst margin to the CE102 limit' : 'Worst margin to the average limit', value: `${TK.num(wm, 3)} dB`, big: true, warn: wm < v.margin, ok: wm >= v.margin, sub: `at ${TK.si(wf, 'Hz')}; ${wm >= v.margin ? 'meets the design margin' : `the design margin is ${TK.num(v.margin, 3)} dB`}` },
        { label: 'Loss at 150 kHz', value: `${TK.num(i150.dm, 3)} / ${TK.num(i150.cm, 3)} dB`, sub: 'differential / common mode' },
        { label: 'Loss at 1 MHz', value: `${TK.num(i1.dm, 3)} / ${TK.num(i1.cm, 3)} dB`, sub: 'differential / common mode' },
        { label: 'Loss at 10 MHz', value: `${TK.num(i10.dm, 3)} / ${TK.num(i10.cm, 3)} dB`, sub: 'differential / common mode' },
        { label: 'Choke self-resonance', value: TK.si(fres, 'Hz'), sub: 'above it the choke is a capacitor' },
        ...(ce ? [] : [{ label: 'Earth leakage of C<sub>Y</sub>', value: TK.si(leak, 'A'), warn: leak > 0.75e-3, sub: '250 V, 50 Hz, +20 % tolerance (eq. 13.4)' }]),
      ]);
    },
  });
}
