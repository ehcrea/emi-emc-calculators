/* Module: mains port: Y-capacitor earth leakage (§13.2.3.3, eq. 13.4) and inrush flicker (§8.1.4, eq. 8.1) */
{
  const E = TK.emc;
  // typical limits from the book's Table 13.1 and text; check the edition of the standard that applies
  const LIM = [['0.25', 'Class II (EN 60335-1): 0.25 mA'], ['0.5', 'EN 61010-1, normal condition: 0.5 mA'], ['0.75', 'Class I portable (EN 60335-1): 0.75 mA'], ['3.5', 'Class I stationary: 3.5 mA'], ['0.1', 'Medical, typical: 0.1 mA']];
  const DLIM = [['4', 'General: dmax 4 %'], ['6', 'Switched manually or less than twice a day: 6 %'], ['7', 'Attended while in use: 7 %']];
  TK.register({
    id: 'mains', short: 'Mains port', title: 'Mains port: leakage and flicker', area: 'Mains', chapter: '13.2.3.3, 8.1.4',
    blurb: 'Earth leakage current of the Y capacitors in a mains filter against the safety limits and the largest Y capacitor allowed; the voltage change of an inrush current against the flicker limits of EN 61000-3-3.',
    lede: 'Two limits at the mains inlet that are easy to check early: the Y capacitors that a filter needs leak current into the protective earth, and a large inrush current dips the supply voltage enough to fail the flicker test.',
    presets: [
      { name: 'Book: 0.75 mA limit, 250 V, 50 Hz', values: { V: 250, fn: '50', cy: 4.7, ny: '1', io: 0, lim: '0.75' } },
      { name: 'Book eq. 8.1: 23 A inrush on a single phase', values: { ph: '1', Un: 230, Ipk: 23, Iss: 2, tau: 20, pf: 1, dlim: '4' } },
      { name: 'Switch-mode supply with an NTC: 40 A peak, fast decay', values: { ph: '1', Un: 230, Ipk: 40, Iss: 1.5, tau: 5, pf: 1, dlim: '4' } },
      { name: 'Motor start: 30 A, slow decay, cos φ 0.5', values: { ph: '1', Un: 230, Ipk: 30, Iss: 5, tau: 300, pf: 0.5, dlim: '4' } },
      { name: 'Medical: two 1 nF Y capacitors, neutral open', values: { V: 264, fn: '60', cy: 1, ny: '2', io: 0.01, lim: '0.1' } },
    ],
    inputs: [
      { id: 'V', label: 'Highest supply voltage', unit: 'V', value: 250, min: 24, max: 480, group: 'Earth leakage' },
      { id: 'fn', label: 'Mains frequency', type: 'select', value: '50', options: [['50', '50 Hz'], ['60', '60 Hz']] },
      { id: 'cy', label: 'Y capacitor, line to earth', unit: 'nF', value: 2.2, min: 0.01, max: 100, log: true },
      { id: 'ny', label: 'Capacitors that leak together', type: 'select', value: '1', options: [['1', 'One (normal: the neutral is near earth)'], ['2', 'Both in parallel (fault: neutral open)']] },
      { id: 'io', label: 'Other leakage (suppressors, stray capacitance)', unit: 'mA', value: 0.05, min: 0, max: 5 },
      { id: 'lim', label: 'Limit', type: 'select', value: '0.75', options: LIM },
      { id: 'ph', label: 'Supply', type: 'select', value: '1', options: [['1', 'Single phase: 0.4 + j0.25 Ω'], ['3', 'Three phase: 0.24 + j0.15 Ω per phase']], group: 'Inrush and flicker' },
      { id: 'Un', label: 'Nominal voltage (line to neutral)', unit: 'V', value: 230, min: 100, max: 280 },
      { id: 'Ipk', label: 'Inrush current, first half-period (rms)', unit: 'A', value: 25, min: 0.1, max: 500, log: true },
      { id: 'Iss', label: 'Steady current after the inrush (rms)', unit: 'A', value: 2, min: 0, max: 100 },
      { id: 'tau', label: 'Decay time constant of the inrush', unit: 'ms', value: 30, min: 1, max: 5000, log: true },
      { id: 'pf', label: 'Power factor of the inrush current', unit: '', value: 1, min: 0.1, max: 1 },
      { id: 'dlim', label: 'Limit for dmax', type: 'select', value: '4', options: DLIM },
    ],
    layout: `<div class="grid2"><div class="fig" id="mn-d"></div><div class="fig" id="mn-y"></div></div>`,
    explain: `<div><h2>Earth leakage of the Y capacitors</h2>
      <p>The common-mode capacitors C<sub>Y</sub> of a mains filter connect the supply lines to the protective earth, so mains-frequency current flows in the earth conductor continuously. With the maximum supply voltage and the 20 % capacitor tolerance:</p>
      <div class="eq"><div data-tex="I_{LKG}=V\\cdot 2\\pi f\\cdot C\\cdot 1.2\\qquad(13.4)"></div></div>
      <p>In normal use only the capacitor on the line conductor sees the full voltage; with the neutral open, both leak in parallel. Any other path to earth, such as transient suppressors, adds to the total. The limits depend on the safety standard, the protection class and the use of the apparatus; the list holds the book's values, so check the edition of the standard that applies to you.</p>
      <h3>Voltage change from inrush</h3>
      <p>EN 61000-3-3 measures the relative change d(t) of the rms voltage, half-period by half-period, across a reference impedance (0.4 + j0.25 Ω for a single phase, Fig. 8.3). Limits: steady change d<sub>c</sub> ≤ 3.3 %, maximum change d<sub>max</sub> ≤ 4 % (6 % or 7 % in some cases), and d(t) above 3.3 % for no more than 500 ms.</p>
      <div class="eq"><div data-tex="d(t)=\\frac{I(t)\\,(R\\cos\\varphi+X\\sin\\varphi)}{U_n},\\qquad I_{inrush,max}\\approx\\frac{0.04\\cdot 230}{0.4}=23\\ \\text{A}\\qquad(8.1)"></div></div>
      <p>The inrush is modelled as decaying exponentially from its first half-period value to the steady current. The book's rough check (eq. 8.1) ignores the reactance: if your inrush is nowhere near 23 A you need not worry about d<sub>max</sub>.</p></div>
      <div><h3>Design hints</h3><ul><li>Most of the common-mode attenuation should come from the choke, not from C<sub>Y</sub>: the leakage limit caps C<sub>Y</sub> at a few nF, which gives only 15–20 dB.</li><li>Medical and Class II equipment have the tightest limits; there a second choke stage is often cheaper than more C<sub>Y</sub>.</li><li>An NTC thermistor, a resistor shorted by a relay, or an active soft start keeps the inrush below the flicker limit.</li><li>dmax is set by the first half-period: a fast decay does not help it, only a lower peak does.</li></ul>
      <p class="note">This checks d<sub>c</sub>, d<sub>max</sub> and the time above 3.3 %. The short-term flicker P<sub>st</sub> of repeated changes needs a flickermeter (IEC 61000-4-15) and is not calculated here. Leakage limits are typical values; touch current is measured with the network of IEC 60990, not as a plain capacitor current.</p>
      <p class="ref-tag">Book: 13.2.3.3 (safety considerations, eq. 13.4, Table 13.1), 8.1.4 (flicker, Fig. 8.3, eq. 8.1). Standards: EN 61000-3-3, EN 60335-1, EN 61010-1, IEC 62368-1.</p></div>`,
    update(v, el) {
      // leakage
      const fn = +v.fn, n = +v.ny, C = v.cy * 1e-9, Il = n * E.leakage(v.V, fn, C) + v.io * 1e-3, lim = +v.lim * 1e-3;
      const Cmax = Math.max(0, (lim - v.io * 1e-3) / (n * E.leakage(v.V, fn, 1))), Cstd = E.yMax(Cmax);
      const cc = TK.logspace(1e-10, 2e-8, 100);
      TK.plot(el.querySelector('#mn-y'), {
        xlog: true, xlabel: 'Y capacitor, each [F]', ylabel: 'Earth leakage current [A]', xname: 'C', xfmt: (q) => TK.si(q, 'F'), yfmt: (q) => TK.si(q, 'A'), legend: true,
        series: [{ x: cc, y: cc.map((q) => n * E.leakage(v.V, fn, q) + v.io * 1e-3), name: TK.td(`Leakage at ${TK.num(v.V, 3)} V, ${fn} Hz`), width: 2.4 }],
        hlines: [{ y: lim, label: TK.td(`limit ${TK.num(+v.lim, 3)} mA`) }], vlines: [{ x: C, label: TK.si(C, 'F') }], points: [{ x: C, y: Il }],
      });
      // flicker
      const fl = E.flicker({ ph: +v.ph, pf: v.pf, fn: 50, Ipk: v.Ipk, Iss: v.Iss, tau: v.tau * 1e-3, Un: v.Un, T: Math.max(1, 6 * v.tau * 1e-3), dlim: +v.dlim });
      TK.plot(el.querySelector('#mn-d'), {
        xlabel: 'Time [s]', ylabel: 'Relative voltage change d(t) [%]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => `${TK.num(q, 3)} %`, legend: true, yr: [0, Math.max(+v.dlim * 1.3, fl.dmax * 1.15)],
        series: [{ x: fl.t, y: fl.d, name: 'd(t), per half-period', width: 2.4 }],
        hlines: [{ y: +v.dlim, label: TK.td(`dmax limit ${v.dlim} %`) }, { y: 3.3, label: '3.3 %' }], vlines: [{ x: 0.5, label: '500 ms' }],
      });
      const okL = Il <= lim, okD = fl.dmax <= +v.dlim, okC = fl.dc <= 3.3, okT = fl.over <= 0.5;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Earth leakage current', value: TK.si(Il, 'A'), big: true, warn: !okL, ok: okL, sub: `limit ${TK.num(+v.lim, 3)} mA; ${okL ? 'meets it' : 'too high'}` },
        { label: 'Largest Y capacitor allowed', value: TK.si(Cmax, 'F'), sub: Cstd ? `nearest standard value below: ${TK.si(Cstd, 'F')}` : 'the other leakage alone uses up the limit', warn: !Cstd },
        { label: 'Maximum voltage change dmax', value: `${TK.num(fl.dmax, 3)} %`, big: true, warn: !okD, ok: okD, sub: `limit ${v.dlim} %; the largest inrush that meets it is ${TK.si(fl.Imax, 'A')}` },
        { label: 'Steady change dc', value: `${TK.num(fl.dc, 3)} %`, warn: !okC, sub: 'limit 3.3 %' },
        { label: 'Time above 3.3 %', value: TK.si(fl.over, 's'), warn: !okT, sub: 'limit 500 ms' },
        { label: 'Effective supply impedance', value: TK.si(fl.Zp, 'Ω'), sub: `R cos φ + X sin φ at power factor ${TK.num(v.pf, 3)}` },
      ]);
    },
  });
}
