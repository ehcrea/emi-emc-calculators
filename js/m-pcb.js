/* Module: PCB inductance and line impedance (§11.2, App. D.5.2–D.5.3) */
{
  const E = TK.emc, RHO_CU = 1.72e-8;
  const card = (title, rows, note) => `<div class="card"><h3>${title}</h3><table class="t"><tbody>${rows.map(([a, b, w]) => `<tr><td>${a}</td><td class="n" ${w ? 'style="color:var(--warn)"' : ''}>${b}</td></tr>`).join('')}</tbody></table>${note ? `<p class="note" style="margin:8px 0 0">${note}</p>` : ''}</div>`;
  TK.register({
    id: 'pcb', short: 'PCB L & Z₀', title: 'PCB inductance and line impedance', area: 'PCB layout', chapter: '11.2, D.5',
    blurb: 'Inductance of a wire, a track, a go-and-return pair and a conductor over a ground plane; microstrip and stripline impedance and delay, also when loaded with device capacitance.',
    lede: 'Above a few kHz a ground connection is an inductor, not a resistor. See how length, spacing to the return and a ground plane change it, and what impedance and delay a track has.',
    presets: [
      { name: 'Book D.5.3: 1.6 mm board, 0.3 mm track', values: { h: 1.6, b: 1.6, w: 0.3, t: 35, er: 4.2 } },
      { name: 'Four-layer board: 0.2 mm to the plane', values: { h: 0.2, b: 0.4, w: 0.3, t: 35, er: 4.2 } },
      { name: 'Ground wire 10 cm, 1 mm, 2 cm from its return', values: { l: 100, d: 1, D: 20, hp: 10 } },
    ],
    inputs: [
      { id: 'l', label: 'Length', unit: 'mm', value: 50, min: 1, max: 2000, log: true, group: 'Conductor' },
      { id: 'd', label: 'Wire diameter', unit: 'mm', value: 0.5, min: 0.05, max: 10, log: true },
      { id: 'w', label: 'Track width', unit: 'mm', value: 0.3, min: 0.05, max: 20, log: true },
      { id: 't', label: 'Copper thickness', unit: 'µm', value: 35, min: 5, max: 200, log: true },
      { id: 'D', label: 'Distance to the return conductor', unit: 'mm', value: 2, min: 0.1, max: 200, log: true },
      { id: 'hp', label: 'Height over a ground plane', unit: 'mm', value: 1.6, min: 0.02, max: 100, log: true },
      { id: 'f', label: 'Frequency for the impedance', unit: 'MHz', value: 100, min: 0.001, max: 5000, log: true },
      { id: 'dc', label: 'Coax: inner diameter of the screen', unit: 'mm', value: 3, min: 0.2, max: 50, log: true, group: 'Capacitance' },
      { id: 'rs', label: 'Sphere: radius (a heat sink or a knob, roughly)', unit: 'mm', value: 20, min: 1, max: 1000, log: true },
      { id: 'h', label: 'Microstrip: dielectric height h', unit: 'mm', value: 0.2, min: 0.02, max: 5, log: true, group: 'Transmission line' },
      { id: 'b', label: 'Stripline: plane-to-plane spacing b', unit: 'mm', value: 0.4, min: 0.05, max: 5, log: true },
      { id: 'er', label: 'Relative permittivity', unit: '', value: 4.2, min: 1, max: 12 },
      { id: 'cd', label: 'Device load capacitance', unit: 'pF', value: 0, min: 0, max: 200 },
      { id: 'll', label: 'Length of the loaded line', unit: 'mm', value: 100, min: 1, max: 2000, log: true },
    ],
    layout: `<div class="grid2" id="pc-out"></div><div class="fig" id="pc-z"></div>`,
    explain: `<div><h2>Inductance of conductors</h2>
      <p>L in µH with the length l in metres; the ratios only need l, d, D, w and t in the same unit:</p>
      <div class="eq"><div data-tex="L_{wire}=0.2\\,l\\left(\\ln\\frac{4l}{d}-0.75\\right),\\qquad L_{track}=0.2\\,l\\left(\\ln\\frac{2l}{w+t}+0.5+0.2235\\,\\frac{w+t}{l}\\right)"></div>
      <div data-tex="L_{pair}=0.4\\,l\\left(\\ln\\frac{2D}{d}-\\frac{D}{l}+0.25\\right),\\qquad M=0.2\\,l\\left(\\ln\\frac{2l}{D}-1+\\frac{D}{l}\\right),\\qquad L_{loop}=L_1+L_2-2M"></div>
      <div data-tex="L'_{over\\ plane}=0.2\\ln\\frac{4h}{d}\\ \\ \\mu\\text{H/m},\\qquad L'_{plane\\ return}\\approx 5\\,\\frac{h}{w}\\ \\ \\text{nH/cm}"></div></div>
      <p>A conductor's inductance depends mostly on its length and only weakly (logarithmically) on its width. What helps is bringing the return current close: the mutual inductance M of the go and return paths cancels most of their self inductance. A ground plane does this for every track at once, because the return current flows in the plane right under the track.</p>
      <h3>Lines on a PCB</h3>
      <div class="eq"><div data-tex="Z_{0,ms}=\\frac{87}{\\sqrt{\\varepsilon_r+1.41}}\\ln\\frac{5.98h}{0.8w+t},\\qquad t_{pd,ms}=1.017\\sqrt{0.475\\varepsilon_r+0.67}\\ \\text{ns/ft}"></div>
      <div data-tex="Z_{0,sl}=\\frac{30}{\\sqrt{\\varepsilon_r}}\\ln\\left[1+\\frac{4r}{\\pi}\\left(\\frac{8r}{\\pi}+\\sqrt{\\frac{64r^2}{\\pi^2}+6.27}\\right)\\right],\\ \\ r=\\frac{b-t}{w'}"></div>
      <div data-tex="t_{pd,sl}=1.017\\sqrt{\\varepsilon_r}\\ \\text{ns/ft}"></div>
      <div data-tex="C_0=\\frac{t_{pd}}{Z_0},\\qquad t'_{pd}=t_{pd}\\sqrt{1+C_D/C_0},\\qquad Z'_0=\\frac{Z_0}{\\sqrt{1+C_D/C_0}}"></div></div>
      <p class="note">The microstrip formula is widely used but loses accuracy for wide tracks (w/h above about 2) and low impedances; use a field solver for controlled-impedance work. The stripline formula is Wheeler's (1978), for a track midway between the planes; w′ is the track width with a small correction for its thickness. It stays within about 0.5 % for narrow and wide tracks, where the book's shorter formula is only meant for narrow ones. The track formula is Grover's; the others are from Appendix D of the book.</p></div>
      <div><div class="schem"><svg viewBox="0 0 420 170" role="img" aria-label="Cross-sections: surface microstrip of width w and thickness t at height h over a plane, and a stripline between two planes spaced b"><rect x="20" y="110" width="170" height="12" class="f-ink"/><rect x="20" y="70" width="170" height="40" class="f-body" opacity=".6"/><rect x="85" y="60" width="40" height="10" class="f-acc"/><text x="96" y="54">w</text><text x="132" y="68">t</text><line x1="40" y1="70" x2="40" y2="110" class="s-ink"/><text x="46" y="94">h</text><text x="56" y="144" class="mt">microstrip</text><rect x="230" y="30" width="170" height="10" class="f-ink"/><rect x="230" y="110" width="170" height="10" class="f-ink"/><rect x="230" y="40" width="170" height="70" class="f-body" opacity=".6"/><rect x="295" y="70" width="40" height="10" class="f-acc"/><line x1="250" y1="40" x2="250" y2="110" class="s-ink"/><text x="256" y="80">b</text><text x="280" y="144" class="mt">stripline</text></svg></div>
      <h3>Design hints</h3><ul><li>Rule of thumb: about 8 nH/cm (20 nH per inch) for an isolated wire or track. At 100 MHz that is 5 Ω per cm, so 10 mA of harmonic current gives 50 mV of noise per cm of ground track.</li><li>Run every fast signal over an unbroken plane, and keep the dielectric to the plane thin. A slot in the plane under a track forces the return current around it and makes a large loop.</li><li>Keep power and ground planes adjacent and close together, and critical tracks away from the board edge.</li></ul>
      <p class="ref-tag">Book: 11.2.1 (track impedance, eq. 11.2), 11.2.2 (ground plane, eqs. 11.3, 11.4), App. D.5.1 (capacitance), D.5.2 (inductance), D.5.3 (propagation delay and impedance). Track self-inductance: F. W. Grover, Inductance Calculations.</p></div>`,
    update(v, el) {
      const mm = 1e-3, l = v.l * mm, d = v.d * mm, w = v.w * mm, t = v.t * 1e-6, D = v.D * mm, hp = v.hp * mm, f = v.f * 1e6, om = 2 * Math.PI * f;
      const Lw = E.Lwire(l, d), Lt = E.Ltrack(l, w, t), Lp = E.Lpair(l, d, D), M = E.Mpair(l, D), Lo = hp > d / 2 ? E.LoverPlane(hp, d) * l : NaN, Lpl = E.LplaneReturn(hp, Math.max(w, 1e-6)) * l;
      const Rw = (RHO_CU * l) / (Math.PI * d * d / 4), Rt = (RHO_CU * l) / (w * t);
      const pairOK = D / l < 0.3, planeOK = hp > d / 2;
      const ms = E.microstrip(v.h * mm, w, t, v.er), sl = E.stripline(v.b * mm, w, t, v.er);
      const CD = (v.cd * 1e-12) / (v.ll * mm), msL = E.loaded(ms, CD), slL = E.loaded(sl, CD), wh = w / (v.h * mm);
      const ps = (x) => `${TK.num(x * 1e12 / 100, 3)} ps/cm`;
      el.querySelector('#pc-out').innerHTML = TK.tHTML([
        card('Single conductor', [['Wire', TK.si(Lw, 'H')], ['Wire, per length', `${TK.num(Lw / l * 1e9 / 100, 3)} nH/cm`], ['Track', TK.si(Lt, 'H')], ['DC resistance, track', TK.si(Rt, 'Ω')], [`Reactance of the track at ${TK.si(f, 'Hz')}`, TK.si(om * Lt, 'Ω')]],
          'The return path is far away: this is the worst case.'),
        card('Go-and-return pair (two wires)', [['Loop inductance', TK.si(Lp, 'H'), !pairOK], ['Mutual inductance M', TK.si(M, 'H')], ['L₁ + L₂ − 2M', TK.si(2 * Lw - 2 * M, 'H')], ['Saved by bringing the return close', `${TK.num(100 * (1 - Lp / (2 * Lw)), 3)} %`]],
          pairOK ? '' : 'The spacing is not small compared with the length: the formula is rough here.'),
        card('Over a ground plane', [['Wire over the plane', TK.si(Lo, 'H'), !planeOK], ['Per length', planeOK ? `${TK.num(E.LoverPlane(hp, d) * 1e9 / 100, 3)} nH/cm` : '—'], ['Plane return path ≈ 5·h/w', TK.si(Lpl, 'H')], [`Reactance at ${TK.si(f, 'Hz')}`, TK.si(om * Lo, 'Ω')]],
          'The return current flows in the plane right under the conductor.'),
        card('Capacitance (App. D.5.1)', [['Two wires, d and D apart', TK.si(E.Ctwin(d, Math.max(D, d * 1.001), v.er) * l, 'F')], ['Track over the plane (plates, no fringing)', TK.si(E.Cplates(w * l, hp, v.er), 'F')], ['Coax, inner d, screen', TK.si(E.Ccoax(d / 2, Math.max(v.dc * mm, d * 1.01) / 2, v.er) * l, 'F')], ['Sphere, alone in space', TK.si(E.Csphere(v.rs * mm), 'F')]],
          `Over the conductor length, with εr = ${TK.num(v.er, 3)}. ε₀ = 0.0885 pF/cm; a sphere of radius r cm has about 1.1·r pF.`),
        card('Microstrip and stripline', [['Microstrip Z₀', TK.si(ms.Z0, 'Ω'), wh > 2 || wh < 0.1], ['Microstrip delay', ps(ms.tpd)], ['Stripline Z₀', isFinite(sl.Z0) ? TK.si(sl.Z0, 'Ω') : '—', !isFinite(sl.Z0)], ['Stripline delay', ps(sl.tpd)], ['Loaded microstrip Z₀ · delay', `${TK.si(msL.Z0, 'Ω')} · ${ps(msL.tpd)}`], ['Loaded stripline Z₀ · delay', `${TK.si(slL.Z0, 'Ω')} · ${ps(slL.tpd)}`]],
          `w/h = ${TK.num(wh, 3)}. ${wh > 2 || wh < 0.1 ? 'Outside 0.1–2: the microstrip formula is inaccurate here.' : 'Within the usual range of the formula.'} Line capacitance C₀ = ${TK.num(ms.tpd / ms.Z0 * 1e12 / 100, 3)} pF/cm (microstrip).`),
      ].join(''), true);
      const ff = TK.logspace(1e3, 1e9, 200), Z = (R, L) => ff.map((x) => Math.hypot(R, 2 * Math.PI * x * L));
      TK.plot(el.querySelector('#pc-z'), {
        xlog: true, ylog: true, xlabel: 'Frequency [Hz]', ylabel: 'Impedance of the connection [Ω]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), yfmt: (x) => TK.si(x, 'Ω'),
        series: [{ x: ff, y: Z(Rt, Lt), name: 'Track, return far away' }, { x: ff, y: Z(2 * Rw, Lp), name: 'Go-and-return pair', color: 'var(--s2)' }, { x: ff, y: Z(Rw, Lo), name: 'Wire over a ground plane', color: 'var(--s3)' }],
        vlines: [{ x: f, label: TK.si(f, 'Hz') }],
      });
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Track inductance', value: TK.si(Lt, 'H'), big: true, sub: `${TK.num(v.l, 3)} mm long, ${TK.si(om * Lt, 'Ω')} at ${TK.si(f, 'Hz')}` },
        { label: 'Over a ground plane', value: TK.si(Lo, 'H'), warn: !planeOK, sub: planeOK ? `${TK.num(100 * (1 - Lo / Lt), 3)} % less than the track alone` : 'the wire would touch the plane: the height must be more than d/2' },
        { label: 'Microstrip Z₀', value: TK.si(ms.Z0, 'Ω'), warn: wh > 2 || wh < 0.1, sub: `delay ${ps(ms.tpd)}` },
        { label: 'Stripline Z₀', value: TK.si(sl.Z0, 'Ω'), sub: `delay ${ps(sl.tpd)}` },
      ]);
    },
  });
}
