/* Learning layer: topic groups, the main idea of each calculator, "predict, then check" experiments, the worked example,
   the card pictures and the live hero. The tests run every experiment and check the change its answer names. */
{
  const E = TK.emc, TAU = 2 * Math.PI;
  TK.groups = [
    { id: 'src', name: 'Sources and emissions', lead: 'From a clock edge to the field at the test antenna.', ids: ['spectrum', 'waveform', 'emission', 'dcdc', 'fields'] },
    { id: 'pcb', name: 'PCB layout', lead: 'Loops, tracks and capacitors: the cheapest place to solve a problem.', ids: ['budget', 'pcb', 'decouple', 'coupling'] },
    { id: 'filt', name: 'Filters and mains', lead: 'Keep noise off the cables, and stay within the rules of the mains port.', ids: ['filter', 'ferrite', 'mainsfilter', 'mains', 'harmonics'] },
    { id: 'imm', name: 'Shielding and immunity', lead: 'Keep fields in or out, and survive discharges and surges.', ids: ['shield', 'vent', 'fieldline', 'transient', 'suppressor'] },
    { id: 'test', name: 'Limits and measurement', lead: 'What the standards ask, and what a test receiver really shows.', ids: ['units', 'limits', 'mil', 'chain', 'scan', 'sampling'] },
  ];
  TK.groupOf = (id) => TK.groups.find((g) => g.ids.includes(id));

  /* tries: q question, set inputs, ro readout (or [before, after]), then one of: x ratio after ÷ before, d difference, same: no change */
  TK.learn = {
    spectrum: { idea: 'The clock frequency sets where the harmonics are, but the edges decide how far up they stay strong.', next: ['emission', 'waveform', 'budget'], tries: [
      { q: 'Make the edges three times slower, 6 ns instead of 2 ns. How much weaker is the 11th harmonic?', set: { tr: 6, tf: 6 }, ro: 'Harmonic 11 at 275 MHz', d: -10.4, a: 'About 10 dB weaker, while the fundamental hardly changes. Slower edges are often the cheapest EMC measure.' },
      { q: 'Double the switching current. What happens to every harmonic?', set: { amp: 60 }, ro: 'Harmonic 11 at 275 MHz', d: 6, a: 'Each one rises by 6 dB. Current counts once, frequency counts more: the field of a loop also grows with the square of the frequency.' }] },
    waveform: { idea: 'Ringing on an edge puts back the harmonics that a gentle edge had removed.', next: ['spectrum', 'emission', 'scan'], tries: [
      { q: 'Load the clean trapezoid instead of the ringing clock. How far do its harmonics stick out above the envelope?', set: { src: 'trap' }, ro: 'Most above the envelope', x: 0.356, a: 'Much less. The ringing clock stands almost 11 dB above the envelope of a clean edge, at the frequency where it rings.' }] },
    emission: { idea: 'Microamps on a cable radiate as much as milliamps in a loop on the board.', next: ['budget', 'ferrite', 'shield'], tries: [
      { q: 'Put the board in a case with 20 dB of shielding, but leave the cable as it is. How much does the worst margin improve?', set: { se: 20 }, ro: 'Worst margin to the limit', d: 0.7, a: 'Less than 1 dB. The cable leaves the shield and keeps radiating. Treat the stronger path first.' },
      { q: 'Halve the loop area. How much does the differential mode margin gain?', set: { A: 2 }, ro: 'Differential mode margin', d: 6, a: 'Half the area is 6 dB, at every frequency and at no cost. A ground plane under the track does far more than that.' }] },
    dcdc: { idea: 'The input filter only stops what comes through the input: the hot loop and the switch node radiate past it.', next: ['decouple', 'filter', 'emission'], tries: [
      { q: 'At 12 V these ceramic capacitors keep only half of their capacitance. How much conducted margin would you see if you trusted the nominal value?', set: { left: 100 }, ro: 'Conducted margin', d: 8.26, a: 'About 8 dB more, and none of it real. Take the capacitance from the DC-bias curve of the part.' },
      { q: 'Fit an RC snubber at the switch node. How much does the radiated margin gain?', set: { snub: 'on' }, ro: 'Radiated margin', d: 9.82, a: 'About 10 dB, because the worst harmonics sit at the ringing frequency. The price is 72 mW.' },
      { q: 'Leave out the damping capacitor to save money. The emissions hardly change, but does the filter still suit the converter?', set: { Cd: 0 }, ro: 'Filter stability', d: -37.8, a: 'No. The resonance of the filter now rises above the input resistance of the converter, and the supply can start to oscillate.' }] },
    fields: { idea: 'Close to a source the electric and magnetic fields go their own way; from about a sixth of a wavelength on they travel together as one wave.', next: ['units', 'shield', 'emission'], tries: [
      { q: 'Move ten times closer to the wire, from 3 m to 0.3 m. Does the field rise by 20 dB?', set: { r: 0.3 }, ro: 'Electric field', d: 50, a: 'It rises by about 50 dB. In the near field of a short wire the electric field falls with the cube of the distance, so the 1/r rule fails.' },
      { q: 'Now go ten times further away, to 30 m. What does the wave impedance become?', set: { r: 30 }, ro: 'Wave impedance', x: 1.266, a: '376 Ω, almost exactly the 377 Ω of free space: at this distance it is a plane wave.' }] },
    budget: { idea: 'A faster logic family shrinks the loop area and ground track you may use, even at the same clock frequency.', next: ['pcb', 'emission', 'decouple'], tries: [
      { q: 'Replace HC logic with the faster AC family at the same 10 MHz. How much loop area is left?', set: { fam: 'ac' }, ro: 'Allowed loop area', x: 0.1246, a: 'One eighth. The clock is the same; the faster edges and the higher current take the rest of the budget.' },
      { q: 'Test at 3 m instead of 10 m. The antenna is closer: must the loop get smaller?', set: { d: 3 }, ro: 'Allowed loop area', x: 0.95, a: 'Barely: by about 5 %. At 3 m the field is 10.5 dB higher, and the limit is raised by almost as much, 10 dB.' }] },
    pcb: { idea: 'Above a few kilohertz a track is an inductor, and bringing the return current close is the way to make it a small one.', next: ['decouple', 'coupling', 'budget'], tries: [
      { q: 'Make the track twice as wide. Does its inductance halve?', set: { w: 0.6 }, ro: 'Track inductance', x: 0.897, a: 'It falls by only 10 %. Width enters through a logarithm: a close return path helps far more.' },
      { q: 'Move the ground plane closer, 0.4 mm below the wire instead of 1.6 mm. What happens to the inductance over the plane?', set: { hp: 0.4 }, ro: 'Over a ground plane', x: 0.4563, a: 'It more than halves, because the return current now flows right next to the wire.' }] },
    decouple: { idea: 'At high frequency a decoupling capacitor is only as good as the inductance of its connections.', next: ['pcb', 'budget', 'spectrum'], tries: [
      { q: 'Use local capacitors that are ten times larger. Do they work up to a higher frequency?', set: { C1: 1000 }, ro: 'Self-resonance, local', x: 0.316, a: 'No, the resonance moves down. Above it the inductance rules, and that has not changed.' },
      { q: 'Shorten the connections instead: 0.5 nH rather than 1.5 nH. Where does the self-resonance go?', set: { lm1: 0.5 }, ro: 'Self-resonance, local', x: 1.414, a: 'It rises by a factor of 1.4, and the impedance stays below the target up to almost twice the frequency.' }] },
    coupling: { idea: 'Crosstalk is made by change: it lasts as long as the edge and grows as the edge gets faster.', next: ['pcb', 'spectrum', 'fieldline'], tries: [
      { q: 'Make the edge twice as fast. What happens to the near-end crosstalk?', set: { tr: 1 }, ro: 'Near-end crosstalk', x: 2, a: 'It doubles: both the capacitive current and the inductive voltage follow the rate of change.' },
      { q: 'Lower the near-end resistor of the quiet line from 100 Ω to 10 Ω. What is left at the near end?', set: { RS2: 10 }, ro: 'Near-end crosstalk', x: 0.101, a: 'A tenth. But look at the far end: there the inductive part now dominates, and the pulse is larger than before.' }] },
    filter: { idea: 'A filter has no attenuation of its own: it depends on the impedances on both sides.', next: ['ferrite', 'mainsfilter', 'dcdc'], tries: [
      { q: 'A catalogue promises 40 dB. Put the filter between 50 Ω and 50 Ω instead of 1 Ω and 1000 Ω. How much do you gain?', set: { Zs: 50, Zl: 50 }, ro: 'Catalogue filter in your circuit', d: 26.1, a: 'Only now do you get the 40 dB. Between 1 Ω and 1000 Ω the same filter gives 14 dB.' }] },
    ferrite: { idea: 'A ferrite adds a hundred ohms or so, which matters only where the circuit impedance is low.', next: ['filter', 'emission', 'mainsfilter'], tries: [
      { q: 'Loop the cable through the ferrite twice. What happens to its impedance?', set: { N: 2 }, ro: 'Impedance of the component', x: 4.17, a: 'About four times higher, since it grows with the square of the turns. The peak moves to a lower frequency at the same time.' },
      { q: 'Use the ferrite between 5 Ω and 5 Ω instead of on an open 150 Ω cable. How much more does it attenuate?', set: { zs: 5, zl: 5 }, ro: 'Attenuation', d: 20.2, a: 'About 20 dB more. Place a ferrite next to a filter capacitor or a screen bond, where the impedance is low.' }] },
    mainsfilter: { idea: 'A mains filter is two filters in one, because differential and common mode noise take different paths.', next: ['mains', 'ferrite', 'harmonics'], tries: [
      { q: 'Halve the Y capacitors, for example to lower the earth leakage. How much margin do you lose?', set: { Cy: 2.2 }, ro: 'Worst margin to the average limit', d: -3.46, a: 'About 3.5 dB, enough to go over the limit here. The choke has to make up for small Y capacitors.' }] },
    mains: { idea: 'The Y capacitors that filter noise also carry earth leakage, and safety limits how large they may be.', next: ['mainsfilter', 'harmonics', 'suppressor'], tries: [
      { q: 'Sell the same product in a 60 Hz country at the same voltage. What happens to the earth leakage?', set: { fn: '60' }, ro: 'Earth leakage current', x: 1.163, a: 'It rises by 16 %: the part through the capacitor follows the frequency.' },
      { q: 'Halve the inrush current. Does the voltage dip pass the 4 % limit?', set: { Ipk: 12.5 }, ro: 'Maximum voltage change dmax', x: 0.5, a: 'Yes, at 2.2 %. The dip follows the inrush current directly, so an inrush limiter is the usual cure.' }] },
    harmonics: { idea: 'A rectifier draws its current in short peaks, and the shorter the peak, the stronger the harmonics.', next: ['mains', 'mainsfilter', 'limits'], tries: [
      { q: 'Let the rectifier conduct for 90° instead of 60°. What happens to the total harmonic distortion?', set: { w: 90 }, ro: 'Total harmonic distortion', x: 0.64, a: 'It falls from 97 % to 62 %, and this supply now meets the limit.' }] },
    shield: { idea: 'A shield is as good as its largest hole; the metal is almost never the weak point.', next: ['vent', 'fields', 'emission'], tries: [
      { q: 'Use aluminium that is three times thicker. How much better is the case?', set: { t: 3 }, ro: 'Practical shielding', same: true, a: 'Not at all. The sheet was already far better than needed: the slot decides.' },
      { q: 'Keep the sheet and halve the slot, from 50 mm to 25 mm. What now?', set: { L: 25 }, ro: 'Practical shielding', d: 6, a: '6 dB better. Every halving of the longest slot gives another 6 dB.' }] },
    vent: { idea: 'Many small holes let the same air through and hold back more field than a few large ones.', next: ['shield', 'fields', 'emission'], tries: [
      { q: 'Halve the hole size and the pitch, so that the open area stays the same. How much shielding does that add?', set: { d: 2, p: 3 }, ro: 'Grille shielding', d: 8, a: '8 dB more with the same open area. Relative to their size the smaller holes are also deeper, which adds attenuation.' },
      { q: 'Use a 3 mm thick grille instead of 1 mm. What does the depth add?', set: { t: 3 }, ro: 'Grille shielding', d: 16, a: '16 dB. Each hole acts as a short waveguide below its cut-off, which is why honeycomb panels work.' }] },
    fieldline: { idea: 'A cable picks up a field best when its length is near half a wavelength; making it longer adds little.', next: ['coupling', 'shield', 'transient'], tries: [
      { q: 'Make the line twice as long at 100 MHz. Does the worst-case voltage double?', set: { s: 2 }, ro: 'Worst-case voltage at the load', x: 0.996, a: 'It stays the same. The line is no longer short against the wavelength, so its parts work against each other.' },
      { q: 'Halve the spacing of the two wires. How much voltage is left?', set: { b: 5 }, ro: 'Worst-case voltage at the load', x: 0.638, a: 'About two thirds here. A twisted pair goes further, because the loops cancel each other.' }] },
    transient: { idea: 'A discharge is over in nanoseconds, and that speed is what induces voltages in loops nearby.', next: ['suppressor', 'fieldline', 'pcb'], tries: [
      { q: 'A surge carries over 20 times the current of the discharge. Does it induce more voltage in the same loop?', set: { kind: 'surge' }, ro: 'Voltage induced in the loop', x: 0.00268, a: 'No, far less: 0.17 V against 63 V. The surge rises thousands of times more slowly. It destroys by energy, the discharge disturbs by speed.' },
      { q: 'Move the loop twice as far from the current path. How much voltage is left?', set: { r: 100 }, ro: 'Voltage induced in the loop', x: 0.542, a: 'Roughly half. Distance helps, but a smaller loop helps in direct proportion.' }] },
    suppressor: { idea: 'A suppressor does not absorb the whole surge: the source impedance limits the current and takes most of the energy.', next: ['transient', 'mains', 'mainsfilter'], tries: [
      { q: 'The same 2 kV surge arrives through 12 Ω instead of 2 Ω. How much energy must the varistor absorb?', set: { Zs: 12 }, ro: 'Energy absorbed', x: 0.167, a: 'About one sixth: the current is that much smaller, while the clamping voltage changes little.' }] },
    units: { idea: 'The boundary between near and far field moves with frequency: half the wavelength, half the distance.', next: ['limits', 'fields', 'chain'], tries: [
      { q: 'Go from 100 MHz to 200 MHz. Where does the far field begin now?', set: { f: 200 }, ro: 'Near/far boundary', x: 0.5, a: 'At half the distance, 24 cm.' }] },
    limits: { idea: 'A limit means nothing without its distance, its detector and its bandwidth.', next: ['chain', 'mil', 'emission'], tries: [
      { q: 'Measure at 3 m instead of 10 m. How much does the Class B limit change?', set: { d: 3 }, ro: 'Class B radiated', d: 10, a: 'It rises by 10 dB. The field falls as 1/distance, which would be 20·log(10/3) = 10.5 dB, and CISPR 32 rounds its 3 m limits to 40 and 47 dBµV/m.' }] },
    mil: { idea: 'The same equipment can meet the limit on one platform and miss it by 20 dB on another, so settle the platform first.', next: ['shield', 'mainsfilter', 'fieldline'], tries: [
      { q: 'The unit moves from an Army vehicle to an Air Force ground site. How much does the RE102 limit change?', set: { svc: 'af' }, ro: 'RE102 limit', d: 20, a: 'It rises by 20 dB. Army equipment works next to its own radio antennas, so its limit is far lower.' },
      { q: 'Mount it outside a helicopter instead, in 200 V/m. How much more shielding does the circuit need?', set: { plat: 'helx' }, ro: 'Shielding needed', d: 12, a: '12 dB more: the field is four times higher than the 50 V/m for ground equipment.' }] },
    chain: { idea: 'You can only prove compliance if the noise floor of the whole chain is well below the limit.', next: ['scan', 'limits', 'sampling'], tries: [
      { q: 'Add a 20 dB preamplifier at the antenna. How far does the noise floor of the system drop?', set: { G: 20 }, ro: 'System noise floor', d: -18.6, a: 'Almost 19 dB. The first amplifier sets the noise of the chain, so it belongs before the cable loss. The field now reads 20 dB lower, because the reading was kept and the gain is subtracted.' }] },
    scan: { idea: 'A quasi-peak scan is slow because the detector needs time at every step, so scan with peak first.', next: ['chain', 'limits', 'waveform'], tries: [
      { q: 'Scan with a 20 ms peak detector instead of 480 ms of quasi-peak. How long does it take?', set: { det: 'pk', dwell: 20 }, ro: 'Scan time', x: 0.0416, a: 'About 2 minutes instead of 53. Peak never reads lower than quasi-peak, so only the few critical frequencies need the slow detector.' }] },
    sampling: { idea: 'One sample that passes proves little about a series: the spread between units needs margin too.', next: ['limits', 'chain', 'emission'], tries: [
      { q: 'Measure 3 units instead of 5, with the same mean and spread. How much more margin do you need?', set: { n: 3 }, ro: 'Margin needed', x: 1.342, a: 'A third more. With fewer samples you know less about the spread, and the factor k makes up for that.' }] },
  };

  /* ---------- worked example: one controller board from clock to production ---------- */
  TK.path = [
    { id: 'spectrum', q: 'How strong are the harmonics?', d: 'A 25 MHz clock with 2 ns edges switches 30 mA. The 11th harmonic is still about a twentieth of the fundamental.', set: { f0: 25, tr: 2, tf: 2, amp: 30, fi: 275 }, ro: ['Fundamental', 'Harmonic 11 at 275 MHz'] },
    { id: 'emission', q: 'What reaches the test antenna?', d: 'The first layout has a 4 cm² loop, 2 cm of ground track and a 1 m cable. It is over the Class B limit, through both paths.', set: {}, ro: ['Worst margin to the limit'] },
    { id: 'budget', q: 'What layout is allowed?', d: 'Turn the question around: how large may the loop and the ground track be for this clock?', set: { fam: 'custom', tr: 2, dI: 30, fclk: 25 }, ro: ['Allowed loop area', 'Allowed ground track'] },
    { id: 'ferrite', q: 'What does a ferrite on the cable add?', d: 'The cable is worst near 75 MHz. Two turns through a sleeve give useful attenuation there.', set: { N: 2, f: 75 }, ro: ['Attenuation'] },
    { id: 'emission', q: 'Does the new board pass?', d: 'With a 0.5 cm² loop over a plane, 3 mm of ground track and the ferrite, the estimate is about 10 dB below the limit. That is as large as its uncertainty, so measure early.', set: { A: 0.5, trk: 0.3, cma: 9.5 }, ro: ['Worst margin to the limit'] },
    { id: 'chain', q: 'Can the test see it?', d: 'Check the test setup: with a preamplifier the noise floor lies far enough below the limit to trust the reading.', set: { f: 225, G: 20, V: 20.5 }, ro: ['Margin to the limit', 'System noise floor'] },
    { id: 'sampling', q: 'Will the series pass too?', d: 'Five units from production spread by 2 dB. The 80/80 rule adds a margin for that spread, and there is still room.', set: { n: 5, X: 20.5, S: 2, L: 30 }, ro: ['X + k·S', 'Highest mean that passes'] },
  ];

  /* inputs left out of the short form: true = shown once it differs from its default, a function = shown when it applies */
  TK.more = {
    emission: { duty: true, nl: true, nHcm: true, loss: true, Zc: true, cap: true },
    dcdc: { Lo: true, eta: true, esr: true, esl: true, Rlf: true, Cwf: true, Rp: true, Cs: true, Lc: true, Zc: true, d: true,
      ...Object.fromEntries(['Lf', 'Cf', 'Cd', 'Rd'].map((k) => [k, (v) => v.flt === 'on'])), Csn: (v) => v.snub === 'on', Rsn: (v) => v.snub === 'on' },
    budget: { tr: (v) => v.fam === 'custom', dI: (v) => v.fam === 'custom', nHcm: true, loss: true, Zc: true, cap: true },
    spectrum: { unit: true, fmax: true, tr2: (v) => v.cmp === 'on', er: true, layer: true },
    pcb: { dc: true, rs: true, cd: true, ll: true },
    coupling: { er: true, wg: true },
    decouple: { esr1: true, esl1: true, esr2: true, esl2: true },
    filter: { zeta: true, ser: true },
    ferrite: { Z: (v) => v.kind === 'sleeve', N: (v) => v.kind === 'sleeve', L: (v) => v.kind === 'choke', Q: (v) => v.kind === 'choke' },
    mainsfilter: { Cw: true, esl: true, Rdm: true, Ccm: true, dmS: true, cmS: true },
    mains: { io: true, tau: true, pf: true },
    shield: { sr: (v) => v.mat === 'custom', mr: (v) => v.mat === 'custom', roll: true, fmin: true, n: true },
    vent: { sl: (v) => v.shape === 's', pf: true, web: true, dmin: true, ws: true, pp: true },
    suppressor: { Vn: (v) => v.dev !== 'gdt', Vc: (v) => v.dev !== 'gdt', Ic: (v) => v.dev !== 'gdt', Vs: (v) => v.dev === 'gdt', Varc: (v) => v.dev === 'gdt' },
    chain: { NFp: (v) => +v.G > 0 },
    scan: { step: true, nf: true },
    units: { er: true, D: true },
  };

  /* readouts of a module for given inputs, worked out on a detached copy of its output */
  const ghosts = {};
  TK.capOf = (id, vals) => {
    const m = TK.byId[id];
    if (!ghosts[id]) {
      const g = (ghosts[id] = document.createElement('div'));
      g.innerHTML = '<div class="readouts"></div>' + (m.layout || '');
      if (m.init) try { m.init(g); } catch (e) { console.error(e); }
    }
    const cap = { plots: {}, ro: {}, show: {}, warn: {} }, was = TK._cap;
    TK._cap = cap;
    try { m.update({ ...TK.moduleDefaults(id), ...vals }, ghosts[id]); } catch (e) { console.error(e); } finally { TK._cap = was; }
    const plain = (o) => Object.fromEntries(Object.entries(o).map(([k, x]) => [k.replace(/\s/g, ' '), x])); // plain spaces in the labels
    return { ro: plain(cap.ro), show: plain(cap.show), warn: plain(cap.warn) };
  };
  TK.roOf = (id, vals) => TK.capOf(id, vals).ro;
  /* example inputs replace the user's own: keep those until the user takes them back or keeps the example */
  TK.mine = {
    has: (id) => !!TK.store.get('mine:' + id),
    keep: (id) => { if (!TK.mine.has(id)) TK.store.set('mine:' + id, TK.moduleValues(id)); },
    drop: (id) => { try { localStorage.removeItem('emc:mine:' + id); } catch (e) { /* private mode */ } },
    back: (id) => { const v = TK.store.get('mine:' + id); TK.mine.drop(id); return v; },
  };

  /* ---------- pictures for the cards (160 × 72); .m-* parts move while the card is hovered or focused ---------- */
  const box = (x, y, w, h, c = 'af', r = 3) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const ln = (d, c = 'ai') => `<path class="${c}" d="${d}"/>`;
  const dot = (x, y, r = 3, c = 'ap') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const wave = (f, x0, x1, n = 60) => { let d = ''; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; } return d; };
  const bars = (hs, x0, dx, w, c, base = 62) => hs.map((h, i) => `<rect class="${typeof c === 'function' ? c(i) : c} m-up" style="animation-delay:${(i * 0.05).toFixed(2)}s" x="${x0 + i * dx}" y="${base - h}" width="${w}" height="${h}" rx="1.5"/>`).join('');
  const arcs = (x, y, rs, c = 'aa') => rs.map((r) => `<path class="${c}" d="M${x + r * 0.6} ${y - r * 0.8}A${r} ${r} 0 0 1 ${x + r * 0.6} ${y + r * 0.8}"/>`).join('');
  const coil = (x, y, n = 4, r = 5) => `<path class="ai" d="M${x} ${y}${`a${r} ${r} 0 0 1 ${2 * r} 0`.repeat(n)}"/>`;
  const art = {
    spectrum: ln('M10 58V38H24V58H38V38H52V58') + ln('M66 62H152', 'ai') + bars([46, 30, 22, 15, 10, 7, 4], 72, 11, 6, 'ap'),
    waveform: ln('M10 62H150', 'ad') + ln('M10 58H26L32 18C35 4 38 32 41 20S46 26 50 23H82L88 56C91 70 94 46 97 58S104 55 108 57H124L130 20C133 6 136 34 139 22S146 24 150 23', 'aa m-draw'),
    emission: box(12, 22, 44, 34) + ln('M20 48V34H36V48Z', 'aa') + ln('M56 46C74 46 74 60 100 60', 'ao') + `<g class="m-x">${arcs(66, 32, [12, 22, 32])}</g>` + ln('M130 62V26M118 26H142M122 18H138M126 34H134'),
    dcdc: ln('M10 18H52M108 18H150M10 60H150M30 18V34M22 34H38M22 41H38M30 41V60') + ln('M52 18L70 8', 'aa') + ln('M74 18H84M80 18V34M72 34H88M80 34L72 46H88Z M80 46V60') + coil(84, 18, 3, 4) + `<g class="m-x">${ln('M40 28H68V52H40Z', 'ao')}</g>` + ln('M112 50V32H122V50H134V32H144V50', 'aa m-draw'),
    fields: ln('M80 10V62', 'ai') + ln('M80 36C100 4 138 14 138 36S100 68 80 36C60 4 22 14 22 36S60 68 80 36', 'aa m-draw') + dot(80, 36),
    budget: box(14, 10, 132, 52) + ln('M30 48V24H70V48Z', 'aa') + ln('M92 48V34H110V48Z', 'ao m-y') + ln('M30 55H70M92 55H110', 'ad'),
    pcb: box(14, 40, 132, 14, 'ab', 1) + box(14, 54, 132, 6, 'af', 1) + `<rect class="apo" x="62" y="33" width="36" height="7"/>` + `<g class="m-y">${ln('M56 40C40 20 120 20 104 40', 'ad')}${ln('M48 40C24 6 136 6 112 40', 'ad')}</g>`,
    decouple: ln('M12 14C40 40 52 58 66 58S100 30 148 12', 'aa m-draw') + ln('M12 42H148', 'ad') + ln('M66 66V58', 'ao') + dot(66, 58),
    coupling: ln('M14 20H60L68 12H146', 'aa') + ln('M14 56H60L64 44L68 56H146', 'ao m-y') + ln('M84 18V48M100 18V48M116 18V48', 'ad'),
    filter: ln('M10 26H34') + coil(34, 26) + ln('M74 26H150M100 26V40M88 40H112M88 46H112M100 46V62M88 62H112') + ln('M12 48q4 -14 8 0t8 0t8 0t8 0', 'ao m-x') + ln('M118 48q7 -5 14 0t14 0', 'aa'),
    ferrite: ln('M8 36H152', 'ai') + `<rect class="ab" x="50" y="20" width="60" height="32" rx="10"/>` + ln('M14 24q4 -10 8 0t8 0t8 0', 'ao m-x') + ln('M122 24q4 -4 8 0t8 0t8 0', 'aa'),
    mainsfilter: ln('M10 20H50M10 52H50M90 20H150M90 52H150') + coil(50, 20) + coil(50, 52) + ln('M30 20V32M24 32H36M24 38H36M30 38V52M120 20V32M114 32H126M114 38H126M120 38V52') + `<g class="m-x">${ln('M62 36h16', 'ao')}</g>`,
    mains: ln(wave((x) => 34 - 22 * Math.sin((x - 12) / 9) * (x > 58 && x < 100 ? 0.72 : 1), 12, 150, 120), 'aa') + ln('M58 8V62M100 8V62', 'ad') + `<g class="m-y">${ln('M79 64V52m-5 5l5 -5l5 5', 'ao')}</g>`,
    harmonics: ln(wave((x) => 24 - 14 * Math.sin((x - 10) / 9.5), 10, 72), 'ad') + ln('M10 24H18C22 24 22 6 25 6S28 24 32 24H48C52 24 52 42 55 42S58 24 62 24H72', 'ao') + ln('M84 62H152') + bars([48, 0, 38, 0, 24, 0, 12, 0, 6], 88, 7, 5, 'ap'),
    shield: ln('M12 22q6 -12 12 0t12 0t12 0t12 0', 'aa m-x') + ln('M60 50q-6 -10 -12 0t-12 0t-12 0', 'ao m-xr') + box(72, 6, 12, 26) + box(72, 42, 12, 24) + arcs(82, 37, [12, 22, 32], 'aad'),
    vent: box(30, 6, 100, 60) + [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => dot(44 + c * 13 + (r % 2) * 6.5, 17 + r * 13, 4, 'afa')).join('')).join('') + `<g class="m-x">${ln('M136 24h14M136 36h14M136 48h14', 'aa')}</g>`,
    fieldline: ln('M20 46H140M20 58H140') + box(14, 42, 12, 20) + box(134, 42, 12, 20, 'ab') + `<g class="m-x">${ln('M40 34V12m-4 6l4 -6l4 6M66 34V12m-4 6l4 -6l4 6M92 34V12m-4 6l4 -6l4 6M118 34V12m-4 6l4 -6l4 6', 'ao')}</g>`,
    transient: ln('M12 62H150', 'ad') + ln('M12 60H26L32 8L42 38C50 30 60 30 70 42S110 58 150 60', 'aa m-draw') + ln('M112 6L102 24H112L104 42', 'ao m-y'),
    suppressor: ln('M12 60C20 60 22 8 34 8S70 48 150 58', 'ad') + ln('M12 60C16 60 18 36 24 36H56C80 40 110 56 150 60', 'aa m-draw') + ln('M12 26H150', 'ao'),
    units: ln('M14 58H146') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => ln(`M${20 + i * 12} 58V${i % 5 ? 50 : 42}`)).join('') + `<g class="m-xr">${ln('M92 38V20m-5 12l5 6l5 -6', 'ao')}</g>` + `<text x="24" y="30" style="font:600 18px system-ui;fill:var(--s1)">dBµV</text>`,
    mil: ln('M12 62H150M12 62V8') + ln('M12 20L52 44H92L148 12', 'ao m-dr') + bars([10, 14, 8, 12, 9, 16, 12, 20, 14], 20, 14, 5, 'afa'),
    limits: ln('M12 62H150M12 62V8') + ln('M12 40H84V26H148', 'ao') + bars([12, 18, 9, 22, 14, 30, 16, 26, 11], 20, 14, 5, 'afa'),
    chain: ln('M22 60V22M12 22H32M15 14H29M18 30H26') + ln('M22 44H54M82 44H104', 'ai') + ln('M54 32V56L82 44Z', 'ab') + box(104, 26, 44, 36) + ln('M110 52L118 50L124 34L130 50L142 52', 'aa m-draw'),
    scan: ln('M12 62H150') + bars([10, 34, 14, 24, 42, 12, 20, 9], 18, 16, 6, 'afa') + `<g class="m-x">${ln('M74 8V62', 'ao')}${box(66, 4, 16, 8, 'ah', 2)}</g>`,
    sampling: ln('M12 60C50 60 52 14 76 14S102 60 140 60', 'aa') + ln('M118 8V62', 'ao') + [58, 70, 78, 88, 98].map((x) => dot(x, 52, 3.4, 'ac m-y')).join('') + ln('M12 62H150', 'ad'),
  };
  art.checklist = [14, 32, 50].map((y, i) => box(34, y - 6, 12, 12, i < 2 ? 'ab' : 'af') + ln(`M56 ${y}H${[126, 112, 120][i]}`)).join('') + ln('M36 14l3 4l7 -9M36 32l3 4l7 -9', 'ao m-draw');
  TK.art = (id) => `<svg class="art" viewBox="0 0 160 72" aria-hidden="true" focusable="false">${art[id] || ''}</svg>`;

  /* ---------- live hero: a receiver sweeps the harmonics of a clock, and the edge time decides which ones pass ---------- */
  const HB = TK.heroCfg = { f0: 25, duty: 50, dI: 30, A: 1.5, nl: 1, trk: 0.5, nHcm: 2.8, loss: 20, Lc: 1, Zc: 150, cap: 'cap', lim: 'c32b', d: 10, se: 0, cma: 0 };
  TK.heroSim = (tr) => { const r = TK.emission({ ...HB, tr, tf: tr }); return { tr, m: r.tot.m, over: r.over, f: r.tot.r.f, rows: r.rows, w: r.w }; };
  TK.heroVerdict = (s) => (s.m < 0 ? 'Over the limit on paper: the fast edges carry their energy too far up the spectrum.'
    : s.m < 10 ? 'Under the limit on paper, but with less margin than the uncertainty of the estimate.'
      : s.tr > 10 ? 'Very quiet, but the edges now take up a large part of the clock period.' : 'A good compromise: clean edges, and margin for the test.');
  TK.hero = (host, ctl) => {
    const t = TK.t, td = TK.td, D = 9, x0 = 46, x1 = 588, yb = 318, yt = 178, lo = -10, hi = 50;
    const trOf = (p) => 0.5 * Math.pow(24, p / 100), gx = (f) => x0 + (Math.log(f / 30e6) / Math.log(1000 / 30)) * (x1 - x0), gy = (v) => yb - ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (yb - yt);
    const out = ctl.querySelector('.hero-out'), slider = ctl.querySelector('input'), val = ctl.querySelector('.hero-val');
    const L = E.radCurve('c32b', 10, 30e6, 1e9);
    let s;
    const draw = () => {
      const w = s.w, V = (x) => { const u = ((x % w.T) + w.T) % w.T, e = w.tr + w.th; return u < w.tr ? u / w.tr : u < e ? 1 : u < e + w.tf ? 1 - (u - e) / w.tf : 0; };
      const clock = Array.from({ length: 241 }, (_, i) => `${i ? 'L' : 'M'}${(i * 0.75).toFixed(2)} ${(34 - 28 * V((i / 120) * w.T)).toFixed(1)}`).join('');
      TK.anim(host, {
        id: 'hero', dur: D, hold: 1.2,
        setup(st) {
          st.innerHTML = `<svg viewBox="0 0 600 345" role="img" aria-label="${TK.esc(t('A circuit board with a cable radiates towards a test antenna, and a receiver sweeps the harmonics of its clock against the limit'))}">
            <defs><clipPath id="hck"><rect x="44" y="52" width="88" height="40"/></clipPath></defs>
            <path d="M14 142H586" class="s-ink" style="stroke-width:1.2"/>
            <rect x="22" y="34" width="150" height="76" rx="7" class="f-body"/><rect x="40" y="48" width="96" height="46" rx="3" fill="var(--bg)" stroke="var(--line2)"/><g clip-path="url(#hck)"><path data-clk d="${clock}" transform="translate(44 55)" fill="none" stroke="var(--s1)" stroke-width="2.4" stroke-linejoin="round"/></g>
            <rect x="172" y="82" width="12" height="16" class="f-ink"/><path d="M184 90C220 90 214 134 262 134H330" class="s-ink" style="stroke-width:3"/><path data-cab d="M184 90C220 90 214 134 262 134H330" fill="none" stroke="var(--s2)" stroke-width="3" stroke-dasharray="7 13"/>
            <text x="97" y="26" text-anchor="middle" data-fit="150">${t('board with a 25 MHz clock')}</text><text x="262" y="122" class="mt" data-fit="80">${t('1 m cable')}</text>
            <g data-rings>${[0, 1, 2, 3].map(() => '<path fill="none" stroke="var(--s2)" stroke-width="2"/>').join('')}</g>
            <path d="M520 142V48M494 48H546M500 62H540M506 76H534M511 90H529" class="s-ink"/><text x="520" y="34" text-anchor="middle" data-fit="150">${t('antenna at 10 m')}</text>
            <text x="${x0}" y="168" data-fit="300">${t('Field against the Class B limit [dBµV/m]')}</text>
            ${[0, 20, 40].map((v) => `<path d="M${x0} ${gy(v)}H${x1}" stroke="var(--line)"/><text x="${x0 - 6}" y="${gy(v) + 4}" text-anchor="end" class="mt">${v}</text>`).join('')}
            <path d="M${x0} ${yb}H${x1}" class="s-ink" style="stroke-width:1.2"/>${[[30e6, '30'], [100e6, '100'], [300e6, '300'], [1e9, '1000 MHz']].map(([f, x], i) => `<text x="${gx(f)}" y="336" class="mt" text-anchor="${i === 3 ? 'end' : 'middle'}">${x}</text>`).join('')}
            ${s.rows.map((r) => `<rect data-f="${gx(r.f).toFixed(1)}" x="${(gx(r.f) - 2.2).toFixed(1)}" y="${gy(r.tot).toFixed(1)}" width="4.4" height="${(yb - gy(r.tot)).toFixed(1)}" rx="1" fill="${r.tot > r.lim ? 'var(--warn)' : 'var(--s1)'}"/>`).join('')}
            <path d="${L.x.map((f, i) => `${i ? 'L' : 'M'}${gx(f).toFixed(1)} ${gy(L.y[i]).toFixed(1)}`).join('')}" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="7 4"/>
            <path data-cur d="M0 ${yt}V${yb}" stroke="var(--mute)" stroke-width="1.6"/></svg>`;
          st._b = [...st.querySelectorAll('[data-f]')];
        },
        draw(tt, st) {
          const u = Math.min(1, tt / (D * 0.8)), x = x0 + u * (x1 - x0), q = (a) => st.querySelector(a);
          q('[data-clk]').setAttribute('transform', `translate(${(44 - ((tt * 30) % 90)).toFixed(1)} 55)`);
          q('[data-cab]').setAttribute('stroke-dashoffset', (-tt * 34).toFixed(1));
          st.querySelectorAll('[data-rings] path').forEach((p, i) => { const r = 16 + (((i + tt * 0.6) % 4) / 4) * 190, a = Math.max(0, 1 - r / 206) * Math.max(0.25, Math.min(1, 0.6 - s.m / 25)); p.setAttribute('d', `M${(300 + r * 0.5).toFixed(1)} ${(134 - r * 0.62).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(300 + r).toFixed(1)} 134`); p.setAttribute('opacity', a.toFixed(2)); });
          q('[data-cur]').setAttribute('transform', `translate(${x.toFixed(1)} 0)`); q('[data-cur]').setAttribute('opacity', u < 1 ? 1 : 0);
          (st._b || []).forEach((b) => b.setAttribute('opacity', +b.dataset.f <= x ? 1 : 0.18));
        },
        label: (tt) => { const u = Math.min(1, tt / (D * 0.8)); return u < 1 ? td(`receiver at ${TK.si(30e6 * Math.pow(1000 / 30, u), 'Hz', 2)}`) : td(`closest to the limit at ${TK.si(s.f, 'Hz')}`); },
      });
    };
    const upd = () => {
      s = TK.heroSim(trOf(+slider.value));
      val.textContent = TK.si(s.tr * 1e-9, 's', 2);
      out.className = 'hero-out ' + (s.m < 0 ? 'bad' : s.m >= 10 ? 'good' : '');
      out.innerHTML = `<b>${TK.dBr(s.m)}</b><span>${t('margin to the limit')}</span><b>${s.over}</b><span>${t('harmonics over the limit')}</span><p>${t(TK.heroVerdict(s))}</p>`;
      draw();
    };
    slider.addEventListener('input', upd);
    upd();
  };
}
