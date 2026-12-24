/* Module: plane wave coupling onto a two-wire line (App. D.5.4, A. A. Smith) */
{
  const E = TK.emc;
  const CASES = [['a', 'E vertical, wave from the side', 'var(--s1)'], ['b', 'E vertical, wave along the line', 'var(--s2)'], ['c', 'E along the wires, wave from above', 'var(--s3)']];
  const sketch = (v, Z0) => {
    const t = TK.t, T = TK.td;
    const arr = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${c};stroke-width:2.4" marker-end="url(#fl-ah)"/>`;
    return `<svg viewBox="0 0 460 210" role="img" aria-label="${TK.esc(t('Side view of the two-wire line, its terminations and the three directions of the incident wave'))}">
      <defs><marker id="fl-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:context-stroke"/></marker></defs>
      <path d="M110 110 H360 M110 140 H360" class="wire"/>
      <rect x="100" y="112" width="20" height="26" class="f-body"/><rect x="350" y="112" width="20" height="26" class="f-body"/>
      <text x="110" y="100" text-anchor="middle">Z<tspan baseline-shift="sub" font-size="10">1</tspan> ${TK.esc(T(`${TK.num(v.Z1, 3)} Ω`))}</text>
      <text x="360" y="100" text-anchor="middle">Z<tspan baseline-shift="sub" font-size="10">2</tspan> ${TK.esc(T(`${TK.num(v.Z2, 3)} Ω`))}</text>
      <path d="M380 110 v-6 M380 140 v6" class="dim"/><text x="388" y="160" class="mt">V<tspan baseline-shift="sub" font-size="9">2</tspan></text>
      <path d="M110 160 H360 M110 155 v10 M360 155 v10" class="dim"/><text x="235" y="178" text-anchor="middle" class="mt">s = ${TK.esc(TK.si(v.s, 'm'))}</text>
      <path d="M430 110 V140 M425 110 h10 M425 140 h10" class="dim"/><text x="440" y="129" class="mt">b</text>
      <circle cx="235" cy="62" r="10" style="fill:none;stroke:var(--s1);stroke-width:2.2"/><circle cx="235" cy="62" r="2.6" style="fill:var(--s1)"/>${arr(258, 72, 258, 46, 'var(--s1)')}<text x="215" y="66" text-anchor="end" style="fill:var(--s1)">(a)</text>
      ${arr(20, 92, 80, 92, 'var(--s2)')}${arr(30, 128, 30, 100, 'var(--s2)')}<text x="40" y="84" style="fill:var(--s2)">(b)</text>
      ${arr(150, 22, 150, 80, 'var(--s3)')}${arr(162, 44, 196, 44, 'var(--s3)')}<text x="140" y="30" text-anchor="end" style="fill:var(--s3)">(c)</text>
      <text x="8" y="202" class="mt">Z<tspan baseline-shift="sub" font-size="9">0</tspan> = ${TK.esc(TK.si(Z0, 'Ω'))}; ${TK.esc(t('thin arrows: direction of E'))}</text></svg>`;
  };
  TK.register({
    id: 'fieldline', short: 'Field to cable', title: 'Plane wave onto a two-wire line', area: 'Immunity', chapter: 'D.5.4',
    blurb: 'The voltage an incident field drives into the load at the end of a two-wire line or a pair, for three directions of the wave, against frequency: the radiated immunity test seen from the cable.',
    lede: 'An immunity test field reaches your circuit mainly along its cables. At low frequency the line is a loop and picks up the magnetic field; at its resonances the voltage can reach the field strength times the wire separation, or more.',
    presets: [
      { name: '1 m pair in a 10 V/m test, 50 Ω both ends', values: { s: 1, b: 10, a: 1, Z1: 50, Z2: 50, E: 10, f: 100 } },
      { name: '2 m sensor cable into a high-impedance input, 3 V/m', values: { s: 2, b: 5, a: 0.5, Z1: 100, Z2: 10000, E: 3, f: 80 } },
      { name: 'Ribbon cable pair, 30 cm, 10 V/m', values: { s: 0.3, b: 1.27, a: 0.3, Z1: 100, Z2: 100, E: 10, f: 500 } },
      { name: 'Vehicle harness 1.5 m, 100 V/m', values: { s: 1.5, b: 20, a: 1.5, Z1: 10, Z2: 1000, E: 100, f: 50 } },
    ],
    inputs: [
      { id: 's', label: 'Line length', unit: 'm', value: 1, min: 0.01, max: 50, log: true, group: 'Line' },
      { id: 'b', label: 'Spacing of the two wires', unit: 'mm', value: 10, min: 0.2, max: 500, log: true },
      { id: 'a', label: 'Wire diameter', unit: 'mm', value: 1, min: 0.05, max: 20, log: true },
      { id: 'Z1', label: 'Source-end impedance Z1', unit: 'Ω', value: 50, min: 0.1, max: 1e5, log: true, group: 'Terminations' },
      { id: 'Z2', label: 'Load-end impedance Z2 (your input)', unit: 'Ω', value: 50, min: 0.1, max: 1e6, log: true },
      { id: 'E', label: 'Incident field strength', unit: 'V/m', value: 10, min: 0.1, max: 1000, log: true, group: 'Field' },
      { id: 'f', label: 'Frequency', unit: 'MHz', value: 100, min: 0.01, max: 6000, log: true },
    ],
    layout: `<div class="card"><h3>A wave rolls over the line</h3><div id="fl-an"></div><p class="an-cap">Arrows show the electric field at one moment, the bar the voltage at the load for the direction you choose. The size of the bar compares the three directions.</p></div><div class="grid2"><div class="schem" id="fl-g"></div><div class="fig" id="fl-v"></div></div>`,
    explain: `<div><h2>Smith's three cases</h2>
      <p>A two-wire line of length s and spacing b, terminated by Z<sub>1</sub> and Z<sub>2</sub>, has the characteristic impedance Z<sub>0</sub> = 276·log₁₀(2b/a). A plane wave of field E drives a voltage V<sub>2</sub> = X·E across the load, where (App. D.5.4):</p>
      <div class="eq"><div data-tex="D=Z_0(Z_1+Z_2)\\cos\\beta s+j\\,(Z_0^2+Z_1Z_2)\\sin\\beta s"></div>
      <div data-tex="X_a=\\frac{Z_2\\,b}{D}\\left(Z_0(1-\\cos\\beta s)+jZ_1\\sin\\beta s\\right)"></div>
      <div data-tex="X_b=\\frac{Z_2\\,b\\,(Z_0-Z_1)}{2D}\\left(1-\\cos 2\\beta s+j\\sin 2\\beta s\\right)"></div>
      <div data-tex="X_c=\\frac{-2jZ_2\\sin(\\beta b/2)}{\\beta D}\\left(Z_0\\sin\\beta s+jZ_1(1-\\cos\\beta s)\\right)"></div></div>
      <p>(a) the electric field is in the plane of the wires, and the wave arrives from the side, broadside to the line; (b) the same field, but the wave travels along the line, from Z<sub>1</sub> towards Z<sub>2</sub>; (c) the electric field lies along the wires, and the wave arrives from above, in the plane of the wires.</p>
      <h3>What the curves show</h3>
      <p>In case (c) the magnetic field threads the loop formed by the line. At low frequency the line is then a loop of area s·b, and V<sub>2</sub> = β·E·s·b·Z<sub>2</sub>/(Z<sub>1</sub> + Z<sub>2</sub>): it rises 20 dB per decade. Case (b) is zero with a matched source end, because the wave and the voltage it induces travel together. When the line is a multiple of λ/2 long, mismatched ends give resonances; between them the coupling levels off at about E·b.</p></div>
      <div><h3>Design hints</h3><ul><li>Twisting the pair turns the loop into many small loops of opposite sign: the coupling to the differential mode falls by the twist, but not the common mode.</li><li>Keep the wires of a pair together: the coupling is proportional to their spacing.</li><li>A high-impedance input at the end of a long line sees the largest voltage at the line's resonances. Filter it at the connector, and bandwidth-limit what follows.</li><li>The common mode, the cable against the ground plane, usually couples far more than this differential mode; treat it with the field-to-cable estimate of the cable as an antenna.</li></ul>
      <p class="note">This is the differential mode of an isolated line in free space, with resistive terminations. The common mode of the cable against a ground plane, which is what an immunity test mostly excites, needs the same model with the height above the plane in place of b.</p>
      <p class="ref-tag">Book: App. D.5.4 (distributed coupling, after A. A. Smith, Coupling of External Electromagnetic Fields to Transmission Lines), 10.1.3 (field to cable coupling).</p></div>`,
    update(v, el) {
      const o = { s: v.s, b: v.b * 1e-3, a: v.a * 1e-3, Z1: v.Z1, Z2: v.Z2 }, f = v.f * 1e6;
      const here = E.fieldToLine(o, f);
      el.querySelector('#fl-g').innerHTML = sketch(v, here.Z0);
      const ff = TK.logspace(1e5, 6e9, 500), X = ff.map((q) => E.fieldToLine(o, q));
      const lf = (q) => ((2 * Math.PI * q) / E.c0) * o.s * o.b * (o.Z2 / (o.Z1 + o.Z2));
      const dB = (x) => E.dBuV(Math.max(x * v.E, 1e-12));
      TK.plot(el.querySelector('#fl-v'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Voltage at the load [dBµV]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dBµV`, legend: true,
        yr: [Math.max(0, Math.floor(dB(Math.min(...X.map((x) => x.c))) / 20) * 20), Math.ceil((dB(Math.max(...X.map((x) => Math.max(x.a, x.b, x.c)))) + 10) / 20) * 20],
        series: [...CASES.map(([k, n, c]) => ({ x: ff, y: X.map((x) => dB(x[k])), name: `(${k}) ${n}`, color: c, width: 2 })), { x: ff, y: ff.map((q) => dB(Math.min(lf(q), 10 * o.b))), name: 'Small loop, β·E·s·b', color: 'var(--mute)', dash: '4 3', width: 1.2, noTip: true }],
        vlines: [{ x: E.c0 / (2 * o.s), label: 'λ/2' }, { x: f, label: TK.si(f, 'Hz') }],
      });
      const worst = Math.max(here.a, here.b, here.c), wk = here.a === worst ? 'a' : here.b === worst ? 'b' : 'c';
      TK.scene.fieldline(el.querySelector('#fl-an'), { s: v.s, f, E: v.E, V: { a: here.a * v.E, b: here.b * v.E, c: here.c * v.E } });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Worst-case voltage at the load', value: TK.si(worst * v.E, 'V'), big: true, warn: worst * v.E > 0.1, sub: `${TK.num(dB(worst), 3)} dBµV, case (${wk}), at ${TK.si(f, 'Hz')} in ${TK.si(v.E, 'V/m')}` },
        ...CASES.map(([k, n]) => ({ label: `(${k}) ${n}`, value: TK.si(here[k] * v.E, 'V'), sub: `X = ${TK.si(here[k], 'm')}` })),
        { label: 'Line impedance Z₀', value: TK.si(here.Z0, 'Ω'), sub: `276·log₁₀(2b/a); first resonance λ/2 at ${TK.si(E.c0 / (2 * o.s), 'Hz')}` },
        { label: 'Low-frequency loop estimate', value: TK.si(lf(f) * v.E, 'V'), sub: f < E.c0 / (10 * o.s) ? 'valid: the line is short against λ' : 'not valid: the line is not short against λ' },
      ]);
    },
  });
}
