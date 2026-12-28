/*
 * Calculation tests: the calculators' code is run headless (tests/harness.js) and checked against the worked
 * examples and tables of "EMC for Product Designers", 4th ed. (T. Williams, 2007), against the limits of the
 * current standards and against closed-form results.   Run:  node tests/calc.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, parse } = require('./harness.js');

const h = load();
const { TK } = h;
const E = TK.emc;

function near(actual, expected, rel, what) {
  assert.ok(Math.abs(actual - expected) <= rel * Math.abs(expected), `${what || 'value'}: got ${actual}, expected ${expected} ± ${rel * 100} %`);
}
function close(actual, expected, abs, what) {
  assert.ok(Math.abs(actual - expected) <= abs, `${what || 'value'}: got ${actual}, expected ${expected} ± ${abs}`);
}
const dB = (s) => parse(String(s).replace(/^±/, ''));

/* ---------------- spectrum (§12.1.1, D.7) ---------------- */
test('Fourier: exact coefficients equal the book formula for equal edges; unequal edges give even harmonics; 1/3 duty nulls the 3rd', () => {
  for (const [f0, duty, tr] of [[30e6, 0.5, 3.5e-9], [10e6, 0.3, 6e-9], [1e6, 0.7, 50e-9]]) {
    const w = E.trapezoid(f0, duty, tr, tr, 50);
    for (const n of [1, 2, 3, 5, 9, 27]) close(E.harmonic(w, n), E.harmonicBook(n, 50, duty, tr, 1 / f0), 1e-9 * 50, `n = ${n}, d = ${duty}`);
  }
  const w = E.trapezoid(20e6, 0.5, 1.5e-9, 4e-9, 1), even = E.trapezoid(20e6, 0.5, 2e-9, 2e-9, 1);
  assert.ok(E.harmonic(w, 2) > 1e-3 && E.harmonic(even, 2) < 1e-12, 'second harmonic only with unequal edges');
  assert.ok(E.harmonic(E.trapezoid(10e6, 1 / 3, 2e-9, 2e-9, 1), 3) < 1e-12, 'third harmonic null at 33.3 % duty');
  // a square wave with very fast edges: odd harmonics 2/(nπ) of the peak-to-peak amplitude
  const sq = E.trapezoid(1e6, 0.5, 1e-12, 1e-12, 1);
  for (const n of [1, 3, 5]) near(E.harmonic(sq, n), 2 / (n * Math.PI), 1e-4, `square wave n = ${n}`);
  // edges that do not fit in the period are reported
  assert.equal(E.trapezoid(100e6, 0.5, 6e-9, 6e-9, 1).fits, false);
});

test('Spectrum, book Fig. 12.1: 15 MHz clock, 1 ns against 7 ns edges, envelope about 17 dB lower at 400 MHz', () => {
  const { ro } = h.run('spectrum', 'Book Fig. 12.1');
  const w1 = E.trapezoid(15e6, 0.5, 1e-9, 1e-9, 1), w7 = E.trapezoid(15e6, 0.5, 7e-9, 7e-9, 1);
  const env = 20 * Math.log10(E.envelope(w1, 400e6) / E.envelope(w7, 400e6));
  close(env, 20 * Math.log10(1 / (Math.PI * 1e-9) / (1 / (Math.PI * 7e-9))), 1e-9, 'envelope difference = 20·log(7)');
  assert.ok(env > 15 && env < 20, `book: "approaching 20 dB" (${env})`);
  assert.ok(dB(ro['Comparison is lower by']) > 15, 'the 27th harmonic is lower too');
  near(parse(ro['Fundamental']), 2 / Math.PI * E.harmonicBook(1, 1, 0.5, 1e-9, 1 / 15e6) / (2 / Math.PI), 1e-3, 'fundamental');
  const dc = h.run('spectrum', 'Duty cycle 33').ro;
  assert.equal(dc[Object.keys(dc).find((k) => k.startsWith('Harmonic 3 at'))], '0');
});

/* ---------------- radiated emission models (§10.2.1, §12.1.2) ---------------- */
test('Book 10.2.1.1: a 10 cm² loop with 20 mA at 50 MHz gives 42 dBµV/m at 10 m (12 dB over Class B)', () => {
  const e = E.dBuV(E.eLoop(50e6, 10, 20));
  close(e, 42, 0.5, 'E');
  close(e - E.radLimit('c32b', 50e6, 10), 12, 0.5, 'over the Class B limit');
  close(E.dBuV(E.eLoop(50e6, 10, 20, 3)) - e, 20 * Math.log10(10 / 3), 1e-9, '1/d to 3 m');
});

test('Book 10.2.1.3: 20 µA of common-mode current on 1 m of cable at 50 MHz gives 42 dBµV/m; 5 µA meets 30 dBµV/m', () => {
  close(E.dBuV(E.eCable(50e6, 1, 0.02)), 42, 0.1, '20 µA');
  close(E.dBuV(E.eCable(50e6, 1, 0.005)), 30, 0.1, '5 µA');
  // above λ/4 the cable counts as λ/4 unless the book's formula is asked for
  close(E.eCable(300e6, 1, 1), E.eCable(300e6, E.lambda(300e6) / 4, 1), 1e-15, 'capped at λ/4');
  near(E.eCable(300e6, 1, 1, 10, false), 1.26e-4 * 300, 1e-9, 'book formula');
});

test('Table 12.1 working: 74ALS at 30 MHz, 5th harmonic 3.83 mA at 150 MHz, allowed loop area 1.395 cm²', () => {
  const { ro, sub } = h.run('budget', 'Book Tables', { fam: 'als', fclk: 30 });
  near(parse(ro['Allowed loop area']), 1.395, 0.01, 'loop area');
  assert.match(sub['Allowed loop area'], /harmonic 5 at 150\sMHz/);
  near(E.harmonic(E.trapezoid(30e6, 0.5, 3.5e-9, 3.5e-9, 50), 5), 3.83, 0.01, 'I(5) [mA]');
  // the emission module with that loop area sits on the limit at 150 MHz
  const em = h.run('emission', 'Table 12.1 working');
  close(dB(em.ro['Differential mode margin']), 0, 0.1, 'margin with the allowed area');
  assert.match(em.sub['Differential mode margin'], /150\sMHz/);
});

test('Table 12.2 working: 74HC at 10 MHz, I_CM 2.8 µA, V_N 4.18 mV, I(9) 0.826 mA, 8.95 nH, 3.19 cm', () => {
  const { ro, sub } = h.run('budget', '74HC at 10 MHz');
  near(parse(ro['Allowed ground track']), 3.19, 0.01, 'track length');
  assert.match(sub['Allowed ground track'], /harmonic 9 at 90\.0\sMHz/);
  near(parse(ro['At that harmonic'].replace('I_CM ', '')), 2.8e-6, 0.01, 'I_CM');
  const s = sub['At that harmonic'];
  near(parse(s.split('V_N = ')[1]), 4.18e-3, 0.01, 'V_N');
  near(parse(s.split('L = ')[1]), 8.95e-9, 0.01, 'L');
  near(parse(s.split('I_n = ')[1]), 0.826e-3, 0.01, 'I(9)');
  const em = h.run('emission', 'Table 12.2 working');
  close(dB(em.ro['Common mode margin']), 0, 0.1, 'margin with the allowed track');
});

test('Tables 12.1 and 12.2: every entry within the book\'s rounding (short-cable formula, Class B at 10 m)', () => {
  // [family, [area at 4, 10, 30, 100 MHz], [track at 4, 10, 30, 100 MHz]]; null = "–" in the book
  const book = [['4000b', [1000, 400, null, null], [180, 75, null, null]], ['hc', [45, 18, 6, null], [8.5, 3.2, 1, null]], ['ls', [18, 7.2, 2.4, null], [3.25, 1.3, 0.45, null]],
    ['als', [10, 4, 1.4, 0.4], [1.9, 0.75, 0.25, 0.08]], ['ac', [5.5, 2.2, 0.75, 0.25], [1.0, 0.4, 0.14, 0.05]], ['f', [5.5, 2.2, 0.75, 0.25], [1.0, 0.4, 0.14, 0.05]], ['as', [2, 0.8, 0.3, 0.15], [0.4, 0.15, 0.05, null]]];
  const o = { lim: 'c32b', d: 10, cableL: 1, nHcm: 2.8, lossdB: 20, Zc: 150, cap: false };
  for (const [id, A, Lt] of book) {
    const f = E.family(id);
    [4e6, 10e6, 30e6, 100e6].forEach((fc, i) => {
      const b = E.budget({ ...o, fclk: fc, tr: f.tr, dI: f.dI });
      if (A[i] === null) { assert.equal(b.fits, false, `${id} at ${fc / 1e6} MHz cannot run`); return; }
      near(b.area, A[i], 0.17, `${id} area at ${fc / 1e6} MHz`);
      if (Lt[i] !== null) near(b.len, Lt[i], 0.1, `${id} track at ${fc / 1e6} MHz`);
    });
  }
});

test('Emission module: halving the loop area lowers the differential mode by 6 dB; shielding and a ferrite act on their own mode only', () => {
  const base = h.values('emission', 0), r0 = TK.emission(base);
  const r1 = TK.emission({ ...base, A: base.A / 2 }), r2 = TK.emission({ ...base, se: 20 }), r3 = TK.emission({ ...base, cma: 15 });
  close(r1.dm.m - r0.dm.m, 20 * Math.log10(2), 1e-9, 'DM, half area');
  close(r2.dm.m - r0.dm.m, 20, 1e-9, 'DM, 20 dB shield'); close(r2.cm.m, r0.cm.m, 1e-9, 'CM unchanged by the shield');
  close(r3.cm.m - r0.cm.m, 15, 1e-9, 'CM, 15 dB ferrite'); close(r3.dm.m, r0.dm.m, 1e-9, 'DM unchanged by the ferrite');
  close(TK.emission({ ...base, nl: 4 }).dm.m - r0.dm.m, -20 * Math.log10(2), 1e-9, 'four loops add as √n');
  // the CM current follows V_N = 2πf·L·I(n) through 20 dB and 150 Ω
  const q = r0.rows[0], L = base.trk * base.nHcm * 1e-9;
  near(q.icm, (2 * Math.PI * q.f * L * q.I * 1e-3) / 10 / 150, 1e-9, 'I_CM');
});

/* ---------------- limits ---------------- */
test('Limits: CISPR 32 and FCC 15 values, the CISPR 3 m table, the 1/d conversion and the lower limit at a step', () => {
  close(E.radLimit('c32b', 100e6, 10), 30, 1e-9); close(E.radLimit('c32b', 500e6, 10), 37, 1e-9);
  close(E.radLimit('c32a', 100e6, 10), 40, 1e-9); 
  // CISPR 32 tabulates 3 m as well: 40/47 (B) and 50/57 (A), 10 dB above 10 m; in between a steady curve, elsewhere 1/d
  assert.deepEqual([['c32b', 1e8], ['c32b', 5e8], ['c32a', 1e8], ['c32a', 5e8]].map(([id, f]) => +E.radLimit(id, f, 3).toFixed(9)), [40, 47, 50, 57]);
  close(E.radLimit('c32b', 1e8, 9.9999), 30, 1e-3); close(E.radLimit('c32b', 1e8, 3.0001), 40, 1e-3); close(E.radLimit('c32b', 1e8, 1), 40 + 20 * Math.log10(3), 1e-9);
  close(E.radLimit('c32b', 1e8, 30), 30 - 20 * Math.log10(3), 1e-9); close(E.radLimit('fcca', 3e8, 3), 46.4 + 20 * Math.log10(10 / 3), 1e-9, 'FCC by 1/d');
  assert.equal(E.radCurve('c32b', 3).y[0], 40, 'the plotted curve uses the same rule');
  close(E.radLimit('c32b', 230e6, 10), 30, 1e-9, 'lower limit at 230 MHz');
  close(E.radLimit('fccb', 50e6, 3), 40, 1e-9); close(E.radLimit('fccb', 100e6, 3), 43.5, 1e-9); close(E.radLimit('fcca', 300e6, 10), 46.4, 1e-9);
  close(E.radLimit('c32b', 2e9, 3), 50, 1e-9, 'average above 1 GHz'); close(E.radLimit('c32b', 2e9, 3, true), 70, 1e-9, 'peak above 1 GHz');
  assert.equal(E.radLimit('c32b', 10e6, 10), null);
  close(E.condLimit('c32b', 150e3, 'qp'), 66, 1e-9); close(E.condLimit('c32b', 500e3, 'qp'), 56, 1e-9); close(E.condLimit('c32b', 5e6, 'qp'), 56, 1e-9, 'lower at 5 MHz');
  close(E.condLimit('c32b', Math.sqrt(150e3 * 500e3), 'qp'), 61, 1e-9, 'falls linearly with log f');
  close(E.condLimit('c32a', 1e6, 'av'), 60, 1e-9);
  const { ro } = h.run('limits', null, { d: 3, f: 100 });
  close(dB(ro['Class B radiated']), 40, 0.05, 'module');
  close(dB(ro['Distance correction']), 10, 0.05, 'distance correction');
});

/* ---------------- MIL-STD-461H ---------------- */
test('MIL-STD-461H emissions: corner values of Figures RE102-1 to RE102-4 and CE102-1, straight lines in log f between them', () => {
  const re = (p, s, f) => E.logLine(E.milRE(p, s), f);
  // [platform, service, frequency, dBµV/m]
  for (const [p, s, f, x] of [['sha', 'n', 10e3, 70], ['sha', 'n', 100e6, 36], ['sha', 'n', 18e9, 82], ['shb', 'n', 10e3, 90], ['shn', 'a', 100e6, 56], ['shb', 'n', 18e9, 102],
    ['subi', 'n', 10e3, 88], ['subi', 'n', 10e6, 50], ['subi', 'n', 18e9, 95], ['subx', 'n', 10e3, 60], ['subx', 'n', 2e6, 24], ['subx', 'n', 18e9, 69],
    ['fwx', 'a', 2e6, 24], ['fwx', 'n', 18e9, 69], ['fws', 'n', 50e6, 34], ['fws', 'af', 18e9, 79], ['fwl', 'af', 100e6, 44], ['fwl', 'a', 18e9, 89], ['helx', 'a', 10e3, 60], ['spc', 'af', 10e3, 60],
    ['gndm', 'a', 2e6, 24], ['gndm', 'n', 100e6, 24], ['gndm', 'af', 100e6, 44], ['gndf', 'n', 100e6, 44], ['gndf', 'a', 100e6, 24], ['gndf', 'af', 18e9, 89]]) close(re(p, s, f), x, 1e-9, `${p} ${s} ${f}`);
  close(re('fwx', 'a', 1e9), 44, 0.2, 'about 20 dB per decade above 100 MHz');
  assert.equal(re('gndm', 'a', 1e6), null, 'ground equipment starts at 2 MHz'); assert.equal(re('helx', 'af', 1e6), null, 'Air Force aircraft start at 2 MHz'); assert.equal(re('fwx', 'a', 19e9), null);
  for (const [u, r] of [[28, 0], [115, 6], [220, 9], [270, 10], [440, 12]]) {
    close(E.condLimit('ce' + u, 10e3), 94 + r, 1e-9); close(E.condLimit('ce' + u, 500e3), 60 + r, 1e-9); close(E.condLimit('ce' + u, 10e6), 60 + r, 1e-9);
  }
  close(E.condLimit('ce28', 100e3), 74, 0.05, 'the figure passes 74 dBµV at 100 kHz');
  assert.equal(E.condLimit('ce28', 11e6), null); assert.equal(E.condLimit('ce28', 9e3), null);
  assert.deepEqual([500, 5e3, 100e3, 1e6, 100e6, 2e9].map(E.milRBW), [10, 100, 1e3, 10e3, 100e3, 1e6], 'bandwidths of Table II');
});
test('MIL-STD-461H test levels: RS103 of Table XI, CS114 curves of Figure CS114-1 chosen by Table VI, higher level at a boundary', () => {
  const rs = (p, s) => [10e6, 100e6, 5e9, 30e9].map((f) => E.milRS(p, s, f)).join(' ');
  for (const [p, s, x] of [['fwx', 'af', '200 200 200 200'], ['fwl', 'a', '200 200 200 200'], ['fws', 'n', '200 200 200 60'], ['heli', 'af', '20 20 60 60'], ['sha', 'n', '200 200 200 200'], ['subx', 'n', '200 200 200 200'],
    ['shb', 'n', '10 10 10 10'], ['shn', 'n', '50 10 10 10'], ['subi', 'n', '5 10 10 10'], ['gndm', 'a', '50 50 50 50'], ['gndf', 'n', '10 10 50 50'], ['gndm', 'af', '10 10 50 50'], ['spc', 'n', '20 20 20 20']]) assert.equal(rs(p, s), x, `${p} ${s}`);
  assert.equal(E.milRS('subi', 'n', 30e6), 10); assert.equal(E.milRS('gndm', 'a', 1e6), null);
  // flat part and end points of the five curves
  [[37, 77, 69], [43, 83, 75], [49, 89, 81], [57, 97, 89], [69, 109, 101]].forEach(([a, b, c], i) => { const L = E.csLine(i + 1); close(E.logLine(L, 10e3), a, 1e-9); close(E.logLine(L, 5e6), b, 1e-9); close(E.logLine(L, 200e6), c, 1e-9); });
  const cs = (p, s) => (E.milPlat(p).cs[s] || ['none']).join(' ');
  for (const [p, s, x] of [['fwx', 'a', '5 5 5'], ['fwl', 'a', '5 5 5'], ['fwl', 'n', '3 5 5'], ['fwl', 'af', '3 3 3'], ['sha', 'a', '2 5 5'], ['subx', 'n', '2 5 5'], ['shb', 'n', '2 2 2'], ['shn', 'n', '2 4 2'], ['subi', 'n', '1 1 2'],
    ['gndm', 'a', '3 4 4'], ['gndf', 'n', '2 2 2'], ['gndf', 'af', '2 2 2'], ['spc', 'a', '3 3 3'], ['shb', 'af', 'none']]) assert.equal(cs(p, s), x, `${p} ${s}`);
  assert.equal(E.milCSpower('shb', 'a'), 77); assert.equal(E.milCSpower('subi', 'n'), 77); assert.equal(E.milCSpower('subi', 'a'), null); assert.equal(E.milCSpower('gndm', 'n'), null);
  const { ro } = h.run('mil', 0);
  close(dB(ro['Margin of your equipment']), 4, 0.01); close(dB(ro['Shielding needed']), 20 * Math.log10(50 / 3), 0.05);
  close(dB(ro['Cable filtering needed']), 97 - (8 * Math.log(100 / 30)) / Math.log(200 / 30) - 60, 0.05);
  for (const p of E.MIL) for (const svc of ['a', 'n', 'af']) for (const f of [0.004, 0.01, 2, 30, 1000, 18000, 40000]) for (const x of Object.values(h.run('mil', null, { plat: p.id, svc, f }).ro)) assert.ok(!/NaN|undefined|Infinity|null/.test(x), `${p.id} ${svc} ${f}: ${x}`);
});
test('Mains filter against CE102: checked from the lowest noise frequency, and CISPR never below 150 kHz', () => {
  const m = (o) => { const r = h.run('mainsfilter', null, o); return [dB(Object.values(r.ro)[0]), Object.values(r.sub)[0]]; };
  assert.ok(Object.keys(h.run('mainsfilter', null, { lim: 'ce28' }).ro)[0].includes('CE102'));
  close(m({ lim: 'ce115' })[0] - m({ lim: 'ce28' })[0], 6, 0.02, '115 V has 6 dB more');
  assert.equal(m({ fs: 20 })[0], m({ fs: 150 })[0], 'CISPR starts at 150 kHz');
  assert.ok(m({ lim: 'ce28', fs: 20 })[0] < m({ lim: 'ce28', fs: 150 })[0] - 10, 'a lower switching frequency is harder to filter');
});

/* ---------------- units ---------------- */
test('Units: 0 dBm = 107 dBµV in 50 Ω, E = H + 51.5 dB, near/far boundary λ/2π, mismatch uncertainty', () => {
  close(E.dBm2dBuV(0, 50), 107, 0.02, '0 dBm');
  const r = h.run('units', null, { lv: 0, lu: 'dBm', Z: 50 });
  assert.match(r.sub['Voltage'], /^107(\.0)?\sdBµV/);
  const f = h.run('units', null, { fv: 1, fu: 'Am' });
  near(parse(f.ro['Field strength']), E.Z0, 2e-3, '1 A/m → 377 V/m');
  close(E.dBuV(E.Z0) - E.dBuV(1), 51.5, 0.03, 'E − H in dB');
  near(parse(h.run('units', null, { f: 100, er: 1 }).ro['Near/far boundary']), 0.477, 0.002, 'λ/2π at 100 MHz');
  const m = E.mismatch(0.2, 1 / 3);
  close(m.plus, 20 * Math.log10(1 + 0.2 / 3), 1e-12); close(m.minus, 20 * Math.log10(1 - 0.2 / 3), 1e-12);
  close(E.gammaFromVSWR(2), 1 / 3, 1e-12); close(E.vswrFromGamma(1 / 3), 2, 1e-12);
});

/* ---------------- PCB (D.5) ---------------- */
test('PCB, book D.5.3: microstrip 130 Ω and stripline 74 Ω on 1.6 mm FR4 with a 0.3 mm track; delay 56 and 69 ps/cm', () => {
  near(E.microstrip(1.6e-3, 0.3e-3, 35e-6, 4.2).Z0, 130, 0.01, 'microstrip, 35 µm copper');
  near(E.stripline(1.6e-3, 0.3e-3, 0, 4.2).Z0, 74, 0.04, 'stripline, the book formula reads 3 % low here');
  // against the exact zero-thickness stripline (Cohn, elliptic integrals), from narrow to wide tracks
  const K = (k) => { let a = 1, g = Math.sqrt(1 - k * k); for (let i = 0; i < 40; i++) [a, g] = [(a + g) / 2, Math.sqrt(a * g)]; return Math.PI / 2 / a; };
  for (const w of [0.05, 0.3, 0.75, 1.25, 3]) { const k = 1 / Math.cosh((Math.PI * w) / 2); near(E.stripline(1, w, 0, 4.2).Z0, ((30 * Math.PI) / Math.sqrt(4.2)) * K(k) / K(Math.sqrt(1 - k * k)), 0.005, 'w/b = ' + w); }
  near(E.stripline(0.4e-3, 0.3e-3, 35e-6, 4.2).Z0, 33.1, 0.01, 'thick wide track, Cohn: 33.1 Ω');
  near(E.microstrip(1, 1, 0, 4.2).tpd, 56e-12 / 1e-2, 0.03, 'microstrip delay');
  near(E.stripline(1, 1, 0, 4.2).tpd, 69e-12 / 1e-2, 0.03, 'stripline delay');
  const { ro } = h.run('pcb', 'Book D.5.3');
  near(parse(ro['Microstrip Z₀']), 130, 0.01, 'module, microstrip with 35 µm copper');
  // loading: device capacitance equal to the line's own halves Z0 by √2 and multiplies the delay by √2
  const ms = E.microstrip(1.6e-3, 0.3e-3, 35e-6, 4.2), ld = E.loaded(ms, ms.tpd / ms.Z0);
  near(ld.Z0, ms.Z0 / Math.SQRT2, 1e-12); near(ld.tpd, ms.tpd * Math.SQRT2, 1e-12);
});

test('PCB: inductance formulas, about 20 nH per inch of wire, L₁ + L₂ − 2M equals the pair formula', () => {
  const Lin = E.Lwire(0.0254, 0.5e-3) * 1e9;
  assert.ok(Lin > 17 && Lin < 26, `1 inch of 0.5 mm wire: ${Lin} nH (rule of thumb 20 nH)`);
  for (const [l, d, D] of [[0.1, 1e-3, 5e-3], [0.5, 0.5e-3, 2e-2]]) near(2 * E.Lwire(l, d) - 2 * E.Mpair(l, D), E.Lpair(l, d, D), 1e-12, 'pair');
  near(E.LoverPlane(1e-3, 0.25e-3), 2e-7 * Math.log(16), 1e-12, 'wire over plane, per metre');
  near(E.LplaneReturn(0.2e-3, 0.3e-3) * 1e-2, 5 * (0.2 / 0.3) * 1e-9, 1e-12, '5·h/w nH/cm');
});

test('Table 12.3: critical line length 45 cm for 6 ns, 22.5 cm for 3 ns, 10.5 cm for 1.4 ns at 0.067 ns/cm', () => {
  for (const [tr, l] of [[6, 0.45], [3, 0.225], [1.4, 0.105], [40, 3]]) near(E.criticalLength(tr * 1e-9, 0.067e-9 / 1e-2), l, 0.01, `${tr} ns`);
  near(parse(h.run('budget', null, { fam: 'hc' }).ro['Critical line length']), 0.448, 0.01, 'module');
});

/* ---------------- decoupling ---------------- */
test('Decoupling: C = ΔI·Δt/ΔV, target ΔV/ΔI, self-resonance 1/2π√(LC)', () => {
  const { ro, sub } = h.run('decouple', null, { dI: 500, dt: 2, dV: 50, C1: 100, esl1: 0.5, lm1: 1.5, n1: 1 });
  near(parse(ro['Minimum capacitance']), 0.5 * 2e-9 / 0.05, 1e-3);
  near(parse(ro['Target impedance']), 0.1, 1e-3);
  near(parse(ro['Self-resonance, local']), 1 / (2 * Math.PI * Math.sqrt(2e-9 * 100e-9)), 5e-3);
  assert.match(sub['Self-resonance, local'], /2\.00\snH/);
  // at self-resonance the impedance is the ESR divided by n
  const f0 = 1 / (2 * Math.PI * Math.sqrt(2e-9 * 100e-9)), z = E.Zcap(f0, 100e-9, 0.03, 2e-9, 4);
  near(z[0], 0.0075, 1e-12); close(z[1], 0, 1e-9);
});

/* ---------------- filters (D.6) ---------------- */
test('Filter, D.6.1: the designed LC filter gives the required attenuation and damping; D.6.2 translates the 50 Ω rating', () => {
  for (const [A, F, Z, zeta] of [[40, 150e3, 5, 0.7], [30, 100e6, 1000, 1], [60, 1e6, 50, 0.7]]) {
    const d = E.lcDesign(A, F, Z, zeta);
    near(d.fn, F / 10 ** (A / 40), 1e-12, 'corner');
    const IL = E.lcResponse(F, d.L, d.C, 0, Z).IL;
    close(IL, A + 20 * Math.log10(Math.hypot(1 - 10 ** (-A / 20), 2 * zeta * 10 ** (-A / 40))), 1e-6, 'IL at F');
    assert.ok(Math.abs(IL - A) < 1, `attenuation ≈ ${A} dB (${IL})`);
  }
  const { ro } = h.run('filter', null, { A: 40, F: 1000, Zo: 50, zeta: 0.7, ser: 'exact', Rs: 0, RL: 50 });
  near(parse(ro['Damping in the real circuit']), 0.7, 1e-3, 'damping with R_S = 0, R_L = Z_out');
  close(dB(ro['Attenuation at the requirement']), 40, 0.5);
  // underdamped preset shows insertion gain
  assert.ok(parse(h.run('filter', 'Light damping').ro['Damping in the real circuit']) < 0.5);
  for (const IL of [10, 30, 60]) close(E.filterIL(IL, 50, 50), IL, 1e-9, '50 Ω gives the rating');
  assert.ok(E.filterIL(50, 1, 1) < 25, 'a 50 dB filter in a 1 Ω circuit gives much less');
  assert.equal(E.eSeries(4.4e-6, 'E12'), 4.7e-6); assert.equal(E.eSeries(0.0153, 'E12'), 0.015); assert.equal(E.eSeries(1.9, 'E6'), 2.2);
});

/* ---------------- shielding (D.4, §14.1) ---------------- */
test('Shielding, D.4: skin depth 66 µm (Cu, 1 MHz) and 0.015 mm (Al, 30 MHz), B = −0.53 dB at t = δ, R = 108 dB for Cu at 1 MHz', () => {
  near(E.skinDepth(1e6, 1, 1), 66e-6, 0.01); near(E.skinDepth(100e6, 1, 1), 6.6e-6, 0.01); near(E.skinDepth(30e6, 1, 0.61), 0.015e-3, 0.04);
  close(E.rereflection(1, 1), -0.53, 0.01); close(E.rereflection(2, 1), -0.03, 0.01); close(E.absorption(1, 1), 8.69, 1e-9);
  close(E.reflection(1e6, 1, 1, 100, 'P'), 108, 1e-9, 'plane wave');
  // near field: electric reflection above, magnetic below the plane-wave value; equal beyond λ/2π
  const f = 1e6, r = 0.1;
  assert.ok(E.reflection(f, 1, 1, r, 'E') > E.reflection(f, 1, 1, r, 'P') && E.reflection(f, 1, 1, r, 'H') < E.reflection(f, 1, 1, r, 'P'));
  close(E.reflection(1e9, 1, 1, 1, 'H'), E.reflection(1e9, 1, 1, 1, 'P'), 1e-9, 'far field at 1 GHz, 1 m');
  // steel absorbs more than copper of the same thickness at 100 kHz (constant µr)
  assert.ok(E.sheetSE(1e5, 450, 0.1, 1e-3, 1, 'P').A > E.sheetSE(1e5, 1, 1, 1e-3, 1, 'P').A);
});

test('Shielding, §14.1.3: a slot of λ/2 gives 0 dB, 100 holes cost 20 dB, the leakages add', () => {
  close(E.apertureSE(E.c0, 0.5), 0, 1e-9, 'L = λ/2');
  close(E.apertureSE(E.c0 / 10, 0.5), 20, 1e-9, 'ten times lower frequency');
  close(E.apertureSE(30e6, 0.004, 1) - E.apertureSE(30e6, 0.004, 100), 20, 1e-9, '100 holes');
  close(E.combineSE(40, 40), 40 - 20 * Math.log10(2), 1e-9, 'two equal leaks');
  close(E.combineSE(200, 30), 30, 1e-6, 'the worse one decides');
  const { ro } = h.run('shield', 'Steel case with a 10 cm slot', { f: 300 });
  close(dB(ro['Apertures']), 20 * Math.log10(E.lambda(300e6) / 0.2), 0.05, '10 cm slot at 300 MHz');
  assert.match(h.run('shield', 'Book Fig. 14.2').ro['Sheet alone'], /dB/);
});

/* ---------------- framework ---------------- */
/* ---------------- vents and enclosures (§14.2.3.2, Fig. 14.14, §14.1.3.1, eqs. 14.3–14.4) ---------------- */
const grille = (shape, grid, d, p, t = 1, W = 100, H = 100, sl) => E.grille({ shape, grid, d: d * 1e-3, p: p * 1e-3, t: t * 1e-3, W: W * 1e-3, H: H * 1e-3, sl: sl && sl * 1e-3 });
test('Vents: open area of Rv 3-5 is 32.6 %, Rg 3-5 28.3 %, Qg 4-5 64 %; hexagons on their own grid (s/p)²', () => {
  close(grille('r', 'v', 3, 5).oa, 0.3265, 5e-4, 'Rv 3-5');
  close(grille('r', 'g', 3, 5).oa, 0.2827, 5e-4, 'Rg 3-5');
  close(grille('q', 'g', 4, 5).oa, 0.64, 1e-9, 'Qg 4-5');
  close(grille('h', 'v', 3, 4).oa, 0.5625, 1e-9, 'hex 3-4');
});

test('Vents, Fig. 14.14: cut-off 58.6 GHz for a 3 mm hole and 37.5 GHz for 4 mm square; 32 dB per diameter of depth; t/w = 4 gives over 100 dB', () => {
  near(grille('r', 'v', 3, 5).fc, 58.6e9, 2e-3, 'round 3 mm');
  near(grille('q', 'g', 4, 5).fc, 37.47e9, 2e-3, 'square 4 mm');
  near(E.depthLoss(1e6, grille('r', 'v', 3, 5, 3)), 32, 0.01, 't = d, round');
  near(E.depthLoss(1e6, grille('q', 'g', 4, 5, 4)), 27.3, 0.01, 't = w, square');
  assert.ok(E.depthLoss(1e9, grille('h', 'v', 3.2, 3.25, 12.8)) > 100, 'honeycomb t/w = 4');
  assert.equal(E.depthLoss(70e9, grille('r', 'v', 3, 5)), 0, 'nothing above cut-off');
  close(E.lambda(1e9) / 2, 0.15, 1e-3, 'below 1 GHz a 15 cm tube is below cut-off');
});

test('Vents, §14.2.3.2: 100 holes of 4 mm are 20 dB worse than one; holes beyond λ/2 of each other add nothing', () => {
  const g = grille('r', 'g', 4, 6, 0.5, 60, 60);
  assert.equal(g.nTot, 100);
  close(E.holeSE(1e9, g) - E.grilleSE(1e9, g, true), 20, 1e-9, '100 holes');
  const big = grille('r', 'v', 4, 6, 1, 1000, 1000);
  close(E.nEff(10e9, big), Math.pow(E.lambda(10e9) / 2, 2) / big.cell, 1e-9, 'patch of λ/2 at 10 GHz');
  assert.ok(E.grilleSE(10e9, big) > 10 && E.grilleSE(10e9, big, true) === 0, 'the far holes do not count');
  const { ro } = h.run('vent', 'Book: 100');
  close(dB(ro['One hole']) - dB(ro['Grille shielding']), 20, 0.1, 'module, worst case');
});

test('Vents: Idelchik ζ = 4.0 at 50 % open area; the pressure drop rises as the open area falls', () => {
  close(E.perfZeta(0.5), 4.0, 0.01);
  assert.ok(E.perfDP(0.25, 2) > 3.5 * E.perfDP(0.5, 2));
});

test('Vents: the pattern search returns patterns that meet the target, most open first, and none more open that also does', () => {
  const o = { t: 1e-3, W: 0.12, H: 0.12, f: 1e9, target: 30, web: 1e-3, dmin: 1, all: false };
  const r = E.ventOptimize(o);
  assert.ok(r.best.length === 5);
  for (let i = 0; i < r.best.length; i++) {
    assert.ok(r.best[i].se >= 30 && r.best[i].p - r.best[i].d >= 1e-3 - 1e-9 && r.best[i].d >= 1e-3 - 1e-12, r.best[i].name);
    if (i) assert.ok(r.best[i].oa <= r.best[i - 1].oa);
  }
  // brute force over the same grid: nothing more open meets the target
  for (const [shape, grid] of E.VENT_SHAPES) for (const d of E.HOLES) if (d >= 1e-3) for (let p = d + 1e-3; p <= 3 * d; p += 1e-4) {
    const g = E.grille({ shape, grid, d, p, t: 1e-3, W: 0.12, H: 0.12 });
    if (E.grilleSE(1e9, g) >= 30) assert.ok(g.oa <= r.best[0].oa + 1e-9, `${E.grilleName(g)} is more open`);
  }
  assert.equal(E.grilleName({ shape: 'r', grid: 'v', d: 3e-3, p: 5e-3 }), 'Rv 3-5');
  assert.equal(E.ventOptimize({ ...o, target: 300 }).best.length, 0, 'an impossible target finds nothing');
});

test('Case resonances, eqs. 14.3–14.4: 480 × 133 × 400 mm box at 488 MHz, a cube of side l at 212/l MHz', () => {
  const m = E.cavityModes(0.48, 0.133, 0.4, 3);
  near(m[0].f, 488e6, 3e-3, 'lowest');
  assert.deepEqual([m[0].k, m[0].m, m[0].n], [1, 0, 1]);
  near(E.cavityModes(1, 1, 1, 1)[0].f, 212e6, 3e-3, 'cube of 1 m');
  assert.ok(E.cavityModes(0.3, 0.2, 0.25, 10).every((x) => (x.k === 0) + (x.m === 0) + (x.n === 0) <= 1));
});

test('Box with a slot, book Fig. 14.3(c): negative SE at 488 and 812 MHz, about 37 dB at 200 MHz for p = 120 mm; Robinson 1998 box at 707 MHz', () => {
  const o = { a: 0.48, b: 0.133, d: 0.4, l: 0.1, w: 0.02, t: 1.5e-3, p: 0.12 };
  const minIn = (oo, f0, f1) => { let m = [Infinity, 0]; for (let f = f0; f <= f1; f += 0.25e6) { const s = E.boxSlotSE(f, oo); if (s < m[0]) m = [s, f]; } return m; };
  for (const [f0, f1, fr] of [[450e6, 530e6, 488e6], [780e6, 840e6, 812e6]]) { const [s, f] = minIn(o, f0, f1); assert.ok(s < 0, `negative near ${fr}`); near(f, fr, 0.01, 'dip'); }
  close(E.boxSlotSE(200e6, o), 37, 4, 'p = 120 mm at 200 MHz');
  close(E.boxSlotSE(100e6, o), 45, 4, 'p = 120 mm at 100 MHz');
  assert.ok(E.boxSlotSE(200e6, { ...o, p: 0.03 }) < E.boxSlotSE(200e6, o), 'closer to the slot leaks more');
  assert.ok(E.boxSlotSE(200e6, { ...o, w: 0.002 }) > E.boxSlotSE(200e6, o), 'a narrower slot leaks less, not by much');
  near(minIn({ a: 0.3, b: 0.12, d: 0.3, l: 0.1, w: 0.005, t: 1.5e-3, p: 0.15 }, 600e6, 800e6)[1], 707e6, 0.01, 'Robinson box');
  const { ro } = h.run('vent', 'Book Fig. 14.3');
  assert.ok(ro['Inside the case, through the slot'] !== undefined); near(parse(ro['Lowest case resonance']), 488e6, 3e-3, 'module');
});

test('Capacitance, D.5.1 and §10.1.1.3: two wires 0.1 in apart, insulated, about 50 pF/m; plates ε0·A/d; a sphere 1.1·r pF', () => {
  near(E.Ctwin(1e-3, 2.54e-3, 2.8) * 1e12, 50, 0.05); // book: "about 50 pF per metre"
  near(E.Cplates(1e-4, 1e-2) * 1e12, 0.0885, 1e-3); // 1 cm² at 1 cm
  near(E.Csphere(0.01) * 1e12, 1.1, 0.02); // r = 1 cm
  near(E.Ccoax(1, Math.E) * 1e12 / 100, 2 * Math.PI * 0.0885, 1e-3);
  near(E.Mplane(2e-3, 1e-3) * 1e9 / 100, Math.log(2), 1e-9); // 0.001·ln(1 + (2h/D)²) µH/cm
});

test('Crosstalk, eqs. 10.4–10.8: the parts add at the near end and subtract at the far end; capacitive coupling grows with the victim impedance', () => {
  const o = { VL: 1e9, I: 1e7, C: 2e-12, M: 50e-9, RS2: 100, RL2: 1e4 };
  const x = E.crosstalk(o), IC = 2e-3, VM = 0.5, k = 1 / (100 + 1e4);
  near(x.ne, (IC * 1e4 + VM) * 100 * k, 1e-12);
  near(x.fe, (IC * 100 - VM) * 1e4 * k, 1e-12);
  near(x.ne, x.neC + x.neL, 1e-12);
  near(x.fe, x.neC + x.feL, 1e-12); // eq. 10.4: VFE(C) = VNE(C)
  const hi = E.crosstalk({ ...o, RS2: 1000, RL2: 1e5 });
  assert.ok(hi.neC > 9 * x.neC && Math.abs(hi.neL - x.neL) < 1e-9 * Math.abs(x.neL) + 1e-9, 'electric coupling rises with Z, magnetic does not');
});

test('Transients: ESD 3.75 A/kV at 0.8 ns rise, 2 A/kV at 30 ns, 1 A/kV at 60 ns; surge 1.2/50 and 8/20 µs; burst 5/50 ns', () => {
  const s = E.pulseStats(E.transient('esd', 4), 8000);
  near(s.pk, 15, 0.02); near(s.rise, 0.8e-9, 0.05); near(E.esdI(30e-9, 4), 8, 0.02); near(E.esdI(60e-9, 4), 4, 0.02);
  const times = (fn, T, lo, hi) => { const N = 40000, t = [], y = []; for (let k = 0; k <= N; k++) { t.push((T * k) / N); y.push(fn((T * k) / N)); }
    const ip = y.indexOf(Math.max(...y)), up = (lv) => { const k = y.findIndex((q) => q >= lv); return t[k]; }, dn = (lv) => { let k = ip; while (y[k] > lv) k++; return t[k]; };
    const d = up(hi) - up(lo); return { d, up, dn }; };
  const v = times(E.surgeV, 100e-6, 0.3, 0.9), T1v = 1.67 * v.d; near(T1v, 1.2e-6, 0.02); near(v.dn(0.5) - (v.up(0.3) - 0.5 * v.d), 50e-6, 0.02);
  const i = times(E.surgeI, 60e-6, 0.1, 0.9), T1i = 1.25 * i.d; near(T1i, 8e-6, 0.02); near(i.dn(0.5) - (i.up(0.1) - 0.125 * i.d), 20e-6, 0.02);
  const b = times(E.eftShape, 300e-9, 0.1, 0.9); near(b.d, 5e-9, 0.03); near(b.dn(0.5) - b.up(0.5), 50e-9, 0.02);
  near(E.pulseStats(E.transient('surge', 2, 2)).pk, 1000, 0.01); // 2 kV through 2 Ω
  near(E.pulseStats(E.transient('eft', 4)).pk, 40, 0.01); // half of 4 kV into 50 Ω
});

test('Induced voltage, eqs. 10.2 and 10.14: B = 0.2·I/r µT; V = M·di/dt with M of a loop beside a straight conductor', () => {
  near(E.Bwire(100, 1) * 1e6, 20, 1e-9);
  near(E.Mline(0.05, 0.02, 0.05), 2e-7 * 0.05 * Math.log(0.07 / 0.05), 1e-9);
  const r = h.run('transient', 0, {});
  const s = E.pulseStats(E.transient('esd', 4)), M = E.Mline(0.05, 0.02, 0.05);
  near(parse(r.ro['Voltage induced in the loop']), M * s.dmax, 5e-3);
});

test('Ferrite, eqs. 13.2–13.3: 100 Ω between 10 Ω gives −15.6 dB, between 150 Ω −2.5 dB; at the peak the sleeve is resistive', () => {
  near(E.ferriteAtt([100, 0], 10, 10), -15.56, 2e-3);
  near(E.ferriteAtt([100, 0], 150, 150), -2.5, 4e-3);
  const p = E.ferriteRLC({ kind: 'sleeve', Z: 100, fp: 100e6, N: 1 }), z = E.Zrlc(100e6, p);
  near(z[0], 100, 1e-9); assert.ok(Math.abs(z[1]) < 1e-6);
  near(parse(h.run('ferrite', 0).ro.Attenuation), 15.56, 5e-3);
  near(parse(h.run('ferrite', 1).ro.Attenuation), 2.5, 4e-3);
  const p2 = E.ferriteRLC({ kind: 'sleeve', Z: 100, fp: 100e6, N: 2 }); near(p2.R, 400, 1e-9);
});

test('Mains, eq. 13.4 and eq. 8.1: leakage V·2πfC·1.2; 23 A inrush gives dmax 4 % on 0.4 Ω', () => {
  near(E.leakage(250, 50, 4.7e-9) * 1e3, 250 * 2 * Math.PI * 50 * 4.7e-9 * 1.2 * 1e3, 1e-12);
  const fl = E.flicker({ ph: 1, pf: 1, fn: 50, Ipk: 23, Iss: 0, tau: 0.02, Un: 230, T: 1, dlim: 4 });
  near(fl.Imax, 23, 1e-9); near(fl.dmax, 4, 1e-9);
  near(E.yMax(4.5e-9), 3.3e-9, 1e-9); near(E.yMax(4.7e-9), 4.7e-9, 1e-9);
  const r = h.run('mains', 1); near(parse(r.ro['Maximum voltage change dmax']), 4, 1e-3);
});

test('Measurement, §6.2 and Fig. 6.7: an analyser (+13 dBµV in 120 kHz) with 25 dB/m and 3 dB at 1 GHz floors at 41 dBµV/m, 4 dB above Class B at 10 m', () => {
  near(E.noiseFloor(120e3, 29.2), 13, 2e-3);
  const r = h.run('chain', 0);
  near(parse(r.ro['System noise floor']), 41, 2e-3);
  near(parse(r.ro['Margin to the limit']), 37 - (10 + 25 + 3), 1e-6);
  assert.ok(parse(h.run('chain', 1).ro['System noise floor']) < 41 - 15, 'a 25 dB preamp lowers the floor by about its gain less its noise figure');
  near(E.afFromGain(100, 0), 10.21, 1e-3); // D.2.2: an isotropic antenna at 100 MHz
  near(E.cascadeNF([{ nf: 3, g: -3 }, { nf: 29.2, g: 0 }]), 32.2, 1e-9); // loss adds directly
});

test('Fields, book D.3.5 and D.3.6: loop 131.6e-16·f²·A·I/R, monopole 4π·1e-7·f·I·L/R, near-field impedances, half-wave cable 60·I/R', () => {
  const f = 100e6;
  near(E.dipole('m', f, 1e-3 * 1e-3, 100, Math.PI / 2).E, (131.6e-16 * f * f * 1e-3 * 1e-3) / 100, 0.01, 'small loop, far field');
  near(E.dipole('e', f, 2 * 0.1 * 1e-3, 100, Math.PI / 2).E, (4 * Math.PI * 1e-7 * f * 1e-3 * 0.1) / 100, 0.01, 'monopole over ground = dipole of twice the length');
  near(E.dipole('e', 1e6, 1, 1, Math.PI / 2).Zw, 1 / (2 * Math.PI * 1e6 * E.EPS0 * 1), 0.01, 'wire near field 1/(2πfε₀r)');
  near(E.dipole('m', 1e6, 1, 1, Math.PI / 2).Zw, 2 * Math.PI * 1e6 * E.MU0 * 1, 0.01, 'loop near field 2πfµ₀r');
  near(E.dipole('e', 1e8, 1, 100, Math.PI / 2).Zw, E.Z0, 0.01, 'far field 377 Ω');
  near(E.cablePeak(150e6, 1, 1e-3, 10).E, (60 * 1e-3) / 10, 0.01, 'half-wave cable');
});

test('Field to line, App. D.5.4: Z₀ = 276·log(2b/a); at low frequency case (c) is the loop β·s·b·Z2/(Z1+Z2); matched source end nulls case (b)', () => {
  const o = { s: 1, b: 0.01, a: 0.001, Z1: 50, Z2: 150 }, f = 1e6, x = E.fieldToLine(o, f);
  near(x.Z0, 276 * Math.log10(20), 1e-9, 'Z0');
  near(x.c, ((2 * Math.PI * f) / E.c0) * 1 * 0.01 * (150 / 200), 0.01, 'case (c) loop');
  const m = E.fieldToLine({ ...o, Z1: x.Z0 }, 50e6);
  assert.ok(m.b < 1e-12, 'case (b) with Z1 = Z0');
});

test('Waveform: the FFT of an ideal trapezoid gives its exact harmonics; the fit finds its edges and duty', () => {
  const T = 100e-9, N = 1000, dt = T / N, y = [];
  const ed = (t, tr) => Math.min(1, Math.max(0, t / tr));
  for (let i = 0; i < N; i++) { const t = i * dt; y.push(5 * (ed(t, 5e-9) - ed(t - 50e-9, 5e-9))); }
  const h = E.harmonics(y, dt, 'none'), w = E.trapezoid(1 / T, 0.5, 5e-9, 5e-9, 5);
  [1, 3, 5, 9].forEach((n) => near(h.a[n - 1], E.harmonic(w, n), 0.02, `harmonic ${n}`));
  const fit = E.fitTrapezoid(y, dt);
  near(fit.A, 5, 1e-6, 'amplitude'); near(fit.tr, 4e-9, 0.03, '10–90 % rise of a 5 ns ramp'); near(fit.duty, 0.5, 0.01, 'duty');
});

test('Mains filter: a 100 µH / 0.47 µF section gives about 40 dB differential loss at 150 kHz; the choke resonance falls with its winding capacitance', () => {
  const o = { Cx1: 0.47e-6, Cx2: 0.47e-6, Cy: 4.7e-9, L: 4.7e-3, Llk: 100e-6, Cw: 20e-12, esl: 10e-9, Rdm: 2, Ccm: 300e-12 };
  const a = E.mainsFilterIL(o, 150e3);
  close(a.dm, 40, 3, 'DM loss at 150 kHz');
  assert.ok(a.cm > 20, 'CM loss at 150 kHz');
  const none = E.mainsFilterIL({ ...o, Cx1: 1e-15, Cx2: 1e-15, Cy: 1e-15, L: 1e-12, Llk: 1e-12 }, 1e6);
  close(none.dm, 0, 0.1, 'no filter, DM'); close(none.cm, 0, 0.1, 'no filter, CM');
});

test('Suppressors: the clamp follows the datasheet point; a gas tube lets through its sparkover voltage; energy rises with clamp voltage', () => {
  const mov = { type: 'mov', Vn: 430, Vc: 710, Ic: 50 };
  near(E.clampV(mov, 50), 710, 1e-6, 'MOV at its test current'); near(E.clampV(mov, 1e-3), 430, 1e-6, 'MOV at 1 mA');
  const r = E.suppress({ src: 'surge', Vp: 2000, Zs: 2, dev: mov });
  near(r.ipk * 2 + E.clampV(mov, r.ipk), 2000, 0.01, 'load line at the peak');
  const g = E.suppress({ src: 'surge', Vp: 2000, Zs: 12, dev: { type: 'gdt', Vs: 600, Varc: 20 } });
  near(g.vpk, 600, 1e-6, 'gas tube sparkover');
  const lo = E.suppress({ src: 'ring', Vp: 6000, Zs: 30, dev: { type: 'mov', Vn: 240, Vc: 500, Ic: 200 } }).en;
  const hi = E.suppress({ src: 'ring', Vp: 6000, Zs: 30, dev: { type: 'mov', Vn: 480, Vc: 1000, Ic: 200 } }).en;
  assert.ok(hi > 1.3 * lo && lo > 0.5 && lo < 0.8, `ring wave energy ${lo} J (book Table 13.3 design value 0.8 J)`);
});

test('Harmonics, EN 61000-3-2: Class A, B (×1.5), C (% of I1) and D (mA/W, capped by Class A) limits; a sine has no harmonics', () => {
  near(E.harmLimit('A', 3), 2.3, 1e-9); near(E.harmLimit('A', 21), (0.15 * 15) / 21, 1e-9); near(E.harmLimit('A', 10), (0.23 * 8) / 10, 1e-9);
  near(E.harmLimit('B', 5), 1.71, 1e-9);
  near(E.harmLimit('C', 3, 100, 1, 0.9), 0.27, 1e-9); near(E.harmLimit('C', 11, 100, 1, 0.9), 0.03, 1e-9);
  near(E.harmLimit('D', 3, 200), 0.68, 1e-9); near(E.harmLimit('D', 3, 600), 2.04, 1e-9); near(E.harmLimit('D', 15, 600), (0.15 * 15) / 15, 1e-9);
  const s = E.mainsCurrent({ kind: 'rect', w: 180, V: 230, P: 230 });
  near(s.I1, 1, 1e-3, 'I1 of a sine'); assert.ok(s.thd < 1e-3, 'THD of a sine'); near(s.pf, 1, 1e-3, 'power factor');
});

test('Scan, book 6.1.3: 10 → 120 kHz adds 10.8 dB of noise; quasi-peak 150 kHz – 30 MHz at 4.5 kHz steps and 3 × 160 ms is 53 minutes', () => {
  close(10 * Math.log10(120e3 / 10e3), 10.8, 0.05, 'eq. 6.1');
  close(E.scanTime(150e3, 30e6, 4.5e3, 3 * E.bandOf(1e6)[5]) / 60, 53, 0.5, 'eq. 6.2');
  close(parseFloat(h.run('scan', 0).ro['Scan time']), 53, 0.5, 'module, in minutes');
});

test('80/80 rule, eq. 2.1: k from 2.04 (n = 3) to 1.20 (n = 12); X + kS against L; Table 2.1', () => {
  assert.equal(E.K8080[3], 2.04); assert.equal(E.K8080[12], 1.2);
  close(dB(h.run('sampling', 0).ro['X + k·S']), 36 + 1.52 * 2, 0.05, 'pass case');
  assert.equal(h.run('sampling', 1).ro['Counting failures'], 'passes');
  assert.equal(JSON.stringify(E.BINOM8080), '[[7,0],[14,1],[20,2],[26,3],[32,4]]');
});

test('every module runs with its defaults, every preset and every option, with finite readouts', () => {
  for (const m of TK.modules) {
    const runs = [[null], ...(m.presets || []).map((_, i) => [i])];
    for (const d of m.inputs) if (d.options) for (const o of d.options) runs.push([null, { [d.id]: o[0] }]);
    for (const [p, over] of runs) {
      const { list } = h.run(m.id, p, over);
      assert.ok(list.length > 0, `${m.id} ${p}: no readouts`);
      for (const r of list) assert.ok(!/NaN|undefined|Infinity/.test(String(r.value) + (r.sub || '')), `${m.id} ${p} ${JSON.stringify(over)}: "${r.label}" = ${r.value} ${r.sub || ''}`);
    }
  }
});

test('Design file: save, open in a fresh browser, and reject invalid values', () => {
  const a = load();
  a.TK.store.set('emission', a.values('emission', 0, { A: 2.5 }));
  a.TK.store.set('shield', a.values('shield', 'Vent'));
  const file = JSON.parse(JSON.stringify(a.TK.designData()));
  assert.equal(file.format, 'emi-emc-calculators');
  const b = load(), plain = (x) => JSON.parse(JSON.stringify(x));
  const r = b.TK.designApply(file);
  assert.deepEqual(plain(r.skipped), []);
  for (const k of ['emission', 'shield']) assert.deepEqual(plain(b.TK.store.get(k)), plain(a.TK.store.get(k)), `${k} restored`);
  const c = load();
  const rc = c.TK.designApply({ format: 'emi-emc-calculators', version: 1, data: { emission: { A: '<script>', lim: 'nonsense', f0: 33 }, evil: { x: 1 } } });
  assert.deepEqual(plain(rc.skipped).sort(), ['emission.A', 'emission.lim', 'evil'].sort());
  assert.equal(c.TK.moduleValues('emission').f0, 33);
  assert.throws(() => c.TK.designApply({ format: 'other', data: {} }), /not an EMI\/EMC Design Calculators file/);
});

test('Share link: carries every input of a module to a fresh browser', () => {
  const a = load();
  a.TK.store.set('filter', a.values('filter', 0, { zeta: 0.9 }));
  const hash = a.TK.shareHash('filter');
  assert.match(hash, /^#filter\?s=[A-Za-z0-9_-]+$/);
  const b = load({ 'emc:filter': JSON.stringify({ zeta: 2, A: 20 }) });
  assert.equal(b.TK.shareApply(hash), 'filter');
  const plain = (x) => JSON.parse(JSON.stringify(x));
  assert.deepEqual(plain(b.TK.moduleValues('filter')), plain(a.TK.moduleValues('filter')));
  assert.equal(b.TK.shareApply('#nosuchmodule?s=e30'), null);
});

test('Reference design: a second run with pinned inputs shows up in the readouts', () => {
  const v = h.values('emission', 0);
  TK.refSet('emission', null);
  TK.refAdd('emission', { ...v, A: v.A * 4 });
  const ghost = { querySelector: () => ({ innerHTML: '' }) };
  const caps = TK.refRun(TK.byId.emission, ghost);
  assert.equal(caps.length, 1);
  close(dB(caps[0].ro['Differential mode margin']), dB(h.run('emission', 0).ro['Differential mode margin']) - 12.04, 0.02, 'four times the area is 12 dB');
  TK.refSet('emission', null);
});

test('Translations: every interface string is translated in DE/NL/TR/ES, with the same HTML tags', () => {
  const { strings } = require('../tools/i18n-strings.js');
  const fs = require('fs'), path = require('path'), vm = require('vm');
  const list = strings();
  const tags = (x) => (x.match(/<[^>]+>/g) || []).sort().join('');
  for (const lang of TK.langs.filter((l) => l !== 'en')) {
    const ctx = {}; ctx.window = ctx;
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'js/i18n', lang + '.js'), 'utf8'), ctx);
    const d = ctx.TK_I18N[lang];
    const missing = list.filter((x) => !d[TK.key(x)]);
    assert.deepEqual(missing, [], `${lang}: untranslated strings`);
    for (const x of list) {
      assert.equal(tags(d[TK.key(x)]), tags(x), `${lang}: HTML tags differ in "${x.slice(0, 50)}"`);
      for (const ph of ['#', '{}']) assert.equal(d[TK.key(x)].split(ph).length, x.split(ph).length, `${lang}: placeholder ${ph} in "${x}"`);
    }
  }
});

test('Experiments: every one changes its readout as the answer says', () => {
  const T = load().TK;
  assert.deepEqual([...T.groups].flatMap((x) => [...x.ids]).sort(), [...T.modules].map((m) => m.id).sort(), 'every module is in one group');
  for (const m of T.modules) {
    const L = T.learn[m.id], ids = m.inputs.map((d) => d.id);
    assert.ok(L && L.idea && L.tries.length && L.next.every((i) => T.byId[i] && i !== m.id), m.id);
    assert.ok(T.art(m.id).length > 200, `picture for ${m.id}`);
    for (const x of L.tries) {
      assert.ok(Object.keys(x.set).every((k) => ids.includes(k)), `${m.id}: ${x.q}`);
      const [ka, kb] = Array.isArray(x.ro) ? x.ro : [x.ro, x.ro], a = T.roOf(m.id, {})[ka], b = T.roOf(m.id, x.set)[kb];
      assert.ok(a && b, `${m.id}: readout ${ka}`);
      if (x.same) assert.equal(a, b, `${m.id}: ${x.q}`);
      else if (x.x) near(parse(b) / parse(a), x.x, 0.02, `${m.id}: ${x.q}`);
      else assert.ok(Math.abs(parse(b) - parse(a) - x.d) < 0.15, `${m.id}: ${x.q}: ${a} -> ${b}`);
    }
  }
});

test('Worked example: the seven steps fit together', () => {
  const T = load().TK, r = T.path.map((s) => T.roOf(s.id, s.set)), P = T.path;
  P.forEach((s, i) => s.ro.forEach((k) => assert.ok(r[i][k], `${s.id}: ${k}`)));
  assert.ok(parse(r[1]['Worst margin to the limit']) < 0, 'the first layout fails');
  assert.ok(P[4].set.A < parse(r[2]['Allowed loop area']) && P[4].set.trk < parse(r[2]['Allowed ground track']), 'the new layout stays within the budget');
  assert.ok(P[4].set.cma <= parse(r[3].Attenuation) + 0.05, `the ferrite gives what step 5 uses: ${r[3].Attenuation}`);
  const m = parse(r[4]['Worst margin to the limit']);
  assert.ok(m > 6 && Math.abs(parse(r[5]['Margin to the limit']) - m) < 0.2, `the reading is the estimate: ${m}`);
  assert.equal(P[6].set.X, P[5].set.V + 18 + 2 - P[5].set.G, 'the series has the same level');
  assert.ok(parse(r[6]['X + k·S']) < P[6].set.L);
});

const DC = (T, o) => T.dcdcIn({ ...Object.fromEntries(T.byId.dcdc.inputs.map((d) => [d.id, d.value])), ...o });

test('DC-DC: the hot-loop model matches a simulation in time', () => {
  const T = load().TK, E = T.emc, TAU = 2 * Math.PI, fs = 2e6, P = 1 / fs, te = 5e-9, D = 0.3;
  const w = E.trapezoid(fs, D, te, te, 1), s = (t) => { t = ((t % P) + P) % P; return t < te ? t / te : t < te + w.th ? 1 : t < 2 * te + w.th ? 1 - (t - te - w.th) / te : 0; };
  for (const [V, I, snub] of [[12, 0, 'off'], [12, 0, 'on'], [0, 3, 'off'], [0, 3, 'on']]) {
    const o = DC(T, { snub }), N = 12500, dt = P / N, out = [];
    const g = (t, [i, v, q]) => { const is = o.snub ? (v - q) / o.Rsn : 0; return [(V * s(t) - v - o.R * i) / o.L, (i - I * s(t) - is) / o.C, o.snub ? is / o.Csn : 0]; };
    const to = (a, b, h) => a.map((x, j) => x + h * b[j]);
    let x = [0, 0, 0];
    for (let k = 0; k < 4 * N; k++) {
      const t = k * dt, a = g(t, x), b = g(t + dt / 2, to(x, a, dt / 2)), c = g(t + dt / 2, to(x, b, dt / 2)), d = g(t + dt, to(x, c, dt));
      x = x.map((y, j) => y + (dt / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j]));
      if (k >= 3 * N) out.push(x[0]);
    }
    for (const n of [1, 7, 47, 77, 83]) { // up to the ringing at 168 MHz
      let re = 0, im = 0;
      out.forEach((y, k) => { re += y * Math.cos((TAU * n * k) / N); im += y * Math.sin((TAU * n * k) / N); });
      const k = E.dcdcLoop(o, n * fs), h = T.C.abs(k.H), m = E.harmonic(w, n) * (V * T.C.abs(k.Y) + I) * h;
      near((2 * Math.hypot(re, im)) / N / m, 1, 0.01);
    }
  }
});

test('DC-DC: input filter, stability and ringing by hand', () => {
  const T = load().TK, E = T.emc, dB = (x) => 20 * Math.log10(x);
  // far above resonance the filter divides twice: Z(Cin)·Z(Cf)/Z(Lf), half of it on each LISN arm
  const o = DC(T, { Cd: 0, esr: 0.001, esl: 0.0001, Cwf: 0.001 }), f = 500e3, w = 2 * Math.PI * f, zc = 1 / (w * 5e-6);
  near(dB(E.dcdcDM(o, f)), dB((zc * zc) / (w * 4.7e-6 - 2 * zc) / 2), 0.1);
  near(dB(E.dcdcDM(o, f, false)), dB(zc / 2), 0.1);
  // buck at 12 V, 3.3 V × 3 A, 90 %: D = 0.275, Pin = 11 W, Rin = 13.1 Ω
  const p = E.dcdcOp(DC(T, {})); near(p.D, 0.275, 1e-9); near(p.Pin, 11, 1e-9); near(p.Rin, 13.09, 0.01);
  near(p.ripple, (3 * 0.275 * 0.725) / (500e3 * 5e-6), 1e-9);
  const b = E.dcdcOp(DC(T, { topo: 'boost', Vin: 5, Vout: 12, Iout: 1 })); near(b.D, 7 / 12, 1e-9); near(b.Isw, 12 / 0.9 / 5, 1e-9);
  // an undamped step overshoots to nearly twice the voltage; a slow edge does not
  const u = E.dcdcEdge(DC(T, { te: 0.5, Rp: 0.01 }), 12).peak; assert.ok(u > 23 && u < 24, String(u));
  assert.ok(E.dcdcEdge(DC(T, { te: 100 }), 12).peak < 12.5);
  assert.ok(E.dcdcEdge(DC(T, { te: 0.5, snub: 'on' }), 12).peak < E.dcdcEdge(DC(T, { te: 0.5 }), 12).peak - 3);
});

test('DC-DC: extreme inputs stay finite, impossible ones are explained', () => {
  const h = load(), m = h.TK.byId.dcdc;
  for (const d of m.inputs.filter((q) => q.min !== undefined)) for (const x of [d.min, d.max]) {
    const r = h.run('dcdc', null, { [d.id]: x, snub: 'on' }); assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify([r.ro, r.sub])), `${d.id}=${x}`);
  }
  assert.match(h.run('dcdc', null, { Vout: 15 }).sub['Worst margin to the limit'], /below its input/);
  assert.match(h.run('dcdc', null, { topo: 'boost' }).sub['Worst margin to the limit'], /above its input/);
});

test('Axes: ticks in kHz, MHz and ns, without labels that touch', () => {
  const T = load().TK, size = (l) => 7 * l.length + 10;
  const a = T.axis([30e6, 1e9], true, 'Frequency [Hz]', 600, size);
  assert.deepEqual([...a.l], ['30 MHz', '50 MHz', '100 MHz', '200 MHz', '300 MHz', '500 MHz', '1 GHz']); assert.equal(a.title, 'Frequency');
  for (const [r, len] of [[[30e6, 1e9], 230], [[1e3, 1e10], 260], [[10e3, 30e6], 400]]) {
    const x = T.axis(r, true, 'f [Hz]', len, size), at = x.t.map((v) => (Math.log10(v / r[0]) / Math.log10(r[1] / r[0])) * len);
    assert.ok(x.t.length >= 3); for (let i = 1; i < at.length; i++) assert.ok(at[i] - at[i - 1] >= (size(x.l[i]) + size(x.l[i - 1])) / 2 - 1e-6, x.l.join());
  }
  const n = T.axis([0, 8e-8], false, 'Time [s]', 500, size); assert.equal(n.title, 'Time [ns]'); near(n.t[1] * 1e9, +n.l[1], 1e-9);
  assert.equal(T.axis([0, 40], false, 'Level [dB]', 500, size), null, 'other units keep their numbers');
  const alt = T.plotAlt({ xlabel: 'Frequency [Hz]', ylabel: 'Level [dB]', series: [{ name: 'A', x: [1e6, 1e7, 1e8], y: [1, 5, 2] }], vlines: [{ x: 1e7, label: 'peak' }] }, [1e6, 1e8], [0, 10]);
  assert.match(alt, /1 MHz – 100 MHz.*A: highest 5\.00 \(10 MHz\), lowest 1\.00 \(1 MHz\).*Marked: peak/);
});

test('Short form: only known inputs are left out, and none that a choice needs', () => {
  const T = load().TK;
  for (const [id, q] of Object.entries(T.more)) {
    const ids = T.byId[id].inputs.map((d) => d.id); assert.ok(Object.keys(q).every((k) => ids.includes(k)), id);
    assert.ok(ids.length - Object.keys(q).length >= 5, id);
  }
  const M = T.more;
  assert.ok(M.shield.sr({ mat: 'custom' }) && !M.shield.sr({ mat: 'cu' }) && M.vent.sl({ shape: 's' }) && M.suppressor.Vs({ dev: 'gdt' }) && !M.suppressor.Vs({ dev: 'mov' }));
});

test('Hero: margin against edge time', () => {
  const T = load().TK, m = [0.5, 1, 2, 4, 8, 12].map((x) => T.heroSim(x).m);
  assert.ok(m[0] < 0 && m[5] > 6, `${m}`); for (let i = 1; i < m.length; i++) assert.ok(m[i] > m[i - 1], 'slower edges are quieter');
  assert.match(T.heroVerdict(T.heroSim(0.6)), /Over/); assert.match(T.heroVerdict(T.heroSim(9.8)), /good compromise/);
  assert.match(T.heroVerdict(T.heroSim(8)), /less margin than the uncertainty/);
  // estimates are shown in whole dB with a verdict; experiments still compare the unrounded values
  const e = h.run('emission'); assert.equal(e.show['Worst margin to the limit'], '≈ −11 dB'); assert.match(e.list[0].verdict, /^Likely over/);
  assert.match(h.run('emission', null, { A: 0.5, trk: 0.3, cma: 9.5 }).list[0].verdict, /^Too close/); assert.match(h.run('emission', null, { A: 0.1, trk: 0.05, se: 20, cma: 20 }).list[0].verdict, /^Likely under/);
});

test('Scenes: the harmonics add up to the pulse, and every scene runs in all its modes', () => {
  const g = load(), T = g.TK, w = T.emc.trapezoid(25e6, 0.3, 4e-9, 7e-9, 2);
  for (const x of [1e-9, 5e-9, 13e-9, 30e-9]) assert.ok(Math.abs(T.scene.partial(w, 200, x) - T.scene.shape(w, x)) < 0.01, `t = ${x}`);
  near(Math.hypot(...T.scene.coef(w, 7)), T.emc.harmonic(w, 7), 1e-9, 'same amplitude as the model');
  for (const id of ['spectrum', 'shield', 'fields', 'coupling', 'suppressor', 'fieldline']) { for (const i of [null, ...T.byId[id].presets.map((_, k) => k)]) g.run(id, i); assert.ok(T._anims[id], id); }
});

test('Wire over a plane: no result when the wire would touch the plane', () => {
  assert.equal(h.run('pcb', null, { hp: 0.2, d: 0.5 }).ro['Over a ground plane'], '—');
  assert.ok(parse(h.run('pcb').ro['Over a ground plane']) > 0);
});

test('Checklist: items point to real calculators and readouts, and the profile hides what does not apply', () => {
  const { TK: K } = load(), C = K.check;
  assert.equal(new Set(C.items.map((x) => x.id)).size, C.items.length, 'ids are unique');
  const all = C.clean({});
  for (const x of C.items) {
    if (x.c) assert.ok(K.byId[x.c], `${x.id}: calculator ${x.c}`);
    if (!x.ro) continue;
    assert.equal(C.result(x), null, `${x.id}: no result before the calculator is used`);
  }
  for (const x of C.items.filter((i) => i.ro)) K.store.set(x.c, K.moduleDefaults(x.c));
  for (const x of C.items.filter((i) => i.ro)) assert.ok(/\d/.test(C.result(x).value), `${x.id}: readout "${x.ro}"`);
  const p2 = C.items.find((x) => x.id === 'p2');
  assert.equal(C.result(p2).warn, true, 'the default board is over the limit');
  K.store.set('emission', { ...K.moduleDefaults('emission'), A: 0.5, trk: 0.3, cma: 9.5 });
  assert.equal(C.result(p2).warn, false, 'a changed input gives a new result');
  K.store.set('mine:emission', K.moduleDefaults('emission'));
  assert.equal(C.result(p2).warn, true, 'example values do not replace the own result');
  const applies = (on) => C.items.filter((x) => C.applies(x, { ...all.on, ...on })).map((x) => x.id);
  assert.ok(applies({}).includes('s1') && !applies({}).includes('s6'));
  assert.ok(!applies({ metal: false }).includes('s1') && applies({ metal: false }).includes('s6'));
  assert.ok(applies({ cable: false }).includes('f8') && !applies({ cable: false, mains: false }).includes('f8'));
});

test('Checklist: progress, design file, and invalid or foreign data', () => {
  const plain = (x) => JSON.parse(JSON.stringify(x));
  const a = load().TK, C = a.check, s = C.clean({ on: { series: false }, name: 'Pump' });
  const n = C.progress(s).all;
  s.st.p1 = 'done'; s.st.p3 = 'na'; s.note.p1 = 'EN 55032 <b>Class B</b>';
  assert.deepEqual(plain(C.progress(s)), { done: 1, all: n - 1 });
  C.set(s);
  assert.ok(!C.itemHTML(C.items[0], s).includes('<b>Class B'), 'notes are escaped');
  const b = load().TK, r = b.designApply(plain(a.designData()));
  assert.ok(r.applied.includes('checklist'));
  assert.deepEqual(plain(b.check.get()), plain(s));
  const bad = b.check.clean({ on: { cable: 'x', evil: true }, st: { p1: 'hacked', p2: 'done', zz: 'done' }, note: { p1: 5, p2: 'y'.repeat(900) }, name: 7 });
  assert.deepEqual(plain(bad.st), { p2: 'done' });
  assert.equal(bad.note.p2.length, 500);
  assert.equal(bad.on.cable, true); assert.equal(bad.on.evil, undefined); assert.equal(bad.name, '');
  assert.deepEqual(plain(b.designApply({ format: 'emi-emc-calculators', version: 1, data: { checklist: [1] } }).skipped), ['checklist']);
  // a share link for a calculator must not overwrite the checklist
  const link = '#filter?s=' + Buffer.from(JSON.stringify({ filter: { A: 30 }, checklist: { st: {} } })).toString('base64url');
  assert.equal(b.shareApply(link), 'filter');
  assert.equal(b.check.get().st.p1, 'done');
});

test('Translations: modules render with translated labels when a language is chosen', () => {
  const de = load({ 'ehcrea.lang': 'de' });
  const { list } = de.run('emission');
  assert.ok(list.length > 3 && list.every((r) => de.TK.t(r.label) !== r.label), 'every readout label has a German text');
  assert.equal(de.TK.t('not a known string'), 'not a known string', 'unknown text falls back to English');
});
