/* Module: mains harmonic currents against the EN 61000-3-2 class limits (§8.1, §10.4; IEC 61000-3-2:2018+A1:2020) */
{
  const E = TK.emc;
  TK.register({
    id: 'harmonics', short: 'Harmonics', title: 'Mains harmonics against EN 61000-3-2', area: 'Mains', chapter: '8.1',
    blurb: 'The harmonic currents of a capacitor-input rectifier or a phase-angle controlled load, from its conduction or firing angle and power, against the limits of EN 61000-3-2 for Class A, B, C or D.',
    lede: 'A rectifier with a reservoir capacitor draws current only near the peak of the mains voltage, in short pulses rich in odd harmonics. Above 75 W the harmonics standard limits them, and for a PC or a TV the limits scale with the power.',
    presets: [
      { name: 'PC power supply, 200 W, no PFC (Class D)', values: { cls: 'D', kind: 'rect', P: 200, V: 230, w: 60, a: 90 } },
      { name: 'Same supply with a passive PFC choke (wider pulses)', values: { cls: 'D', kind: 'rect', P: 200, V: 230, w: 110, a: 90 } },
      { name: 'Active PFC, close to a sine (Class D)', values: { cls: 'D', kind: 'rect', P: 400, V: 230, w: 175, a: 90 } },
      { name: 'Independent lamp dimmer, 1 kW at 90° (Class A)', values: { cls: 'A', kind: 'triac', P: 1000, V: 230, w: 60, a: 90 } },
      { name: 'LED driver, 60 W, with active PFC (Class C)', values: { cls: 'C', kind: 'rect', P: 60, V: 230, w: 170, a: 90 } },
      { name: 'Power tool, 800 W, triac speed control (Class B)', values: { cls: 'B', kind: 'triac', P: 800, V: 230, w: 60, a: 60 } },
      { name: 'Household appliance, 600 W rectifier (Class A)', values: { cls: 'A', kind: 'rect', P: 600, V: 230, w: 70, a: 90 } },
    ],
    inputs: [
      { id: 'cls', label: 'Class', type: 'select', value: 'D', options: [['A', 'Class A: appliances, tools, dimmers, audio and everything not in B, C or D'], ['B', 'Class B: portable tools, non-professional arc welders'], ['C', 'Class C: lighting equipment'], ['D', 'Class D: PCs and monitors, TV receivers, fridges with variable-speed drives (up to 600 W)']], group: 'Equipment' },
      { id: 'kind', label: 'Input circuit', type: 'select', value: 'rect', options: [['rect', 'Rectifier with reservoir capacitor'], ['triac', 'Phase-angle control of a resistive load']] },
      { id: 'P', label: 'Input power', unit: 'W', value: 200, min: 5, max: 3700, log: true },
      { id: 'V', label: 'Mains voltage', unit: 'V', value: 230, min: 100, max: 400 },
      { id: 'w', label: 'Rectifier: conduction angle of each current pulse', unit: '°', value: 60, min: 10, max: 178 },
      { id: 'a', label: 'Phase-angle control: firing angle', unit: '°', value: 90, min: 0, max: 175 },
    ],
    layout: `<div class="grid2"><div class="fig" id="hm-t"></div><div class="fig" id="hm-h"></div></div>`,
    explain: `<div><h2>Where the harmonics come from</h2>
      <p>A rectifier with a reservoir capacitor conducts only while the mains voltage is above the capacitor's voltage, for a conduction angle of typically 40–70° around each peak (§10.4). The current is modelled here as a half-cosine pulse of that width, slightly ahead of the peak; at 180° it becomes a sine, which is what an active power factor corrector draws. A phase-angle controller (triac dimmer, motor speed control) switches a resistive load on at the firing angle in each half cycle. Both currents are scaled to the input power and split into harmonics by a Fourier series.</p>
      <div class="eq"><div data-tex="I_{rms}=\\sqrt{\\sum_n I_n^2},\\qquad THD=\\frac{\\sqrt{\\sum_{n\\ge2}I_n^2}}{I_1},\\qquad PF=\\frac{P}{V\\,I_{rms}}"></div></div>
      <h3>The limits</h3>
      <p>EN 61000-3-2 applies to equipment up to 16 A per phase on public low-voltage networks. Class A limits are absolute currents, for example 2.30 A at the 3rd and 1.14 A at the 5th harmonic, and 0.15·15/n A for the odd harmonics from 15 to 39. Class B is Class A times 1.5. Class C (lighting above 25 W) is a percentage of the fundamental: 30·λ % at the 3rd (λ the circuit power factor), 10 % at the 5th, 7 %, 5 % and 3 %. Class D, for 75–600 W, is per watt: 3.4 mA/W at the 3rd, 1.9 at the 5th, 1.0, 0.5, 0.35 and 3.85/n mA/W, never more than the Class A current.</p>
      <p>Equipment other than lighting below 75 W has no limits; Class C below 25 W has its own simpler limits that this page does not check.</p></div>
      <div><h3>Design hints</h3><ul><li>A wider conduction angle lowers every harmonic. A series choke before the reservoir (passive PFC) widens the pulse; an active PFC stage draws an almost sinusoidal current and passes Class D with a large margin.</li><li>Class D's per-watt limits are about a third of a plain rectifier's 3rd harmonic: above 75 W a PC-type supply without PFC fails.</li><li>Phase-angle control is worst at a firing angle of 90°; full or zero conduction has no harmonics. Burst-fire control (whole cycles on and off) avoids harmonics but causes flicker.</li><li>The 3rd harmonics of single-phase loads add in the neutral of a three-phase supply.</li></ul>
      <p class="note">The current shapes are models. Real rectifier pulses depend on the source impedance of the mains (the standard's test supply has limits on it), on the capacitor and on the load. Check the values in the current edition of the standard; the test also has rules for fluctuating harmonics and for averaging that are not modelled here.</p>
      <p class="ref-tag">Book: 8.1 (mains harmonics and flicker), 10.4 (power supply harmonics). Limits: IEC 61000-3-2:2018+A1:2020 (EN IEC 61000-3-2:2019+A1:2021), Tables 1–4.</p></div>`,
    update(v, el) {
      const mc = E.mainsCurrent({ kind: v.kind, w: v.w, a: v.a, V: v.V, P: v.P });
      const tt = mc.th.map((q) => q / (2 * Math.PI * 50)), Ipk = Math.max(...mc.i.map(Math.abs)), vs = Ipk / (Math.SQRT2 * v.V);
      TK.plot(el.querySelector('#hm-t'), {
        xlabel: 'Time [s] (one cycle at 50 Hz)', ylabel: 'Current [A]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => TK.si(q, 'A'), legend: true,
        series: [{ x: tt, y: mc.v.map((q) => q * vs), name: 'Mains voltage (scaled)', color: 'var(--mute)', dash: '4 3', width: 1.2, noTip: true }, { x: tt, y: mc.i, name: 'Input current', width: 2.4 }],
      });
      const applies = v.cls === 'C' ? v.P > 25 : v.P >= 75;
      const cls = v.cls === 'D' && v.P > 600 ? 'A' : v.cls;
      const rows = [];
      for (let n = 2; n <= 40; n++) rows.push({ n, I: mc.h[n - 1], L: E.harmLimit(cls, n, v.P, mc.I1, mc.pf) });
      const lim = rows.filter((r) => r.L !== null);
      const st = (keep) => { const x = [], y = []; rows.forEach((r) => { const over = applies && r.L !== null && r.I > r.L; if (over === keep) { x.push(r.n, r.n, NaN); y.push(1e-6, Math.max(r.I, 1e-6), NaN); } }); return { x, y }; };
      const sOk = st(false), sBad = st(true), lx = [], ly = [];
      lim.forEach((r) => { lx.push(r.n - 0.4, r.n + 0.4, NaN); ly.push(r.L, r.L, NaN); });
      const top = Math.max(mc.h[1] || 0, ...rows.map((r) => r.I), ...lim.map((r) => r.L)) * 2;
      TK.plot(el.querySelector('#hm-h'), {
        ylog: true, xlabel: 'Harmonic number', ylabel: 'Harmonic current [A]', xname: 'n', xfmt: (q) => TK.num(q, 2), yfmt: (q) => TK.si(q, 'A'), legend: true, xr: [1, 41], yr: [Math.max(top / 1e4, 1e-4), top],
        series: [{ x: sOk.x, y: sOk.y, name: 'Within the limit', width: 6, color: 'var(--s1)' }, { x: sBad.x, y: sBad.y, name: 'Over the limit', width: 6, color: 'var(--warn)' }, { x: lx, y: ly, name: TK.td(`Class ${cls} limit`), width: 2.4, color: 'var(--ink)' }],
      });
      let worst = null; rows.forEach((r) => { if (r.L) { const q = r.I / r.L; if (!worst || q > worst.q) worst = { ...r, q }; } });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Worst harmonic against its limit', value: worst ? `${TK.num(100 * worst.q, 3)} %` : '—', big: true, warn: applies && worst && worst.q > 1, ok: !applies || (worst && worst.q <= 1), sub: !applies ? (v.cls === 'C' ? 'at 25 W or less, Class C has its own limits' : 'below 75 W: no limits apply') : worst ? `harmonic ${worst.n}: ${TK.si(worst.I, 'A')} against ${TK.si(worst.L, 'A')}` : '' },
        { label: 'Fundamental current', value: TK.si(mc.I1, 'A'), sub: `rms ${TK.si(mc.irms, 'A')}, peak ${TK.si(Ipk, 'A')}` },
        { label: '3rd and 5th harmonic', value: `${TK.si(mc.h[2], 'A')} / ${TK.si(mc.h[4], 'A')}`, sub: `${TK.num((100 * mc.h[2]) / mc.I1, 3)} % and ${TK.num((100 * mc.h[4]) / mc.I1, 3)} % of the fundamental` },
        { label: 'Total harmonic distortion', value: `${TK.num(100 * mc.thd, 3)} %`, sub: 'of the current, harmonics 2 to 40' },
        { label: 'Power factor', value: TK.num(mc.pf, 3), sub: `${TK.si(v.V * mc.irms, 'VA')} apparent for ${TK.si(v.P, 'W')}` },
        ...(v.cls === 'D' && v.P > 600 ? [{ label: 'Class', value: 'A', sub: 'Class D covers up to 600 W; above it the Class A limits apply' }] : []),
      ]);
    },
  });
}
