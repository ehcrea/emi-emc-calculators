/* Module: receiver bandwidth, detector and scan time (§6.1.3, Table 6.1, eqs. 6.1–6.2) */
{
  const E = TK.emc;
  const RBW = [['200', '200 Hz (band A)'], ['9e3', '9 kHz (band B)'], ['120e3', '120 kHz (bands C and D)'], ['1e6', '1 MHz (above 1 GHz)']];
  TK.register({
    id: 'scan', short: 'Scan time', title: 'Receiver bandwidth, detector and scan time', area: 'Test', chapter: '6.1.3',
    blurb: 'How the noise floor and the reading of narrowband and broadband signals change with the measuring bandwidth, and how long a stepped scan takes with each detector, from the CISPR 16 bandwidths and detector time constants.',
    lede: 'A narrowband signal reads the same in any bandwidth; noise and impulses read higher in a wider one. And a quasi-peak scan, stepping at half the bandwidth and dwelling long enough for the detector, takes close to an hour over the conducted band alone.',
    presets: [
      { name: 'Book: quasi-peak 150 kHz – 30 MHz, 3 time constants (53 min)', values: { f0: 0.15, f1: 30, rbw: '9e3', step: 0.5, det: 'qp', dwell: 480, pos: 1, nf: 10, nb: 40, bb: 40 } },
      { name: 'Peak prescan 30 MHz – 1 GHz, 4 heights × 8 angles × 2 polarisations', values: { f0: 30, f1: 1000, rbw: '120e3', step: 0.5, det: 'pk', dwell: 1, pos: 64, nf: 10, nb: 40, bb: 40 } },
      { name: 'Quasi-peak 30 MHz – 1 GHz, 1 s on unknown signals', values: { f0: 30, f1: 1000, rbw: '120e3', step: 0.5, det: 'qp', dwell: 1000, pos: 1, nf: 10, nb: 40, bb: 40 } },
      { name: 'Average 150 kHz – 30 MHz, 1 ms dwell', values: { f0: 0.15, f1: 30, rbw: '9e3', step: 0.5, det: 'av', dwell: 1, pos: 1, nf: 10, nb: 40, bb: 40 } },
      { name: 'Peak 1 – 6 GHz, 1 MHz bandwidth', values: { f0: 1000, f1: 6000, rbw: '1e6', step: 0.5, det: 'pk', dwell: 1, pos: 16, nf: 20, nb: 40, bb: 40 } },
    ],
    inputs: [
      { id: 'f0', label: 'Start frequency', unit: 'MHz', value: 0.15, min: 0.009, max: 18000, log: true, group: 'Scan' },
      { id: 'f1', label: 'Stop frequency', unit: 'MHz', value: 30, min: 0.01, max: 18000, log: true },
      { id: 'rbw', label: 'Measuring bandwidth (6 dB)', type: 'select', value: '9e3', options: RBW },
      { id: 'step', label: 'Step size, as a fraction of the bandwidth', unit: '×', value: 0.5, min: 0.1, max: 2 },
      { id: 'det', label: 'Detector', type: 'select', value: 'qp', options: [['pk', 'Peak'], ['qp', 'Quasi-peak'], ['av', 'Average']] },
      { id: 'dwell', label: 'Dwell time at each frequency', unit: 'ms', value: 480, min: 0.01, max: 10000, log: true },
      { id: 'pos', label: 'Number of positions (heights × angles × polarisations)', unit: '', value: 1, min: 1, max: 500, log: true },
      { id: 'nf', label: 'Receiver noise figure', unit: 'dB', value: 10, min: 3, max: 40, group: 'Signals' },
      { id: 'nb', label: 'Narrowband signal level', unit: 'dBµV', value: 40, min: -20, max: 120 },
      { id: 'bb', label: 'Broadband signal, reading in the chosen bandwidth', unit: 'dBµV', value: 40, min: -20, max: 120 },
    ],
    layout: `<div class="grid2"><div class="fig" id="sc-b"></div><div class="fig" id="sc-t"></div></div>`,
    explain: `<div><h2>Bandwidth and noise</h2>
      <p>The noise power in a receiver grows with its bandwidth (eq. 6.1); its floor in a 50 Ω input is</p>
      <div class="eq"><div data-tex="\\Delta N=10\\log_{10}\\frac{B_1}{B_2}\\ \\text{dB},\\qquad N=-174+10\\log_{10}B+NF+107\\ \\ \\text{dB}\\mu\\text{V}"></div></div>
      <p>so going from 10 kHz to 120 kHz raises it by 10.8 dB, and from 9 kHz by 11.2 dB. A narrowband signal (a clock harmonic) fits inside the bandwidth and reads the same in any bandwidth. A broadband signal spreads wider than the bandwidth: random noise reads 10 dB higher per decade of bandwidth, and impulses with a repetition rate below the bandwidth 20 dB higher, because the receiver's filter turns each impulse into a pulse whose height grows with the bandwidth.</p>
      <table class="t"><thead><tr><th>Band</th><th>Range</th><th>Bandwidth</th><th>QP charge</th><th>QP discharge</th><th>Overload factor</th></tr></thead><tbody>
      <tr><td>A</td><td>9–150 kHz</td><td>200 Hz</td><td>45 ms</td><td>500 ms</td><td>24 dB</td></tr>
      <tr><td>B</td><td>0.15–30 MHz</td><td>9 kHz</td><td>1 ms</td><td>160 ms</td><td>30 dB</td></tr>
      <tr><td>C, D</td><td>30–1000 MHz</td><td>120 kHz</td><td>1 ms</td><td>550 ms</td><td>43.5 dB</td></tr></tbody></table>
      <p class="note">Table 6.1, CISPR 16-1-1 quasi-peak detector. Above 1 GHz only peak and average detectors are used, with a 1 MHz bandwidth.</p>
      <h3>Scan time</h3>
      <div class="eq"><div data-tex="T=\\frac{\\text{span}}{\\text{step}}\\cdot\\text{dwell}\\qquad(6.2)"></div></div>
      <p>Stepping at about half the bandwidth (0.6 is the optimum for the CISPR filter shape) covers the band without gaps. A quasi-peak detector needs about three discharge time constants to settle, which over 150 kHz – 30 MHz in 4.5 kHz steps gives 53 minutes; for unknown signals the book recommends at least 1 s. An average detector needs only about 1 ms where it matters, above a repetition rate of 1.8 kHz.</p></div>
      <div><h3>Design hints</h3><ul><li>Scan fast with the peak detector, then measure only the frequencies close to the limit with quasi-peak and average: the peak reading is never lower than either.</li><li>On a radiated test the scan time is multiplied by every antenna height, turntable angle and polarisation; a peak prescan makes that practical.</li><li>A narrower bandwidth lowers the noise floor but does not lower a narrowband signal: use it to tell whether a signal is real or noise. The compliance measurement must use the standard's bandwidth.</li><li>Signals that come and go (a burst every few seconds) need a dwell time at least as long as their repetition period, or a slow scan will miss them.</li></ul>
      <p class="note">The broadband readings follow the ideal slopes for random noise and for impulses with a repetition rate well below the bandwidth. Real signals lie in between, and the quasi-peak and average detectors weight impulsive signals by their repetition rate (Fig. 6.3).</p>
      <p class="ref-tag">Book: 6.1.3.1 (bandwidth, eq. 6.1, Table 6.1), 6.1.3.2 (detectors, Fig. 6.3), 6.1.3.4 (measurement time, eq. 6.2). Receiver: CISPR 16-1-1.</p></div>`,
    update(v, el) {
      const B = +v.rbw, f0 = v.f0 * 1e6, f1 = Math.max(v.f1 * 1e6, f0), step = B * v.step;
      const T1 = E.scanTime(f0, f1, step, v.dwell * 1e-3), T = T1 * v.pos, n = Math.ceil((f1 - f0) / step) + 1;
      const bw = TK.logspace(100, 1e7, 200);
      TK.plot(el.querySelector('#sc-b'), {
        xlog: true, xlabel: 'Measuring bandwidth [Hz]', ylabel: 'Reading [dBµV]', xname: 'B', xfmt: (q) => TK.si(q, 'Hz'), yfmt: (q) => `${TK.num(q, 3)} dBµV`, legend: true,
        series: [
          { x: bw, y: bw.map(() => v.nb), name: 'Narrowband signal', width: 2.2 },
          { x: bw, y: bw.map((q) => v.bb + 10 * Math.log10(q / B)), name: 'Random noise (10 dB/decade)', color: 'var(--s2)', width: 2.2 },
          { x: bw, y: bw.map((q) => v.bb + 20 * Math.log10(q / B)), name: 'Impulses (20 dB/decade)', color: 'var(--s3)', width: 2.2 },
          { x: bw, y: bw.map((q) => E.noiseFloor(q, v.nf)), name: 'Receiver noise floor', color: 'var(--mute)', dash: '5 3', width: 1.6 },
        ],
        vlines: [{ x: 9e3, label: '9 kHz' }, { x: 120e3, label: '120 kHz' }], points: [{ x: B, y: E.noiseFloor(B, v.nf) }],
      });
      const dd = TK.logspace(1e-5, 10, 200), fmt = (s) => (s >= 3600 ? TK.td(`${TK.num(s / 3600, 3)} h`) : s >= 60 ? TK.td(`${TK.num(s / 60, 3)} min`) : TK.si(s, 's'));
      TK.plot(el.querySelector('#sc-t'), {
        xlog: true, ylog: true, xlabel: 'Dwell time [s]', ylabel: 'Scan time [s]', xname: 'dwell', xfmt: (q) => TK.si(q, 's'), yfmt: fmt, legend: true,
        series: [{ x: dd, y: dd.map((q) => E.scanTime(f0, f1, step, q) * v.pos), name: 'This span and step', width: 2.4 }],
        hlines: [{ y: 60, label: '1 min' }, { y: 3600, label: '1 h' }], points: [{ x: v.dwell * 1e-3, y: T }],
      });
      const band = E.bandOf(f0), qpd = band[5] ? 3 * band[5] : 0;
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Scan time', value: fmt(T), big: true, warn: T > 3600, sub: v.pos > 1 ? `${fmt(T1)} per position × ${TK.num(v.pos, 3)} positions` : `${n} frequencies × ${TK.si(v.dwell * 1e-3, 's')}` },
        { label: 'Steps', value: TK.num(n, 4), sub: `${TK.si(step, 'Hz')} each over ${TK.si(f1 - f0, 'Hz')}` },
        { label: 'Noise floor', value: `${TK.num(E.noiseFloor(B, v.nf), 3)} dBµV`, sub: `in ${TK.si(B, 'Hz')} with NF ${TK.num(v.nf, 3)} dB; 9 → 120 kHz adds ${TK.num(10 * Math.log10(120e3 / 9e3), 3)} dB (eq. 6.1)` },
        { label: 'CISPR band at the start', value: band[0], sub: band[3] ? `bandwidth ${TK.si(band[3], 'Hz')}${band[5] ? `; quasi-peak discharge ${TK.si(band[5], 's')}, 3 time constants ${TK.si(qpd, 's')}` : '; peak and average only'}` : '' },
        { label: 'Bandwidth', value: +v.rbw === band[3] ? 'as the standard asks' : 'not the standard bandwidth', warn: +v.rbw !== band[3], sub: `this band asks for ${TK.si(band[3], 'Hz')}` },
      ]);
    },
  });
}
