/* Module: shielding effectiveness of a sheet and its apertures (§14.1, App. D.4) */
{
  const E = TK.emc;
  const mat = (v) => (v.mat === 'custom' ? { name: 'Custom', sr: v.sr, mr: v.mr } : E.metal(v.mat));
  TK.register({
    id: 'shield', short: 'Shielding', title: 'Shielding effectiveness', area: 'Shielding', chapter: '14.1, D.4',
    blurb: 'Skin depth, reflection and absorption loss of a metal sheet for electric, magnetic and plane-wave fields, the leakage of slots and hole arrays, and what is left of the shield in practice.',
    lede: 'A sheet of metal can attenuate by well over 100 dB; its slots and seams decide what you actually get. Compare the material with its apertures over frequency.',
    presets: [
      { name: 'Book Fig. 14.2: copper sheet 0.25 mm', values: { mat: 'cu', t: 0.25, r: 1, src: 'P', L: 0.001, n: 1, roll: 'const' } },
      { name: 'Steel case with a 10 cm slot', values: { mat: 'steel', t: 1, r: 0.3, src: 'E', L: 100, n: 1, roll: 'roll' } },
      { name: 'Vent: 100 holes of 4 mm', values: { mat: 'al', t: 1.5, r: 0.5, src: 'P', L: 4, n: 100, roll: 'const' } },
      { name: 'Low-frequency magnetic field: aluminium against mu-metal', values: { mat: 'mu', t: 0.5, r: 0.05, src: 'H', L: 0.001, n: 1, roll: 'roll', fmin: '1e3' } },
      { name: 'Conductive coating: 2 µm of copper on plastic', values: { mat: 'cu', t: 0.002, r: 0.5, src: 'E', L: 20, n: 1, roll: 'const' } },
    ],
    inputs: [
      { id: 'mat', label: 'Material', type: 'select', value: 'al', options: [...E.METALS.map((m) => [m[0], `${m[1]} · σr ${m[2]} · µr ${m[3]}`]), ['custom', 'Custom']], group: 'Sheet' },
      { id: 'sr', label: 'Custom: conductivity σr (copper = 1)', unit: '', value: 0.5, min: 0.001, max: 1.1, log: true },
      { id: 'mr', label: 'Custom: relative permeability µr', unit: '', value: 1, min: 1, max: 1e5, log: true },
      { id: 'roll', label: 'Permeability with frequency', type: 'select', value: 'roll', options: [['roll', 'Falls towards 1 above 100 kHz (typical)'], ['const', 'Constant']] },
      { id: 't', label: 'Thickness', unit: 'mm', value: 1, min: 0.0001, max: 10, log: true },
      { id: 'src', label: 'Source', type: 'select', value: 'E', options: [['E', 'Electric (high impedance: wires, dv/dt)'], ['H', 'Magnetic (low impedance: loops, di/dt)'], ['P', 'Plane wave (far field)']], group: 'Field' },
      { id: 'r', label: 'Distance from the source to the shield', unit: 'm', value: 0.3, min: 0.001, max: 10, log: true },
      { id: 'L', label: 'Longest aperture or seam gap', unit: 'mm', value: 50, min: 0.001, max: 1000, log: true, group: 'Apertures' },
      { id: 'n', label: 'Number of such holes close together', unit: '', value: 1, min: 1, max: 10000, log: true },
      { id: 'fmin', label: 'Plot from', type: 'select', value: '1e4', options: [['1e3', '1 kHz'], ['1e4', '10 kHz'], ['1e6', '1 MHz'], ['3e7', '30 MHz']] },
      { id: 'f', label: 'Frequency of interest', unit: 'MHz', value: 300, min: 0.001, max: 10000, log: true },
    ],
    layout: `<div class="card"><h3>A wave meets the shield</h3><div id="sh-an"></div><p class="an-cap">The metal reflects nearly all of the wave, and what enters dies out within a few skin depths. The slot does not care about the metal: it passes the field on, more so as its length nears half a wavelength. Drawn schematically; the numbers come from your inputs.</p></div><div class="fig tall" id="sh-se"></div>`,
    explain: `<div><h2>A sheet of infinite extent</h2>
      <p>An incoming wave is partly reflected at the surface of a conductor, and what enters is absorbed as it travels through the thickness. Shielding effectiveness is the sum of the reflection loss R, the absorption loss A and a (negative) correction B for re-reflections inside thin sheets:</p>
      <div class="eq"><div data-tex="SE=R+A+B,\\qquad \\delta=\\frac{0.0661}{\\sqrt{f\\,\\mu_r\\,\\sigma_r}}\\ \\text{m},\\qquad A=8.69\\,\\frac{t}{\\delta},\\qquad B=20\\log_{10}\\left(1-e^{-2\\sqrt2\\,t/\\delta}\\right)"></div>
      <div data-tex="R_{plane}=168-10\\log_{10}\\frac{\\mu_r f}{\\sigma_r},\\quad R_E=322-10\\log_{10}\\frac{\\mu_r f^3r^2}{\\sigma_r},\\quad R_H=14.6-10\\log_{10}\\frac{\\mu_r}{\\sigma_r f r^2}"></div></div>
      <p>f in Hz, r in m, σ<sub>r</sub> and µ<sub>r</sub> relative to copper and to free space. Reflection depends on the wave impedance: an electric field (high impedance) is reflected well, a magnetic field (low impedance) badly, and both become a plane wave beyond λ/2π. Absorption depends only on the thickness in skin depths. Low-frequency magnetic fields are therefore the hardest to shield: they need thick, permeable material.</p>
      <h3>Apertures</h3>
      <div class="eq"><div data-tex="SE_{aperture}=20\\log_{10}\\frac{\\lambda}{2L}-20\\log_{10}\\sqrt{n},\\qquad SE_{total}=-20\\log_{10}\\left(10^{-SE_{sheet}/20}+10^{-SE_{aperture}/20}\\right)"></div></div>
      <p>A slot of length L leaks nothing useful to stop at L = λ/2, and 6 dB less per halving of frequency below that. Close-together holes add as √n. The material and the aperture leak in parallel, so the worse of the two decides.</p></div>
      <div><h3>Design hints</h3><ul><li>Seams between panels act as slots of the fastener spacing: close fastener spacing, overlapping joints or conductive gaskets keep them short.</li><li>For ventilation, many small holes are better than a few large ones with the same open area. Honeycomb (a waveguide below cut-off) gives more, at the cost of depth.</li><li>A thin conductive coating on plastic is enough above about 30 MHz, where absorption in a few µm is already large.</li><li>A shield does not stop common-mode currents on cables that pass through it: filter them or bond their screens at the entry.</li><li>Enclosure resonances (the lowest near 212/l MHz for a cube of side l m, eq. 14.4) can make the field inside larger than outside. The <a href="#vent">vent and grille designer</a> lists them for your case.</li></ul>
      <p class="note">The "falls towards 1" option is a rough model: µr = 1 + (µr0 − 1)/√(1 + (f/100 kHz)²). Real data for your material and thickness may differ a lot, and saturation in strong fields lowers µr further.</p>
      <p class="ref-tag">Book: 14.1.1 (shielding theory for an infinite barrier, eq. 14.1), 14.1.2 (LF magnetic fields), 14.1.3 (apertures, seams), 14.2.3 (windows and ventilation, Fig. 14.14), App. D.4 (formulas), D.5.1 (conductor properties).</p></div>`,
    update(v, el) {
      const M = mat(v), t = v.t * 1e-3, Lap = v.L * 1e-3, roll = v.roll === 'roll', fmin = +v.fmin;
      const ff = TK.logspace(fmin, 10e9, 400);
      const at = (f, src) => E.sheetSE(f, E.muAt(M.mr, f, roll), M.sr, t, v.r, src);
      const S = ff.map((f) => at(f, v.src));
      const ap = ff.map((f) => E.apertureSE(f, Lap, v.n));
      const tot = S.map((s, i) => E.combineSE(s.SE, ap[i]));
      const cut = (a) => a.map((x) => (x > 300 ? NaN : x));
      const fnf = E.c0 / (2 * Math.PI * v.r);
      const srcName = { E: 'electric', H: 'magnetic', P: 'plane wave' }[v.src];
      TK.plot(el.querySelector('#sh-se'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Attenuation [dB]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => `${TK.num(x, 3)} dB`, yr: [0, 300], legend: true,
        series: [
          { x: ff, y: cut(tot), name: 'Practical SE (sheet with apertures)', width: 2.8 },
          { x: ff, y: cut(S.map((s) => s.SE)), name: `Sheet, ${srcName} source`, color: 'var(--s3)', dash: '6 3' },
          { x: ff, y: cut(S.map((s) => s.R)), name: 'Reflection loss R', color: 'var(--s4)', width: 1.3 },
          { x: ff, y: cut(S.map((s) => s.A)), name: 'Absorption loss A', color: 'var(--s5)', width: 1.3 },
          { x: ff, y: cut(ap), name: 'Apertures', color: 'var(--s2)', dash: '3 3' },
        ],
        vlines: [{ x: v.f * 1e6, label: TK.si(v.f * 1e6, 'Hz') }, ...(v.src !== 'P' && fnf > fmin && fnf < 10e9 ? [{ x: fnf, label: 'λ/2π = r' }] : [])],
      });
      const f = v.f * 1e6, s = at(f, v.src), a = E.apertureSE(f, Lap, v.n), T = E.combineSE(s.SE, a), mu = E.muAt(M.mr, f, roll);
      const fSlot = E.c0 / (2 * Lap);
      TK.scene.shield(el.querySelector('#sh-an'), { f, SE: T, sheet: s.SE, ap: a, delta: s.delta, t, L: Lap });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Practical shielding', value: `${TK.num(T, 3)} dB`, big: true, sub: `at ${TK.si(f, 'Hz')}; ${a < s.SE ? 'the apertures decide' : 'the sheet decides'}` },
        { label: 'Sheet alone', value: s.SE > 300 ? '> 300 dB' : `${TK.num(s.SE, 3)} dB`, sub: `R ${TK.num(s.R, 3)} + A ${TK.num(s.A, 3)} + B ${TK.num(s.B, 3)} dB` },
        { label: 'Skin depth', value: TK.si(s.delta, 'm'), sub: `thickness = ${TK.num(t / s.delta, 3)} skin depths; µr = ${TK.num(mu, 3)}` },
        { label: 'Apertures', value: `${TK.num(a, 3)} dB`, warn: a < 20, sub: `L = λ/2 at ${TK.si(fSlot, 'Hz')}` },
        { label: 'Field region at the shield', value: v.src === 'P' ? 'plane wave' : f >= fnf ? 'far field' : 'near field', sub: `boundary at ${TK.si(fnf, 'Hz')} for r = ${TK.si(v.r, 'm')}` },
      ]);
    },
  });
}
