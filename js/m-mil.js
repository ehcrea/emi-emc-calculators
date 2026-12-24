/* Module: MIL-STD-461H limits per platform (RE102, CE102, RS103, CS114) and the design targets they give */
{
  const E = TK.emc;
  const V = { 28: '28 V', 115: '115 V', 220: '220 V', 270: '270 V', 440: '440 V' };
  TK.register({
    id: 'mil', short: 'MIL-STD-461H', title: 'Military limits: MIL-STD-461H', area: 'Standards', chapter: 'MIL-STD-461H, 5.5–5.21',
    blurb: 'Emission limits RE102 and CE102 and test levels RS103 and CS114 of MIL-STD-461H for aircraft, ships, submarines, ground and space equipment, and the shielding and filtering they ask for.',
    lede: 'Military equipment is tested at 1 m, with a peak detector, and against radio transmitters close by. Choose the platform and see how strict that is, and how much shielding your circuit needs.',
    presets: [
      { name: 'Army vehicle, 28 V', values: { plat: 'gndm', svc: 'a', uv: '28', f: 100, Em: 20, Ei: 3, Ii: 1 } },
      { name: 'Helicopter, external equipment', values: { plat: 'helx', svc: 'a', uv: '28', f: 100, Em: 20, Ei: 10, Ii: 1 } },
      { name: 'Large transport aircraft, inside, Air Force', values: { plat: 'fwl', svc: 'af', uv: '115', f: 300, Em: 40, Ei: 3, Ii: 1 } },
      { name: 'Metal ship, below deck, 440 V', values: { plat: 'shb', svc: 'n', uv: '440', f: 1, Em: 60, Ei: 3, Ii: 1 } },
      { name: 'Spacecraft unit, 28 V', values: { plat: 'spc', svc: 'af', uv: '28', f: 400, Em: 30, Ei: 3, Ii: 1 } },
    ],
    inputs: [
      { id: 'plat', label: 'Platform', type: 'select', value: 'gndm', options: E.MIL.map((p) => [p.id, p.name]), group: 'Where it is used' },
      { id: 'svc', label: 'Service', type: 'select', value: 'a', options: [['a', 'Army'], ['n', 'Navy'], ['af', 'Air Force']] },
      { id: 'uv', label: 'Supply voltage', type: 'select', value: '28', options: Object.entries(V), help: 'For a voltage between two rows, the lower row is the safe choice.' },
      { id: 'f', label: 'Frequency of interest', unit: 'MHz', value: 100, min: 0.004, max: 40000, log: true, group: 'Your equipment' },
      { id: 'Em', label: 'Its field at 1 m, peak', unit: 'dBµV/m', value: 20, min: -20, max: 140 },
      { id: 'Ei', label: 'Field the circuit withstands without a shield', unit: 'V/m', value: 3, min: 0.01, max: 200, log: true },
      { id: 'Ii', label: 'Cable current the circuit withstands without a filter', unit: 'mA', value: 1, min: 0.001, max: 300, log: true },
    ],
    layout: `<div class="grid2"><div class="fig" id="mi-re"></div><div class="fig" id="mi-ce"></div></div><div class="grid2"><div class="fig" id="mi-rs"></div><div class="fig" id="mi-cs"></div></div><div class="table-wrap" id="mi-tab"></div>`,
    explain: `<div><h2>Four requirements that shape the design</h2>
      <p><b>RE102</b> limits the electric field the equipment and its cables radiate. The antenna stands 1 m away, because on a vehicle or aircraft a radio antenna can be just as close. The limit depends on the platform: it is lowest where antennas see the equipment directly.</p>
      <p><b>CE102</b> limits the noise voltage on the power leads from 10 kHz to 10 MHz, measured at a 50 µH LISN. The basic curve is for 28 V; higher supply voltages get 6 to 12 dB more. The standard's rationale reports that a power lead at x dBµV gives about x − 40 dBµV/m at the rod antenna up to 10 MHz, so a poor filter can also fail RE102.</p>
      <p><b>RS103</b> is the field the equipment must withstand, <b>CS114</b> the radio-frequency current injected into its cables. Both are pulse modulated at 1 kHz with 50 % duty cycle.</p>
      <div class="eq"><div data-tex="SE=20\\log_{10}\\frac{E_{RS103}}{E_{circuit}},\\qquad A=20\\log_{10}\\frac{I_{CS114}}{I_{circuit}}"></div></div>
      <p class="note">The shielding and filtering shown are the plain ratio between the test level and what your circuit withstands. Add a margin for tolerances. The current calibrated in the CS114 fixture is not exactly the current in your cable.</p></div>
      <div><h3>Comparing with CISPR</h3><p>The dashed CISPR 32 line is converted to 1 m with the 1/d rule. That is only a rough comparison: the detectors and bandwidths differ, and at 1 m the antenna is in the near field at low frequencies. For the same reason a far-field emission estimate should not be compared directly with RE102.</p>
      <h3>Where the numbers come from</h3><ul><li>RE102: Figures RE102-1 to RE102-4. The corner of the submarine curve near 0.8 MHz is read from the figure.</li><li>CE102: Figure CE102-1.</li><li>RS103: Table XI. CS114: Table VI and Figure CS114-1.</li><li>Receiver bandwidth: Table II.</li></ul>
      <p class="note">The contract decides which requirements apply and may change the limits. This page covers 4 of the 19 requirements. Equipment in the superstructure of a submarine and on the hangar deck of a carrier has its own rules, given under the tables of the standard.</p>
      <p class="ref-tag">Source: MIL-STD-461H, 17 April 2026, sections 4.3.10, 5.5, 5.12, 5.18, 5.21 and Appendix A.</p></div>`,
    update(v, el) {
      const f = v.f * 1e6, P = E.milPlat(v.plat), re = E.milRE(v.plat, v.svc), ce = E.LIMITS['ce' + v.uv].qp;
      const q = (id) => el.querySelector(id), hz = (x) => TK.si(x, 'Hz'), mark = (a, b) => (f >= a && f <= b ? [{ x: f, label: hz(f) }] : []);
      const reL = E.logLine(re, f), ceL = E.condLimit('ce' + v.uv, f, 'qp'), rs = E.milRS(v.plat, v.svc, f), cs = E.milCS(v.plat, v.svc, f), pw = E.milCSpower(v.plat, v.svc);
      const lines = (c) => ({ x: c.map((p) => p[0]), y: c.map((p) => p[1]) });
      const cb = E.radCurve('c32b', 1, 30e6, 6e9), fmt = { xlog: true, xname: 'f', xfmt: hz, xlabel: 'Frequency [Hz]' };
      TK.plot(q('#mi-re'), { ...fmt, ylabel: 'Field at 1 m [dBµV/m]', title: 'RE102: radiated emissions', legend: true, xr: [1e4, 18e9], yr: [Math.min(20, v.Em) - 6, Math.max(...re.map((p) => p[1]), v.Em) + 6], yfmt: (y) => `${TK.num(y, 3)} dBµV/m`,
        series: [{ ...lines(re), name: 'RE102 limit', width: 2.4 }, { x: cb.x, y: cb.y, name: 'CISPR 32 Class B at 1 m', color: 'var(--mute)', dash: '5 4', width: 1.5 }],
        points: f >= 1e4 && f <= 18e9 ? [{ x: f, y: v.Em, label: 'Yours' }] : [], vlines: mark(1e4, 18e9) });
      const cc = E.condCurve('ce' + v.uv, 'qp'), cq = E.condCurve('c32b', 'qp');
      TK.plot(q('#mi-ce'), { ...fmt, ylabel: 'Voltage at the LISN [dBµV]', title: 'CE102: noise on the power leads', legend: true, xr: [1e4, 3e7], yfmt: (y) => `${TK.num(y, 3)} dBµV`,
        series: [{ x: cc.x, y: cc.y, name: 'CE102 limit', width: 2.4 }, { x: cq.x, y: cq.y, name: 'CISPR 32 Class B, quasi-peak', color: 'var(--mute)', dash: '5 4', width: 1.5 }], vlines: mark(1e4, 3e7) });
      const rr = E.milRSrows(v.plat, v.svc), sx = [], sy = [];
      rr.forEach((r) => { sx.push(r[0], r[1]); sy.push(r[2], r[2]); });
      TK.plot(q('#mi-rs'), { ...fmt, ylabel: 'Field strength [V/m]', title: 'RS103: field to withstand', legend: true, ylog: true, yr: [1, 400], xr: [2e6, 40e9], yfmt: (y) => `${TK.num(y, 3)} V/m`,
        series: [{ x: sx, y: sy, name: 'RS103 level', width: 2.4, color: 'var(--s2)' }, { x: [2e6, 40e9], y: [v.Ei, v.Ei], name: 'Your circuit without a shield', color: 'var(--mute)', dash: '5 4', width: 1.5 }], vlines: mark(2e6, 40e9) });
      const cx = E.milCScurve(v.plat, v.svc), Id = 20 * Math.log10(v.Ii * 1e3), ser = [];
      if (cx.x.length) ser.push({ ...cx, name: 'CS114 level', width: 2.4, color: 'var(--s2)' });
      if (pw !== null) ser.push({ x: [4e3, 1e6], y: [pw, pw], name: 'Whole power cable, common mode', width: 1.8, color: 'var(--s3)' });
      ser.push({ x: [4e3, 200e6], y: [Id, Id], name: 'Your circuit without a filter', color: 'var(--mute)', dash: '5 4', width: 1.5 });
      TK.plot(q('#mi-cs'), { ...fmt, ylabel: 'Current [dBµA]', title: 'CS114: current injected into cables', legend: true, xr: [4e3, 200e6], yfmt: (y) => `${TK.num(y, 3)} dBµA`, series: ser, vlines: mark(4e3, 200e6) });
      const m = reL === null ? null : reL - v.Em, se = rs === null ? null : 20 * Math.log10(rs / v.Ei), at = cs === null ? null : cs - Id, mA = (d) => Math.pow(10, d / 20) * 1e-6;
      const opt = rs !== null && ((f < 30e6 && v.svc === 'af') || f > 18e9);
      const rng = (a, b) => `${hz(a)} – ${hz(b)}`, cell = (x) => (x === null ? '—' : x);
      const noCS = 'not specified for this service and platform';
      q('#mi-tab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Requirement</th><th>Range</th><th>Level at ${hz(f)}</th></tr></thead><tbody>
        <tr><td>RE102, radiated emissions</td><td>${rng(re[0][0], 18e9)}</td><td class="n">${cell(reL === null ? null : `${TK.num(reL, 3)} dBµV/m`)}</td></tr>
        <tr><td>CE102, conducted emissions</td><td>${rng(ce[0][0], 10e6)}</td><td class="n">${cell(ceL === null ? null : `${TK.num(ceL, 3)} dBµV`)}</td></tr>
        <tr><td>RS103, radiated susceptibility</td><td>${rng(2e6, 40e9)}</td><td class="n">${cell(rs === null ? null : `${TK.num(rs, 3)} V/m`)}</td></tr>
        <tr><td>CS114, cable injection</td><td>${cx.x.length ? rng(10e3, 200e6) : noCS}</td><td class="n">${cell(cs === null ? null : `${TK.num(cs, 3)} dBµA`)}</td></tr>
        </tbody></table><p class="note">RS103 is optional above 18 GHz, and for the Air Force also below 30 MHz: it applies there only if the contract asks for it.</p>`, true);
      const bw = E.milRBW(f);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'RE102 limit', value: reL === null ? '—' : `${TK.num(reL, 3)} dBµV/m`, big: true, sub: reL === null ? `applies from ${hz(re[0][0])} to ${hz(18e9)}` : `at 1 m, ${hz(f)}, peak` },
        { label: 'Margin of your equipment', value: m === null ? '—' : `${TK.num(m, 3)} dB`, warn: m !== null && m < 0, ok: m !== null && m >= 6, sub: m === null ? '' : m < 0 ? 'over the RE102 limit' : 'below the RE102 limit' },
        { label: 'Shielding needed', value: se === null ? '—' : `${TK.num(Math.max(0, se), 3)} dB`, sub: rs === null ? 'RS103 starts at 2 MHz' : `RS103: ${TK.num(rs, 3)} V/m${opt ? ', optional here' : ''}` },
        { label: 'Cable filtering needed', value: at === null ? '—' : `${TK.num(Math.max(0, at), 3)} dB`, sub: at !== null ? `CS114: ${TK.si(mA(cs), 'A')}` : cx.x.length ? 'CS114 covers 10 kHz–200 MHz' : noCS },
        { label: 'CE102 limit', value: ceL === null ? '—' : `${TK.num(ceL, 3)} dBµV`, sub: ceL === null ? '10 kHz–10 MHz only' : `${v.uv} V supply, peak` },
        { label: 'Receiver bandwidth', value: bw === null ? '—' : hz(bw), sub: '6 dB bandwidth, peak detector' },
      ]);
    },
  });
}
