/* Module: spectrum of a measured or pasted waveform, one period of a repetitive signal (App. D.7) */
{
  const E = TK.emc, KEY = 'waveform:data';
  /* examples, one period each: [dt, samples] */
  const ring = (t, f, tau) => (t < 0 ? 0 : Math.exp(-t / tau) * Math.sin(2 * Math.PI * f * t));
  const edge = (t, tr) => Math.min(1, Math.max(0, t / tr));
  const EX = {
    clock: () => { const T = 40e-9, N = 1000, dt = T / N, y = []; for (let i = 0; i < N; i++) { const t = i * dt; y.push(3.3 * (edge(t, 2e-9) - edge(t - 20e-9, 2e-9)) + 0.8 * ring(t - 2e-9, 600e6, 3e-9) - 0.5 * ring(t - 22e-9, 600e6, 3e-9)); } return { dt, y }; },
    smps: () => { const T = 10e-6, N = 4000, dt = T / N, y = []; for (let i = 0; i < N; i++) { const t = i * dt; y.push(48 * (edge(t, 20e-9) - edge(t - 3e-6, 20e-9)) + 12 * ring(t - 3.02e-6, 40e6, 30e-9) - 6 * ring(t - 20e-9, 40e6, 30e-9)); } return { dt, y }; },
    trap: () => { const T = 100e-9, N = 1000, dt = T / N, y = []; for (let i = 0; i < N; i++) { const t = i * dt; y.push(5 * (edge(t, 5e-9) - edge(t - 50e-9, 5e-9))); } return { dt, y }; },
  };
  const data = (v) => {
    if (v.src !== 'paste') return { ...EX[v.src](), from: 'example' };
    const p = E.parseSamples(TK.store.get(KEY) || '');
    if (!p || p.y.length < 8) return null;
    if (p.t) { const dt = (p.t[p.t.length - 1] - p.t[0]) / (p.t.length - 1); if (dt > 0) return { dt, y: p.y, from: 'time' }; }
    return { dt: v.dt * 1e-9, y: p.y, from: 'dt' };
  };
  TK.register({
    id: 'waveform', short: 'Waveform spectrum', title: 'Spectrum of a measured waveform', area: 'Sources', chapter: 'D.7',
    blurb: 'Paste or load one period of a waveform from an oscilloscope (CSV) and get its harmonic spectrum, compared with the envelope of the trapezoid that fits it: what ringing and overshoot add to the emissions.',
    lede: 'The trapezoid model gives the envelope of an ideal edge. A real waveform rings, overshoots and has a slow tail, and these show up as peaks above the envelope at the ringing frequency.',
    presets: [
      { name: 'Example: 25 MHz clock with ringing at 600 MHz', values: { src: 'clock', unit: 'V', scale: 1, win: 'none', f: 600 } },
      { name: 'Example: switch node of a 100 kHz converter, 48 V', values: { src: 'smps', unit: 'V', scale: 1, win: 'none', f: 40 } },
      { name: 'Example: ideal trapezoid, 10 MHz, 5 ns edges', values: { src: 'trap', unit: 'V', scale: 1, win: 'none', f: 30 } },
      { name: 'Your own samples, from a probe 10:1', values: { src: 'paste', unit: 'V', scale: 10, win: 'none' } },
    ],
    inputs: [
      { id: 'src', label: 'Waveform', type: 'select', value: 'clock', options: [['paste', 'Pasted or loaded samples'], ['clock', 'Example: clock with ringing'], ['smps', 'Example: converter switch node'], ['trap', 'Example: ideal trapezoid']], group: 'Data' },
      { id: 'dt', label: 'Sample spacing, if there is only one column', unit: 'ns', value: 1, min: 0.001, max: 1e6, log: true },
      { id: 'unit', label: 'The samples are', type: 'select', value: 'V', options: [['V', 'Voltage [V]'], ['A', 'Current [A]']] },
      { id: 'scale', label: 'Multiply by (probe ratio, shunt 1/R)', unit: '×', value: 1, min: 0.001, max: 1000, log: true },
      { id: 'win', label: 'The record is', type: 'select', value: 'none', options: [['none', 'Exactly one period (no window)'], ['hann', 'Not exactly one period (Hann window)']], group: 'Spectrum' },
      { id: 'f', label: 'Frequency to read', unit: 'MHz', value: 600, min: 0.001, max: 10000, log: true },
    ],
    layout: `<div class="wf-data card"><label for="wf-txt"><b>Samples</b>: one value per line (sample spacing above), or two columns, time in seconds and value, separated by a comma, space, tab or semicolon. Lines that are not numbers, such as headers, are skipped.</label>
      <textarea id="wf-txt" spellcheck="false" placeholder="0, 0&#10;1e-9, 0.12&#10;2e-9, 0.85&#10;…"></textarea>
      <div class="row"><button class="btn ghost" type="button" data-wf-file>Load a CSV file</button><span class="mt" id="wf-msg"></span></div></div>
      <div class="grid2"><div class="fig" id="wf-t"></div><div class="fig" id="wf-s"></div></div>`,
    explain: `<div><h2>From samples to harmonics</h2>
      <p>If the record is one period T of a repetitive waveform, the discrete Fourier transform of its N samples gives the Fourier series of App. D.7 directly: harmonic n lies at n/T, and its peak amplitude is</p>
      <div class="eq"><div data-tex="c_n=\\frac{2}{N}\\left|\\sum_{k=0}^{N-1}y_k\\,e^{-j2\\pi nk/N}\\right|"></div></div>
      <p>The samples are resampled to a power of two and transformed with an FFT. The highest frequency is half the sample rate; for an edge of rise time t<sub>r</sub>, sample at least every t<sub>r</sub>/5 to see the spectrum to 1/πt<sub>r</sub> and beyond.</p>
      <h3>The fitted trapezoid</h3>
      <p>From the samples, the page measures the peak-to-peak amplitude, the 10–90 % rise and fall times and the width at half amplitude, and draws the envelope of the trapezoid with those values (§12.1.1): flat to 1/(πτ), −20 dB/decade to 1/(πt<sub>r</sub>), then −40 dB/decade. Where the real harmonics rise above it, something in the waveform that the trapezoid does not have, usually ringing, is making the emissions.</p>
      <h3>One period or not</h3>
      <p>If the record is not exactly one period, the jump between its end and its start adds a false edge, and the harmonics smear. A Hann window tapers both ends to zero and hides the jump, at the cost of wider peaks; the amplitudes are corrected for the window's loss.</p></div>
      <div><h3>Design hints</h3><ul><li>Measure with a short ground spring on the probe, not the long ground lead: the lead's inductance rings with the probe's capacitance at a few hundred MHz and adds a peak that is not in the circuit.</li><li>Ringing at a switch node shows as a peak at the ringing frequency, well above the trapezoid's envelope. A snubber or a gate resistor that damps it lowers the emissions there more than a slower edge would.</li><li>For a current, measure across a known shunt or with a current probe, and enter its transfer factor as the multiplier.</li></ul>
      <p class="note">The levels are the amplitudes of the harmonics of the waveform itself, in dBµV (or dBµA). What appears at a LISN or an antenna depends on the coupling path; use the emissions estimate or the LISN model for that. A receiver with a 9 or 120 kHz bandwidth adds harmonics that fall in its bandwidth.</p>
      <p class="ref-tag">Book: App. D.7 (Fourier series), 12.1.1 (the trapezoid spectrum, Fig. 12.1).</p></div>`,
    init(el) {
      const ta = el.querySelector('#wf-txt');
      if (!ta) return;
      ta.value = TK.store.get(KEY) || '';
      const changed = () => { TK.store.set(KEY, ta.value); const s = el.querySelector('[data-k="src"]'); if (s && s.value !== 'paste') { s.value = 'paste'; s.dispatchEvent(new Event('input', { bubbles: true })); } else el.dispatchEvent(new Event('wf-data')); };
      let tmo = 0; ta.addEventListener('input', () => { clearTimeout(tmo); tmo = setTimeout(changed, 250); });
      const btn = el.querySelector('[data-wf-file]');
      if (btn) btn.addEventListener('click', () => {
        const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.csv,.txt,text/csv,text/plain';
        inp.addEventListener('change', () => { const f = inp.files && inp.files[0]; if (!f) return; f.text().then((txt) => { ta.value = txt; changed(); }); });
        inp.click();
      });
      el.addEventListener('wf-data', () => { if (el._wfUpdate) el._wfUpdate(); });
    },
    update(v, el) {
      el._wfUpdate = () => TK.byId.waveform.update(TK.moduleValues('waveform'), el);
      const d = data(v), t = TK.t, msg = el.querySelector('#wf-msg'), ta = el.querySelector('#wf-txt');
      if (ta && ta.classList) ta.classList.toggle('dim', v.src !== 'paste');
      const uA = v.unit === 'A', u = uA ? 'A' : 'V', dbu = uA ? 'dBµA' : 'dBµV';
      if (!d) {
        if (msg) msg.textContent = t('Paste at least 8 samples, or choose an example.');
        TK.plot(el.querySelector('#wf-t'), { xlabel: 'Time [s]', ylabel: `Value [${u}]`, series: [{ x: [0, 1], y: [0, 0], name: 'No data' }] });
        TK.plot(el.querySelector('#wf-s'), { xlog: true, xlabel: 'Frequency [Hz]', ylabel: `Harmonic amplitude [${dbu}]`, series: [{ x: [1e6, 1e9], y: [0, 0], name: 'No data' }] });
        TK.readouts(el.querySelector('.readouts'), [{ label: 'Samples', value: '0', big: true, sub: 'paste or load a waveform' }]);
        return;
      }
      const y = d.y.map((q) => q * v.scale), dt = d.dt, N = y.length, T = N * dt;
      if (msg) msg.textContent = d.from === 'example' ? t('Showing an example; type or paste into the box to use your own.') : TK.td(`${N} samples read`);
      const h = E.harmonics(y, dt, v.win), fit = E.fitTrapezoid(y, dt);
      const tt = y.map((q, i) => i * dt);
      TK.plot(el.querySelector('#wf-t'), { xlabel: 'Time [s]', ylabel: `Value [${u}]`, xname: 't', xfmt: (q) => TK.si(q, 's'), yfmt: (q) => TK.si(q, u), series: [{ x: tt, y, name: uA ? 'Current' : 'Voltage', width: 1.8 }], hlines: [{ y: fit.lo + fit.A / 2, label: '50 %' }] });
      const fmax = 1 / (2 * dt), sx = [], sy = [];
      const floor = Math.max(...h.a) * 1e-6;
      h.f.forEach((f, i) => { sx.push(f, f, NaN); sy.push(-400, E.dBuV(Math.max(h.a[i], floor)), NaN); });
      const trap = E.trapezoid(1 / T, Math.min(0.99, Math.max(0.01, fit.duty || 0.5)), fit.tr || dt, fit.tf || dt, fit.A);
      const ff = TK.logspace(1 / T, fmax, 300);
      const top = E.dBuV(Math.max(...h.a)) + 10;
      TK.plot(el.querySelector('#wf-s'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: `Harmonic amplitude [${dbu}]`, xname: 'f', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} ${dbu}`, legend: true, xr: [1 / T, fmax], yr: [top - 120, top],
        series: [{ x: sx, y: sy, name: 'Harmonics', width: 1.4 }, { x: ff, y: ff.map((q) => E.dBuV(E.envelope(trap, q))), name: 'Envelope of the fitted trapezoid', color: 'var(--s2)', dash: '6 3', width: 1.6, noTip: true }],
        vlines: [{ x: v.f * 1e6, label: TK.si(v.f * 1e6, 'Hz') }],
      });
      // largest excess over the envelope
      let ex = -Infinity, fx = 0;
      h.f.forEach((f, i) => { if (f > 3 / T) { const e = E.dBuV(h.a[i]) - E.dBuV(E.envelope(trap, f)); if (e > ex) { ex = e; fx = f; } } });
      const k = Math.max(0, Math.min(h.f.length - 1, Math.round(v.f * 1e6 * T) - 1));
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Harmonic nearest the frequency to read', value: `${TK.num(E.dBuV(h.a[k]), 3)} ${dbu}`, big: true, sub: `harmonic ${k + 1} at ${TK.si(h.f[k], 'Hz')}: ${TK.si(h.a[k], u)}` },
        { label: 'Fundamental', value: TK.si(1 / T, 'Hz'), sub: `period ${TK.si(T, 's')}, ${N} samples every ${TK.si(dt, 's')}; up to ${TK.si(fmax, 'Hz')}` },
        { label: 'Fitted trapezoid', value: TK.si(fit.A, u), sub: `top to base (peak to peak ${TK.si(fit.pp, u)}); rise ${TK.si(fit.tr, 's')}, fall ${TK.si(fit.tf, 's')}, duty ${TK.num(100 * fit.duty, 3)} %` },
        { label: 'Most above the envelope', value: isFinite(ex) ? `${TK.num(ex, 3)} dB` : '—', warn: ex > 6, sub: isFinite(ex) ? `at ${TK.si(fx, 'Hz')}${ex > 6 ? ': ringing or overshoot' : ''}` : '' },
        { label: 'Sampling', value: dt * 5 <= (fit.tr || Infinity) ? 'OK' : 'too coarse', warn: dt * 5 > (fit.tr || Infinity), sub: `${TK.num((fit.tr || 0) / dt, 3)} samples on the rising edge; 5 or more are needed` },
      ]);
    },
  });
}
