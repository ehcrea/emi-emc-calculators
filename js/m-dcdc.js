/* Module: buck or boost DC-DC converter: conducted noise through the input filter, the hot loop and the switch node, ringing, filter stability (§12.1.5) */
{
  const E = TK.emc;
  TK.dcdcIn = (v) => ({
    topo: v.topo, Vin: v.Vin, Vout: v.Vout, Iout: v.Iout, fs: v.fs * 1e3, te: v.te * 1e-9, Lo: v.Lo * 1e-6, eta: v.eta / 100,
    Cin: v.Cin * 1e-6 * (v.left / 100), esr: v.esr * 1e-3, esl: v.esl * 1e-9, flt: v.flt === 'on', Lf: v.Lf * 1e-6, Rlf: v.Rlf * 1e-3, Cwf: v.Cwf * 1e-12,
    Cf: v.Cf * 1e-6 * (v.left / 100), Cd: v.Cd * 1e-6, Rd: v.Rd * 1e-3, A: v.A, L: v.Lp * 1e-9, C: v.Csw * 1e-12, R: v.Rp,
    snub: v.snub === 'on', Csn: v.Csn * 1e-12, Rsn: v.Rsn, Cs: v.Cs * 1e-12, Lc: v.Lc, Zc: v.Zc, d: v.d, lim: v.lim,
  });
  const schem = (v) => {
    const t = TK.t, S = (x, u) => TK.esc(TK.si(x, u)), buck = v.topo === 'buck', flt = v.flt === 'on', snub = v.snub === 'on';
    const cap = (x) => `<path d="M${x} 60 V108 M${x - 11} 108 h22 M${x - 11} 117 h22 M${x} 117 V170" class="wire"/>`;
    const coil = (x, y) => `<path d="M${x} ${y} q6 -13 12 0 q6 -13 12 0 q6 -13 12 0 q6 -13 12 0" class="wire"/>`;
    const sw = (x, y, vert, name) => `<rect x="${x - 15}" y="${y - 12}" width="30" height="24" rx="5" class="f-body"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="mt">${name}</text>`;
    const loop = buck ? 'M262 74 H384 V158 H262 Z' : 'M424 74 H530 V158 H424 Z', lx = buck ? 323 : 477;
    const gap = flt ? `<path d="M20 60 H90 M138 60 H200" class="wire"/>${coil(90, 60)}<text x="114" y="40" text-anchor="middle" class="mt">${S(v.Lf * 1e-6, 'H')}</text>${cap(60)}<text x="46" y="135" text-anchor="end" class="mt">C<tspan baseline-shift="sub" font-size="9">f</tspan></text>${v.Cd > 0 ? `${cap(180)}<rect x="174" y="76" width="12" height="22" class="f-body"/><text x="166" y="135" text-anchor="end" class="mt">C<tspan baseline-shift="sub" font-size="9">d</tspan></text>` : ''}` : '<path d="M20 60 H200" class="wire"/>';
    const power = buck
      ? `<path d="M200 60 H400 M400 60 H440 M488 60 H610 M400 60 V170" class="wire"/>${sw(330, 60, 0, 'S')}${sw(400, 116, 1, 'D')}${coil(440, 60)}${cap(560)}`
      : `<path d="M200 60 H320 M368 60 H610 M408 60 V170" class="wire"/>${coil(320, 60)}${sw(408, 116, 1, 'S')}${sw(477, 60, 0, 'D')}${cap(545)}`;
    const nx = buck ? 400 : 408;
    return `<svg viewBox="0 0 630 214" role="img" aria-label="${TK.esc(t('Converter with its input filter, the hot loop and the switch node'))}">
      ${gap}${power}<path d="M20 170 H610" class="wire"/>${cap(246)}<text x="232" y="135" text-anchor="end" class="mt">C<tspan baseline-shift="sub" font-size="9">in</tspan></text><text x="246" y="196" text-anchor="middle" class="mt">${S(v.Cin * 1e-6 * v.left / 100, 'F')}</text>
      <path d="${loop}" fill="var(--s2)" fill-opacity=".14" stroke="var(--s2)" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="${lx - (buck ? 8 : 0)}" y="112" text-anchor="middle" style="fill:var(--s2)">${TK.esc(t('hot loop'))}</text><text x="${lx - (buck ? 8 : 0)}" y="130" text-anchor="middle" class="mt">${TK.esc(TK.num(v.A, 3))} cm²</text>
      <circle cx="${nx}" cy="60" r="6" fill="var(--s1)"/><text x="${nx}" y="38" text-anchor="middle" style="fill:var(--s1)">${TK.esc(t('switch node'))}</text>
      <text x="20" y="196" class="mt">${TK.esc(TK.num(v.Vin, 3))} V</text><text x="610" y="196" text-anchor="end" class="mt">${TK.esc(TK.num(v.Vout, 3))} V, ${TK.esc(TK.num(v.Iout, 3))} A</text>
      ${snub ? `<text x="${nx}" y="196" text-anchor="middle" class="mt">${TK.esc(t('snubber'))} ${S(v.Csn * 1e-12, 'F')}, ${TK.esc(TK.num(v.Rsn, 3))} Ω</text>` : ''}</svg>`;
  };
  TK.register({
    id: 'dcdc', short: 'DC-DC converter', title: 'DC-DC converter: buck and boost', area: 'Emissions', chapter: '12.1.5',
    blurb: 'A buck or boost converter against the limits: the ripple that leaves through the input filter, the field of the hot loop and the switch node, the ringing and its snubber, and whether the filter keeps the converter stable.',
    lede: 'A switching converter is often the strongest noise source on a board. See which path decides, and what the input filter, the layout, the edges and a snubber each do about it.',
    presets: [
      { name: '12 V to 3.3 V, 3 A, 500 kHz with an input filter', values: { topo: 'buck', Vin: 12, Vout: 3.3, Iout: 3, fs: 500, te: 5, Lo: 4.7, flt: 'on', A: 0.5, Lp: 3, snub: 'off' } },
      { name: 'Same converter without the filter', values: { topo: 'buck', Vin: 12, Vout: 3.3, Iout: 3, fs: 500, te: 5, Lo: 4.7, flt: 'off', A: 0.5, Lp: 3, snub: 'off' } },
      { name: 'Poor layout: input capacitor far from the switch', values: { topo: 'buck', Vin: 12, Vout: 3.3, Iout: 3, fs: 500, te: 5, Lo: 4.7, flt: 'on', A: 3, Lp: 12, snub: 'off' } },
      { name: '24 V to 5 V, 2 A, 400 kHz', values: { topo: 'buck', Vin: 24, Vout: 5, Iout: 2, fs: 400, te: 8, Lo: 10, flt: 'on', A: 0.5, Lp: 3, snub: 'off' } },
      { name: 'Boost: 5 V to 12 V, 1 A, 600 kHz', values: { topo: 'boost', Vin: 5, Vout: 12, Iout: 1, fs: 600, te: 5, Lo: 4.7, flt: 'on', A: 0.5, Lp: 3, snub: 'off' } },
    ],
    inputs: [
      { id: 'topo', label: 'Converter type', type: 'select', value: 'buck', options: [['buck', 'Buck (step-down)'], ['boost', 'Boost (step-up)']], group: 'Converter' },
      { id: 'Vin', label: 'Input voltage', unit: 'V', value: 12, min: 1, max: 100, log: true },
      { id: 'Vout', label: 'Output voltage', unit: 'V', value: 3.3, min: 0.5, max: 100, log: true },
      { id: 'Iout', label: 'Output current', unit: 'A', value: 3, min: 0.01, max: 50, log: true },
      { id: 'fs', label: 'Switching frequency', unit: 'kHz', value: 500, min: 100, max: 5000, log: true },
      { id: 'te', label: 'Rise and fall time of the switch', unit: 'ns', value: 5, min: 0.5, max: 100, log: true },
      { id: 'Lo', label: 'Converter inductor', unit: 'µH', value: 4.7, min: 0.1, max: 1000, log: true },
      { id: 'eta', label: 'Efficiency', unit: '%', value: 90, min: 50, max: 99 },
      { id: 'Cin', label: 'Ceramic input capacitors, nominal', unit: 'µF', value: 10, min: 0.1, max: 200, log: true, group: 'Input capacitors' },
      { id: 'left', label: 'Capacitance left at the working voltage', unit: '%', value: 50, min: 5, max: 100, help: 'X5R and X7R ceramics lose capacitance under DC voltage, small sizes the most. Read it from the DC-bias curve of the part. It applies to C<sub>in</sub> and to the filter capacitor.' },
      { id: 'esr', label: 'their series resistance', unit: 'mΩ', value: 3, min: 0.1, max: 500, log: true },
      { id: 'esl', label: 'their series inductance', unit: 'nH', value: 1, min: 0.05, max: 20, log: true },
      { id: 'flt', label: 'Input filter', type: 'select', value: 'on', options: [['on', 'Fitted'], ['off', 'None']], group: 'Input filter' },
      { id: 'Lf', label: 'Filter inductor', unit: 'µH', value: 4.7, min: 0.05, max: 1000, log: true },
      { id: 'Cf', label: 'Ceramic filter capacitor, nominal', unit: 'µF', value: 10, min: 0.01, max: 200, log: true },
      { id: 'Cd', label: 'Damping capacitor (electrolytic)', unit: 'µF', value: 47, min: 0, max: 470 },
      { id: 'Rd', label: 'its series resistance', unit: 'mΩ', value: 400, min: 1, max: 10000, log: true },
      { id: 'Rlf', label: 'Resistance of the filter inductor', unit: 'mΩ', value: 20, min: 0.1, max: 1000, log: true },
      { id: 'Cwf', label: 'Winding capacitance of the filter inductor', unit: 'pF', value: 10, min: 0.1, max: 500, log: true },
      { id: 'A', label: 'Hot loop, area', unit: 'cm²', value: 0.5, min: 0.01, max: 50, log: true, group: 'Layout' },
      { id: 'Lp', label: 'Hot loop, inductance', unit: 'nH', value: 3, min: 0.2, max: 50, log: true },
      { id: 'Csw', label: 'Capacitance at the switch node', unit: 'pF', value: 300, min: 20, max: 5000, log: true },
      { id: 'Rp', label: 'Hot loop, resistance', unit: 'Ω', value: 0.3, min: 0.01, max: 10, log: true },
      { id: 'Cs', label: 'Stray capacitance of the switch node to the surroundings', unit: 'pF', value: 0.1, min: 0.001, max: 100, log: true },
      { id: 'snub', label: 'RC snubber', type: 'select', value: 'off', options: [['off', 'None'], ['on', 'Fitted']], group: 'Snubber at the switch node' },
      { id: 'Csn', label: 'Snubber capacitor', unit: 'pF', value: 1000, min: 10, max: 100000, log: true },
      { id: 'Rsn', label: 'Snubber resistor', unit: 'Ω', value: 3.3, min: 0.5, max: 200, log: true },
      { id: 'lim', label: 'Limit', type: 'select', value: 'c32b', options: E.limitOptions, group: 'Test' },
      { id: 'd', label: 'Measuring distance', unit: 'm', value: 10, min: 1, max: 30, log: true },
      { id: 'Lc', label: 'Cable length', unit: 'm', value: 1, min: 0.05, max: 10, log: true },
      { id: 'Zc', label: 'Common-mode impedance of the cable', unit: 'Ω', value: 150, min: 10, max: 1000, log: true },
    ],
    layout: `<div class="schem" id="dc-s"></div><div class="grid2"><div class="fig" id="dc-c"></div><div class="fig" id="dc-r"></div></div><div class="grid2"><div class="fig" id="dc-n"></div><div class="fig" id="dc-z"></div></div>`,
    explain: `<div><h2>Three ways out of a converter</h2>
      <p><b>Through the input.</b> A buck converter takes its current from the input capacitors in pulses. The harmonics of these pulses make a ripple voltage across the capacitors, and that voltage drives current into the supply line. A boost converter has its inductor at the input, so it draws a smooth current with a small triangular ripple.</p>
      <p><b>From the hot loop.</b> This is the loop in which the current jumps at every edge: input capacitor, switch and diode in a buck, output capacitor, diode and switch in a boost. It radiates as a small loop, in proportion to its area.</p>
      <p><b>From the switch node.</b> Its voltage jumps by the full input (buck) or output (boost) voltage. A stray capacitance of a tenth of a picofarad is enough to drive common-mode current along the cables.</p>
      <h3>Ringing</h3><p>The inductance L<sub>p</sub> of the hot loop and the capacitance C<sub>sw</sub> of the switch node form a resonant circuit. Every edge makes it ring, and the harmonics near this frequency are raised:</p>
      <div class="eq"><div data-tex="f_r=\\frac{1}{2\\pi\\sqrt{L_p\\,C_{sw}}}\\qquad H=\\frac{1}{1+(R_p+j\\omega L_p)\\,Y_{sw}}"></div></div>
      <p>Y<sub>sw</sub> is the admittance of C<sub>sw</sub> with the snubber in parallel. The loop current is (V·Y<sub>sw</sub> + I)·H, with the trapezoids of the switched voltage V and current I. The two parts are added in amplitude, which is the worst case.</p>
      <h3>Will the filter upset the converter?</h3><p>A converter with a regulated output draws less current when its input voltage rises. To the filter it looks like a negative resistance. If the output impedance Z<sub>o</sub> of the filter comes close to it, the two oscillate:</p>
      <div class="eq"><div data-tex="|Z_o|\\ll R_{in}=\\frac{V_{in}^2}{P_{in}}"></div></div>
      <p>Aim for at least 6 dB between them at the lowest input voltage and full load. The peak of Z<sub>o</sub> is where the filter inductor resonates with the input capacitors, and a damping capacitor with some series resistance lowers it.</p></div>
      <div><h3>Design hints</h3><ul><li>Place the input capacitor (buck) or the output capacitor (boost) right next to the switch and the diode, over an unbroken ground plane. This makes the hot loop smaller in both area and inductance.</li><li>Choose ceramic capacitors by the capacitance that is left at the working voltage. Half the capacitance costs 6 dB in each filter stage.</li><li>For damping, start with C<sub>d</sub> at least four times the ceramic input capacitance and a series resistance near √(L<sub>f</sub>/C<sub>in</sub>). An ordinary electrolytic capacitor often has that resistance already.</li><li>For a snubber, start with R = √(L<sub>p</sub>/C<sub>sw</sub>) and a capacitor of three to four times C<sub>sw</sub>. It costs C·V²·f in power.</li><li>Keep the copper of the switch node small, and connect the inner end of the inductor winding to it, not the outer end.</li></ul>
      <p class="note">This is an estimate, uncertain by ±10 dB or more. The current pulse of the buck converter is taken as flat. The estimate counts neither the field that couples from the hot loop or the converter inductor straight into the filter, nor reverse recovery of the diode, spread-spectrum clocking or light-load modes. Each harmonic is counted by its r.m.s. value, as a receiver reads it; the emission estimate page uses peak values, as the book does, which gives 3 dB more.</p>
      <p class="note">CISPR 32 and FCC Part 15 set conducted limits for the mains port. On a DC input they serve here as a yardstick. Vehicles have their own limits (CISPR 25), which are not included. The two LISN arms are 50 Ω // 50 µH, one in each supply line.</p>
      <p class="ref-tag">Book: 12.1.5 (switching supplies, high di/dt loop), 10.2.1 (loop and cable, eqs. 10.12, 10.13), App. D.7 (trapezoid). Ringing, filter and damping: circuit analysis; the stability criterion is Middlebrook's.</p></div>`,
    update(v, el) {
      const o = TK.dcdcIn(v), r = E.dcdc(o), op = r.op, num = TK.num, ok = op.ok;
      el.querySelector('#dc-s').innerHTML = schem(v);
      // the highest harmonic in each of n frequency steps, so that the curves show the tops
      const tops = (rows, k, n) => { const m = new Map(), f0 = rows.length ? Math.log(rows[0].f) : 0, s = rows.length ? (Math.log(rows[rows.length - 1].f) - f0) / n : 1; rows.forEach((q) => { const i = Math.floor((Math.log(q.f) - f0) / s), b = m.get(i); if (!b || q[k] > b[k]) m.set(i, q); }); const a = [...m.values()]; return { x: a.map((q) => q.f), y: a.map((q) => q[k]) }; };
      const hi = (...ys) => Math.ceil((Math.max(...ys.flat().filter(isFinite), 40) + 5) / 10) * 10;
      const cT = tops(r.cond, 'tot', 36), cR = tops(r.cond, 'raw', 36), la = E.condCurve(v.lim, 'av'), ch = hi(cT.y, cR.y, la.y);
      TK.plot(el.querySelector('#dc-c'), {
        title: 'Conducted, 150 kHz to 30 MHz', xlog: true, xr: [150e3, 30e6], yr: [Math.max(-20, ch - 120), ch], xlabel: 'Frequency [Hz]', ylabel: 'Level at the LISN [dBµV]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${num(q, 3)} dBµV`, legend: true,
        series: [{ x: cT.x, y: cT.y, name: o.flt ? 'With the filter' : 'Harmonics', width: 2.4 }, ...(o.flt ? [{ x: cR.x, y: cR.y, name: 'Without', color: 'var(--mute)', dash: '4 3', width: 1.4 }] : []), { x: la.x, y: la.y, name: 'Average limit', color: 'var(--warn)', dash: '7 4', width: 1.8 }],
      });
      const rD = tops(r.rad, 'dm', 70), rC = tops(r.rad, 'cm', 70), lr = E.radCurve(v.lim, v.d, 30e6, 1e9), rh = hi(rD.y, rC.y, lr.y);
      TK.plot(el.querySelector('#dc-r'), {
        title: 'Radiated, 30 MHz to 1 GHz', xlog: true, xr: [30e6, 1e9], yr: [rh - 90, rh], xlabel: 'Frequency [Hz]', ylabel: `E at ${num(v.d, 3)} m [dBµV/m]`, xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${num(q, 3)} dBµV/m`, legend: true,
        series: [{ x: rD.x, y: rD.y, name: 'Hot loop', color: 'var(--s2)', width: 2.2 }, { x: rC.x, y: rC.y, name: 'Switch node and cable', color: 'var(--s1)', width: 2.2 }, { x: lr.x, y: lr.y, name: 'Radiated limit', color: 'var(--warn)', dash: '7 4', width: 1.8 }],
      });
      const e0 = E.dcdcEdge(o, op.Vsw, false), e1 = o.snub ? E.dcdcEdge(o, op.Vsw, true) : null, e = e1 || e0;
      TK.plot(el.querySelector('#dc-n'), {
        title: 'Rising edge at the switch node', xlabel: 'Time [s]', ylabel: 'Voltage [V]', xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => `${num(q, 3)} V`, legend: !!e1, xr: [0, e0.t[e0.t.length - 1]],
        series: [...(e1 ? [{ x: e1.t, y: e1.v, name: 'With the snubber', width: 2.4 }] : []), { x: e0.t, y: e0.v, name: 'Without', color: e1 ? 'var(--mute)' : undefined, dash: e1 ? '4 3' : undefined, width: e1 ? 1.4 : 2.4 }],
        hlines: [{ y: op.Vsw }],
      });
      const zf = TK.logspace(1e3, 1e6, 400), zo = o.flt ? zf.map((f) => E.dcdcZo(o, f)) : [], zm = o.flt ? Math.max(...zo) : 0, st = 20 * Math.log10(op.Rin / zm);
      TK.plot(el.querySelector('#dc-z'), {
        title: 'Filter against the converter input', xlog: true, ylog: true, xr: [1e3, 1e6], xlabel: 'Frequency [Hz]', ylabel: 'Impedance [Ω]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => TK.si(q, 'Ω'), legend: true,
        series: [...(o.flt ? [{ x: zf, y: zo, name: 'Output impedance of the filter', width: 2.4 }] : []), { x: [1e3, 1e6], y: [op.Rin, op.Rin], name: 'Input resistance of the converter (negative)', color: 'var(--warn)', dash: '7 4', width: 1.8 }],
      });
      const worst = (rows) => rows.reduce((b, q) => (q.lim - q.tot < b.m ? { m: q.lim - q.tot, q } : b), { m: Infinity, q: null });
      const c = worst(r.cond), a = worst(r.rad), w = c.m <= a.m ? c : a, mg = (x) => (x.q ? TK.dBr(x.m) : '—'), ex = (x) => (x.q ? `${num(x.m, 3)} dB` : '—');
      const verdict = (m) => (!(m < Infinity) ? '' : Math.round(m) < -10 ? 'Likely over the limit: the excess is larger than the ±10 dB uncertainty.' : Math.round(m) <= 10 ? 'Too close to call: the estimate is uncertain by ±10 dB or more.' : 'Likely under the limit: the margin is larger than the ±10 dB uncertainty.');
      const at = (x) => `at ${TK.si(x.q.f, 'Hz')} (harmonic ${x.q.n})`;
      const why = !ok && (op.buck ? v.Vout >= v.Vin : v.Vout <= v.Vin) ? (op.buck ? 'A buck converter needs an output below its input voltage' : 'A boost converter needs an output above its input voltage') : 'The edges do not fit in the switching period';
      const fr = 1 / (2 * Math.PI * Math.sqrt(o.L * o.C)), z0 = Math.sqrt(o.L / o.C);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Worst margin to the limit', value: mg(w), exact: ex(w), verdict: verdict(w.m), big: true, warn: w.m < 0, ok: ok && Math.round(w.m) > 10, sub: !ok ? why : w === c ? 'set by the conducted noise' : 'set by the radiated noise' },
        { label: 'Conducted margin', value: mg(c), exact: ex(c), warn: c.m < 0, sub: c.q ? `${at(c)}, ${c.q.dm >= c.q.cm ? 'mostly input ripple' : 'mostly common mode'}` : '—' },
        { label: 'Radiated margin', value: mg(a), exact: ex(a), warn: a.m < 0, sub: a.q ? `${at(a)}, ${a.q.dm >= a.q.cm ? 'mostly from the hot loop' : 'mostly from the switch node'}` : '—' },
        { label: 'Ringing', value: TK.si(fr, 'Hz'), sub: ok ? `the switch node peaks at ${num(e.peak, 3)} V` : '—' },
        { label: 'Filter stability', value: ok && o.flt ? `${num(st, 3)} dB` : '—', warn: ok && o.flt && st < 6, sub: !ok ? '—' : o.flt ? `R_in ${TK.si(op.Rin, 'Ω')} over the peak of Z_o, ${TK.si(zm, 'Ω')}; aim for 6 dB` : 'no filter fitted' },
        { label: 'Input capacitor current', value: ok ? TK.si(op.Irms, 'A') : '—', sub: ok ? `r.m.s.; ripple ${TK.si(op.ripple, 'V')}` : '—' },
        o.snub ? { label: 'Snubber loss', value: TK.si(o.Csn * op.Vsw * op.Vsw * o.fs, 'W'), sub: `a good resistor to start with: ${num(z0, 2)} Ω` }
          : { label: 'Snubber to try', value: `${num(z0, 2)} Ω, ${TK.si(3.5 * o.C, 'F')}`, sub: `would cost ${TK.si(3.5 * o.C * op.Vsw * op.Vsw * o.fs, 'W')}` },
      ]);
    },
  });
}
