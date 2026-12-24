/* Module: fields of a short wire and a small loop against distance (App. D.3.8), and the lobes of a resonant cable (D.3.6) */
{
  const E = TK.emc, D2R = Math.PI / 180;
  const polar = (v, f) => {
    const t = TK.t, cx = 150, cy = 150, R = 118, L = v.L, lam = E.lambda(f);
    const vals = []; for (let i = 0; i <= 360; i++) vals.push(E.cableE(f, L, 1, 1, i * D2R));
    const mx = Math.max(...vals) || 1;
    let d = '';
    vals.forEach((e, i) => { const a = i * D2R, r = (R * e) / mx; d += `${i ? 'L' : 'M'}${(cx + r * Math.sin(a)).toFixed(1)} ${(cy - r * Math.cos(a)).toFixed(1)}`; });
    const ring = [0.25, 0.5, 0.75, 1].map((q) => `<circle cx="${cx}" cy="${cy}" r="${R * q}" class="dim" style="stroke-dasharray:2 3"/>`).join('');
    const hl = Math.min(R, 30 + 40 * Math.min(4, L / lam));
    return `<svg viewBox="0 0 300 300" style="max-width:380px;margin:0 auto" role="img" aria-label="${TK.esc(t('Radiation pattern of the cable in the plane of the wire'))}">${ring}
      <line x1="${cx}" y1="${cy - R - 8}" x2="${cx}" y2="${cy + R + 8}" class="dim"/><line x1="${cx - R - 8}" y1="${cy}" x2="${cx + R + 8}" y2="${cy}" class="dim"/>
      <path d="${d}Z" style="fill:var(--s1);fill-opacity:.18;stroke:var(--s1);stroke-width:2.2"/>
      <line x1="${cx}" y1="${cy - hl}" x2="${cx}" y2="${cy + hl}" style="stroke:var(--s2);stroke-width:4;stroke-linecap:round"/>
      <text x="${cx + 6}" y="${cy - R - 2}" class="mt">θ = 0°</text><text x="${cx + R - 2}" y="${cy - 6}" text-anchor="end" class="mt">90°</text>
      <text x="8" y="292" class="mt">L/λ = ${TK.num(L / lam, 3)}</text></svg>`;
  };
  TK.register({
    id: 'fields', short: 'Near and far field', title: 'Fields of wires, loops and resonant cables', area: 'Emissions', chapter: 'D.3',
    blurb: 'Electric and magnetic field of a short wire and a small loop against distance with the full field equations, the wave impedance through the near and far field, and the lobes of a cable that is a wavelength or more long.',
    lede: 'Close to a source, the field depends on what kind of source it is: a wire makes a high-impedance, mostly electric field, a loop a low-impedance, mostly magnetic one. Beyond λ/2π both become a plane wave of 377 Ω.',
    presets: [
      { name: 'Book D.3.5: loop of 10 cm² with 10 mA at 30 MHz, 10 m', values: { src: 'm', f: 30, I: 10, A: 10, L: 0.1, r: 10, th: 90 } },
      { name: '10 cm track with 10 mA at 30 MHz, seen at 3 m', values: { src: 'e', f: 30, I: 10, L: 0.1, A: 10, r: 3, th: 90 } },
      { name: 'Near-field probe: loop 1 cm² at 1 cm, 100 MHz', values: { src: 'm', f: 100, I: 10, A: 1, L: 0.1, r: 0.01, th: 90 } },
      { name: '1 m cable with 1 mA at 150 MHz (half wave)', values: { src: 'e', f: 150, I: 1, L: 1, A: 10, r: 10, th: 90 } },
      { name: '2 m cable at 300 MHz: two wavelengths, four lobes', values: { src: 'e', f: 300, I: 1, L: 2, A: 10, r: 10, th: 90 } },
    ],
    inputs: [
      { id: 'src', label: 'Source', type: 'select', value: 'e', options: [['e', 'Short wire (electric dipole)'], ['m', 'Small loop (magnetic dipole)']], group: 'Source' },
      { id: 'f', label: 'Frequency', unit: 'MHz', value: 30, min: 0.01, max: 3000, log: true },
      { id: 'I', label: 'Current (the largest on the wire)', unit: 'mA', value: 10, min: 0.001, max: 10000, log: true },
      { id: 'L', label: 'Wire or cable length', unit: 'm', value: 0.1, min: 0.001, max: 20, log: true },
      { id: 'A', label: 'Loop area', unit: 'cm²', value: 10, min: 0.01, max: 10000, log: true },
      { id: 'r', label: 'Distance', unit: 'm', value: 3, min: 0.001, max: 1000, log: true, group: 'Observer' },
      { id: 'th', label: 'Angle from the wire, or from the loop axis', unit: '°', value: 90, min: 1, max: 179 },
    ],
    layout: `<div class="card"><h3>The wire as an antenna</h3><div id="fd-an"></div><p class="an-cap">The frequency rises from a tenth of a wavelength to two and a half. At half a wavelength the current just fits the cable: it resonates, and a small noise voltage drives a large current. Well above that the pattern splits into lobes. The field curve assumes the same largest current at every frequency.</p></div><div class="grid2"><div class="fig" id="fd-r"></div><div class="fig" id="fd-z"></div></div>
      <h3>The wire as a resonant cable</h3>
      <div class="grid2"><div class="schem" id="fd-p"></div><div class="fig" id="fd-f"></div></div>`,
    explain: `<div><h2>The field equations</h2>
      <p>For a short wire of length dl carrying a current I (an electric dipole) the field at a distance r and an angle θ from the wire is, with β = 2π/λ:</p>
      <div class="eq"><div data-tex="E_\\theta=\\frac{I\\,dl\\,\\beta^2 Z_0}{4\\pi}\\sin\\theta\\left(\\frac{j}{\\beta r}+\\frac{1}{(\\beta r)^2}-\\frac{j}{(\\beta r)^3}\\right)e^{-j\\beta r},\\qquad H_\\varphi=\\frac{I\\,dl\\,\\beta^2}{4\\pi}\\sin\\theta\\left(\\frac{j}{\\beta r}+\\frac{1}{(\\beta r)^2}\\right)e^{-j\\beta r}"></div></div>
      <p>and a radial E<sub>r</sub> that falls as 1/r² and 1/r³. A small loop of area A (a magnetic dipole) has the same equations with E and H exchanged:</p>
      <div class="eq"><div data-tex="E_\\varphi=\\frac{Z_0\\,I A\\,\\beta^3}{4\\pi}\\sin\\theta\\left(\\frac{1}{\\beta r}-\\frac{j}{(\\beta r)^2}\\right)e^{-j\\beta r},\\qquad H_\\theta=\\frac{I A\\,\\beta^3}{4\\pi}\\sin\\theta\\left(-\\frac{1}{\\beta r}+\\frac{j}{(\\beta r)^2}+\\frac{1}{(\\beta r)^3}\\right)e^{-j\\beta r}"></div></div>
      <p>Far away only the 1/r terms are left: the field falls as 1/r and E/H = Z<sub>0</sub> = 377 Ω. Close in, the 1/r³ terms win: the wire's E field and the loop's H field fall as 1/r³, the other field as 1/r². The terms are equal at βr = 1, which is the boundary r = λ/2π between near and far field.</p>
      <h3>Wave impedance</h3>
      <p>The ratio of the transverse fields, E<sub>θ</sub>/H<sub>φ</sub> or E<sub>φ</sub>/H<sub>θ</sub>, is the wave impedance. In the near field it is about 1/(2πf ε₀ r) for a wire and 2πf µ₀ r for a loop (App. D.3.2). This is why a thin sheet of metal shields a wire's near field far better than a loop's: the reflection loss depends on the mismatch between the wave impedance and the metal.</p>
      <p>In the plot of distance the magnetic field is drawn as Z<sub>0</sub>·H, so that both curves meet in the far field: where the H curve lies above the E curve, the field is magnetic.</p></div>
      <div><h2>A cable longer than λ/2</h2>
      <p>The short-wire equations assume the same current all along the wire. On a cable that is comparable to the wavelength the current is a standing wave, and the far field is (App. D.3.6):</p>
      <div class="eq"><div data-tex="E_\\theta=\\frac{60\\,I_m}{R}\\cdot\\frac{\\cos\\left(\\frac{\\beta L}{2}\\cos\\theta\\right)-\\cos\\frac{\\beta L}{2}}{\\sin\\theta}"></div></div>
      <p>I<sub>m</sub> is the current at the antinodes of the standing wave; on a cable shorter than λ/2 the largest current, at its centre, is I<sub>m</sub>·sin(βL/2), and that is the current you enter here. The field is greatest when the cable is half a wavelength long, 60·I/R. Longer cables do not radiate more, but their field splits into several lobes, so the strongest direction moves away from broadside.</p>
      <h3>Design hints</h3><ul><li>Measure the near field of a loop (switching loop, transformer) with a small loop probe and of a wire or a heatsink with a stub probe: each probe picks up mainly its own kind of field.</li><li>Below about λ/2π a field measured at 3 m does not scale to 10 m by 1/r: the near-field terms fall faster.</li><li>At the frequencies where a cable is half a wavelength long (150 MHz for 1 m), it is a good antenna; this is where common-mode emissions usually peak.</li></ul>
      <p class="note">These are free-space fields; a ground plane, a test site's reflections and the cable's real shape change them. The resonant-cable equation is a far-field equation for a straight, thin wire with a sinusoidal current.</p>
      <p class="ref-tag">Book: App. D.3.2 (near and far field), D.3.5 (loop and monopole), D.3.6 (resonant cable), D.3.8 (field equations), 10.1.4 (Fig. 10.9).</p></div>`,
    update(v, el) {
      const f = v.f * 1e6, I = v.I * 1e-3, kind = v.src, m = kind === 'e' ? I * v.L : I * v.A * 1e-4, th = v.th * D2R, lam = E.lambda(f), nf = E.nearFar(f);
      const at = (r) => E.dipole(kind, f, m, r, th), here = at(v.r);
      const rr = TK.logspace(Math.min(1e-3, v.r / 3), Math.max(1000, v.r * 3), 300), F = rr.map(at);
      TK.plot(el.querySelector('#fd-r'), {
        xlog: true, xlabel: 'Distance [m]', ylabel: 'Field [dBµV/m]', xname: 'r', xfmt: (q) => TK.si(q, 'm'), yfmt: (q) => `${TK.num(q, 3)} dBµV/m`, legend: true,
        series: [{ x: rr, y: F.map((x) => E.dBuV(x.E)), name: '|E|', width: 2.4 }, { x: rr, y: F.map((x) => E.dBuV(x.H * E.Z0)), name: 'Z₀·|H|', color: 'var(--s2)', dash: '6 3', width: 2.2 }],
        vlines: [{ x: nf, label: 'λ/2π' }], points: [{ x: v.r, y: E.dBuV(here.E) }],
      });
      const xs = TK.logspace(1e-3, 10, 300);
      const zw = (k) => xs.map((q) => E.dipole(k, f, 1, q * lam, Math.PI / 2).Zw);
      TK.plot(el.querySelector('#fd-z'), {
        xlog: true, ylog: true, xlabel: 'Distance in wavelengths, r/λ', ylabel: 'Wave impedance [Ω]', xname: 'r/λ', xfmt: (q) => TK.num(q, 3), yfmt: (q) => TK.si(q, 'Ω'), legend: true, yr: [1, 1e5],
        series: [{ x: xs, y: zw('e'), name: 'Wire (E field)', width: 2.2 }, { x: xs, y: zw('m'), name: 'Loop (H field)', color: 'var(--s2)', width: 2.2 }],
        hlines: [{ y: E.Z0, label: '377 Ω' }], vlines: [{ x: 1 / (2 * Math.PI), label: 'λ/2π' }], points: [{ x: v.r / lam, y: here.Zw }],
      });
      el.querySelector('#fd-p').innerHTML = polar(v, f);
      const ff = TK.logspace(1e6, 3e9, 260), short = (q) => (E.Z0 * (beta(q)) * I * v.L) / (4 * Math.PI * v.r);
      TK.plot(el.querySelector('#fd-f'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Strongest far field [dBµV/m]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dBµV/m`, legend: true,
        series: [{ x: ff, y: ff.map((q) => E.dBuV(E.cablePeak(q, v.L, I, v.r).E)), name: 'Resonant cable (D.3.6)', width: 2.4 }, { x: ff, y: ff.map((q) => E.dBuV(short(q))), name: 'Short wire, same current', color: 'var(--s3)', dash: '5 3', width: 1.6 }],
        vlines: [{ x: E.c0 / (2 * v.L), label: 'λ/2' }, { x: f, label: TK.si(f, 'Hz') }],
      });
      const pk = E.cablePeak(f, v.L, I, v.r), near = v.r < nf;
      const far = kind === 'e' ? (E.Z0 * beta(f) * m) / (4 * Math.PI * v.r) * Math.sin(th) : 131.6e-16 * f * f * v.A * 1e-4 * I / v.r * Math.sin(th);
      TK.scene.fields(el.querySelector('#fd-an'), { L: v.L, I, r: v.r });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Electric field', value: `${TK.num(E.dBuV(here.E), 3)} dBµV/m`, big: true, sub: `${TK.si(here.E, 'V/m')} at ${TK.si(v.r, 'm')}` },
        { label: 'Magnetic field', value: `${TK.num(E.dBuV(here.H), 3)} dBµA/m`, sub: `${TK.si(here.H, 'A/m')}, B = ${TK.si(here.H * E.MU0, 'T')}` },
        { label: 'Wave impedance', value: TK.si(here.Zw, 'Ω'), warn: near, sub: kind === 'e' ? (here.Zw > E.Z0 ? 'high impedance: mostly electric' : 'close to a plane wave') : here.Zw < E.Z0 ? 'low impedance: mostly magnetic' : 'close to a plane wave' },
        { label: 'Near/far boundary λ/2π', value: TK.si(nf, 'm'), sub: near ? `you are in the near field (r = ${TK.num(v.r / nf, 2)} × λ/2π)` : `you are in the far field (r = ${TK.num(v.r / nf, 2)} × λ/2π)` },
        { label: 'Far-field formula (D.3.5)', value: `${TK.num(E.dBuV(far), 3)} dBµV/m`, sub: near ? 'the 1/r formula is wrong this close' : `agrees within ${TK.num(Math.abs(E.dBuV(far) - E.dBuV(here.E)), 2)} dB` },
        { label: 'As a resonant cable', value: `${TK.num(E.dBuV(pk.E), 3)} dBµV/m`, sub: `L = ${TK.num(v.L / lam, 3)} λ; strongest at θ = ${TK.num(pk.th / D2R, 3)}°` },
      ]);
    },
  });
  function beta(f) { return (2 * Math.PI * f) / E.c0; }
}
