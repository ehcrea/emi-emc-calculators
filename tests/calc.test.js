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
test('Limits: CISPR 32 and FCC 15 values, the 1/d conversion and the lower limit at a step', () => {
  close(E.radLimit('c32b', 100e6, 10), 30, 1e-9); close(E.radLimit('c32b', 500e6, 10), 37, 1e-9);
  close(E.radLimit('c32a', 100e6, 10), 40, 1e-9); close(E.radLimit('c32b', 100e6, 3), 30 + 20 * Math.log10(10 / 3), 1e-9, '10 m → 3 m');
  close(E.radLimit('c32b', 230e6, 10), 30, 1e-9, 'lower limit at 230 MHz');
  close(E.radLimit('fccb', 50e6, 3), 40, 1e-9); close(E.radLimit('fccb', 100e6, 3), 43.5, 1e-9); close(E.radLimit('fcca', 300e6, 10), 46.4, 1e-9);
  close(E.radLimit('c32b', 2e9, 3), 50, 1e-9, 'average above 1 GHz'); close(E.radLimit('c32b', 2e9, 3, true), 70, 1e-9, 'peak above 1 GHz');
  assert.equal(E.radLimit('c32b', 10e6, 10), null);
  close(E.condLimit('c32b', 150e3, 'qp'), 66, 1e-9); close(E.condLimit('c32b', 500e3, 'qp'), 56, 1e-9); close(E.condLimit('c32b', 5e6, 'qp'), 56, 1e-9, 'lower at 5 MHz');
  close(E.condLimit('c32b', Math.sqrt(150e3 * 500e3), 'qp'), 61, 1e-9, 'falls linearly with log f');
  close(E.condLimit('c32a', 1e6, 'av'), 60, 1e-9);
  const { ro } = h.run('limits', null, { d: 3, f: 100 });
  close(dB(ro['Class B radiated']), 40.46, 0.05, 'module');
  close(dB(ro['Distance correction']), 10.46, 0.05, 'distance correction');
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
  near(E.stripline(1.6e-3, 0.3e-3, 0, 4.2).Z0, 74, 0.01, 'stripline');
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

test('Translations: modules render with translated labels when a language is chosen', () => {
  const de = load({ 'ehcrea.lang': 'de' });
  const { list } = de.run('emission');
  assert.ok(list.length > 3 && list.every((r) => de.TK.t(r.label) !== r.label), 'every readout label has a German text');
  assert.equal(de.TK.t('not a known string'), 'not a known string', 'unknown text falls back to English');
});
