/* Module: LC filter design and insertion loss between real impedances (§13.2, App. D.6) */
{
  const E = TK.emc;
  /* series-L shunt-C low pass between Rs and RL: natural frequency and damping of the real circuit */
  const actual = (L, C, Rs, RL) => { const wn = Math.sqrt((Rs + RL) / (L * C * RL)); return { fn: wn / (2 * Math.PI), zeta: ((L + Rs * C * RL) / (Rs + RL)) * wn / 2 }; };
  TK.register({
    id: 'filter', short: 'Filters', title: 'Filter design and insertion loss', area: 'Filtering', chapter: '13.2, D.6',
    blurb: 'A second-order LC low-pass filter from the attenuation you need, with its response between the real source and load; and what a catalogue filter rated between 50 Ω gives in your circuit.',
    lede: 'A filter attenuates only as much as the impedances around it let it. Design an LC filter for a required attenuation, check its damping in the real circuit, and translate a catalogue 50 Ω figure to your impedances.',
    presets: [
      { name: 'DC input of a switching supply: 40 dB at 150 kHz', values: { A: 40, F: 150, Zo: 5, zeta: 0.7, ser: 'E12', Rs: 0.1, RL: 5, IL50: 40, Zs: 0.1, Zl: 5 } },
      { name: 'Signal line: 30 dB at 100 MHz into 1 kΩ', values: { A: 30, F: 100000, Zo: 1000, zeta: 0.8, ser: 'E12', Rs: 50, RL: 1000, IL50: 30, Zs: 50, Zl: 1000 } },
      { name: 'Light damping: insertion gain near the corner', values: { A: 40, F: 1000, Zo: 50, zeta: 0.2, ser: 'exact', Rs: 0, RL: 50 } },
      { name: 'Mains filter: 50 Ω rating against 1 Ω supply impedance', values: { IL50: 50, Zs: 1, Zl: 1 } },
    ],
    inputs: [
      { id: 'A', label: 'Required attenuation', unit: 'dB', value: 40, min: 6, max: 120, group: 'LC low-pass design' },
      { id: 'F', label: 'At frequency', unit: 'kHz', value: 1000, min: 0.1, max: 1e6, log: true },
      { id: 'Zo', label: 'Design load resistance', unit: 'Ω', value: 50, min: 0.1, max: 1e5, log: true },
      { id: 'zeta', label: 'Damping factor ζ', unit: '', value: 0.7, min: 0.1, max: 4, log: true },
      { id: 'ser', label: 'Round to', type: 'select', value: 'E12', options: [['exact', 'Exact values'], ['E6', 'E6 series'], ['E12', 'E12 series'], ['E24', 'E24 series']] },
      { id: 'Rs', label: 'Source resistance', unit: 'Ω', value: 0, min: 0, max: 1e5, group: 'Real circuit' },
      { id: 'RL', label: 'Load resistance', unit: 'Ω', value: 50, min: 0.1, max: 1e5, log: true },
      { id: 'IL50', label: 'Catalogue insertion loss (50 Ω / 50 Ω)', unit: 'dB', value: 40, min: 1, max: 100, group: 'Catalogue filter' },
      { id: 'Zs', label: 'Your source impedance', unit: 'Ω', value: 1, min: 0.01, max: 1e5, log: true },
      { id: 'Zl', label: 'Your load impedance', unit: 'Ω', value: 1000, min: 0.01, max: 1e5, log: true },
    ],
    layout: `<div class="fig tall" id="fi-r"></div><div class="fig" id="fi-c"></div>`,
    explain: `<div><h2>Designing the LC low-pass</h2>
      <p>A second-order filter falls at 40 dB per decade above its corner, so an attenuation A at frequency F puts the corner at</p>
      <div class="eq"><div data-tex="\\omega_n=\\frac{2\\pi F}{10^{A/40}},\\qquad L=\\frac{2Z_{out}\\,\\zeta}{\\omega_n},\\qquad C=\\frac{1}{L\\,\\omega_n^2}"></div>
      <div data-tex="\\frac{V_{out}}{V_{in}}=\\frac{1}{1+2j\\zeta\\,\\omega/\\omega_n-(\\omega/\\omega_n)^2}"></div></div>
      <p>ζ between 0.7 and 1 is a good choice when the load is known. Much less than 0.7 makes the filter ring and gives insertion <i>gain</i> around the corner frequency; much more than 1 costs attenuation below the corner. The curve "real circuit" uses the rounded component values with the source and load resistances you enter:</p>
      <div class="eq"><div data-tex="IL=20\\log_{10}\\left|\\frac{R_L/(R_S+R_L)}{H(j\\omega)}\\right|"></div></div>
      <p class="note">The same procedure designs the differential-mode and the common-mode parts of a mains filter; the common-mode circuit is symmetrical about earth and can be treated as two separate halves.</p></div>
      <div><h2>Catalogue filters in your circuit</h2>
      <p>Filters are rated between 50 Ω source and load. If your impedances are resistive but different, the filter's transfer impedance Z<sub>T</sub> follows from the 50 Ω figure, and from it the insertion loss between Z<sub>S</sub> and Z<sub>L</sub>:</p>
      <div class="eq"><div data-tex="Z_T=\\frac{25}{10^{IL_{50}/20}-1},\\qquad IL=20\\log_{10}\\left(1+\\frac{Z_S\\,Z_L}{Z_T\\,(Z_S+Z_L)}\\right)"></div></div>
      <p>A low-impedance source or load (a mains supply is often below 1 Ω at the lower frequencies) can take tens of dB off the catalogue figure. Reactive impedances change it again, in either direction; then only a measurement in the real circuit tells.</p>
      <p class="ref-tag">Book: App. D.6.1 (second-order low-pass filter), D.6.2 (insertion loss against impedance), 13.2.1 (filter configuration), 13.2.3 (mains filters).</p></div>`,
    update(v, el) {
      const d = E.lcDesign(v.A, v.F * 1e3, v.Zo, v.zeta);
      const rnd = (x) => (v.ser === 'exact' ? x : E.eSeries(x, v.ser));
      const L = rnd(d.L), C = rnd(d.C), Rs = Math.max(v.Rs, 0), RL = v.RL;
      const ac = actual(L, C, Rs, RL), F = v.F * 1e3;
      const ff = TK.logspace(d.fn / 100, Math.max(F * 10, d.fn * 1000), 400);
      const ideal = ff.map((f) => { const x = f / d.fn; return -20 * Math.log10(Math.hypot(1 - x * x, 2 * v.zeta * x)); });
      const real = ff.map((f) => -E.lcResponse(f, L, C, Rs, RL).IL);
      const ILF = E.lcResponse(F, L, C, Rs, RL).IL;
      const gain = Math.max(...real);
      TK.plot(el.querySelector('#fi-r'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Transfer relative to no filter [dB]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} dB`,
        series: [{ x: ff, y: ideal, name: `Design, ζ = ${TK.num(v.zeta, 3)}`, dash: '6 3' }, { x: ff, y: real, name: `Real circuit: ${TK.si(L, 'H')}, ${TK.si(C, 'F')}`, color: 'var(--s2)' }],
        points: [{ x: F, y: -v.A, label: `−${TK.num(v.A, 3)} dB required` }], vlines: [{ x: d.fn, label: 'fn' }],
      });
      const zs = TK.logspace(0.01, 1e5, 200), loads = [1, 50, v.Zl].filter((x, i, a) => a.indexOf(x) === i);
      TK.plot(el.querySelector('#fi-c'), {
        xlog: true, xlabel: 'Source impedance Z_S [Ω]', ylabel: 'Insertion loss [dB]', xname: 'Z_S', xfmt: (x) => TK.si(x, 'Ω'), yfmt: (x) => `${TK.num(x, 3)} dB`, title: `Catalogue filter rated ${TK.num(v.IL50, 3)} dB in 50 Ω`,
        series: loads.map((zl, i) => ({ x: zs, y: zs.map((z) => E.filterIL(v.IL50, z, zl)), name: `Z_L = ${TK.si(zl, 'Ω')}`, color: TK.palette[i] })),
        points: [{ x: v.Zs, y: E.filterIL(v.IL50, v.Zs, v.Zl), label: 'yours' }], hlines: [{ y: v.IL50, label: '50 Ω rating' }],
      });
      const ILc = E.filterIL(v.IL50, v.Zs, v.Zl);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Inductor L', value: TK.si(L, 'H'), big: true, sub: v.ser === 'exact' ? 'exact' : `${v.ser} value; exact ${TK.si(d.L, 'H')}` },
        { label: 'Capacitor C', value: TK.si(C, 'F'), big: true, sub: v.ser === 'exact' ? 'exact' : `${v.ser} value; exact ${TK.si(d.C, 'F')}` },
        { label: 'Corner frequency', value: TK.si(ac.fn, 'Hz'), sub: `designed ${TK.si(d.fn, 'Hz')}` },
        { label: 'Damping in the real circuit', value: TK.num(ac.zeta, 3), warn: ac.zeta < 0.5, sub: ac.zeta < 0.5 ? 'underdamped: insertion gain and ringing' : `with R_S = ${TK.si(Rs, 'Ω')}, R_L = ${TK.si(RL, 'Ω')}` },
        { label: 'Attenuation at the requirement', value: `${TK.num(ILF, 3)} dB`, warn: ILF < v.A - 0.5, sub: `at ${TK.si(F, 'Hz')}; peak gain ${TK.num(Math.max(0, gain), 3)} dB` },
        { label: 'Catalogue filter in your circuit', value: `${TK.num(ILc, 3)} dB`, warn: ILc < v.IL50 - 6, sub: `rated ${TK.num(v.IL50, 3)} dB; Z_T = ${TK.si(E.filterZT(v.IL50), 'Ω')}` },
      ]);
    },
  });
}
