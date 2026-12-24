/* Module: clock and switching spectrum (§12.1.1, App. D.7, eq. 12.2) */
{
  const E = TK.emc;
  TK.register({
    id: 'spectrum', short: 'Spectrum', title: 'Clock and switching spectrum', area: 'Sources', chapter: '12.1.1, D.7',
    blurb: 'Exact harmonics of a trapezoidal clock or switching wave with any duty cycle and unequal edges, the 20/40 dB-per-decade envelope, and the effect of a slower edge.',
    lede: 'Every clock and switching edge is a comb of harmonics. Their level at the frequencies where cables and slots radiate is set by the edge time, not by the clock frequency.',
    presets: [
      { name: 'Book Fig. 12.1: 15 MHz clock, 1 ns against 7 ns', values: { f0: 15, duty: 50, tr: 1, tf: 1, amp: 1, unit: 'V', cmp: 'on', tr2: 7, fmax: '1e9', fi: 400 } },
      { name: 'Table 12.1 working: 74ALS at 30 MHz, 50 mA', values: { f0: 30, duty: 50, tr: 3.5, tf: 3.5, amp: 50, unit: 'mA', cmp: 'off', fmax: '1e9', fi: 150 } },
      { name: 'Table 12.2 working: 74HC at 10 MHz, 20 mA', values: { f0: 10, duty: 50, tr: 6, tf: 6, amp: 20, unit: 'mA', cmp: 'off', fmax: '1e9', fi: 90 } },
      { name: 'Duty cycle 33 %: no third harmonic', values: { f0: 10, duty: 100 / 3, tr: 2, tf: 2, amp: 1, unit: 'V', cmp: 'off', fmax: '1e9', fi: 30 } },
      { name: 'Unequal edges: even harmonics appear', values: { f0: 20, duty: 50, tr: 1.5, tf: 4, amp: 1, unit: 'V', cmp: 'off', fmax: '1e9', fi: 40 } },
      { name: 'Switching power supply: 200 kHz, 20 ns, 1 A', values: { f0: 0.2, duty: 30, tr: 20, tf: 20, amp: 1000, unit: 'mA', cmp: 'on', tr2: 60, fmax: '1e8', fi: 30 } },
    ],
    inputs: [
      { id: 'f0', label: 'Fundamental frequency', unit: 'MHz', value: 25, min: 0.01, max: 1000, log: true, group: 'Waveform' },
      { id: 'duty', label: 'Duty cycle (at half amplitude)', unit: '%', value: 50, min: 1, max: 99 },
      { id: 'tr', label: 'Rise time', unit: 'ns', value: 2, min: 0.05, max: 1000, log: true },
      { id: 'tf', label: 'Fall time', unit: 'ns', value: 2, min: 0.05, max: 1000, log: true },
      { id: 'amp', label: 'Peak-to-peak amplitude', unit: '', value: 30, min: 0.001, max: 1e5, log: true },
      { id: 'unit', label: 'Amplitude unit', type: 'select', value: 'mA', options: [['mA', 'mA (current)'], ['V', 'V (voltage)']] },
      { id: 'fmax', label: 'Plot up to', type: 'select', value: '1e9', options: [['1e8', '100 MHz'], ['1e9', '1 GHz'], ['3e9', '3 GHz'], ['1e10', '10 GHz']] },
      { id: 'cmp', label: 'Compare with another edge time', type: 'select', value: 'on', options: [['on', 'Yes'], ['off', 'No']], group: 'Comparison' },
      { id: 'tr2', label: 'Edge time to compare (both edges)', unit: 'ns', value: 6, min: 0.05, max: 1000, log: true },
      { id: 'fi', label: 'Frequency of interest', unit: 'MHz', value: 275, min: 0.01, max: 10000, log: true },
      { id: 'er', label: 'PCB relative permittivity', unit: '', value: 4.2, min: 1, max: 12, group: 'Transmission line check' },
      { id: 'layer', label: 'Track', type: 'select', value: 'ms', options: [['ms', 'Surface microstrip'], ['sl', 'Embedded stripline']] },
    ],
    layout: `<div class="card"><h3>From pulse to harmonics</h3><div id="sp-an"></div><p class="an-cap">Each harmonic adds one sine wave. A few of them already give the pulse its shape; the high ones only sharpen the edges. That is why a slower edge removes high harmonics and leaves the signal usable.</p></div><div class="fig tall" id="sp-f"></div><div class="fig short" id="sp-t"></div>`,
    explain: `<div><h2>From edges to harmonics</h2>
      <p>A periodic wave is a sum of sine waves at whole multiples of its fundamental frequency. For a trapezoid with equal rise and fall times t<sub>r</sub>, pulse width τ = d·T at half amplitude and peak-to-peak amplitude I, the n-th harmonic has the amplitude</p>
      <div class="eq"><div data-tex="I_n=2I\\,d\\,\\left|\\frac{\\sin(n\\pi d)}{n\\pi d}\\right|\\left|\\frac{\\sin(n\\pi t_r/T)}{n\\pi t_r/T}\\right|"></div></div>
      <p>The envelope is flat up to 1/(πτ), falls at 20 dB per decade up to 1/(πt<sub>r</sub>) and at 40 dB per decade beyond. The edge time therefore decides how much is left at hundreds of MHz.</p>
      <p>This calculator does not use the formula above but the exact Fourier coefficients of the piecewise-linear wave, so unequal edges and any duty cycle are handled. With equal edges it gives exactly the formula above. Its second derivative is a row of impulses at the corners t<sub>k</sub>, with weights equal to the change of slope Δs<sub>k</sub>:</p>
      <div class="eq"><div data-tex="c_n=-\\frac{1}{T\\,\\omega_n^2}\\sum_k \\Delta s_k\\,e^{-j\\omega_n t_k},\\qquad \\omega_n=\\frac{2\\pi n}{T},\\qquad I_n=2|c_n|"></div></div>
      <h3>Transmission lines</h3><p>A track needs to be designed as a transmission line (matched impedance, termination) when the reflection returns after the edge is complete:</p>
      <div class="eq"><div data-tex="2\\,t_{pd}\\,\\ell > t_r\\quad\\Rightarrow\\quad \\ell_{crit}=\\frac{t_r}{2\\,t_{pd}}"></div></div></div>
      <div><div class="schem"><svg viewBox="0 0 420 180" role="img" aria-label="Harmonic envelope of a trapezoid: flat, then minus 20 dB per decade, then minus 40 dB per decade"><line x1="40" y1="150" x2="400" y2="150" class="s-ink"/><line x1="40" y1="20" x2="40" y2="150" class="s-ink"/><path d="M40 40 H130 L250 80 L380 150" class="s-acc"/><line x1="130" y1="35" x2="130" y2="150" class="s-ink" stroke-dasharray="3 4"/><line x1="250" y1="75" x2="250" y2="150" class="s-ink" stroke-dasharray="3 4"/><text x="112" y="168">1/πτ</text><text x="234" y="168">1/πt<tspan baseline-shift="sub" font-size="10">r</tspan></text><text x="160" y="52" class="mt">−20 dB/decade</text><text x="292" y="100" class="mt">−40 dB/decade</text><text x="48" y="32" class="mt">2·I·d</text><text x="340" y="172" class="mt">log f</text></svg></div>
      <h3>Design hints</h3><ul><li>Use the slowest logic family and edge rate that meets the timing. Between 1 ns and 7 ns edges, the envelope of a 15 MHz clock drops by about 17 dB at 400 MHz (the book: &ldquo;approaching 20 dB&rdquo;).</li><li>A duty cycle away from 50 % and unequal rise and fall times add even harmonics. A duty cycle of exactly 1/3 removes every third harmonic.</li><li>A series resistor of 22–47 Ω or a ferrite at the driver slows the edge on the line without loading the driver.</li><li>Spread-spectrum clocking lowers the level in a 120 kHz measuring bandwidth, but not the total energy.</li></ul>
      <p class="ref-tag">Book: 12.1.1 (the Fourier spectrum, logic families), App. D.7 (Fourier series), 12.1.2.4 (ringing on transmission lines, eq. 12.2, Table 12.3), App. D.5.3 (propagation delay).</p></div>`,
    update(v, el) {
      const fmax = +v.fmax, uA = v.unit === 'mA', base = uA ? v.amp * 1e-3 : v.amp, dbu = uA ? 'dBµA' : 'dBµV';
      const w = E.trapezoid(v.f0 * 1e6, v.duty / 100, v.tr * 1e-9, v.tf * 1e-9, base);
      const w2 = E.trapezoid(v.f0 * 1e6, v.duty / 100, v.tr2 * 1e-9, v.tr2 * 1e-9, base);
      const cmp = v.cmp === 'on';
      const floor = (x) => Math.max(x, 1e-30);
      const stems = (wv) => { const x = [], y = []; if (wv.fits) for (const h of E.spectrum(wv, fmax)) { x.push(h.f, h.f, NaN); y.push(-400, E.dBuV(floor(h.a)), NaN); } return { x, y }; };
      const s1 = stems(w), s2 = cmp ? stems(w2) : null;
      const ff = TK.logspace(Math.min(v.f0 * 1e6, fmax / 10), fmax, 300);
      const env = (wv) => ff.map((f) => E.dBuV(E.envelope(wv, f)));
      const top = E.dBuV(2 * base * Math.max(0.5, v.duty / 100)) + 6;
      const series = [];
      if (cmp) series.push({ x: s2.x, y: s2.y, name: `Harmonics, edges ${TK.num(v.tr2, 3)} ns`, color: 'var(--s2)', width: 1.4 });
      series.push({ x: s1.x, y: s1.y, name: `Harmonics, edges ${TK.num(v.tr, 3)}/${TK.num(v.tf, 3)} ns`, color: 'var(--s1)', width: 1.8 });
      series.push({ x: ff, y: env(w), name: 'Envelope', color: 'var(--s1)', dash: '6 3', width: 1.4, noTip: true });
      if (cmp) series.push({ x: ff, y: env(w2), name: 'Envelope, comparison', color: 'var(--s2)', dash: '6 3', width: 1.4, noTip: true });
      const cr = E.corners(w);
      TK.plot(el.querySelector('#sp-f'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: `Harmonic amplitude [${dbu}]`, xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), xr: [Math.min(v.f0 * 1e6, fmax / 10), fmax], yr: [top - 100, top],
        series, vlines: [{ x: cr.f1, label: '1/πτ' }, { x: cr.f2, label: '1/πtr' }].filter((x) => x.x < fmax),
      });
      // time domain, two periods
      const shape = (wv, t) => { t = ((t % wv.T) + wv.T) % wv.T; if (t < wv.tr) return (t / wv.tr) * base; if (t < wv.tr + wv.th) return base; if (t < wv.tr + wv.th + wv.tf) return base * (1 - (t - wv.tr - wv.th) / wv.tf); return 0; };
      const tt = Array.from({ length: 801 }, (_, i) => (i / 800) * 2 * w.T);
      const ts = [{ x: tt.map((t) => t), y: tt.map((t) => shape(w, t) * (uA ? 1e3 : 1)), name: 'Waveform' }];
      if (cmp && w2.fits) ts.push({ x: tt, y: tt.map((t) => shape(w2, t) * (uA ? 1e3 : 1)), name: 'Comparison', color: 'var(--s2)', dash: '5 3' });
      TK.plot(el.querySelector('#sp-t'), { xlabel: 'Time [s]', ylabel: uA ? 'Current [mA]' : 'Voltage [V]', xname: 't', xfmt: (x) => TK.si(x, 's'), series: ts });
      // readouts
      const n = Math.max(1, Math.round((v.fi * 1e6) / (v.f0 * 1e6))), fn = n * v.f0 * 1e6;
      const a1 = w.fits ? E.harmonic(w, 1) : NaN, an = w.fits ? E.harmonic(w, n) : NaN, an2 = cmp && w2.fits ? E.harmonic(w2, n) : NaN;
      const line = v.layer === 'ms' ? E.microstrip(1, 1, 0, v.er) : E.stripline(1, 1, 0, v.er), lc = E.criticalLength(Math.min(v.tr, v.tf) * 1e-9, line.tpd);
      const amp = (x) => (uA ? TK.si(x, 'A') : TK.si(x, 'V'));
      const zero = w.fits && an < 1e-6 * a1, zero2 = !(an2 >= 1e-6 * a1);
      const why = n % 2 === 0 ? 'zero: even harmonics vanish at 50 % duty with equal edges' : 'zero: a null of the duty cycle';
      TK.scene.spectrum(el.querySelector('#sp-an'), w);
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Fundamental', value: w.fits ? amp(a1) : '—', big: true, sub: w.fits ? `${TK.num(E.dBuV(a1), 3)} ${dbu} at ${TK.si(v.f0 * 1e6, 'Hz')}` : 'The edges do not fit in the period: shorten them or change the duty cycle', warn: !w.fits },
        { label: 'Envelope corners', value: `${TK.si(cr.f1, 'Hz')} · ${TK.si(cr.f2, 'Hz')}`, sub: '1/πτ · 1/πtr (faster edge)' },
        { label: `Harmonic ${n} at ${TK.si(fn, 'Hz')}`, value: !w.fits ? '—' : zero ? '0' : `${TK.num(E.dBuV(an), 3)} ${dbu}`, sub: zero ? why : w.fits ? amp(an) : '' },
        { label: 'Comparison is lower by', value: cmp && w.fits && w2.fits && !zero && !zero2 ? `${TK.num(E.dBuV(an) - E.dBuV(an2), 3)} dB` : '—', sub: cmp ? `at harmonic ${n}, edges of ${TK.num(v.tr2, 3)} ns instead of ${TK.num(v.tr, 3)} ns` : 'switch the comparison on' },
        { label: 'Critical line length', value: TK.si(lc, 'm'), sub: `t_pd = ${TK.num(line.tpd * 1e12 / 100, 3)} ps/cm; longer tracks need a matched line` },
      ]);
    },
  });
}
