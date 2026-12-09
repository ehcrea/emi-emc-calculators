/* Module: decoupling (§12.1.3, eq. 12.3) */
{
  const E = TK.emc, C = TK.C;
  TK.register({
    id: 'decouple', short: 'Decoupling', title: 'Decoupling capacitors', area: 'PCB layout', chapter: '12.1.3',
    blurb: 'Minimum capacitance for a supply droop, the impedance of local and bulk capacitors with their ESR, ESL and mounting inductance against the target impedance, and the resonances between them.',
    lede: 'A decoupling capacitor only works up to the frequency where its own inductance and that of its connections takes over. Size the capacitance, then check the impedance the IC really sees.',
    presets: [
      { name: '74-series bus driver: 1 A in 3 ns, 0.25 V droop', values: { dI: 1000, dt: 3, dV: 250, C1: 100, esr1: 30, esl1: 1, lm1: 5, n1: 1, C2: 10, esr2: 50, esl2: 3, lm2: 5, n2: 1 } },
      { name: 'Microcontroller on a 4-layer board', values: { dI: 300, dt: 2, dV: 100, C1: 100, esr1: 30, esl1: 0.4, lm1: 1, n1: 4, C2: 10, esr2: 10, esl2: 1, lm2: 1.5, n2: 1 } },
      { name: 'FPGA core: many small capacitors under the package', values: { dI: 2000, dt: 1, dV: 30, C1: 100, esr1: 20, esl1: 0.3, lm1: 0.3, n1: 20, C2: 47, esr2: 5, esl2: 1, lm2: 0.5, n2: 4 } },
    ],
    inputs: [
      { id: 'dI', label: 'Current step ΔI', unit: 'mA', value: 300, min: 1, max: 20000, log: true, group: 'Load' },
      { id: 'dt', label: 'Duration of the step Δt', unit: 'ns', value: 2, min: 0.1, max: 1000, log: true },
      { id: 'dV', label: 'Allowed supply droop ΔV', unit: 'mV', value: 100, min: 1, max: 2000, log: true },
      { id: 'C1', label: 'Capacitance', unit: 'nF', value: 100, min: 0.1, max: 10000, log: true, group: 'Local capacitors' },
      { id: 'esr1', label: 'ESR', unit: 'mΩ', value: 30, min: 1, max: 5000, log: true },
      { id: 'esl1', label: 'ESL of the part', unit: 'nH', value: 0.5, min: 0.05, max: 20, log: true },
      { id: 'lm1', label: 'Mounting inductance (tracks and vias)', unit: 'nH', value: 1.5, min: 0, max: 50 },
      { id: 'n1', label: 'Number in parallel', unit: '', value: 4, min: 1, max: 100, log: true },
      { id: 'C2', label: 'Capacitance', unit: 'µF', value: 10, min: 0.1, max: 10000, log: true, group: 'Bulk capacitors' },
      { id: 'esr2', label: 'ESR', unit: 'mΩ', value: 20, min: 1, max: 5000, log: true },
      { id: 'esl2', label: 'ESL of the part', unit: 'nH', value: 1.5, min: 0.05, max: 50, log: true },
      { id: 'lm2', label: 'Mounting inductance (tracks and vias)', unit: 'nH', value: 3, min: 0, max: 50 },
      { id: 'n2', label: 'Number in parallel', unit: '', value: 1, min: 0, max: 100 },
    ],
    layout: `<div class="fig tall" id="de-z"></div>`,
    explain: `<div><h2>Two questions</h2>
      <p><b>How much capacitance?</b> During a current step ΔI lasting Δt, the capacitors must supply the charge while the voltage drops by no more than ΔV:</p>
      <div class="eq"><div data-tex="C_{min}=\\frac{\\Delta I\\,\\Delta t}{\\Delta V},\\qquad Z_{target}=\\frac{\\Delta V}{\\Delta I}"></div></div>
      <p><b>Up to what frequency does it work?</b> A real capacitor is a series R-L-C. Its impedance falls as 1/(ωC) down to its self-resonance, then rises as ωL. The L is the part's own ESL plus the inductance of the tracks and vias that connect it, which is usually larger:</p>
      <div class="eq"><div data-tex="Z=\\frac{1}{n}\\left(ESR+j\\omega(L_{ESL}+L_{mount})+\\frac{1}{j\\omega C}\\right),\\qquad f_{SRF}=\\frac{1}{2\\pi\\sqrt{(L_{ESL}+L_{mount})\\,C}}"></div></div>
      <p>Two different capacitors in parallel form a parallel resonance between them, where the inductance of the bulk part meets the capacitance of the local part: the impedance has a peak there. Low ESR makes the peak sharper.</p></div>
      <div><h3>Design hints</h3><ul><li>Place each capacitor right at the IC's supply pins, with the shortest and widest connections to the planes. Halving the mounting inductance is worth more than doubling the capacitance.</li><li>Several equal capacitors in parallel lower both the capacitance's and the inductance's impedance, without adding a parallel resonance.</li><li>With power and ground planes close together, the plane pair itself is a low-inductance capacitor at the highest frequencies.</li><li>A ferrite bead in series with the supply of a noisy IC, after its local capacitor, keeps its switching current off the board's supply.</li></ul>
      <p class="ref-tag">Book: 12.1.3 (digital circuit decoupling, eq. 12.3; capacitor placement, resonance, ferrites), 11.2.2 (power and ground planes).</p></div>`,
    update(v, el) {
      const dI = v.dI * 1e-3, Cmin = E.Cmin(dI, v.dt * 1e-9, v.dV * 1e-3), Zt = (v.dV * 1e-3) / dI;
      const c1 = { C: v.C1 * 1e-9, R: v.esr1 * 1e-3, L: (v.esl1 + v.lm1) * 1e-9, n: Math.max(1, Math.round(v.n1)) };
      const c2 = { C: v.C2 * 1e-6, R: v.esr2 * 1e-3, L: (v.esl2 + v.lm2) * 1e-9, n: Math.round(v.n2) };
      const z = (c, f) => E.Zcap(f, c.C, c.R, c.L, c.n);
      const par = (a, b) => C.div(C.mul(a, b), C.add(a, b));
      const ff = TK.logspace(1e4, 3e9, 500);
      const Z1 = ff.map((f) => z(c1, f)), Z2 = c2.n > 0 ? ff.map((f) => z(c2, f)) : null;
      const Zt_ = ff.map((f, i) => (Z2 ? par(Z1[i], Z2[i]) : Z1[i]));
      const mag = (a) => a.map(C.abs), m = mag(Zt_);
      const srf1 = 1 / (2 * Math.PI * Math.sqrt(c1.L * c1.C)), srf2 = c2.n > 0 ? 1 / (2 * Math.PI * Math.sqrt(c2.L * c2.C)) : NaN;
      // band where |Z| stays below the target, and the anti-resonance peak between the parts
      let lo = null, hi = null;
      m.forEach((x, i) => { if (x <= Zt) { if (lo === null) lo = ff[i]; hi = ff[i]; } });
      let pk = 0, fpk = null;
      if (Z2) for (let i = 0; i < ff.length; i++) if (ff[i] > Math.min(srf2, srf1) && ff[i] < Math.max(srf1, srf2) && m[i] > pk) { pk = m[i]; fpk = ff[i]; }
      const Ctot = c1.C * c1.n + (c2.n > 0 ? c2.C * c2.n : 0);
      const series = [{ x: ff, y: m, name: 'All capacitors', width: 2.4 }, { x: ff, y: mag(Z1), name: `Local: ${c1.n} × ${TK.si(c1.C, 'F')}`, color: 'var(--s2)', dash: '5 3', width: 1.4 }];
      if (Z2) series.push({ x: ff, y: mag(Z2), name: `Bulk: ${c2.n} × ${TK.si(c2.C, 'F')}`, color: 'var(--s3)', dash: '5 3', width: 1.4 });
      TK.plot(el.querySelector('#de-z'), {
        xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'Impedance seen by the IC [Ω]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => TK.si(x, 'Ω'), legend: true,
        series, hlines: [{ y: Zt, label: `target ${TK.si(Zt, 'Ω')}` }], vlines: [{ x: 1 / (Math.PI * v.dt * 1e-9), label: '1/πΔt' }],
      });
      const fEdge = 1 / (Math.PI * v.dt * 1e-9);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Minimum capacitance', value: TK.si(Cmin, 'F'), big: true, sub: `fitted: ${TK.si(Ctot, 'F')}`, warn: Ctot < Cmin, ok: Ctot >= Cmin },
        { label: 'Target impedance', value: TK.si(Zt, 'Ω'), sub: 'ΔV / ΔI' },
        { label: 'Below the target', value: lo !== null ? `${TK.si(lo, 'Hz')} – ${TK.si(hi, 'Hz')}` : 'nowhere', warn: lo === null || hi < fEdge, sub: `the step needs it up to about 1/πΔt = ${TK.si(fEdge, 'Hz')}` },
        { label: 'Self-resonance, local', value: TK.si(srf1, 'Hz'), sub: `L = ${TK.si(c1.L, 'H')} per capacitor` },
        { label: 'Parallel resonance peak', value: fpk ? TK.si(pk, 'Ω') : '—', sub: fpk ? `at ${TK.si(fpk, 'Hz')}` : 'no bulk capacitors', warn: fpk && pk > Zt },
      ]);
    },
  });
}
