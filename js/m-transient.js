/* Module: ESD, burst and surge test pulses and the voltage they induce in a nearby loop (§10.3.2–10.3.4, IEC 61000-4-2/-4/-5) */
{
  const E = TK.emc, mm = 1e-3;
  const NAMES = { esd: 'ESD (IEC 61000-4-2)', eft: 'Burst, EFT (IEC 61000-4-4)', surge: 'Surge (IEC 61000-4-5)' };
  const LOADS = { esd: 'into the 2 Ω target', eft: 'into 50 Ω', surge: 'short circuit through the coupling impedance' };
  const loop = (v) => {
    // plan view: the current path along the top, the victim loop below it
    const W = 420, H = 200, s = Math.min(300 / v.l, 120 / (v.r + v.a)), lw = v.l * s, r = Math.max(10, v.r * s), a = Math.max(10, v.a * s), x0 = (W - lw) / 2, y0 = 34;
    const T = TK.td;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${TK.esc(TK.t('Plan view: the discharge or surge current path and the victim loop beside it'))}">
      <line x1="20" y1="${y0}" x2="${W - 20}" y2="${y0}" style="stroke:var(--s1);stroke-width:4"/>
      <path d="M${W - 40} ${y0 - 7} L${W - 26} ${y0} L${W - 40} ${y0 + 7}" style="fill:none;stroke:var(--s1);stroke-width:2"/>
      <text x="22" y="${y0 - 10}" class="mt">${TK.esc(TK.t('Test current path (i)'))}</text>
      <rect x="${x0}" y="${y0 + r}" width="${lw}" height="${a}" style="fill:var(--acc);fill-opacity:.12;stroke:var(--s2);stroke-width:2"/>
      <text x="${x0 + 6}" y="${y0 + r + a + 18}" class="mt">${TK.esc(TK.t('Victim loop'))}: ${TK.esc(T(`${TK.num(v.l, 3)} × ${TK.num(v.a, 3)} mm`))}</text>
      <line x1="${x0 - 12}" y1="${y0}" x2="${x0 - 12}" y2="${y0 + r}" class="dim"/><text x="${x0 - 16}" y="${y0 + r / 2 + 4}" text-anchor="end" class="mt">r = ${TK.esc(T(`${TK.num(v.r, 3)} mm`))}</text>
      <line x1="${x0 + lw + 12}" y1="${y0 + r}" x2="${x0 + lw + 12}" y2="${y0 + r + a}" class="dim"/><text x="${x0 + lw + 16}" y="${y0 + r + a / 2 + 4}" class="mt">a</text></svg>`;
  };
  TK.register({
    id: 'transient', short: 'Transients', title: 'ESD, burst and surge', area: 'Immunity', chapter: '10.3.2–10.3.4',
    blurb: 'The ESD, fast-transient burst and surge test pulses of IEC 61000-4-2, -4-4 and -4-5: peak current, rise time, di/dt, energy and spectrum, and the voltage they induce in a loop next to their current path.',
    lede: 'An immunity test injects a fast, large current somewhere in or on your product. Its rate of change, not its size, decides how much voltage appears in the circuit loops next to its path.',
    presets: [
      { name: 'ESD contact, 4 kV (level 2), 5 cm from a 2 × 5 cm loop', values: { kind: 'esd', kV: 4, r: 50, a: 20, l: 50 } },
      { name: 'ESD contact, 8 kV (level 4), 1 cm from a PCB trace loop', values: { kind: 'esd', kV: 8, r: 10, a: 5, l: 30 } },
      { name: 'Burst on a power port, 2 kV (level 3)', values: { kind: 'eft', kV: 2, r: 20, a: 10, l: 50 } },
      { name: 'Surge line to earth, 2 kV through 12 Ω', values: { kind: 'surge', kV: 2, zs: '12', r: 20, a: 10, l: 50 } },
      { name: 'Surge line to line, 1 kV through 2 Ω', values: { kind: 'surge', kV: 1, zs: '2', r: 20, a: 10, l: 50 } },
    ],
    inputs: [
      { id: 'kind', label: 'Test', type: 'select', value: 'esd', options: [['esd', NAMES.esd], ['eft', NAMES.eft], ['surge', NAMES.surge]], group: 'Test pulse' },
      { id: 'kV', label: 'Test level (charge or open-circuit voltage)', unit: 'kV', value: 4, min: 0.1, max: 30, log: true },
      { id: 'zs', label: 'Surge: coupling', type: 'select', value: '12', options: [['2', 'Line to line: 2 Ω'], ['12', 'Line to earth: 12 Ω'], ['42', 'Signal lines: 42 Ω']] },
      { id: 'r', label: 'Distance from the current path to the loop', unit: 'mm', value: 50, min: 0.5, max: 2000, log: true, group: 'Victim loop' },
      { id: 'a', label: 'Loop width (away from the current path)', unit: 'mm', value: 20, min: 0.1, max: 1000, log: true },
      { id: 'l', label: 'Loop length (along the current path)', unit: 'mm', value: 50, min: 1, max: 2000, log: true },
    ],
    layout: `<div class="grid2"><div class="schem" id="tr-loop"></div><div class="fig" id="tr-i"></div></div><div class="grid2"><div class="fig" id="tr-v"></div><div class="fig" id="tr-s"></div></div>`,
    explain: `<div><h2>The standard pulses</h2>
      <p><b>ESD</b> (IEC 61000-4-2): a 150 pF capacitor charged to the test voltage discharges through 330 Ω into the product. The contact-discharge current into the 2 Ω target is defined by the standard's formula: 3.75 A per kV at the peak, rising in 0.8 ns, 2 A per kV at 30 ns and 1 A per kV at 60 ns.</p>
      <div class="eq"><div data-tex="i(t)=\\frac{V}{4\\,\\text{kV}}\\left[\\frac{I_1}{k_1}\\frac{(t/\\tau_1)^n}{1+(t/\\tau_1)^n}e^{-t/\\tau_2}+\\frac{I_2}{k_2}\\frac{(t/\\tau_3)^n}{1+(t/\\tau_3)^n}e^{-t/\\tau_4}\\right]"></div></div>
      <p>with τ₁ = 1.1 ns, τ₂ = 2 ns, τ₃ = 12 ns, τ₄ = 37 ns, I₁ = 16.6 A, I₂ = 9.3 A, n = 1.8.</p>
      <p><b>Burst</b> (IEC 61000-4-4): pulses of 5 ns rise and 50 ns duration from a 50 Ω generator, in bursts of 15 ms (75 pulses at 5 kHz) every 300 ms. Into a 50 Ω load the peak is half the open-circuit test voltage.</p>
      <p><b>Surge</b> (IEC 61000-4-5): the combination wave generator gives 1.2/50 µs open circuit and 8/20 µs short circuit from an effective 2 Ω. Line-to-earth coupling adds 10 Ω (12 Ω in all), signal lines 40 Ω (42 Ω). The 8/20 µs shape is kept for the higher impedances, which is approximate.</p>
      <p>Burst and surge shapes here are fitted to the standards' front and half-value times; the surge voltage constants come out as the standard's own (τ₁ = 0.407 µs, τ₂ = 68.2 µs).</p>
      <h3>Energy</h3>
      <p>As in Fig. 10.22, the energy is that delivered into a reference load: the 2 Ω target for ESD, 50 Ω for the burst, and a matched load for the surge, which receives half the open-circuit voltage and half the short-circuit current. The real energy in your product depends on its impedance.</p>
      <h3>Induced voltage</h3>
      <div class="eq"><div data-tex="M=\\frac{\\mu_0\\,l}{2\\pi}\\ln\\frac{r+a}{r},\\qquad V=M\\,\\frac{di}{dt}\\ \\ (10.2),\\qquad B=\\frac{\\mu_0 I}{2\\pi r}=\\frac{0.2\\,I}{r}\\ \\mu\\text{T}\\ \\ (10.14)"></div></div>
      <p>The current path is a long straight conductor (a ground strap, the chassis edge, a cable) and the victim a rectangular loop in the same plane. The voltage follows the derivative of the current: an ESD pulse of a few amps induces more than a surge of a thousand, because it rises a thousand times faster.</p></div>
      <div><h3>Design hints</h3><ul><li>Keep sensitive loops (reset, clock, analogue inputs) small and away from the paths that test currents take: connector shells, chassis edges, ground straps.</li><li>Give the ESD current an intended path to chassis at the point of entry, so it does not cross the circuit.</li><li>A ground plane under the loop shrinks its area to the height of the tracks over the plane.</li><li>Surge energy needs a suppressor at the port; burst and ESD need filtering and layout, because their energy is small but their edges are fast.</li></ul>
      <p class="note">ESD air discharge is not defined by a waveform in the standard; using the contact formula at the air-discharge level overstates its rise rate. Real current paths are not infinitely long and the loop may not lie in their plane; take the result as an upper estimate for the given geometry.</p>
      <p class="ref-tag">Book: 10.3.2 (transients, Fig. 10.22), 10.3.3 (ESD, Fig. 10.24), 10.3.4 (LF magnetic fields, eqs. 10.14–10.15), eq. 10.2. Waveforms: IEC 61000-4-2:2008, IEC 61000-4-4:2012, IEC 61000-4-5:2014.</p></div>`,
    update(v, el) {
      const zs = +v.zs, p = E.transient(v.kind, v.kV, zs), s = E.pulseStats(p);
      const r = v.r * mm, a = v.a * mm, l = v.l * mm, M = E.Mline(r, a, l);
      el.querySelector('#tr-loop').innerHTML = loop(v);
      const fmt = { xname: 't', xfmt: (q) => TK.si(q, 's') };
      TK.plot(el.querySelector('#tr-i'), { ...fmt, xlabel: 'Time [s]', ylabel: 'Current [A]', yfmt: (q) => TK.si(q, 'A'),
        series: [{ x: s.t, y: s.i, name: NAMES[v.kind], width: 2.4 }], hlines: [{ y: s.pk, label: TK.si(s.pk, 'A') }] });
      TK.plot(el.querySelector('#tr-v'), { ...fmt, xlabel: 'Time [s]', ylabel: 'Voltage induced in the loop [V]', yfmt: (q) => TK.si(q, 'V'),
        series: [{ x: s.t, y: s.di.map((q) => M * q), name: 'V = M·di/dt', color: 'var(--s2)', width: 2.2 }] });
      // spectra of the three pulses at this level (Fig. 10.22): dB(µA/MHz)
      const spec = (kind, fmax) => { const q = E.pulseStats(E.transient(kind, v.kV, zs), kind === 'surge' ? 8000 : 3000), ff = TK.logspace(1e4, fmax, 90); return { x: ff, y: ff.map((f) => 20 * Math.log10(Math.max(1e-30, E.spectralDensity(q.t, q.i, f) * 1e12))) }; };
      TK.plot(el.querySelector('#tr-s'), { xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Spectral density [dBµA/MHz]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dB`, legend: true,
        series: [{ ...spec('esd', 3e9), name: 'ESD', width: v.kind === 'esd' ? 2.6 : 1.3 }, { ...spec('eft', 2e9), name: 'Burst', color: 'var(--s2)', width: v.kind === 'eft' ? 2.6 : 1.3 }, { ...spec('surge', 7e5), name: 'Surge', color: 'var(--s3)', width: v.kind === 'surge' ? 2.6 : 1.3 }] });
      const B = E.Bwire(s.pk, r), Vi = M * s.dmax;
      const ro = [
        { label: 'Peak current', value: TK.si(s.pk, 'A'), big: true, sub: `at ${TK.num(v.kV, 3)} kV, ${LOADS[v.kind]}` },
        { label: 'Rise time, 10–90 %', value: TK.si(s.rise, 's'), sub: `steepest di/dt ${TK.si(s.dmax, 'A/s')}` },
        { label: 'Voltage induced in the loop', value: TK.si(Vi, 'V'), warn: Vi > 0.5, sub: `M = ${TK.si(M, 'H')}; V = M·di/dt at the steepest point` },
        { label: 'Magnetic field at the loop', value: TK.si(B, 'T'), sub: `at ${TK.si(r, 'm')}: H = ${TK.si(s.pk / (2 * Math.PI * r), 'A/m')} (eq. 10.14)` },
        { label: 'Energy in the reference load', value: TK.si(s.energy, 'J'), sub: v.kind === 'esd' ? `stored in the 150 pF: ${TK.si(p.stored, 'J')}` : v.kind === 'eft' ? 'per pulse; 75 pulses per burst' : 'into a matched load (half voltage, half current)' },
      ];
      if (p.v) ro.push({ label: 'Open-circuit voltage', value: TK.si(v.kV * 1e3, 'V'), sub: v.kind === 'eft' ? '5/50 ns; half of it across 50 Ω' : `1.2/50 µs; short-circuit current ${TK.si(v.kV * 1e3 / zs, 'A')}, 8/20 µs` });
      TK.readouts(el.querySelector('.readouts'), ro);
    },
  });
}
