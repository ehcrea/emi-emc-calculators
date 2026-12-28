/* Module: radiated emission estimate (§10.2.1, §12.1.2, eqs. 10.12, 10.13, 12.1; Table 12.2 model) */
{
  const E = TK.emc;
  /* the whole chain for one set of inputs: harmonics → DM and CM fields → margins */
  TK.emission = (v) => {
    const w = E.trapezoid(v.f0 * 1e6, v.duty / 100, v.tr * 1e-9, v.tf * 1e-9, v.dI); // mA
    const fmax = 1e9, d = v.d, cap = v.cap !== 'book';
    const Lg = v.trk * v.nHcm * 1e-9; // ground inductance [H]
    const rows = [];
    if (w.fits) for (const h of E.spectrum(w, fmax)) {
      if (h.f < 30e6 || h.a < 1e-12) continue;
      const lim = E.radLimit(v.lim, h.f, d);
      const dm = (E.eLoop(h.f, v.A, h.a, d) * Math.sqrt(Math.max(1, v.nl))) / Math.pow(10, v.se / 20);
      const icm = E.icmFromGround(h.f, h.a * 1e-3, Lg, v.loss, v.Zc) / Math.pow(10, v.cma / 20); // A
      const cm = E.eCable(h.f, v.Lc, icm * 1e3, d, cap);
      const tot = Math.hypot(dm, cm);
      rows.push({ n: h.n, f: h.f, I: h.a, lim, dm: E.dBuV(dm), cm: E.dBuV(cm), tot: E.dBuV(tot), icm });
    }
    const worst = (k) => rows.reduce((b, r) => (r.lim - r[k] < b.m ? { m: r.lim - r[k], r } : b), { m: Infinity, r: null });
    return { w, rows, dm: worst('dm'), cm: worst('cm'), tot: worst('tot'), over: rows.filter((r) => r.tot > r.lim).length };
  };
  TK.register({
    id: 'emission', short: 'Emission estimate', title: 'Radiated emission estimate', area: 'Emissions', chapter: '10.2.1, 12.1.2',
    blurb: 'A clock or switching current through a PCB loop (differential mode) and through ground noise onto a cable (common mode): the field at 3 or 10 m against the limit, harmonic by harmonic, and the fixes.',
    lede: 'Follow a clock from its edges to the field at the test antenna. Change the loop area, the ground track or the cable, add a shield or a common-mode choke, and watch the margin to the limit.',
    presets: [
      { name: 'Microcontroller board: 25 MHz, 2 ns, 1 m cable', values: { f0: 25, duty: 50, tr: 2, tf: 2, dI: 30, A: 4, nl: 1, trk: 2, nHcm: 2.8, loss: 20, Lc: 1, Zc: 150, cap: 'cap', lim: 'c32b', d: 10, se: 0, cma: 0 } },
      { name: 'Table 12.1 working: 74ALS at 30 MHz, loop at the limit', values: { f0: 30, duty: 50, tr: 3.5, tf: 3.5, dI: 50, A: 1.395, nl: 1, trk: 0, lim: 'c32b', d: 10, se: 0, cma: 0 } },
      { name: 'Table 12.2 working: 74HC at 10 MHz, ground track at the limit', values: { f0: 10, duty: 50, tr: 6, tf: 6, dI: 20, A: 0.001, nl: 1, trk: 3.19, nHcm: 2.8, loss: 20, Lc: 1, Zc: 150, cap: 'book', lim: 'c32b', d: 10, se: 0, cma: 0 } },
      { name: 'Fast logic: 100 MHz, 1 ns, 50 mA', values: { f0: 100, duty: 50, tr: 1, tf: 1, dI: 50, A: 1, nl: 1, trk: 1, nHcm: 2.8, loss: 20, Lc: 1.5, Zc: 150, cap: 'cap', lim: 'c32b', d: 10, se: 0, cma: 0 } },
      { name: 'Same board, fixed: plane, short ground, ferrite', values: { f0: 25, duty: 50, tr: 2, tf: 2, dI: 30, A: 0.5, nl: 1, trk: 0.3, nHcm: 2.8, loss: 20, Lc: 1, Zc: 150, cap: 'cap', lim: 'c32b', d: 10, se: 0, cma: 10 } },
    ],
    inputs: [
      { id: 'f0', label: 'Clock frequency', unit: 'MHz', value: 25, min: 0.1, max: 500, log: true, group: 'Source' },
      { id: 'duty', label: 'Duty cycle', unit: '%', value: 50, min: 1, max: 99 },
      { id: 'tr', label: 'Rise time', unit: 'ns', value: 2, min: 0.1, max: 200, log: true },
      { id: 'tf', label: 'Fall time', unit: 'ns', value: 2, min: 0.1, max: 200, log: true },
      { id: 'dI', label: 'Switching current ΔI (peak-to-peak)', unit: 'mA', value: 30, min: 0.1, max: 2000, log: true },
      { id: 'A', label: 'Loop area of signal and return', unit: 'cm²', value: 4, min: 0.001, max: 1000, log: true, group: 'Differential mode (PCB loop)' },
      { id: 'nl', label: 'Similar loops at this frequency', unit: '', value: 1, min: 1, max: 64, log: true },
      { id: 'trk', label: 'Ground track between the circuit and the cable', unit: 'cm', value: 2, min: 0, max: 50, group: 'Common mode (cable)' },
      { id: 'nHcm', label: 'Inductance of that ground path', unit: 'nH/cm', value: 2.8, min: 0.05, max: 20, log: true },
      { id: 'loss', label: 'Coupling loss to the cable', unit: 'dB', value: 20, min: 0, max: 60 },
      { id: 'Lc', label: 'Cable length', unit: 'm', value: 1, min: 0.05, max: 10, log: true },
      { id: 'Zc', label: 'Common-mode impedance of the cable', unit: 'Ω', value: 150, min: 10, max: 1000, log: true },
      { id: 'cap', label: 'Cable longer than λ/4', type: 'select', value: 'cap', options: [['cap', 'Count it as λ/4 (resonant cable)'], ['book', 'Keep the short-cable formula (book Table 12.2)']] },
      { id: 'lim', label: 'Limit', type: 'select', value: 'c32b', options: E.limitOptions, group: 'Test' },
      { id: 'd', label: 'Measuring distance', unit: 'm', value: 10, min: 1, max: 30, log: true },
      { id: 'se', label: 'Enclosure shielding (differential mode)', unit: 'dB', value: 0, min: 0, max: 80, group: 'Fixes' },
      { id: 'cma', label: 'Cable filter or ferrite (common mode)', unit: 'dB', value: 0, min: 0, max: 60 },
    ],
    layout: `<div class="fig tall" id="em-f"></div><div class="table-wrap" id="em-tab"></div>`,
    explain: `<div><h2>Two ways a circuit radiates</h2>
      <p><b>Differential mode.</b> The signal current and its return form a loop on the PCB. A loop much smaller than a quarter wavelength radiates a field proportional to its area, the current and the square of the frequency. At 10 m, with ground reflection and the worst orientation:</p>
      <div class="eq"><div data-tex="E=263\\cdot10^{-12}\\,f^2\\,A\\,I_S\\ \\ \\text{V/m}\\qquad(f\\ \\text{MHz},\\ A\\ \\text{cm}^2,\\ I_S\\ \\text{mA})"></div></div>
      <p><b>Common mode.</b> The return current also develops a small voltage V<sub>N</sub> across the inductance of the ground track between the circuit's reference and the point where the cable connects. That voltage drives a common-mode current along the cable, which radiates like a monopole antenna:</p>
      <div class="eq"><div data-tex="V_N=2\\pi f\\,L_{gnd}\\,I_n,\\qquad I_{CM}=\\frac{V_N\\,10^{-k/20}}{Z_{CM}},\\qquad E=1.26\\cdot10^{-4}\\,f\\,L\\,I_{CM}\\ \\ \\text{V/m}"></div></div>
      <p>Here f is in MHz, the cable length L in m and I<sub>CM</sub> in mA, at 10 m. The coupling loss k (20 dB in the book) stands for the uncertain path through stray capacitance to the ground reference. Z<sub>CM</sub> is an average cable impedance of about 150 Ω. Both fields fall as 1/d. Each harmonic I<sub>n</sub> comes from the trapezoid spectrum, and the two fields are added as a power sum.</p>
      <p class="note">These are worst-case estimates for a bare board in a plastic enclosure, with the uncertainties of the book's model: cable resonances, the stray coupling path and the real cable impedance can move the result by ±10 dB or more. Use them to find which harmonics and which mechanism will need attention, and to compare fixes. Do not use them to predict a test result.</p></div>
      <div><div class="schem"><svg viewBox="0 0 420 200" role="img" aria-label="A PCB with a signal loop of area A, a ground track of inductance L to the cable connector, and a cable carrying common-mode current to the test antenna"><rect x="20" y="40" width="200" height="120" rx="6" class="f-body"/><rect x="50" y="70" width="70" height="44" class="s-acc"/><text x="70" y="98">A</text><text x="56" y="132" class="mt">signal loop</text><line x1="120" y1="114" x2="200" y2="140" class="s-ink"/><path d="M140 120 q6 -8 12 0 q6 8 12 0 q6 -8 12 0" class="s-ink"/><text x="150" y="112">L</text><rect x="200" y="128" width="20" height="24" class="f-ink"/><path d="M220 140 C280 140 300 170 360 172" class="s-acc"/><text x="270" y="190" class="mt">cable, I_CM</text><path d="M380 60 l-18 -26 h36 z" class="s-ink"/><line x1="380" y1="60" x2="380" y2="110" class="s-ink"/><text x="414" y="125" text-anchor="end" class="mt">antenna, 3 or 10 m</text><path d="M250 60 q12 -10 24 0 q12 10 24 0" class="s-ink" opacity=".6"/><text x="62" y="32" class="mt">PCB</text></svg></div>
      <h3>What the fixes do</h3><ul><li><b>Smaller loops</b> (a ground plane under every fast track) lower the differential mode directly: half the area is 6 dB.</li><li><b>Less ground inductance</b> between the circuit and the cable connector, or a clean ground at the connector, removes the voltage that drives the cable.</li><li><b>A shield</b> helps against the differential mode only. A cable that leaves the shield still radiates unless it is filtered or its screen is bonded at the entry.</li><li><b>A ferrite or a filter</b> on the cable lowers the common-mode current. Its real attenuation depends on the impedances around it.</li><li><b>A slower edge</b> lowers the high harmonics of both.</li></ul>
      <p class="ref-tag">Book: 10.2.1 (radiated emissions, eqs. 10.12, 10.13), 12.1.2 (radiation from logic circuits, eq. 12.1, Tables 12.1 and 12.2), App. D.3.5–D.3.6 (small loop, monopole, resonant cable).</p></div>`,
    update(v, el) {
      const r = TK.emission(v), L = E.LIMITS[v.lim];
      const st = (k) => { const x = [], y = []; r.rows.forEach((q) => { if (isFinite(q[k])) { x.push(q.f, q.f, NaN); y.push(-60, q[k], NaN); } }); return { x, y }; };
      const dm = st('dm'), cm = st('cm'), lim = E.radCurve(v.lim, v.d, 30e6, 1e9);
      const tops = r.rows.map((q) => Math.max(q.dm, q.cm)).filter(isFinite), top = Math.max(lim.y[lim.y.length - 1] + 20, ...tops, 0);
      const cmx = cm.x.map((x) => (isFinite(x) ? x * 1.012 : x)); // drawn just right of the DM stem
      TK.plot(el.querySelector('#em-f'), {
        xlog: true, xr: [30e6, 1e9], yr: [Math.min(-10, top - 80), Math.ceil(top / 10) * 10 + 5], xlabel: 'Frequency [Hz]', ylabel: `E at ${TK.num(v.d, 3)} m [dBµV/m]`, xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} dBµV/m`, legend: true,
        series: [{ x: dm.x, y: dm.y, name: 'Differential mode (PCB loop)', width: 2 }, { x: cmx, y: cm.y, name: 'Common mode (cable)', color: 'var(--s2)', width: 2 }, { x: lim.x, y: lim.y, name: L.short + ' limit', color: 'var(--warn)', dash: '7 4', width: 1.8 }],
        vlines: r.tot.r && r.tot.m < Infinity ? [{ x: r.tot.r.f, label: `worst ${TK.si(r.tot.r.f, 'Hz')}` }] : [],
      });
      // table of the worst harmonics
      const worst = [...r.rows].sort((a, b) => (b.tot - b.lim) - (a.tot - a.lim)).slice(0, 8);
      const db = (x) => (isFinite(x) ? TK.int(x) : '—');
      el.querySelector('#em-tab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Harmonic</th><th>Frequency</th><th>I_n [mA]</th><th>DM [dBµV/m]</th><th>CM [dBµV/m]</th><th>I_CM</th><th>Limit</th><th>Margin [dB]</th></tr></thead><tbody>${worst.map((q) => `<tr><td class="n">${q.n}</td><td class="n">${TK.si(q.f, 'Hz')}</td><td class="n">${TK.num(q.I, 3)}</td><td class="n">${db(q.dm)}</td><td class="n">${db(q.cm)}</td><td class="n">${q.icm > 0 ? TK.si(q.icm, 'A') : '—'}</td><td class="n">${TK.num(q.lim, 3)}</td><td class="n"${q.tot > q.lim ? ' style="color:var(--warn)"' : ''}>${db(q.lim - q.tot)}</td></tr>`).join('')}</tbody></table><p class="note">The eight harmonics closest to (or furthest over) the limit, 30 MHz–1 GHz. Margin = limit − total field; negative means over the limit.</p>`, true);
      const mg = (x) => (x.m < Infinity ? TK.dBr(x.m) : '—'), ex = (x) => (x.m < Infinity ? `${TK.num(x.m, 3)} dB` : '—');
      const verdict = (m) => (!(m < Infinity) ? '' : Math.round(m) < -10 ? 'Likely over the limit: the excess is larger than the ±10 dB uncertainty.' : Math.round(m) <= 10 ? 'Too close to call: the estimate is uncertain by ±10 dB or more.' : 'Likely under the limit: the margin is larger than the ±10 dB uncertainty.');
      const at = (x) => (x.r ? `at ${TK.si(x.r.f, 'Hz')} (harmonic ${x.r.n})` : 'no harmonics between 30 MHz and 1 GHz');
      const fLoop = E.c0 / (4 * 4 * Math.sqrt(v.A * 1e-4)), fCab = E.c0 / (4 * v.Lc);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Worst margin to the limit', value: r.w.fits ? mg(r.tot) : '—', exact: r.w.fits ? ex(r.tot) : '—', verdict: r.w.fits ? verdict(r.tot.m) : '', big: true, warn: r.tot.m < 0, ok: Math.round(r.tot.m) > 10, sub: r.w.fits ? `${at(r.tot)} · ${r.over} harmonics over the limit` : 'The edges do not fit in the clock period' },
        { label: 'Differential mode margin', value: mg(r.dm), exact: ex(r.dm), warn: r.dm.m < 0, sub: `${at(r.dm)}; the loop counts as small up to ${TK.si(fLoop, 'Hz')}` },
        { label: 'Common mode margin', value: mg(r.cm), exact: ex(r.cm), warn: r.cm.m < 0, sub: r.cm.r && r.cm.r.icm > 0 ? `${at(r.cm)}, I_CM = ${TK.si(r.cm.r.icm, 'A')}; cable λ/4 at ${TK.si(fCab, 'Hz')}` : 'no ground track between circuit and cable' },
        { label: 'Shielding needed', value: r.dm.m < 0 ? TK.dBr(-r.dm.m) : '0 dB', exact: r.dm.m < 0 ? `${TK.num(-r.dm.m, 3)} dB` : '0 dB', sub: 'for the differential mode, before any safety margin' },
        { label: 'Cable attenuation needed', value: r.cm.m < 0 ? TK.dBr(-r.cm.m) : '0 dB', exact: r.cm.m < 0 ? `${TK.num(-r.cm.m, 3)} dB` : '0 dB', sub: 'for the common mode, before any safety margin' },
      ]);
    },
  });
}
