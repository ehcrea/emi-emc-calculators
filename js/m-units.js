/* Module: units, fields and lines (App. D.1–D.3, §10.1.4) */
{
  const E = TK.emc;
  const card = (title, rows, note) => `<div class="card"><h3>${title}</h3><table class="t"><tbody>${rows.map(([a, b, w]) => `<tr><td>${a}</td><td class="n" ${w ? 'style="color:var(--warn)"' : ''}>${b}</td></tr>`).join('')}</tbody></table>${note ? `<p class="note" style="margin:8px 0 0">${note}</p>` : ''}</div>`;
  const dB = (x, u) => `${TK.num(x, 4)} ${u}`;
  TK.register({
    id: 'units', short: 'Units & fields', title: 'Units, fields and lines', area: 'Basics', chapter: 'D.1–D.3, 10.1.4',
    blurb: 'dBµV, dBm and volts in any impedance, field strength units, wavelength, near and far field, wave impedance, VSWR and mismatch uncertainty.',
    lede: 'The conversions you need every day in EMC work. Type a level in any unit and read it in all the others.',
    inputs: [
      { id: 'lv', label: 'Level', unit: '', value: 60, min: -200, max: 200, group: 'Voltage and power' },
      { id: 'lu', label: 'Unit', type: 'select', value: 'dBuV', options: [['dBuV', 'dBµV'], ['dBmV', 'dBmV'], ['dBV', 'dBV'], ['dBm', 'dBm'], ['dBW', 'dBW'], ['uV', 'µV'], ['mV', 'mV'], ['V', 'V'], ['mW', 'mW'], ['W', 'W']] },
      { id: 'Z', label: 'Impedance', unit: 'Ω', value: 50, min: 1, max: 1e4, log: true },
      { id: 'fv', label: 'Field strength', unit: '', value: 40, min: -100, max: 300, group: 'Field strength' },
      { id: 'fu', label: 'Unit', type: 'select', value: 'dBuVm', options: [['dBuVm', 'dBµV/m'], ['Vm', 'V/m'], ['dBuAm', 'dBµA/m (far field)'], ['Am', 'A/m'], ['uT', 'µT'], ['Wm2', 'W/m² (far field)']] },
      { id: 'f', label: 'Frequency', unit: 'MHz', value: 100, min: 0.01, max: 10000, log: true, group: 'Wavelength and field region' },
      { id: 'D', label: 'Largest dimension of the source', unit: 'm', value: 0.5, min: 0.001, max: 20, log: true },
      { id: 'r', label: 'Distance', unit: 'm', value: 1, min: 0.001, max: 1000, log: true },
      { id: 'er', label: 'Relative permittivity of the medium', unit: '', value: 1, min: 1, max: 80 },
      { id: 'vs', label: 'VSWR at the source', unit: '', value: 1.5, min: 1, max: 20, log: true, group: 'Mismatch' },
      { id: 'vl', label: 'VSWR at the load', unit: '', value: 2, min: 1, max: 20, log: true },
    ],
    layout: `<div class="grid2" id="un-out"></div><div class="fig" id="un-z"></div>`,
    explain: `<div><h2>The relations used</h2>
      <div class="eq"><div data-tex="V_{dB\\mu V}=20\\log_{10}\\frac{V}{1\\,\\mu V},\\qquad P_{dBm}=10\\log_{10}\\frac{P}{1\\,mW},\\qquad V_{dB\\mu V}=P_{dBm}+90+10\\log_{10}Z"></div>
      <div data-tex="Z_0=\\sqrt{\\mu_0/\\varepsilon_0}=120\\pi\\approx 377\\,\\Omega,\\qquad E_{dB\\mu V/m}=H_{dB\\mu A/m}+51.5,\\qquad S=E^2/Z_0"></div>
      <div data-tex="\\lambda=\\frac{c}{f\\sqrt{\\varepsilon_r}},\\qquad d_{near/far}=\\frac{\\lambda}{2\\pi},\\qquad d_{Rayleigh}=\\frac{2D^2}{\\lambda}"></div>
      <div data-tex="|Z_E|=\\frac{1}{2\\pi f\\varepsilon_0 d},\\qquad |Z_H|=2\\pi f\\mu_0 d\\qquad (d<\\lambda/2\\pi)"></div>
      <div data-tex="|\\Gamma|=\\frac{VSWR-1}{VSWR+1},\\qquad RL=-20\\log_{10}|\\Gamma|,\\qquad \\text{uncertainty}=20\\log_{10}(1\\pm|\\Gamma_S\\Gamma_L|)"></div></div>
      <p class="note">The H-field and power-density conversions hold only in the far field, where E/H = 377 Ω. In the near field, E and H must be measured or calculated separately.</p></div>
      <div><h3>Near field and far field</h3><p>Close to a source the field depends on what the source is. A high-voltage, low-current source (a short wire, a dipole) makes mainly an electric field with a high wave impedance. A high-current, low-voltage source (a loop) makes mainly a magnetic field with a low wave impedance. Beyond about λ/2π both settle to a plane wave with E/H = 377 Ω.</p>
      <p>The Rayleigh distance 2D²/λ is a second criterion. It applies to sources (and antennas) that are large compared with the wavelength: closer than that, the radiation pattern is not yet formed.</p>
      <h3>Mismatch</h3><p>Where a cable meets an antenna or a receiver that is not exactly 50 Ω, part of the signal is reflected. Calibration removes the average effect but not the phase-dependent part, which stays as an uncertainty of the measurement.</p>
      <p class="ref-tag">Book: App. D.1 (the deciBel), D.2.4 (VSWR), D.3 (fields), 10.1.4 (wave impedance, Rayleigh criterion), 6.5 (mismatch uncertainty).</p></div>`,
    update(v, el) {
      const Z = v.Z;
      // to volts and watts
      const L = +v.lv;
      const toV = { dBuV: 1e-6 * 10 ** (L / 20), dBmV: 1e-3 * 10 ** (L / 20), dBV: 10 ** (L / 20), uV: L * 1e-6, mV: L * 1e-3, V: L };
      const toW = { dBm: 1e-3 * 10 ** (L / 10), dBW: 10 ** (L / 10), mW: L * 1e-3, W: L };
      const Vv = toV[v.lu] !== undefined ? toV[v.lu] : Math.sqrt(toW[v.lu] * Z), P = Vv * Vv / Z;
      const dBuV = E.dBuV(Vv), dBm = 10 * Math.log10(P / 1e-3);
      // field
      const F = +v.fv, Z0 = E.Z0;
      const Ev = { dBuVm: 1e-6 * 10 ** (F / 20), Vm: F, dBuAm: 1e-6 * 10 ** (F / 20) * Z0, Am: F * Z0, uT: (F * 1e-6 / (4e-7 * Math.PI)) * Z0, Wm2: Math.sqrt(Math.max(0, F) * Z0) }[v.fu];
      const H = Ev / Z0, B = H * 4e-7 * Math.PI, S = Ev * Ev / Z0;
      // wavelength and regions
      const f = v.f * 1e6, lam = E.lambda(f, v.er), nf = lam / (2 * Math.PI), ray = (2 * v.D * v.D) / lam, lam0 = E.lambda(f);
      const zE = E.waveZ(f, v.r, 'E'), zH = E.waveZ(f, v.r, 'H'), far = v.r >= E.nearFar(f);
      // mismatch
      const gs = E.gammaFromVSWR(v.vs), gl = E.gammaFromVSWR(v.vl), mm = E.mismatch(gs, gl);
      const ml = -10 * Math.log10(1 - gl * gl);
      el.querySelector('#un-out').innerHTML = TK.tHTML([
        card('Voltage and power', [['Voltage', TK.si(Vv, 'V')], ['dBµV', dB(dBuV, 'dBµV')], ['dBmV · dBV', `${TK.num(dBuV - 60, 4)} · ${TK.num(dBuV - 120, 4)}`], ['Power', TK.si(P, 'W')], ['dBm · dBW', `${TK.num(dBm, 4)} · ${TK.num(dBm - 30, 4)}`], ['Current into Z', TK.si(Vv / Z, 'A')], ['dBµA', dB(E.dBuV(Vv / Z), 'dBµA')]],
          `In ${TK.num(Z, 4)} Ω: 0 dBm = ${TK.num(E.dBm2dBuV(0, Z), 4)} dBµV.`),
        card('Field strength', [['E', TK.si(Ev, 'V/m')], ['E [dBµV/m]', dB(E.dBuV(Ev), 'dBµV/m')], ['H (far field)', TK.si(H, 'A/m')], ['H [dBµA/m]', dB(E.dBuV(H), 'dBµA/m')], ['B (far field)', TK.si(B, 'T')], ['Power density', TK.si(S, 'W/m²')]],
          'E and H are linked by 377 Ω only in the far field.'),
        card('Wavelength and field region', [['Wavelength in free space', TK.si(lam0, 'm')], ['Wavelength in the medium', TK.si(lam, 'm')], ['λ/4 (resonant monopole, slot λ/2 = 0 dB)', TK.si(lam / 4, 'm')], ['Near/far boundary λ/2π', TK.si(nf, 'm')], ['Rayleigh distance 2D²/λ', TK.si(ray, 'm')],
          ['At the distance', far ? 'far field' : 'near field', !far], ['Wave impedance, electric source', TK.si(zE, 'Ω')], ['Wave impedance, magnetic source', TK.si(zH, 'Ω')]]),
        card('Mismatch', [['Γ source · Γ load', `${TK.num(gs, 3)} · ${TK.num(gl, 3)}`], ['Return loss at the load', dB(-20 * Math.log10(gl), 'dB')], ['Mismatch loss at the load', dB(ml, 'dB')], ['Uncertainty', `+${TK.num(mm.plus, 3)} / ${TK.num(mm.minus, 3)} dB`]],
          'The uncertainty is what calibration cannot remove: it depends on the phase between the two reflections.'),
      ].join(''), true);
      const ds = TK.logspace(1e-3, 1000, 300);
      TK.plot(el.querySelector('#un-z'), {
        xlog: true, ylog: true, xlabel: 'Distance from the source [m]', ylabel: 'Wave impedance [Ω]', xname: 'd', xfmt: (x) => TK.si(x, 'm'), yfmt: (x) => TK.si(x, 'Ω'), yr: [0.1, 1e6],
        series: [{ x: ds, y: ds.map((d) => E.waveZ(f, d, 'E')), name: 'Electric source (wire, dipole)' }, { x: ds, y: ds.map((d) => E.waveZ(f, d, 'H')), name: 'Magnetic source (loop)', color: 'var(--s2)' }],
        hlines: [{ y: Z0, label: '377 Ω' }], vlines: [{ x: nf, label: `λ/2π = ${TK.si(nf, 'm')}` }],
      });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Voltage', value: TK.si(Vv, 'V'), big: true, sub: `${TK.num(dBuV, 4)} dBµV · ${TK.num(dBm, 4)} dBm in ${TK.num(Z, 4)} Ω` },
        { label: 'Field strength', value: TK.si(Ev, 'V/m'), sub: `${TK.num(E.dBuV(Ev), 4)} dBµV/m` },
        { label: 'Near/far boundary', value: TK.si(nf, 'm'), sub: `λ = ${TK.si(lam, 'm')} at ${TK.si(f, 'Hz')}` },
        { label: 'Mismatch uncertainty', value: `±${TK.num(Math.max(mm.plus, -mm.minus), 3)} dB` },
      ]);
    },
  });
}
