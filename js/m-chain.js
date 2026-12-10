/* Module: radiated measurement chain: receiver reading to field strength, system noise floor (§6.1.3, §6.2, App. D.2) */
{
  const E = TK.emc;
  const RBW = [['9e3', '9 kHz (150 kHz–30 MHz)'], ['120e3', '120 kHz (30 MHz–1 GHz)'], ['1e6', '1 MHz (above 1 GHz)']];
  // level diagram: one column per stage, the signal as a bar, the noise floor and the limit as lines
  const levels = (st) => {
    const W = 460, H = 280, l = 54, r = 14, t = 16, b = 64, iw = W - l - r, ih = H - t - b;
    const all = st.flatMap((s) => [s.sig, s.noise, s.lim].filter((x) => x != null && isFinite(x)));
    const lo = Math.floor((Math.min(...all) - 6) / 10) * 10, hi = Math.ceil((Math.max(...all) + 6) / 10) * 10;
    const y = (q) => t + ih * (1 - (q - lo) / (hi - lo)), cw = iw / st.length;
    let o = '';
    for (let q = lo; q <= hi; q += 10) o += `<line x1="${l}" x2="${W - r}" y1="${y(q)}" y2="${y(q)}" style="stroke:var(--line)"/><text x="${l - 6}" y="${y(q) + 4}" text-anchor="end" class="mt">${q}</text>`;
    const path = (k) => st.map((s, i) => `${i ? 'L' : 'M'}${l + cw * i + cw * 0.15} ${y(s[k])} H${l + cw * (i + 1) - cw * 0.15}`).join(' ');
    st.forEach((s, i) => {
      const x = l + cw * i + cw * 0.25, w = cw * 0.5;
      o += `<rect x="${x}" y="${y(s.sig)}" width="${w}" height="${Math.max(0, y(lo) - y(s.sig))}" style="fill:var(--s1);fill-opacity:.55"/>`;
      o += `<text x="${x + w / 2}" y="${y(s.sig) - 6}" text-anchor="middle">${TK.num(s.sig, 3)}</text>`;
      o += `<text x="${l + cw * (i + 0.5)}" y="${H - b + 18}" text-anchor="middle" class="mt">${TK.esc(TK.t(s.name))}</text><text x="${l + cw * (i + 0.5)}" y="${H - b + 34}" text-anchor="middle" class="mt">${TK.esc(s.unit)}</text>`;
      if (s.step) o += `<text x="${l + cw * i}" y="${H - b + 52}" text-anchor="middle" style="fill:var(--acc)">${TK.esc(s.step)}</text>`;
    });
    o += `<path d="${path('noise')}" style="fill:none;stroke:var(--s3);stroke-width:2.4"/>`;
    o += `<path d="${path('lim')}" style="fill:none;stroke:var(--warn);stroke-width:2;stroke-dasharray:6 4"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${TK.esc(TK.t('Level diagram of the measurement chain: signal, noise floor and limit at each stage'))}">${o}</svg>`;
  };
  TK.register({
    id: 'chain', short: 'Measurement', title: 'Measurement chain', area: 'Test', chapter: '6.1.3, 6.2, D.2',
    blurb: 'From the receiver reading to the field strength with the antenna factor, cable loss and preamplifier; the margin to the limit, and whether the system noise floor is low enough to measure it.',
    lede: 'A field-strength result is the receiver reading plus the antenna factor and cable loss, minus any preamplifier gain. The same chain sets the lowest field you can measure: check it is well below the limit before you trust a pass.',
    presets: [
      { name: 'Book Fig. 6.7: analyser alone at 1 GHz, 10 m, Class B', values: { f: 1000, d: '10', lim: 'c32b', V: 10, AF: 25, Lc: 3, G: 0, NFp: 5, NFr: 29.2, rbw: '120e3' } },
      { name: 'Same, with a 25 dB preamplifier (NF 5 dB)', values: { f: 1000, d: '10', lim: 'c32b', V: 35, AF: 25, Lc: 3, G: 25, NFp: 5, NFr: 29.2, rbw: '120e3' } },
      { name: 'BiLog at 100 MHz, 3 m, test receiver', values: { f: 100, d: '3', lim: 'c32b', V: 25, AF: 12, Lc: 1.5, G: 0, NFp: 5, NFr: 12, rbw: '120e3' } },
      { name: 'Horn at 3 GHz, 3 m, preamplifier, 1 MHz bandwidth', values: { f: 3000, d: '3', lim: 'c32b', V: 30, AF: 29, Lc: 6, G: 30, NFp: 3, NFr: 20, rbw: '1e6' } },
    ],
    inputs: [
      { id: 'f', label: 'Frequency', unit: 'MHz', value: 300, min: 30, max: 6000, log: true, group: 'Measurement' },
      { id: 'V', label: 'Receiver reading', unit: 'dBµV', value: 25, min: -20, max: 120 },
      { id: 'lim', label: 'Limit', type: 'select', value: 'c32b', options: E.limitOptions },
      { id: 'd', label: 'Measuring distance', type: 'select', value: '10', options: [['3', '3 m'], ['10', '10 m']] },
      { id: 'AF', label: 'Antenna factor', unit: 'dB/m', value: 18, min: -10, max: 60, group: 'Chain' },
      { id: 'Lc', label: 'Cable loss', unit: 'dB', value: 2, min: 0, max: 30 },
      { id: 'G', label: 'Preamplifier gain (0 = none)', unit: 'dB', value: 0, min: 0, max: 50 },
      { id: 'NFp', label: 'Preamplifier noise figure', unit: 'dB', value: 5, min: 0.5, max: 20 },
      { id: 'NFr', label: 'Receiver or analyser noise figure', unit: 'dB', value: 29.2, min: 3, max: 45 },
      { id: 'rbw', label: 'Resolution bandwidth', type: 'select', value: '120e3', options: RBW },
    ],
    layout: `<div class="grid2"><div class="schem" id="ch-lv"></div><div class="fig" id="ch-f"></div></div>`,
    explain: `<div><h2>From reading to field strength</h2>
      <div class="eq"><div data-tex="E\\ [\\text{dB}\\mu\\text{V/m}]=V\\ [\\text{dB}\\mu\\text{V}]+AF\\ [\\text{dB/m}]+A_{cable}\\ [\\text{dB}]-G_{preamp}\\ [\\text{dB}]"></div></div>
      <p>The antenna factor converts the field at the antenna into the voltage at its terminals (App. D.2.1); each calibrated antenna comes with a table of it against frequency. It is related to the gain by G = 20 log f<sub>MHz</sub> − 29.79 − AF (dBi, 50 Ω).</p>
      <h3>System noise floor</h3>
      <div class="eq"><div data-tex="N=-174\\ \\text{dBm/Hz}+10\\log_{10}B+NF_{sys}+107\\ \\ \\text{dB}\\mu\\text{V},\\qquad F_{sys}=L_c\\left(F_p+\\frac{F_r-1}{G_p}\\right)"></div></div>
      <p>The noise figure of the chain follows Friis: the cable's loss L<sub>c</sub> adds to the noise figure of everything after it, and a preamplifier with enough gain hides the noise of the receiver behind its own, lower noise figure. Referred to the antenna, the noise floor in field strength is N + AF. An analyser alone (about +13 dBµV in 120 kHz) with 25 dB/m and 3 dB of cable sits at 41 dBµV/m at 1 GHz, 4 dB above the Class B limit at 10 m (Fig. 6.7).</p>
      <p>CISPR 16-1-1 asks that the noise affect a compliant measurement by less than 1 dB, so the noise floor should be at least 6 dB below the level you measure, and therefore below the limit.</p></div>
      <div><h3>Practical hints</h3><ul><li>To reach the floor needed at 10 m: measure at 3 m (the limit rises by about 10 dB), add a preamplifier (it gains its gain less its noise figure), or use a test receiver.</li><li>Put the preamplifier at the antenna end of a long cable: the cable loss in front of it adds directly to the noise figure.</li><li>A preamplifier can overload on strong broadband signals; check its compression point, or use a preselector.</li><li>Use the antenna factor and cable loss at each frequency, from their calibration tables; both change with frequency.</li></ul>
      <p class="note">The noise figures are those of a 50 Ω system at room temperature. The detector (quasi-peak, average) and its weighting do not change the noise floor much for continuous noise, but they matter for impulsive signals.</p>
      <p class="ref-tag">Book: 6.1.3 (sensitivity and noise floor), 6.2 (antennas, Figs. 6.5–6.7), App. D.2.1–D.2.2 (antenna factor and gain). Limits as in the emission-limits module.</p></div>`,
    update(v, el) {
      const f = v.f * 1e6, d = +v.d, rbw = +v.rbw, pre = v.G > 0;
      const Elim = E.radLimit(v.lim, f, d), Em = v.V + v.AF + v.Lc - v.G;
      const stages = [{ nf: v.Lc, g: -v.Lc }, ...(pre ? [{ nf: v.NFp, g: v.G }] : []), { nf: v.NFr, g: 0 }];
      const NF = E.cascadeNF(stages), Nant = E.noiseFloor(rbw, NF), Nfield = Nant + v.AF, Nrx = E.noiseFloor(rbw, v.NFr);
      const lim = Elim == null ? NaN : Elim;
      const st = [
        { name: 'Field at the antenna', unit: 'dBµV/m', sig: Em, noise: Nfield, lim },
        { name: 'Antenna output', unit: 'dBµV', sig: Em - v.AF, noise: Nant, lim: lim - v.AF, step: `−${TK.num(v.AF, 3)}` },
        { name: 'After the cable', unit: 'dBµV', sig: Em - v.AF - v.Lc, noise: Nant - v.Lc, lim: lim - v.AF - v.Lc, step: `−${TK.num(v.Lc, 3)}` },
      ];
      if (pre) st.push({ name: 'After the preamplifier', unit: 'dBµV', sig: v.V, noise: Nant - v.Lc + v.G, lim: lim - v.AF - v.Lc + v.G, step: `+${TK.num(v.G, 3)}` });
      el.querySelector('#ch-lv').innerHTML = levels(st) + `<p class="note" style="margin:6px 0 0">${TK.esc(TK.t('Bars: your signal; green line: the noise floor of the chain referred to each point; dashed: the limit.'))}</p>`;
      // noise floor and limit against frequency, for the chain as entered (antenna factor and loss held constant)
      const ff = TK.logspace(30e6, 6e9, 300), lc = E.radCurve(v.lim, d, 30e6, 6e9);
      TK.plot(el.querySelector('#ch-f'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Field strength [dBµV/m]', xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dBµV/m`, legend: true,
        series: [{ x: lc.x, y: lc.y, name: TK.td(`${E.LIMITS[v.lim].short} at ${d} m`), color: 'var(--warn)', width: 2.2 }, { x: ff, y: ff.map(() => Nfield), name: 'System noise floor (this AF and loss)', color: 'var(--s3)', dash: '5 3' }, { x: ff, y: ff.map(() => Nfield + 6), name: 'Lowest level measurable within 1 dB', color: 'var(--s4)', dash: '2 3', width: 1.3 }],
        yr: [Math.floor(Math.min(Nfield, ...lc.y, Em) / 10) * 10 - 5, Math.ceil(Math.max(Nfield + 6, ...lc.y, Em) / 10) * 10 + 5],
        points: [{ x: f, y: Em }], vlines: [{ x: f, label: TK.si(f, 'Hz') }],
      });
      const margin = lim - Em, sens = lim - Nfield, ok = sens >= 6;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Field strength', value: `${TK.num(Em, 3)} dBµV/m`, big: true, sub: `${TK.num(v.V, 3)} + ${TK.num(v.AF, 3)} + ${TK.num(v.Lc, 3)} − ${TK.num(v.G, 3)} dB` },
        { label: 'Margin to the limit', value: isFinite(margin) ? `${TK.num(margin, 3)} dB` : '—', warn: margin < 0, ok: margin >= 0, sub: isFinite(lim) ? `limit ${TK.num(lim, 3)} dBµV/m at ${d} m (${E.radDetector(v.lim, f)})` : 'no radiated limit at this frequency' },
        { label: 'System noise floor', wide: true, value: `${TK.num(Nfield, 3)} dBµV/m`, warn: !ok, ok, sub: `${TK.num(sens, 3)} dB below the limit; at least 6 dB needed (CISPR 16-1-1)` },
        { label: 'Noise figure of the chain', value: `${TK.num(NF, 3)} dB`, sub: `the receiver alone: ${TK.num(Nrx, 3)} dBµV in ${TK.si(rbw, 'Hz')}` },
        { label: 'Reading at the limit', value: `${TK.num(lim - v.AF - v.Lc + v.G, 3)} dBµV`, sub: 'what the receiver shows for a field exactly at the limit' },
        { label: 'Antenna gain', value: `${TK.num(20 * Math.log10(v.f) - 29.79 - v.AF, 3)} dBi`, sub: 'from the antenna factor (App. D.2.2)' },
      ]);
    },
  });
}
