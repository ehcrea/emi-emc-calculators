/* Module: layout budget, allowed loop area and ground-track length (§12.1.2, Tables 12.1–12.3) */
{
  const E = TK.emc;
  const CLK = [4e6, 10e6, 30e6, 100e6];
  const opts = (v) => ({ lim: v.lim, d: v.d, cableL: v.Lc, nHcm: v.nHcm, lossdB: v.loss, Zc: v.Zc, cap: v.cap !== 'book', duty: 0.5 });
  const fam = (v) => (v.fam === 'custom' ? { tr: v.tr * 1e-9, dI: v.dI * 1e-3, name: 'Custom' } : E.family(v.fam));
  TK.register({
    id: 'budget', short: 'Layout budget', title: 'Layout budget: loop area and ground track', area: 'PCB layout', chapter: '12.1.2',
    blurb: 'The largest signal loop and the longest ground track a logic family can have at a given clock before it exceeds the limit. Reproduces the book\'s Tables 12.1 and 12.2 with today\'s limits.',
    lede: 'Run the emission estimate backwards: for a logic family and a clock frequency, how big may a loop be, and how long may the ground path to a cable be?',
    presets: [
      { name: 'Book Tables 12.1 and 12.2 (short-cable formula)', values: { fam: 'als', fclk: 30, lim: 'c32b', d: 10, Lc: 1, nHcm: 2.8, loss: 20, Zc: 150, cap: 'book' } },
      { name: '74HC at 10 MHz (Table 12.2 working)', values: { fam: 'hc', fclk: 10, lim: 'c32b', d: 10, Lc: 1, nHcm: 2.8, loss: 20, Zc: 150, cap: 'book' } },
      { name: 'Fast MCU I/O: 1 ns, 40 mA at 50 MHz', values: { fam: 'custom', tr: 1, dI: 40, fclk: 50, lim: 'c32b', d: 10, Lc: 1, nHcm: 2.8, loss: 20, Zc: 150, cap: 'cap' } },
      { name: 'Industrial product, Class A at 10 m', values: { fam: 'ac', fclk: 30, lim: 'c32a', d: 10, Lc: 2, nHcm: 2.8, loss: 20, Zc: 150, cap: 'cap' } },
    ],
    inputs: [
      { id: 'fam', label: 'Logic family', type: 'select', value: 'hc', options: [...E.FAMILIES.map((f) => [f[0], `${f[1]} · ${TK.num(f[2] * 1e9, 3)} ns · ${TK.num(f[3] * 1e3, 3)} mA`]), ['custom', 'Custom edge and current']], group: 'Circuit' },
      { id: 'tr', label: 'Custom: rise and fall time', unit: 'ns', value: 2, min: 0.1, max: 100, log: true },
      { id: 'dI', label: 'Custom: switching current ΔI', unit: 'mA', value: 30, min: 0.1, max: 1000, log: true },
      { id: 'fclk', label: 'Clock frequency', unit: 'MHz', value: 10, min: 0.5, max: 500, log: true },
      { id: 'lim', label: 'Limit', type: 'select', value: 'c32b', options: E.limitOptions, group: 'Test' },
      { id: 'd', label: 'Measuring distance', unit: 'm', value: 10, min: 1, max: 30, log: true },
      { id: 'Lc', label: 'Cable length', unit: 'm', value: 1, min: 0.05, max: 10, log: true, group: 'Common-mode model' },
      { id: 'nHcm', label: 'Ground track inductance', unit: 'nH/cm', value: 2.8, min: 0.05, max: 20, log: true },
      { id: 'loss', label: 'Coupling loss to the cable', unit: 'dB', value: 20, min: 0, max: 60 },
      { id: 'Zc', label: 'Common-mode impedance of the cable', unit: 'Ω', value: 150, min: 10, max: 1000, log: true },
      { id: 'cap', label: 'Cable longer than λ/4', type: 'select', value: 'cap', options: [['cap', 'Count it as λ/4 (resonant cable)'], ['book', 'Keep the short-cable formula (book Table 12.2)']] },
    ],
    layout: `<div class="grid2"><div class="fig" id="bu-a"></div><div class="fig" id="bu-l"></div></div><div class="table-wrap" id="bu-tab"></div>`,
    explain: `<div><h2>How the budget is found</h2>
      <p>For each harmonic of the clock between 30 MHz and 1 GHz, the emission formulas are solved for the loop area, or for the ground inductance, that would just reach the limit. The smallest answer over all harmonics is the budget, and the harmonic that sets it is shown. The clock is a trapezoid with 50 % duty cycle, the family's edge time and its dynamic switching current ΔI (the current that charges the load capacitance, not the static output current).</p>
      <div class="eq"><div data-tex="A_{max}=\\min_n\\frac{E_{lim}(f_n)}{263\\cdot10^{-12}\\,f_n^2\\,I_n}\\ \\text{cm}^2"></div>
      <div data-tex="I_{CM,max}=\\frac{E_{lim}}{1.26\\cdot10^{-4}\\,f_n\\,L},\\quad V_N=I_{CM,max}\\,Z_{CM}\\,10^{k/20},\\quad \\ell_{max}=\\min_n\\frac{V_N}{2\\pi f_n\\,I_n\\,L'}"></div></div>
      <p>L′ is the inductance per length of the ground track: 2.8 nH/cm for a 0.5 mm track 0.5 mm from its signal track, as in the book. A ground plane gives far less (see the PCB module).</p>
      <p class="note">The book's tables use the short-cable formula at every frequency. Above the cable's quarter-wave frequency (75 MHz for 1 m), that formula keeps rising while a real cable does not; "Count it as λ/4" is the default here. The differential-mode table holds for one loop; n similar loops add as √n.</p></div>
      <div><h3>Reading the result</h3><ul><li>If your layout cannot meet the loop area, a ground plane is needed. With fast logic above about 30 MHz even the package's own loop is too large, and shielding becomes unavoidable.</li><li>The track length is usually the harder budget: common-mode emission from cables, not the loops, normally dominates. Keep logic return currents out of the ground between the circuit and the cable connectors, or filter the cables to a clean ground at the connector.</li><li>Passing these budgets is necessary, not sufficient: other paths can still radiate.</li></ul>
      <p class="ref-tag">Book: 12.1.2.1 (differential mode radiation, Table 12.1), 12.1.2.2 (common mode radiation, Table 12.2), 11.2 (PCB layout).</p></div>`,
    update(v, el) {
      const F = fam(v), o = opts(v);
      const b = E.budget({ ...o, fclk: v.fclk * 1e6, tr: F.tr, dI: F.dI });
      // against clock frequency
      const fc = TK.logspace(1e6, 300e6, 120), aa = [], ll = [];
      fc.forEach((f) => { const q = E.budget({ ...o, fclk: f, tr: F.tr, dI: F.dI }); aa.push(q.fits && isFinite(q.area) ? q.area : NaN); ll.push(q.fits && isFinite(q.len) ? q.len : NaN); });
      const vl = [{ x: v.fclk * 1e6, label: TK.si(v.fclk * 1e6, 'Hz') }];
      TK.plot(el.querySelector('#bu-a'), { xlog: true, ylog: true, xlabel: 'Clock frequency [Hz]', ylabel: 'Allowed loop area [cm²]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} cm²`, series: [{ x: fc, y: aa, name: F.name }], vlines: vl, title: 'Differential mode' });
      TK.plot(el.querySelector('#bu-l'), { xlog: true, ylog: true, xlabel: 'Clock frequency [Hz]', ylabel: 'Allowed ground track [cm]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} cm`, series: [{ x: fc, y: ll, name: F.name, color: 'var(--s2)' }], vlines: vl, title: 'Common mode' });
      // the book's tables for every family
      const cell = (q, k) => (q.fits && isFinite(q[k]) ? TK.num(q[k], 2) : '—');
      const rows = E.FAMILIES.map((f) => { const qs = CLK.map((c) => E.budget({ ...o, fclk: c, tr: f[2], dI: f[3] })); return `<tr><td>${f[1]}</td><td class="n">${TK.num(f[2] * 1e9, 3)}</td><td class="n">${TK.num(f[3] * 1e3, 3)}</td>${qs.map((q) => `<td class="n">${cell(q, 'area')}</td>`).join('')}${qs.map((q) => `<td class="n">${cell(q, 'len')}</td>`).join('')}</tr>`; }).join('');
      el.querySelector('#bu-tab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th rowspan="2">Logic family</th><th rowspan="2">t_r [ns]</th><th rowspan="2">ΔI [mA]</th><th colspan="4">Loop area [cm²] at the clock</th><th colspan="4">Ground track [cm] at the clock</th></tr><tr>${[...CLK, ...CLK].map((c) => `<th class="n">${TK.si(c, 'Hz')}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table><p class="note">With the limit, distance and cable model chosen on the left. "—": the edges do not fit in the clock period.</p>`, true);
      const fit = b.fits;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Allowed loop area', value: fit && isFinite(b.area) ? `${TK.num(b.area, 3)} cm²` : '—', big: true, sub: fit ? `set by harmonic ${b.nA} at ${TK.si(b.fA, 'Hz')}` : 'The edges do not fit in the clock period', warn: !fit },
        { label: 'Allowed ground track', value: fit && isFinite(b.len) ? `${TK.num(b.len, 3)} cm` : '—', big: true, sub: fit && b.fL ? `set by harmonic ${b.nL} at ${TK.si(b.fL, 'Hz')}` : '' },
        { label: 'At that harmonic', value: fit && b.fL ? `I_CM ${TK.si(b.icm, 'A')}` : '—', sub: fit && b.fL ? `V_N = ${TK.si(b.vn, 'V')}, L = ${TK.si(b.Lh, 'H')}, I_n = ${TK.si(b.ih, 'A')}` : '' },
        { label: 'Critical line length', value: TK.si(E.criticalLength(F.tr, 0.067e-9 / 1e-2), 'm'), sub: 'at 0.067 ns/cm (FR4 stripline, Table 12.3)' },
      ]);
    },
  });
}
