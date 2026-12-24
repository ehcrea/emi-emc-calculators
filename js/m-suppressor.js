/* Module: transient suppressor selection: varistor, TVS diode or gas tube against a surge or ring wave (§13.2.5, Tables 13.3–13.4) */
{
  const E = TK.emc;
  const dev = (v) => (v.dev === 'gdt' ? { type: 'gdt', Vs: v.Vs, Varc: v.Varc } : v.dev === 'tvs' ? { type: 'tvs', Vbr: v.Vn, Vc: v.Vc, Ic: v.Ic } : { type: 'mov', Vn: v.Vn, Vc: v.Vc, Ic: v.Ic });
  TK.register({
    id: 'suppressor', short: 'Suppressors', title: 'Transient suppressors: varistor, TVS diode, gas tube', area: 'Immunity', chapter: '13.2.5',
    blurb: 'The current, clamping voltage and energy of a varistor, a TVS diode or a gas discharge tube in a surge or ring wave, solved against the source impedance, with the checks on working voltage, ratings and what the protected circuit can withstand.',
    lede: 'A suppressor must stay out of the way at the highest working voltage, then clamp the transient below what the circuit can take, and survive the energy it absorbs. The source impedance of the transient decides the current.',
    presets: [
      { name: 'Mains, 2 kV line to line (2 Ω), 275 V varistor', values: { src: 'surge', Vp: 2, Zs: 2, dev: 'mov', Vn: 430, Vc: 710, Ic: 50, Imax: 6000, Wmax: 100, sys: 'ac', Vsys: 230, Vw: 1500, Lp: 20 } },
      { name: 'Mains, 4 kV line to earth (12 Ω), 275 V varistor', values: { src: 'surge', Vp: 4, Zs: 12, dev: 'mov', Vn: 430, Vc: 710, Ic: 50, Imax: 6000, Wmax: 100, sys: 'ac', Vsys: 230, Vw: 1500, Lp: 20 } },
      { name: 'Book Table 13.3: long branch circuit, 6 kV / 200 A ring wave, 500 V clamp', values: { src: 'ring', Vp: 6, Zs: 30, dev: 'mov', Vn: 240, Vc: 500, Ic: 200, Imax: 2500, Wmax: 20, sys: 'ac', Vsys: 120, Vw: 1000, Lp: 20 } },
      { name: 'Book Table 13.3: major feeder, 6 kV / 3 kA, 8/20 µs, 500 V clamp', values: { src: 'surge', Vp: 6, Zs: 2, dev: 'mov', Vn: 240, Vc: 500, Ic: 3000, Imax: 6500, Wmax: 100, sys: 'ac', Vsys: 120, Vw: 1000, Lp: 20 } },
      { name: '24 V DC input, 1 kV over 42 Ω, 33 V TVS diode', values: { src: 'surge', Vp: 1, Zs: 42, dev: 'tvs', Vn: 36.7, Vc: 53.3, Ic: 11.3, Imax: 100, Wmax: 5, sys: 'dc', Vsys: 28, Vw: 100, Lp: 10 } },
      { name: 'Outdoor signal line, 4 kV over 42 Ω, 230 V gas tube', values: { src: 'surge', Vp: 4, Zs: 42, dev: 'gdt', Vs: 600, Varc: 20, Imax: 10000, Wmax: 50, sys: 'dc', Vsys: 12, Vw: 1500, Lp: 20 } },
    ],
    inputs: [
      { id: 'src', label: 'Transient', type: 'select', value: 'surge', options: [['surge', 'Surge 1.2/50 µs – 8/20 µs (IEC 61000-4-5)'], ['ring', 'Ring wave 0.5 µs – 100 kHz (IEEE C62.41)']], group: 'Transient' },
      { id: 'Vp', label: 'Open-circuit peak voltage', unit: 'kV', value: 2, min: 0.1, max: 20, log: true },
      { id: 'Zs', label: 'Source impedance (2, 12 or 42 Ω for IEC; 30 Ω or 12 Ω for the ring wave)', unit: 'Ω', value: 2, min: 0.5, max: 500, log: true },
      { id: 'dev', label: 'Suppressor', type: 'select', value: 'mov', options: [['mov', 'Metal-oxide varistor'], ['tvs', 'TVS (zener) diode'], ['gdt', 'Gas discharge tube']], group: 'Suppressor' },
      { id: 'Vn', label: 'Varistor voltage at 1 mA, or TVS breakdown voltage', unit: 'V', value: 430, min: 3, max: 3000, log: true },
      { id: 'Vc', label: 'Clamping voltage at the test current (datasheet)', unit: 'V', value: 710, min: 5, max: 5000, log: true },
      { id: 'Ic', label: 'Test current for the clamping voltage', unit: 'A', value: 50, min: 0.1, max: 20000, log: true },
      { id: 'Vs', label: 'Gas tube: impulse sparkover voltage', unit: 'V', value: 600, min: 50, max: 5000, log: true },
      { id: 'Varc', label: 'Gas tube: arc voltage', unit: 'V', value: 20, min: 5, max: 200, log: true },
      { id: 'Imax', label: 'Rated peak current, 8/20 µs', unit: 'A', value: 6000, min: 1, max: 1e5, log: true },
      { id: 'Wmax', label: 'Rated energy', unit: 'J', value: 100, min: 0.01, max: 5000, log: true },
      { id: 'sys', label: 'Working voltage is', type: 'select', value: 'ac', options: [['ac', 'AC mains, rms'], ['dc', 'DC or signal, peak']], group: 'Circuit' },
      { id: 'Vsys', label: 'Highest working voltage', unit: 'V', value: 230, min: 1, max: 1000, log: true },
      { id: 'Vw', label: 'Voltage the protected circuit withstands', unit: 'V', value: 1500, min: 5, max: 10000, log: true },
      { id: 'Lp', label: 'Inductance of the suppressor leads and tracks', unit: 'nH', value: 20, min: 0, max: 500 },
    ],
    layout: `<div class="card"><h3>A surge meets the suppressor</h3><div id="ts-an"></div><p class="an-cap">Time runs slowly at first, so that the front of the surge can be seen. The suppressor carries the current; the voltage your circuit sees is the clamping voltage plus the drop across the leads, which the readout adds.</p></div><div class="grid2"><div class="fig" id="ts-v"></div><div class="fig" id="ts-i"></div></div><div class="fig" id="ts-iv"></div>`,
    explain: `<div><h2>Load line and clamp</h2>
      <p>The suppressor sits across the line (Fig. 13.33). The transient generator is an open-circuit voltage v(t) behind a source impedance Z<sub>S</sub>, so at every instant the current solves</p>
      <div class="eq"><div data-tex="v(t)=Z_S\\,i+V_{clamp}(i)"></div></div>
      <p>with the device's characteristic: a varistor is a power law through its two datasheet points, a TVS diode a breakdown voltage plus a dynamic resistance, and a gas tube is open until the voltage reaches its sparkover voltage, then an arc of about 20 V.</p>
      <div class="eq"><div data-tex="V_{MOV}=V_{1mA}\\left(\\frac{i}{1\\,\\text{mA}}\\right)^{1/\\alpha},\\quad \\alpha=\\frac{\\ln(I_c/1\\,\\text{mA})}{\\ln(V_c/V_{1mA})};\\qquad V_{TVS}=V_{BR}+\\frac{V_c-V_{BR}}{I_c}\\,i"></div></div>
      <p>The energy the device absorbs is ∫ V<sub>clamp</sub>·i dt. The surge is the IEC 61000-4-5 combination wave: its short-circuit current, 8/20 µs, drives the device, and its open-circuit voltage, 1.2/50 µs, is what the circuit sees before the device conducts. The ring wave is the 0.5 µs – 100 kHz wave of IEEE C62.41 for indoor mains wiring.</p>
      <h3>The three checks</h3>
      <p>1. At the highest working voltage the device must not conduct: the varistor's leakage at the crest should be well below 1 mA, the TVS's breakdown above the crest. 2. The clamping voltage, plus L·di/dt across the leads, must stay below what the protected circuit withstands. 3. The peak current and energy must be within the device's ratings, with margin for repeated surges.</p>
      <table class="t"><thead><tr><th>Type</th><th>Leakage</th><th>Follow current</th><th>Clamp voltage</th><th>Energy</th><th>Capacitance</th><th>Response</th></tr></thead><tbody>
      <tr><td>ZnO varistor</td><td>moderate</td><td>no</td><td>medium</td><td>high</td><td>high</td><td>medium</td></tr>
      <tr><td>Zener (TVS)</td><td>low</td><td>no</td><td>low to medium</td><td>low</td><td>low</td><td>fast</td></tr>
      <tr><td>Spark gap, GDT</td><td>zero</td><td>yes</td><td>high ignition, low clamp</td><td>high</td><td>very low</td><td>slow</td></tr></tbody></table>
      <p class="note">Table 13.4 of the book. Table 13.3 suggests designing for 0.8 J (long branch circuits, 6 kV / 200 A ring wave, 500 V clamp) and 40 J (major feeders, 6 kV / 3 kA, 8/20 µs): more than this waveform model gives for the same clamp, so the book's figures include margin.</p></div>
      <div><h3>Design hints</h3><ul><li>Put the suppressor where the transient enters, with short, direct connections to the line and to the ground it diverts to: 1 cm of lead is about 10 nH.</li><li>Combine types for lines that see lightning: a gas tube to take the energy, a series resistor or inductor, then a TVS diode to clamp what gets past the tube's slow ignition.</li><li>A gas tube across a mains or a powered DC line keeps conducting after the surge, because its arc voltage is below the supply: put a varistor in series with it.</li><li>A varistor ages with every large surge and its leakage rises. Choose one rated for many more surges than the test applies, and fuse it so that a failure does not become a fire.</li><li>Earthed suppressors on the mains add to the leakage current and may need the safety standard's approval.</li></ul>
      <p class="note">The generator is modelled as its open-circuit voltage and short-circuit current behind a resistance; the real hybrid generator is an RLC network and its waveforms change with the load. The device models are fitted to two datasheet points and ignore temperature, ageing and the overshoot of a varistor's response. Check the result with the device maker's selection data.</p>
      <p class="ref-tag">Book: 13.2.5 (transient suppression, Figs. 13.32–13.33, Tables 13.3–13.4), 13.2.5.1 (layout, Fig. 13.34), 10.3.2 (transients). Waveforms: IEC 61000-4-5:2014, IEEE C62.41.2-2002.</p></div>`,
    update(v, el) {
      const d = dev(v), r = E.suppress({ src: v.src, Vp: v.Vp * 1e3, Zs: v.Zs, dev: d });
      const vL = r.didt * v.Lp * 1e-9, vtot = r.vpk + vL;
      TK.plot(el.querySelector('#ts-v'), {
        xlabel: 'Time [s]', ylabel: 'Voltage [V]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => TK.si(q, 'V'), legend: true,
        series: [{ x: r.t, y: r.vo, name: 'Without the suppressor', color: 'var(--mute)', dash: '5 3', width: 1.4 }, { x: r.t, y: r.vc, name: 'Across the protected circuit', width: 2.4 }],
        hlines: [{ y: v.Vw, label: TK.td(`withstand ${TK.num(v.Vw, 3)} V`) }],
      });
      TK.plot(el.querySelector('#ts-i'), { xlabel: 'Time [s]', ylabel: 'Current [A]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => TK.si(q, 'A'), series: [{ x: r.t, y: r.ic, name: 'Suppressor current', color: 'var(--s2)', width: 2.2 }] });
      const ii = TK.logspace(1e-3, Math.max(10, v.Vp * 1e3 / v.Zs * 2), 200);
      const curve = d.type === 'gdt' ? null : ii.map((q) => E.clampV(d, q));
      TK.plot(el.querySelector('#ts-iv'), {
        xlog: true, xlabel: 'Current [A]', ylabel: 'Voltage [V]', xname: 'i', xfmt: (q) => TK.si(q, 'A'), yfmt: (q) => TK.si(q, 'V'), legend: true, yr: [0, Math.max(v.Vp * 1e3, v.Vw) * 1.05],
        series: [...(curve ? [{ x: ii, y: curve, name: 'Device characteristic', width: 2.4 }] : [{ x: [ii[0], ii[ii.length - 1]], y: [v.Varc, v.Varc], name: 'Gas tube arc', width: 2.4 }]), { x: ii, y: ii.map((q) => v.Vp * 1e3 - v.Zs * q), name: 'Source load line at the peak', color: 'var(--s2)', dash: '5 3', width: 1.6 }],
        points: [{ x: Math.max(r.ipk, 1e-3), y: d.type === 'gdt' ? v.Varc : E.clampV(d, Math.max(r.ipk, 1e-3)) }], hlines: [{ y: v.Vw, label: TK.td(`withstand ${TK.num(v.Vw, 3)} V`) }],
      });
      const crest = v.sys === 'ac' ? Math.SQRT2 * 1.1 * v.Vsys : v.Vsys;
      let wk, wok;
      if (d.type === 'mov') { const al = Math.log(d.Ic / 1e-3) / Math.log(d.Vc / d.Vn), il = 1e-3 * Math.pow(crest / d.Vn, al); wok = il < 0.1e-3; wk = { value: TK.si(il, 'A'), sub: `leakage at the working peak ${TK.num(crest, 3)} V; keep it below 0.1 mA` }; }
      else if (d.type === 'tvs') { wok = d.Vbr >= 1.1 * crest; wk = { value: wok ? 'OK' : 'too low', sub: `breakdown ${TK.num(d.Vbr, 3)} V against 1.1 × the working peak ${TK.num(crest, 3)} V` }; }
      else { wok = crest < d.Varc; wk = { value: wok ? 'OK' : 'follow current', sub: `the arc (${TK.num(d.Varc, 3)} V) is below the working peak ${TK.num(crest, 3)} V: put a varistor or a current limit in series` }; if (wok) wk.sub = 'the arc voltage is above the working voltage, so the arc goes out'; if (d.Vs < 1.2 * crest) { wok = false; wk.sub = `the sparkover voltage is too close to the working peak ${TK.num(crest, 3)} V`; } }
      TK.scene.suppressor(el.querySelector('#ts-an'), r, { Vw: v.Vw });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Peak across the protected circuit', value: TK.si(vtot, 'V'), big: true, warn: vtot > v.Vw, ok: vtot <= v.Vw, sub: `clamp ${TK.si(r.vpk, 'V')} + L·di/dt ${TK.si(vL, 'V')}; withstands ${TK.si(v.Vw, 'V')}` },
        { label: 'Peak current', value: TK.si(r.ipk, 'A'), warn: r.ipk > v.Imax, sub: `rated ${TK.si(v.Imax, 'A')}; short-circuit ${TK.si((v.Vp * 1e3) / v.Zs, 'A')}` },
        { label: 'Energy absorbed', value: TK.si(r.en, 'J'), warn: r.en > v.Wmax, sub: `rated ${TK.si(v.Wmax, 'J')}` },
        { label: 'At the working voltage', value: wk.value, warn: !wok, ok: wok, sub: wk.sub },
        { label: 'Steepest di/dt', value: `${TK.si(r.didt, 'A')}/s`, sub: `${TK.si(vL, 'V')} across ${TK.num(v.Lp, 3)} nH of leads` },
      ]);
    },
  });
}
