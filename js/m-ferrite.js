/* Module: ferrite sleeve or common-mode choke as an impedance divider (§13.1.3.2, eqs. 13.2–13.3) */
{
  const E = TK.emc;
  const circuit = (v, Z) => {
    const T = TK.td;
    return `<svg viewBox="0 0 440 150" role="img" aria-label="${TK.esc(TK.t('Equivalent circuit: the common-mode source with its impedance, the ferrite in series, and the load impedance'))}">
      <path d="M40 110 V40 H90 M140 40 H180 M260 40 H330 V60 M330 100 V120 H40 V110" class="wire"/>
      <circle cx="40" cy="80" r="16" style="fill:var(--panel);stroke:var(--ink);stroke-width:2"/><text x="40" y="85" text-anchor="middle">~</text>
      <rect x="90" y="30" width="50" height="20" class="f-body"/><text x="115" y="22" text-anchor="middle" class="mt">Z<tspan baseline-shift="sub" font-size="10">S</tspan> = ${TK.esc(T(`${TK.num(v.zs, 3)} Ω`))}</text>
      <rect x="180" y="26" width="80" height="28" rx="12" style="fill:var(--s1);fill-opacity:.35;stroke:var(--s1);stroke-width:2"/><text x="220" y="76" text-anchor="middle" class="mt">${TK.esc(TK.t('Ferrite'))}: |Z| = ${TK.esc(TK.si(Z, 'Ω'))}</text>
      <rect x="320" y="60" width="20" height="40" class="f-body"/><text x="350" y="85" class="mt">Z<tspan baseline-shift="sub" font-size="10">L</tspan> = ${TK.esc(T(`${TK.num(v.zl, 3)} Ω`))}</text></svg>`;
  };
  TK.register({
    id: 'ferrite', short: 'Ferrites', title: 'Ferrites and common-mode chokes', area: 'Filtering', chapter: '13.1.3',
    blurb: 'Attenuation of a clip-on ferrite or a common-mode choke as an impedance divider between the source and load impedances of the cable, against frequency.',
    lede: 'A ferrite only works against something: it adds a few hundred ohms in series, so it attenuates well in a low-impedance circuit and hardly at all in a high-impedance one.',
    presets: [
      { name: 'Book eq. 13.2: 100 Ω between 10 Ω', values: { kind: 'sleeve', Z: 100, fp: 100, N: 1, zs: 10, zl: 10, f: 100 } },
      { name: 'Book eq. 13.3: 100 Ω on a 150 Ω cable', values: { kind: 'sleeve', Z: 100, fp: 100, N: 1, zs: 150, zl: 150, f: 100 } },
      { name: 'Clip-on ferrite, two turns, on a cable', values: { kind: 'sleeve', Z: 200, fp: 150, N: 2, zs: 150, zl: 150, f: 50 } },
      { name: 'Ferrite next to a filter capacitor (low source impedance)', values: { kind: 'sleeve', Z: 200, fp: 150, N: 1, zs: 5, zl: 150, f: 100 } },
      { name: 'Mains common-mode choke 2 × 4.7 mH', values: { kind: 'choke', L: 4.7, fp: 1.5, Q: 1, zs: 25, zl: 150, f: 1 } },
    ],
    inputs: [
      { id: 'kind', label: 'Component', type: 'select', value: 'sleeve', options: [['sleeve', 'Ferrite sleeve or bead'], ['choke', 'Common-mode choke']], group: 'Component' },
      { id: 'Z', label: 'Ferrite: impedance at its peak (datasheet, one turn)', unit: 'Ω', value: 150, min: 5, max: 2000, log: true },
      { id: 'N', label: 'Ferrite: turns through the core', unit: '', value: 1, min: 1, max: 5 },
      { id: 'L', label: 'Choke: common-mode inductance', unit: 'mH', value: 1, min: 0.001, max: 100, log: true },
      { id: 'Q', label: 'Choke: Q at its self-resonance', unit: '', value: 1, min: 0.2, max: 20, log: true },
      { id: 'fp', label: 'Frequency of the peak (self-resonance)', unit: 'MHz', value: 150, min: 0.01, max: 2000, log: true },
      { id: 'zs', label: 'Source impedance (common mode)', unit: 'Ω', value: 150, min: 0.1, max: 10000, log: true, group: 'Circuit' },
      { id: 'zl', label: 'Load impedance (common mode)', unit: 'Ω', value: 150, min: 0.1, max: 10000, log: true },
      { id: 'f', label: 'Frequency of interest', unit: 'MHz', value: 100, min: 0.01, max: 3000, log: true },
    ],
    layout: `<div class="grid2"><div class="schem" id="fe-c"></div><div class="fig" id="fe-a"></div></div><div class="fig" id="fe-z"></div>`,
    explain: `<div><h2>An impedance divider</h2>
      <p>For common-mode current on a cable, a ferrite is an impedance in series between the source impedance Z<sub>S</sub> and the load impedance Z<sub>L</sub>. What it does is the ratio of the current with and without it:</p>
      <div class="eq"><div data-tex="A=20\\log_{10}\\left|\\frac{Z_S+Z_L}{Z_S+Z_F+Z_L}\\right|\\qquad(13.2,\\ 13.3)"></div></div>
      <p>100 Ω between two 10 Ω impedances gives 15.6 dB; between two 150 Ω impedances only 2.5 dB. For a cable whose far end you do not know, 150 Ω is the usual average for its common-mode impedance; a quarter wavelength from an open end it can drop to a few ohms, and the ferrite works much better there.</p>
      <h3>The component</h3>
      <div class="eq"><div data-tex="Z_F=\\left(\\frac{1}{R}+j\\omega C+\\frac{1}{j\\omega L}\\right)^{-1}"></div></div>
      <p>Both are modelled as a parallel R, L and C. A ferrite sleeve is lossy (Q = 0.5): its impedance rises with frequency, is resistive at its broad peak, and falls slowly above it. N turns multiply its impedance by N² and move the peak down by about N, because the winding capacitance stays. A common-mode choke has a much larger inductance, a sharper self-resonance and above it is a capacitor: it works at low frequency and stops working above its resonance.</p></div>
      <div><h3>Design hints</h3><ul><li>Put the ferrite where the impedance is low: right next to a filter capacitor to ground, or next to the screen's bond to the case.</li><li>Expect 6–10 dB from a clip-on ferrite on an open cable, up to 20 dB at the frequencies where the cable is a low impedance.</li><li>Choose the material by the frequency band: the impedance peak should sit on your problem frequency.</li><li>Large DC or low-frequency currents saturate the core; a common-mode choke avoids this for the wanted current, because its go and return flux cancel.</li><li>Above its self-resonance a choke is a capacitor: add a ferrite or a second, smaller choke for the VHF range.</li></ul>
      <p class="note">Real ferrite curves are set by the material's complex permeability; the parallel RLC is an approximation that matches the peak and the general slope. Use the datasheet curve where it matters. The source and load impedances here are resistive; a real cable's common-mode impedance varies with frequency and length.</p>
      <p class="ref-tag">Book: 13.1.3.2 (ferrites, Fig. 13.20, eqs. 13.2–13.3, Fig. 13.21), 13.2.3 (mains filter, common-mode choke).</p></div>`,
    update(v, el) {
      const choke = v.kind === 'choke';
      const p = E.ferriteRLC(choke ? { kind: 'choke', L: v.L * 1e-3, fp: v.fp * 1e6, Q: v.Q } : { kind: 'sleeve', Z: v.Z, fp: v.fp * 1e6, N: Math.max(1, Math.round(v.N)) });
      const f = v.f * 1e6, Zf = E.Zrlc(f, p), absZ = TK.C.abs(Zf), att = -E.ferriteAtt(Zf, v.zs, v.zl);
      const f0 = 1 / (2 * Math.PI * Math.sqrt(p.L * p.C));
      el.querySelector('#fe-c').innerHTML = circuit(v, absZ);
      const ff = TK.logspace(1e4, 3e9, 300), ZZ = ff.map((x) => E.Zrlc(x, p));
      TK.plot(el.querySelector('#fe-z'), {
        xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'Impedance [Ω]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => TK.si(q, 'Ω'), legend: true, yr: [0.1, Math.max(10, p.R * 3)],
        series: [{ x: ff, y: ZZ.map((z) => TK.C.abs(z)), name: '|Z|', width: 2.6 }, { x: ff, y: ZZ.map((z) => z[0]), name: 'R (loss)', color: 'var(--s2)', dash: '5 3' }, { x: ff, y: ZZ.map((z) => Math.abs(z[1])), name: '|X| (reactance)', color: 'var(--s3)', dash: '2 3' }],
        vlines: [{ x: f, label: TK.si(f, 'Hz') }],
      });
      const A = (zs, zl) => ff.map((x, i) => -E.ferriteAtt(ZZ[i], zs, zl));
      TK.plot(el.querySelector('#fe-a'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Attenuation [dB]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dB`, legend: true, yr: [0, Math.max(10, Math.ceil(-E.ferriteAtt([p.R, 0], 1, 1) / 10) * 10)],
        series: [{ x: ff, y: A(v.zs, v.zl), name: TK.td(`Your circuit: ${TK.num(v.zs, 3)} Ω and ${TK.num(v.zl, 3)} Ω`), width: 2.6 }, { x: ff, y: A(10, 10), name: '10 Ω both sides', color: 'var(--s2)', dash: '5 3', width: 1.4 }, { x: ff, y: A(150, 150), name: '150 Ω both sides (open cable)', color: 'var(--s3)', dash: '2 3', width: 1.4 }],
        vlines: [{ x: f, label: TK.si(f, 'Hz') }],
      });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Attenuation', value: `${TK.num(att, 3)} dB`, big: true, warn: att < 6, sub: `at ${TK.si(f, 'Hz')}, between ${TK.si(v.zs, 'Ω')} and ${TK.si(v.zl, 'Ω')}` },
        { label: 'Impedance of the component', value: TK.si(absZ, 'Ω'), sub: `R ${TK.si(Zf[0], 'Ω')}, X ${TK.si(Zf[1], 'Ω')} at ${TK.si(f, 'Hz')}` },
        { label: 'Peak impedance', value: TK.si(p.R, 'Ω'), sub: `at ${TK.si(f0, 'Hz')}${choke ? `; a capacitor of ${TK.si(p.C, 'F')} above it` : `; ${Math.max(1, Math.round(v.N))} turns: × ${Math.max(1, Math.round(v.N)) ** 2}`}` },
        { label: 'In a 10 Ω circuit', value: `${TK.num(-E.ferriteAtt(Zf, 10, 10), 3)} dB`, sub: 'next to a filter capacitor or a screen bond' },
        { label: 'On an open cable (150 Ω)', value: `${TK.num(-E.ferriteAtt(Zf, 150, 150), 3)} dB`, sub: 'the usual average common-mode impedance' },
      ]);
    },
  });
}
