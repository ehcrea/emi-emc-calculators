/* EMI/EMC Design Calculators — shared EMC physics and standards data (TK.emc).
   Formulas follow T. Williams, "EMC for Product Designers", 4th ed. (2007); section and equation numbers in comments.
   Limit lines are taken from the current standards (see LIMITS), not from the book. */
(function () {
  'use strict';
  const TK = window.TK, TAU = 2 * Math.PI;
  const c0 = 299792458, Z0 = 119.9169832 * Math.PI; // speed of light, impedance of free space (≈ 377 Ω)
  const log10 = Math.log10, sq = (x) => x * x;
  const E = (TK.emc = { c0, Z0 });

  /* ---------- dB helpers (App. D.1) ---------- */
  E.dB = (ratio) => 20 * log10(ratio);
  E.dBuV = (V) => 20 * log10(V / 1e-6); // also dBµV/m from V/m and dBµA from A
  E.fromdBuV = (dB) => 1e-6 * Math.pow(10, dB / 20);
  /* V(dBµV) = 90 + 10·log Z + P(dBm) */
  E.dBm2dBuV = (dBm, Z) => dBm + 90 + 10 * log10(Z);
  E.dBuV2dBm = (dBuV, Z) => dBuV - 90 - 10 * log10(Z);

  /* ---------- waves and fields (App. D.2–D.3, §10.1.4) ---------- */
  E.lambda = (f, er = 1) => c0 / (f * Math.sqrt(er));
  E.nearFar = (f) => c0 / (TAU * f); // λ/2π
  E.rayleigh = (f, D) => (2 * D * D * f) / c0; // 2D²/λ (eq. 10.10)
  /* wave impedance magnitude in the near field (D.3.2): electric dipole 1/(2πf ε0 d), current loop 2πf µ0 d, never past Z0 in the far field */
  E.waveZ = (f, d, src) => {
    if (src === 'P') return Z0;
    const near = src === 'E' ? 1 / (TAU * f * 8.8541878128e-12 * d) : TAU * f * 4e-7 * Math.PI * d;
    return d >= E.nearFar(f) ? Z0 : src === 'E' ? Math.max(near, Z0) : Math.min(near, Z0);
  };
  /* VSWR, reflection coefficient, return loss; mismatch uncertainty 20·log(1 ± ΓL·ΓS) (D.2.4, eq. 6.8) */
  E.gammaFromVSWR = (s) => (s - 1) / (s + 1);
  E.vswrFromGamma = (g) => (1 + g) / (1 - g);
  E.mismatch = (gs, gl) => ({ plus: 20 * log10(1 + gs * gl), minus: 20 * log10(1 - gs * gl) });

  /* ---------- spectrum of a trapezoid (App. D.7, §12.1.1) ----------
     One period: rise in tr from 0 to amp, flat top, fall in tf, flat bottom. duty = width at half amplitude / T.
     The second derivative of a piecewise-linear wave is a row of impulses (the slope changes Δs_k at t_k), so the exact
     complex Fourier coefficient is c_n = −(1/(T·ω_n²))·Σ Δs_k·e^(−jω_n t_k); the harmonic's peak amplitude is 2|c_n|. */
  E.trapezoid = (f0, duty, tr, tf, amp) => {
    const T = 1 / f0, th = duty * T - (tr + tf) / 2;
    const fits = th >= -1e-15 && T - (tr + th + tf) >= -1e-15 && tr > 0 && tf > 0;
    return { T, tr, tf, th: Math.max(0, th), amp, duty, fits };
  };
  E.harmonic = (w, n) => {
    const om = (TAU * n) / w.T, t1 = w.tr, t2 = w.tr + w.th, t3 = t2 + w.tf;
    const ds = [[w.amp / w.tr, 0], [-w.amp / w.tr, t1], [-w.amp / w.tf, t2], [w.amp / w.tf, t3]];
    let re = 0, im = 0;
    for (const [s, t] of ds) { re += s * Math.cos(om * t); im -= s * Math.sin(om * t); }
    return (2 * Math.hypot(re, im)) / (w.T * om * om);
  };
  /* the book's closed form for equal edges, (t + tr)/T = duty: I(n) = 2I·d·|sinc(nπd)|·|sinc(nπ tr/T)| */
  E.harmonicBook = (n, amp, duty, tr, T) => {
    const sinc = (x) => (x === 0 ? 1 : Math.sin(x) / x);
    return 2 * amp * duty * Math.abs(sinc(Math.PI * n * duty)) * Math.abs(sinc((Math.PI * n * tr) / T));
  };
  /* all harmonics up to fmax: [{n, f, a}] */
  E.spectrum = (w, fmax) => {
    const out = [], N = Math.min(200000, Math.floor(fmax * w.T + 1e-9));
    for (let n = 1; n <= N; n++) out.push({ n, f: n / w.T, a: E.harmonic(w, n) });
    return out;
  };
  /* straight-line envelope (Fig. 12.1): 2·amp·d, then −20 dB/dec from 1/(π·d·T), then −40 dB/dec from 1/(π·tr) (faster edge) */
  E.envelope = (w, f) => {
    const tau = Math.max(w.duty, 1e-9) * w.T, te = Math.min(w.tr, w.tf), f1 = 1 / (Math.PI * tau), f2 = 1 / (Math.PI * te);
    let a = 2 * w.amp * w.duty;
    if (f > f1) a *= f1 / f;
    if (f > f2) a *= f2 / f;
    return a;
  };
  E.corners = (w) => ({ f1: 1 / (Math.PI * w.duty * w.T), f2: 1 / (Math.PI * Math.min(w.tr, w.tf)) });

  /* ---------- radiated emission models (§10.2.1, §12.1.2, App. D.3.5) ----------
     Small loop over a ground plane, worst orientation, ground reflection included, far field, at 10 m:
       E = 263·10⁻¹² · f[MHz]² · A[cm²] · I[mA]  V/m        (eq. 10.12)
     Short cable as a monopole driven by common-mode current, same conditions:
       E = 1.26·10⁻⁴ · f[MHz] · L[m] · I_CM[mA]  V/m       (eq. 10.13)
     Both fall as 1/d in the far field. The cable model holds for L < λ/4. With cap (the default) a longer cable counts as λ/4:
     that gives 9.5·I V/m at 10 m, close to the 12·I V/m of a resonant half-wave cable with ground reflection (D.3.6);
     without it the formula keeps rising with f, as in the book's Table 12.2. */
  E.eLoop = (f, A_cm2, I_mA, d = 10) => 263e-12 * sq(f / 1e6) * A_cm2 * I_mA * (10 / d);
  E.eCable = (f, L_m, Icm_mA, d = 10, cap = true) => 1.26e-4 * (f / 1e6) * (cap ? Math.min(L_m, E.lambda(f) / 4) : L_m) * Icm_mA * (10 / d);
  /* common-mode drive (Table 12.2 model): the harmonic current I(n) flows through ground inductance L and develops
     V_N = 2πf·L·I(n); after a coupling loss k (dB) it drives the cable's common-mode impedance Zc */
  E.icmFromGround = (f, I_A, L_H, lossdB, Zc) => (TAU * f * L_H * I_A * Math.pow(10, -lossdB / 20)) / Zc;

  /* ---------- emission limits ----------
     Radiated: [f from, f to, dBµV/m, measuring distance m, detector]. Conducted (mains port): [f from, f to, dBµV at f from, at f to]
     (a falling limit is linear in log f). At a boundary frequency the lower limit applies. */
  const LIMITS = (E.LIMITS = {
    c32b: { name: 'CISPR 32 / EN 55032 Class B', short: 'CISPR 32 B', ref: 'CISPR 32:2015+A1:2019 (EN 55032:2015+A11:2020), Tables A.4–A.5 and A.10',
      rad: [[30e6, 230e6, 30, 10, 'QP'], [230e6, 1e9, 37, 10, 'QP'], [1e9, 3e9, 50, 3, 'AV'], [3e9, 6e9, 54, 3, 'AV']],
      peak: [[1e9, 3e9, 70, 3], [3e9, 6e9, 74, 3]],
      qp: [[150e3, 500e3, 66, 56], [500e3, 5e6, 56, 56], [5e6, 30e6, 60, 60]], av: [[150e3, 500e3, 56, 46], [500e3, 5e6, 46, 46], [5e6, 30e6, 50, 50]] },
    c32a: { name: 'CISPR 32 / EN 55032 Class A', short: 'CISPR 32 A', ref: 'CISPR 32:2015+A1:2019 (EN 55032:2015+A11:2020), Tables A.2–A.3 and A.8',
      rad: [[30e6, 230e6, 40, 10, 'QP'], [230e6, 1e9, 47, 10, 'QP'], [1e9, 3e9, 56, 3, 'AV'], [3e9, 6e9, 60, 3, 'AV']],
      peak: [[1e9, 3e9, 76, 3], [3e9, 6e9, 80, 3]],
      qp: [[150e3, 500e3, 79, 79], [500e3, 30e6, 73, 73]], av: [[150e3, 500e3, 66, 66], [500e3, 30e6, 60, 60]] },
    fccb: { name: 'FCC Part 15 Class B', short: 'FCC B', ref: '47 CFR 15.109(a) and 15.107(a); above 1 GHz average, peak 20 dB higher (15.35)',
      rad: [[30e6, 88e6, 40, 3, 'QP'], [88e6, 216e6, 43.5, 3, 'QP'], [216e6, 960e6, 46, 3, 'QP'], [960e6, 1e9, 54, 3, 'QP'], [1e9, 6e9, 54, 3, 'AV']],
      peak: [[1e9, 6e9, 74, 3]],
      qp: [[150e3, 500e3, 66, 56], [500e3, 5e6, 56, 56], [5e6, 30e6, 60, 60]], av: [[150e3, 500e3, 56, 46], [500e3, 5e6, 46, 46], [5e6, 30e6, 50, 50]] },
    fcca: { name: 'FCC Part 15 Class A', short: 'FCC A', ref: '47 CFR 15.109(b) and 15.107(b); above 1 GHz average, peak 20 dB higher (15.35)',
      rad: [[30e6, 88e6, 39.1, 10, 'QP'], [88e6, 216e6, 43.5, 10, 'QP'], [216e6, 960e6, 46.4, 10, 'QP'], [960e6, 1e9, 49.5, 10, 'QP'], [1e9, 6e9, 49.5, 10, 'AV']],
      peak: [[1e9, 6e9, 69.5, 10]],
      qp: [[150e3, 500e3, 79, 79], [500e3, 30e6, 73, 73]], av: [[150e3, 500e3, 66, 66], [500e3, 30e6, 60, 60]] },
  });
  E.LIMIT_IDS = ['c32b', 'c32a', 'fccb', 'fcca'];
  /* CISPR 32 tabulates its limits below 1 GHz at 10 m and at 3 m, and the 3 m values are a round 10 dB higher (Class B 40 and 47,
     Class A 50 and 57 dBµV/m), not the 10.46 dB of 1/d. Between 3 and 10 m: a straight line in log d; elsewhere 1/d from the nearest table. */
  E.limitShift = (id, d0, d) => {
    if (d0 !== 10 || !id.startsWith('c32') || d >= 10) return 20 * log10(d0 / d);
    return d <= 3 ? 10 + 20 * log10(3 / d) : (10 * log10(10 / d)) / log10(10 / 3);
  };
  E.limitOptions = E.LIMIT_IDS.map((k) => [k, LIMITS[k].name]);
  /* radiated limit at f, at distance d (E.limitShift); null outside 30 MHz–6 GHz */
  E.radLimit = (id, f, d = 10, peak) => {
    const L = LIMITS[id], rows = peak ? L.peak : L.rad;
    const r = rows.find((x) => f >= x[0] && f < x[1]) || (f === rows[rows.length - 1][1] ? rows[rows.length - 1] : null);
    if (!r) return null;
    // at a boundary the lower limit applies
    const prev = rows.find((x) => x[1] === f);
    const v = prev ? Math.min(prev[2] + E.limitShift(id, prev[3], d), r[2] + E.limitShift(id, r[3], d)) : r[2] + E.limitShift(id, r[3], d);
    return v;
  };
  E.radDetector = (id, f) => { const r = LIMITS[id].rad.find((x) => f >= x[0] && f < x[1]) || LIMITS[id].rad[LIMITS[id].rad.length - 1]; return r[4]; };
  E.condLimit = (id, f, kind = 'qp') => {
    const rows = LIMITS[id][kind];
    let best = null;
    for (const r of rows) if (f >= r[0] && f <= r[1]) {
      const v = r[2] === r[3] ? r[2] : r[2] + ((r[3] - r[2]) * log10(f / r[0])) / log10(r[1] / r[0]);
      best = best === null ? v : Math.min(best, v);
    }
    return best;
  };
  /* step curve of a radiated limit for plotting (x, y arrays), from f0 to f1 */
  E.radCurve = (id, d, f0 = 30e6, f1 = 1e9, peak) => {
    const x = [], y = [];
    for (const r of peak ? LIMITS[id].peak : LIMITS[id].rad) {
      const a = Math.max(r[0], f0), b = Math.min(r[1], f1);
      if (a >= b) continue;
      const v = r[2] + E.limitShift(id, r[3], d);
      x.push(a, b); y.push(v, v);
    }
    return { x, y };
  };
  E.condCurve = (id, kind) => {
    const x = [], y = [];
    for (const r of LIMITS[id][kind]) {
      const n = r[2] === r[3] ? 2 : 24;
      for (let i = 0; i < n; i++) { const f = r[0] * Math.pow(r[1] / r[0], i / (n - 1)); x.push(f); y.push(r[2] + ((r[3] - r[2]) * log10(f / r[0])) / log10(r[1] / r[0])); }
    }
    return { x, y };
  };

  /* ---------- MIL-STD-461H (17 April 2026) ----------
     Emissions: corner points [Hz, dB], straight lines in log f. RE102 (Figs. RE102-1 to -4) in dBµV/m at 1 m; CE102 (Fig. CE102-1) in dBµV.
     All with a peak detector and the bandwidths of Table II. */
  E.logLine = (c, f) => {
    if (f < c[0][0] || f > c[c.length - 1][0]) return null;
    const i = Math.max(1, c.findIndex((p) => p[0] >= f)), a = c[i - 1], b = c[i];
    return a[1] + ((b[1] - a[1]) * log10(f / a[0])) / log10(b[0] / a[0]);
  };
  const flat = (k) => [[2e6, k], [100e6, k], [18e9, k + 45]], low = [[10e3, 60], [2e6, 24], [100e6, 24], [18e9, 69]], RS200 = [200, 200, 200, 200];
  const acInt = { a: RS200, n: [200, 200, 200, 60], af: [20, 20, 60, 60] }, acCS = { a: [5, 5, 5], n: [3, 5, 5], af: [3, 3, 3] }, c5 = [5, 5, 5], c3 = [3, 3, 3];
  const gnd = { rs: { a: [50, 50, 50, 50], n: [10, 10, 50, 50], af: [10, 10, 50, 50] }, cs: { a: [3, 4, 4], n: [2, 2, 2], af: [2, 2, 2] } };
  const all = (x) => ({ a: x, n: x, af: x }), sea = (x) => ({ a: x, n: x }), fix = flat(44), mob = flat(24);
  /* rs: V/m for 2–30 MHz, 30 MHz–1 GHz, 1–18 GHz, 18–40 GHz (Table XI); cs: curve for 10 kHz–2 MHz, 2–30 MHz, 30–200 MHz (Table VI);
     pw: services with the 77 dBµA common-mode level on complete power cables, 4 kHz–1 MHz */
  E.MIL = [
    { id: 'fwx', name: 'Fixed-wing aircraft, external', re: all(flat(24)), rs: all(RS200), cs: all(c5) },
    { id: 'fwl', name: 'Fixed-wing aircraft, internal, 25 m or longer', re: all(flat(44)), rs: acInt, cs: acCS },
    { id: 'fws', name: 'Fixed-wing aircraft, internal, shorter than 25 m', re: all(flat(34)), rs: acInt, cs: acCS },
    { id: 'helx', name: 'Helicopter, external', re: { a: low, n: low, af: low.slice(1) }, rs: all(RS200), cs: all(c5) },
    { id: 'heli', name: 'Helicopter, internal', re: { a: low, n: low, af: low.slice(1) }, rs: acInt, cs: acCS },
    { id: 'sha', name: 'Ship, above deck or exposed below deck', re: all([[10e3, 70], [100e6, 36], [18e9, 82]]), rs: all(RS200), cs: sea([2, 5, 5]), pw: 'an' },
    { id: 'shb', name: 'Metal ship, below deck', re: all([[10e3, 90], [100e6, 56], [18e9, 102]]), rs: all([10, 10, 10, 10]), cs: sea([2, 2, 2]), pw: 'an' },
    { id: 'shn', name: 'Non-metallic ship, below deck', re: all([[10e3, 90], [100e6, 56], [18e9, 102]]), rs: all([50, 10, 10, 10]), cs: sea([2, 4, 2]), pw: 'an' },
    { id: 'subx', name: 'Submarine, outside the pressure hull', re: all(low), rs: all(RS200), cs: sea([2, 5, 5]), pw: 'an' },
    { id: 'subi', name: 'Submarine, inside the pressure hull', re: all([[10e3, 88], [0.8e6, 50], [100e6, 50], [18e9, 95]]), rs: all([5, 10, 10, 10]), cs: sea([1, 1, 2]), pw: 'n' },
    { id: 'gndm', name: 'Ground, mobile', re: { a: mob, n: mob, af: fix }, ...gnd },
    { id: 'gndf', name: 'Ground, fixed', re: { a: mob, n: fix, af: fix }, ...gnd },
    { id: 'spc', name: 'Space', re: all(low), rs: all([20, 20, 20, 20]), cs: all(c3) },
  ];
  E.milPlat = (id) => E.MIL.find((p) => p.id === id);
  E.milRE = (id, svc) => E.milPlat(id).re[svc];
  const RSF = [2e6, 30e6, 1e9, 18e9, 40e9], CSF = [10e3, 2e6, 30e6, 200e6];
  E.milRSrows = (id, svc) => E.milPlat(id).rs[svc].map((v, i) => [RSF[i], RSF[i + 1], v]);
  /* a test level: at a boundary between two ranges the higher one applies */
  E.milRS = (id, svc, f) => { const r = E.milRSrows(id, svc).filter((x) => f >= x[0] && f <= x[1]); return r.length ? Math.max(...r.map((x) => x[2])) : null; };
  const CSK = [0, 77, 83, 89, 97, 109]; // flat part of curves 1–5; 40 dB lower at 10 kHz, 8 dB lower at 200 MHz (Fig. CS114-1)
  E.csLine = (k) => [[10e3, CSK[k] - 40], [1e6, CSK[k]], [30e6, CSK[k]], [200e6, CSK[k] - 8]];
  E.milCS = (id, svc, f) => {
    const c = E.milPlat(id).cs[svc]; if (!c) return null;
    const r = c.filter((k, i) => f >= CSF[i] && f <= CSF[i + 1]).map((k) => E.logLine(E.csLine(k), f));
    return r.length ? Math.max(...r) : null;
  };
  E.milCScurve = (id, svc) => {
    const c = E.milPlat(id).cs[svc], x = [], y = [];
    (c || []).forEach((k, i) => { for (const f of [CSF[i], ...(i ? [] : [1e6]), CSF[i + 1]]) { x.push(f); y.push(E.logLine(E.csLine(k), f)); } });
    return { x, y };
  };
  E.milCSpower = (id, svc) => ((E.milPlat(id).pw || '').includes(svc) ? 77 : null);
  /* 6 dB receiver bandwidth (Table II) */
  E.milRBW = (f) => { const r = [[1e3, 10], [10e3, 100], [150e3, 1e3], [30e6, 10e3], [1e9, 100e3], [Infinity, 1e6]]; return f < 30 ? null : r.find((x) => f <= x[0])[1]; };
  /* CE102 as a conducted limit; one peak limit, so both detectors return the same line */
  E.CE_IDS = [[28, 0], [115, 6], [220, 9], [270, 10], [440, 12]].map(([u, r]) => {
    const rows = [[10e3, 500e3, 94 + r, 60 + r], [500e3, 10e6, 60 + r, 60 + r]];
    LIMITS['ce' + u] = { name: `MIL-STD-461H CE102, ${u} V supply`, short: 'CE102', ref: 'MIL-STD-461H, Figure CE102-1', peakOnly: true, qp: rows, av: rows };
    return 'ce' + u;
  });
  E.condOptions = [...E.limitOptions, ...E.CE_IDS.map((k) => [k, LIMITS[k].name])];

  /* ---------- logic families (Tables 12.1–12.3): [id, name, tr = tf (s), ΔI (A)] ---------- */
  E.FAMILIES = [
    ['4000b', '4000B CMOS, 5 V', 40e-9, 6e-3], ['hc', '74HC', 6e-9, 20e-3], ['ls', '74LS', 6e-9, 50e-3], ['als', '74ALS', 3.5e-9, 50e-3],
    ['ac', '74AC', 3e-9, 80e-3], ['f', '74F', 3e-9, 80e-3], ['as', '74AS', 1.4e-9, 120e-3],
  ];
  E.family = (id) => { const r = E.FAMILIES.find((x) => x[0] === id); return r && { id: r[0], name: r[1], tr: r[2], dI: r[3] }; };

  /* ---------- layout budget (Tables 12.1 and 12.2): run the emission models backwards over every harmonic ----------
     o: {fclk, tr, tf, dI, duty, lim, d, fmax, cableL, nHcm, lossdB, Zc, cap}. Returns the smallest allowed loop area (cm²)
     and ground-track length (cm), with the harmonic that sets each. fits = false when the edges do not fit in the period. */
  E.budget = (o) => {
    const w = E.trapezoid(o.fclk, o.duty ?? 0.5, o.tr, o.tf ?? o.tr, o.dI * 1e3); // amplitude in mA
    const res = { fits: w.fits, area: Infinity, fA: null, nA: null, len: Infinity, fL: null, nL: null };
    if (!w.fits) return res;
    for (const h of E.spectrum(w, o.fmax ?? 1e9)) {
      if (h.f < 30e6 || h.a < 1e-9 * o.dI * 1e3) continue;
      const lim = E.radLimit(o.lim, h.f, o.d ?? 10);
      if (lim === null) continue;
      const Elim = E.fromdBuV(lim);
      const A = Elim / E.eLoop(h.f, 1, h.a, o.d ?? 10);
      if (A < res.area) Object.assign(res, { area: A, fA: h.f, nA: h.n });
      if (o.cableL > 0) {
        const icm = (Elim / E.eCable(h.f, o.cableL, 1, o.d ?? 10, o.cap ?? true)) * 1e-3; // A
        const vn = icm * o.Zc * Math.pow(10, o.lossdB / 20);
        const L = vn / (TAU * h.f * h.a * 1e-3), len = L / (o.nHcm * 1e-9);
        if (len < res.len) Object.assign(res, { len, fL: h.f, nL: h.n, icm, vn, Lh: L, ih: h.a * 1e-3 });
      }
    }
    return res;
  };

  /* ---------- inductance, capacitance and lines (App. D.5, §11.2), SI units ---------- */
  E.Lwire = (l, d) => 2e-7 * l * (Math.log((4 * l) / d) - 0.75); // round wire, length l, diameter d (eq. 11.2)
  E.Ltrack = (l, w, t) => 2e-7 * l * (Math.log((2 * l) / (w + t)) + 0.5 + (0.2235 * (w + t)) / l); // flat track (Grover)
  E.Lpair = (l, d, D) => 4e-7 * l * (Math.log((2 * D) / d) - D / l + 0.25); // go-and-return pair, D/l << 1
  E.Mpair = (l, D) => 2e-7 * l * (Math.log((2 * l) / D) - 1 + D / l); // mutual inductance, two parallel wires
  E.LoverPlane = (h, d) => 2e-7 * Math.log((4 * h) / d); // per metre, wire at height h over its return plane
  E.LplaneReturn = (h, w) => 5e-7 * (h / w); // per metre, ≈ 5·(h/w) nH/cm (eq. 11.3)
  const FT = 0.3048;
  E.microstrip = (h, w, t, er) => ({ Z0: (87 / Math.sqrt(er + 1.41)) * Math.log((5.98 * h) / (0.8 * w + t)), tpd: (1.017e-9 * Math.sqrt(0.475 * er + 0.67)) / FT });
  /* centred stripline: H. A. Wheeler, IEEE Trans. MTT-26 (1978), within 0.5 % of the exact solution for w/(b−t) < 10. The book's
     60/√εr·ln(4b/(0.67π(0.8w+t))) only holds for narrow tracks, w/(b−t) below 0.35, and reads 10 % low at 0.8. */
  E.stripline = (b, w, t, er) => {
    const x = t / b, m = 2 / (1 + ((2 / 3) * x) / (1 - x));
    const dw = t > 0 ? (((b - t) * x) / (Math.PI * (1 - x))) * (1 - 0.5 * Math.log(sq(x / (2 - x)) + Math.pow((0.0796 * x) / (w / b + 1.1 * x), m))) : 0;
    const r = (b - t) / (w + dw), q = (8 / Math.PI) * r;
    return { Z0: t < b ? (30 / Math.sqrt(er)) * Math.log(1 + (4 / Math.PI) * r * (q + Math.sqrt(q * q + 6.27))) : NaN, tpd: (1.017e-9 * Math.sqrt(er)) / FT };
  };
  /* a line loaded with device capacitance CD per metre: Tpd' = Tpd·√(1 + CD/C0), Z0' = Z0/√(1 + CD/C0), C0 = Tpd/Z0 */
  E.loaded = (line, CDperM) => { const C0 = line.tpd / line.Z0, k = Math.sqrt(1 + CDperM / C0); return { Z0: line.Z0 / k, tpd: line.tpd * k, C0 }; };
  /* a line needs transmission-line treatment when 2·tpd·length > transition time (eq. 12.2) */
  E.criticalLength = (tr, tpd) => tr / (2 * tpd);

  /* ---------- decoupling (§12.1.3) ---------- */
  E.Cmin = (dI, dt, dV) => (dI * dt) / dV; // eq. 12.3
  /* impedance of n identical capacitors in parallel: (ESR + jω(ESL + Lmount) + 1/(jωC)) / n, as [re, im] */
  E.Zcap = (f, C, esr, esl, n = 1) => { const w = TAU * f; return [esr / n, (w * esl - 1 / (w * C)) / n]; };

  /* ---------- filters (App. D.6) ---------- */
  /* second-order LC low-pass for attenuation A dB at frequency F: ωn = 2πF / 10^(A/40), L = 2·Zout·ζ/ωn, C = 1/(L·ωn²) */
  E.lcDesign = (AdB, F, Zout, zeta) => { const wn = (TAU * F) / Math.pow(10, AdB / 40), L = (2 * Zout * zeta) / wn; return { wn, fn: wn / TAU, L, C: 1 / (L * wn * wn) }; };
  /* actual response of series L, shunt C between source Rs and load RL: transfer and insertion loss (dB) */
  E.lcResponse = (f, L, C, Rs, RL) => {
    const w = TAU * f, Cx = TK.C;
    const Zp = Cx.div([RL, 0], [1, w * C * RL]); // RL ∥ 1/(jωC)
    const H = Cx.div(Zp, Cx.add([Rs, w * L], Zp)), H0 = RL / (Rs + RL);
    return { H, IL: 20 * log10(H0 / Cx.abs(H)) };
  };
  /* filter insertion loss between other resistive impedances from the published 50 Ω figure (D.6.2) */
  E.filterZT = (IL50) => 25 / (Math.pow(10, IL50 / 20) - 1);
  E.filterIL = (IL50, Zs, Zl) => 20 * log10(1 + (Zs * Zl) / (E.filterZT(IL50) * (Zs + Zl)));
  /* E-series rounding (E6, E12, E24) */
  const ES = { E6: [1, 1.5, 2.2, 3.3, 4.7, 6.8], E12: [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2],
    E24: [1, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2, 2.2, 2.4, 2.7, 3, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1] };
  E.eSeries = (v, s = 'E12') => {
    if (!(v > 0) || !ES[s]) return v;
    const e = Math.floor(log10(v)), m = v / Math.pow(10, e);
    let best = 10, bd = Infinity;
    for (const x of [...ES[s], 10]) { const dd = Math.abs(Math.log(m / x)); if (dd < bd) { bd = dd; best = x; } }
    return +(best * Math.pow(10, e)).toPrecision(3);
  };

  /* ---------- shielding (§14.1, App. D.4) ---------- */
  /* [id, name, σr (copper = 1), µr at 1 kHz]: App. D.5.1 table; stainless steel and brass from handbook conductivities */
  E.METALS = [
    ['cu', 'Copper', 1, 1], ['al', 'Aluminium', 0.61, 1], ['ag', 'Silver', 1.08, 1], ['au', 'Gold', 0.7, 1], ['brass', 'Brass', 0.26, 1],
    ['zn', 'Zinc', 0.3, 1], ['sn', 'Tin', 0.15, 1], ['ni', 'Nickel', 0.22, 55], ['steel', 'Mild steel', 0.1, 450], ['ss', 'Stainless steel 304', 0.024, 1],
    ['mu', 'Mu-metal', 0.03, 20000],
  ];
  E.metal = (id) => { const m = E.METALS.find((x) => x[0] === id) || E.METALS[0]; return { id: m[0], name: m[1], sr: m[2], mr: m[3] }; };
  /* permeability against frequency: constant, or falling as 1/f above 100 kHz (rough: most materials reach µr ≈ 1 by 1–10 MHz) */
  E.muAt = (mu0, f, roll) => (roll ? 1 + (mu0 - 1) / Math.sqrt(1 + sq(f / 1e5)) : mu0);
  E.skinDepth = (f, mr, sr) => 0.0661 / Math.sqrt(f * mr * sr); // m (D.4.1)
  E.absorption = (t, delta) => 8.69 * (t / delta); // dB (D.4.3)
  E.rereflection = (t, delta) => 20 * log10(1 - Math.exp(-2 * Math.SQRT2 * (t / delta))); // dB, ≤ 0 (D.4.4)
  /* reflection loss (D.4.2), f in Hz, r in m; E and H forms hold in the near field (r < λ/2π), the plane-wave form beyond */
  E.reflection = (f, mr, sr, r, src) => {
    const P = 168 - 10 * log10((mr / sr) * f);
    if (src === 'P' || r >= E.nearFar(f)) return P;
    if (src === 'E') return Math.max(P, 322 - 10 * log10((mr / sr) * f * f * f * r * r));
    return Math.max(0, Math.min(P, 14.6 - 10 * log10(mr / (sr * f * r * r))));
  };
  E.sheetSE = (f, mr, sr, t, r, src) => {
    const dl = E.skinDepth(f, mr, sr), A = E.absorption(t, dl), B = E.rereflection(t, dl), R = E.reflection(f, mr, sr, r, src);
    return { delta: dl, A, B, R, SE: Math.max(0, R + A + B) };
  };
  /* aperture: SE = 20·log(λ/2L) for the longest dimension L, less 20·log√n for n similar holes closer than λ/2 (§14.1.3, Fig. 14.14) */
  E.apertureSE = (f, L, n = 1) => Math.max(0, 20 * log10(E.lambda(f) / (2 * L)) - 10 * log10(Math.max(1, n)));
  /* sheet and apertures together: the leaking fields add */
  E.combineSE = (...se) => -20 * log10(se.reduce((s, x) => s + Math.pow(10, -x / 20), 0));

  /* ---------- ventilation grilles (§14.2.3.2, Fig. 14.14) ----------
     g: {shape: 'r' round | 'q' square | 'h' hexagon | 's' slot, grid: 'v' staggered 60° | 'g' in line, d (diameter, side,
     across flats or slot width), p (pitch, centre to centre), sl (slot length), t (thickness), W, H (panel)}, all in metres.
     Hexagons always sit on a staggered grid; slots in line, with the same web at their ends as at their sides. */
  const SQ3 = Math.sqrt(3);
  E.grille = (g) => {
    const { shape, d, p } = g, grid = shape === 'h' ? 'v' : shape === 's' ? 'g' : g.grid;
    const sl = Math.max(g.sl || d, d);
    const cell = shape === 's' ? p * (sl + Math.max(0, p - d)) : grid === 'v' ? (p * p * SQ3) / 2 : p * p;
    const hole = shape === 'r' ? (Math.PI * d * d) / 4 : shape === 'q' ? d * d : shape === 'h' ? (SQ3 / 2) * d * d : d * (sl - d) + (Math.PI * d * d) / 4;
    const Lmax = shape === 'r' ? d : shape === 'q' ? d * Math.SQRT2 : shape === 'h' ? (2 * d) / SQ3 : sl;
    // cut-off of the hole as a waveguide: round TE11 λc = πd/1.841; square and slot TE10 λc = 2 × the long side;
    // a hexagon counts as the round hole of the same area
    const deq = shape === 'h' ? d * Math.sqrt((2 * SQ3) / Math.PI) : d;
    const lc = shape === 'r' || shape === 'h' ? (Math.PI * deq) / 1.8412 : shape === 'q' ? 2 * d : 2 * sl;
    return { ...g, grid, sl, cell, hole, oa: Math.min(1, hole / cell), Lmax, deq, lc, fc: c0 / lc, nTot: Math.max(1, Math.floor((g.W * g.H) / cell)), fits: p > d };
  };
  /* waveguide below cut-off: 8.686·(2π/λc)·√(1 − (f/fc)²)·t dB; about 32·t/d for round and 27.3·t/w for square holes */
  E.depthLoss = (f, g) => (f >= g.fc ? 0 : 8.686 * (TAU / g.lc) * Math.sqrt(1 - sq(f / g.fc)) * g.t);
  /* holes that count: those within a λ/2 × λ/2 patch (apertures further apart add nothing), or all of them */
  E.nEff = (f, g, all) => (all ? g.nTot : Math.max(1, Math.min(g.nTot, sq(E.lambda(f) / 2) / g.cell)));
  /* one hole, and the grille: 20·log(λ/2L) − 20·log√n + depth, never worse than the bare panel opening */
  E.holeSE = (f, g) => Math.max(0, 20 * log10(E.lambda(f) / (2 * g.Lmax))) + E.depthLoss(f, g);
  E.grilleSE = (f, g, all) => {
    const open = Math.max(0, 20 * log10(E.lambda(f) / (2 * Math.hypot(g.W, g.H))));
    const se = Math.max(0, 20 * log10(E.lambda(f) / (2 * g.Lmax))) - 10 * log10(E.nEff(f, g, all)) + E.depthLoss(f, g);
    return Math.max(open, se, 0);
  };
  /* pressure loss of a thin perforated plate (I. E. Idelchik, Handbook of Hydraulic Resistance, diagram 8-1), on the face velocity */
  E.perfZeta = (phi) => sq(1 + 0.707 * Math.sqrt(1 - phi) - phi) / sq(phi);
  E.perfDP = (phi, v, rho = 1.2) => E.perfZeta(phi) * 0.5 * rho * v * v;
  /* name of a perforation, DIN 24041 style where one exists (Rv 3-5 = round 3 mm, staggered, 5 mm pitch) */
  const mmTxt = (x) => String(+(x * 1e3).toFixed(2));
  E.grilleName = (g) => g.shape === 's' ? `Lg ${mmTxt(g.d)}×${mmTxt(g.sl)}-${mmTxt(g.p)}` : g.shape === 'h' ? `Hex ${mmTxt(g.d)}-${mmTxt(g.p)}`
    : `${g.shape === 'r' ? 'R' : 'Q'}${g.grid === 'v' ? 'v' : 'g'} ${mmTxt(g.d)}-${mmTxt(g.p)}`;
  /* search standard hole sizes and pitches (0.1 mm steps) for the most open grille that meets a target at f.
     o: {t, W, H, f, target, web (smallest web), dmin (smallest hole as a multiple of t), all}. Returns the five best
     patterns (most open area first, one per shape and hole size), the strongest pattern found, and per shape the front
     of open area against shielding. */
  E.HOLES = [0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 8, 10].map((x) => x * 1e-3);
  E.VENT_SHAPES = [['r', 'v'], ['r', 'g'], ['q', 'g'], ['h', 'v']];
  E.ventOptimize = (o) => {
    const best = [], front = {};
    let top = null;
    for (const [shape, grid] of E.VENT_SHAPES) {
      const pts = [];
      for (const d of E.HOLES) {
        if (d < o.dmin * o.t - 1e-12) continue;
        let first = null;
        const p0 = Math.ceil((d + o.web) * 1e4 - 1e-6) / 1e4, p1 = Math.max(3 * d, p0 + 2e-3);
        for (let i = 0, p = p0; p <= p1 + 1e-9; i++, p = p0 + i * 1e-4) {
          const g = E.grille({ shape, grid, d, p, t: o.t, W: o.W, H: o.H });
          const se = E.grilleSE(o.f, g, o.all);
          pts.push([g.oa, se]);
          if (!top || se > top.se) top = { ...g, se, name: E.grilleName(g) };
          if (!first && se >= o.target) first = { ...g, se, name: E.grilleName(g) };
        }
        if (first) best.push(first);
      }
      // front: for each open area, the best shielding any pattern of this shape gives at that open area or more
      pts.sort((a, b) => b[0] - a[0]);
      const fx = [], fy = [];
      let m = -Infinity;
      for (const [oa, se] of pts) if (se > m + 0.05) { m = se; fx.push(oa); fy.push(se); }
      front[shape + grid] = { x: fx, y: fy };
    }
    best.sort((a, b) => b.oa - a.oa);
    return { best: best.slice(0, 5), all: best, front, top };
  };

  /* ---------- enclosure resonances (eq. 14.3): f = 150·√((k/l)² + (m/h)² + (n/w)²) MHz, at most one index zero ---------- */
  E.cavityModes = (a, b, d, N = 10) => {
    const out = [];
    for (let k = 0; k <= 6; k++) for (let m = 0; m <= 6; m++) for (let n = 0; n <= 6; n++) {
      if ((k === 0) + (m === 0) + (n === 0) > 1) continue;
      out.push({ k, m, n, f: (c0 / 2) * Math.sqrt(sq(k / a) + sq(m / b) + sq(n / d)) });
    }
    return out.sort((x, y) => x.f - y.f).slice(0, N);
  };

  /* ---------- box with a slot (§14.1.3.1, Fig. 14.3): M. P. Robinson et al., "Analytical formulation for the shielding
     effectiveness of enclosures with apertures", IEEE Trans. EMC 40(3), 1998 ----------
     Box a wide, b high, d deep; slot l wide and w high, centred in the front wall of thickness t; plane wave at normal
     incidence, E vertical; electric-field SE at depth p on the axis. TE10 mode only (good up to the next waveguide mode). */

  const ccos = (z) => [Math.cos(z[0]) * Math.cosh(z[1]), -Math.sin(z[0]) * Math.sinh(z[1])];
  const csin = (z) => [Math.sin(z[0]) * Math.cosh(z[1]), Math.cos(z[0]) * Math.sinh(z[1])];
  const ctan = (z) => TK.C.div(csin(z), ccos(z));
  /* slot as a coplanar strip line: effective width for wall thickness t, then Z0s from the elliptic-integral approximation */
  E.slotZ0s = (w, b, t) => {
    const we = t > 0 ? Math.max(0.05 * w, w - ((5 * t) / (4 * Math.PI)) * (1 + Math.log((4 * Math.PI * w) / t))) : w;
    const k = Math.min(0.999999, we / b);
    if (k <= Math.SQRT1_2) { const kp = Math.sqrt(Math.sqrt(1 - k * k)); return (120 * Math.PI * Math.PI) / Math.log((2 * (1 + kp)) / (1 - kp)); }
    const r = Math.sqrt(k); return 120 * Math.log((2 * (1 + r)) / (1 - r));
  };
  E.boxSlotSE = (f, o) => {
    const C = TK.C, j = (z) => [-z[1], z[0]], k0 = (TAU * f) / c0, lam = c0 / f;
    const Zap = [0, 0.5 * (o.l / o.a) * E.slotZ0s(o.w, o.b, o.t) * Math.tan((k0 * o.l) / 2)];
    const V1 = C.div(Zap, C.add([Z0, 0], Zap)), Z1 = C.div(C.scale(Zap, Z0), C.add([Z0, 0], Zap));
    // TE10 waveguide: propagating above c/2a, evanescent below (kg = −jα, Zg = jZ0/√((λ/2a)² − 1))
    const q = 1 - sq(lam / (2 * o.a)), rq = Math.sqrt(Math.abs(q));
    const kg = q >= 0 ? [k0 * rq, 0] : [0, -k0 * rq];
    const Zg = q >= 0 ? [Z0 / rq, 0] : [0, Z0 / rq];
    const kp = C.scale(kg, o.p), kr = C.scale(kg, o.d - o.p), ZZ = C.div(Z1, Zg);
    const V2 = C.div(V1, C.add(ccos(kp), j(C.mul(ZZ, csin(kp)))));
    const Z2 = C.div(C.add(Z1, j(C.mul(Zg, ctan(kp)))), C.add([1, 0], j(C.mul(ZZ, ctan(kp)))));
    const Z3 = j(C.mul(Zg, ctan(kr)));
    const V3 = C.div(C.mul(V2, Z3), C.add(Z2, Z3));
    return -20 * log10(2 * C.abs(V3));
  };


  /* ---------- capacitance (App. D.5.1); ε0 = 0.0885 pF/cm ---------- */
  const EPS0 = 8.8541878e-12, MU0 = 4e-7 * Math.PI;
  E.EPS0 = EPS0; E.MU0 = MU0;
  E.Cplates = (A, d, er = 1) => (EPS0 * er * A) / d;
  E.Csphere = (r) => 4 * Math.PI * EPS0 * r;
  E.Ccoax = (r1, r2, er = 1) => (TAU * EPS0 * er) / Math.log(r2 / r1); // per metre
  E.Ctwin = (d, D, er = 1) => (Math.PI * EPS0 * er) / Math.acosh(Math.max(1.0000001, D / d)); // per metre, two wires
  E.Mplane = (D, h) => 1e-7 * Math.log(1 + sq((2 * h) / D)); // per metre, two conductors over a ground plane (D.5.2)

  /* ---------- crosstalk, low-frequency model (§10.1.2.1, eqs. 10.4–10.8) ----------
     o: {VL (line voltage), I (line current), C (coupling, F), M (H), RS2, RL2}; with w the source quantities are
     amplitudes at ω, otherwise VL and I are rates (V/s, A/s) of an edge. Returns near- and far-end voltages and their parts. */
  E.crosstalk = (o, w = 1) => {
    const IC = w * o.C * o.VL, VM = w * o.M * o.I, k = 1 / (o.RS2 + o.RL2);
    return { IC, VM, neC: IC * o.RS2 * o.RL2 * k, neL: VM * o.RS2 * k, feL: -VM * o.RL2 * k,
      ne: (IC * o.RL2 + VM) * o.RS2 * k, fe: (IC * o.RS2 - VM) * o.RL2 * k };
  };

  /* ---------- transient test waveforms (IEC 61000-4-2, -4-4, -4-5) ---------- */
  // ESD contact discharge current (IEC 61000-4-2 Annex B formula; 4 kV gives 15 A peak, 8 A at 30 ns, 4 A at 60 ns)
  const heid = (t, tau, n) => { const x = Math.pow(t / tau, n); return x / (1 + x); };
  const ESD = { t1: 1.1e-9, t2: 2e-9, t3: 12e-9, t4: 37e-9, I1: 16.6, I2: 9.3, n: 1.8 };
  ESD.k1 = Math.exp(-(ESD.t1 / ESD.t2) * Math.pow((ESD.n * ESD.t2) / ESD.t1, 1 / ESD.n));
  ESD.k2 = Math.exp(-(ESD.t3 / ESD.t4) * Math.pow((ESD.n * ESD.t4) / ESD.t3, 1 / ESD.n));
  E.esdI = (t, kV) => (t <= 0 ? 0 : (kV / 4) * ((ESD.I1 / ESD.k1) * heid(t, ESD.t1, ESD.n) * Math.exp(-t / ESD.t2) + (ESD.I2 / ESD.k2) * heid(t, ESD.t3, ESD.n) * Math.exp(-t / ESD.t4)));
  // normalised shapes (peak 1), time constants fitted to the front and half-value times of each standard
  const shape = (f) => { let m = 0; const T = f.T; for (let i = 1; i <= 4000; i++) m = Math.max(m, f.g((T * i) / 4000)); return (t) => (t <= 0 ? 0 : f.g(t) / m); };
  E.eftShape = shape({ T: 60e-9, g: (t) => Math.exp(-t / 5.561e-8) - Math.exp(-t / 3.291e-9) }); // 5/50 ns
  E.surgeV = shape({ T: 20e-6, g: (t) => (1 - Math.exp(-t / 4.0658e-7)) * Math.exp(-t / 6.8224e-5) }); // 1.2/50 µs
  E.surgeI = shape({ T: 40e-6, g: (t) => heid(t, 1.18e-5, 3) * Math.exp(-t / 8.4221e-6) }); // 8/20 µs
  /* One test pulse: kind esd | eft | surge; kV the test level; Zs the source impedance for the surge (2, 12 or 42 Ω).
     Returns the current that flows (into the 2 Ω target, the 50 Ω load, or a short circuit through Zs), its time span,
     the energy into the reference load, and the open-circuit voltage where the standard defines one. */
  E.transient = (kind, kV, Zs = 2) => {
    const V = kV * 1e3;
    if (kind === 'esd') return { i: (t) => E.esdI(t, kV), T: 250e-9, energy: (q) => 2 * q, Ccharge: 150e-12, Rd: 330, stored: 0.5 * 150e-12 * V * V };
    if (kind === 'eft') return { i: (t) => ((V / 2) / 50) * E.eftShape(t), v: (t) => V * E.eftShape(t), T: 400e-9, energy: (q) => 50 * q };
    return { i: (t) => (V / Zs) * E.surgeI(t), v: (t) => V * E.surgeV(t), T: 100e-6, energy: (q, vi) => vi / 4, Zs };
  };
  /* sample a pulse: time, current, di/dt, peak, 10–90 % rise, energy into the reference load (∫i²dt-based) */
  E.pulseStats = (p, n = 4000) => {
    const t = [], i = [], di = [], h = p.T / n; let q = 0, vi = 0, pk = 0, dmax = 0;
    for (let k = 0; k <= n; k++) { const x = k * h; t.push(x); i.push(p.i(x)); }
    for (let k = 0; k <= n; k++) {
      const a = i[Math.max(0, k - 1)], b = i[Math.min(n, k + 1)]; di.push((b - a) / ((Math.min(n, k + 1) - Math.max(0, k - 1)) * h));
      pk = Math.max(pk, i[k]); dmax = Math.max(dmax, Math.abs(di[k])); q += i[k] * i[k] * h; if (p.v) vi += p.v(t[k]) * i[k] * h;
    }
    const at = (lv) => { const k = i.findIndex((x) => x >= lv * pk); return k > 0 ? t[k - 1] + ((lv * pk - i[k - 1]) / (i[k] - i[k - 1])) * h : 0; };
    return { t, i, di, pk, dmax, rise: at(0.9) - at(0.1), energy: p.energy(q, vi) };
  };
  /* amplitude spectral density |I(f)| (A/Hz) of a sampled pulse */
  E.spectralDensity = (t, y, f) => { const h = t[1] - t[0]; let re = 0, im = 0; const w = TAU * f; for (let k = 0; k < t.length; k++) { re += y[k] * Math.cos(w * t[k]) * h; im -= y[k] * Math.sin(w * t[k]) * h; } return Math.hypot(re, im); };
  // mutual inductance between a long straight current path and a rectangular loop in its plane, near side r, far side r + a, length l
  E.Mline = (r, a, l) => ((MU0 * l) / TAU) * Math.log((r + a) / r);
  E.Bwire = (I, r) => (MU0 * I) / (TAU * r); // = 0.2·I/r µT (eq. 10.14)

  /* ---------- ferrite and common-mode choke as a parallel RLC (§13.1.3.2) ---------- */
  // sleeve: |Z| = R at fp, broad peak (Q = 0.5); choke: L, self-resonance fp, Q at resonance
  E.ferriteRLC = (o) => {
    const w0 = TAU * o.fp;
    if (o.kind === 'choke') { const L = o.L, C = 1 / (w0 * w0 * L); return { R: o.Q * w0 * L, L, C }; }
    const R = o.Z * o.N * o.N, Q = 0.5, L = R / (w0 / o.N * Q), C = 1 / (sq(w0 / o.N) * L);
    return { R, L, C };
  };
  E.Zrlc = (f, p) => { const w = TAU * f, y = [1 / p.R, w * p.C - 1 / (w * p.L)]; return TK.C.div([1, 0], y); };
  E.ferriteAtt = (Z, Zs, Zl) => 20 * log10(Math.abs(Zs + Zl) / TK.C.abs([Zs + Zl + Z[0], Z[1]])); // eqs. 13.2–13.3, ≤ 0 dB

  /* ---------- mains port: Y-capacitor leakage (eq. 13.4) and inrush flicker (§8.1.4) ---------- */
  E.leakage = (V, f, C, tol = 0.2) => V * TAU * f * C * (1 + tol);
  E.Y_VALUES = [100, 150, 220, 330, 470, 680, 1000, 1500, 2200, 3300, 4700, 6800, 10000].map((x) => x * 1e-12);
  E.yMax = (C) => E.Y_VALUES.filter((x) => x <= C * (1 + 1e-9)).pop() || 0;
  E.FLICKER_Z = { 1: [0.4, 0.25], 3: [0.24, 0.15] }; // reference impedance at 50 Hz (single phase lumped L + N; per phase)
  /* relative voltage change d(t) in half-periods for an inrush decaying from Ipk to Iss with time constant tau (all rms) */
  E.flicker = (o) => {
    const [R, X] = E.FLICKER_Z[o.ph], cp = o.pf, sp = Math.sqrt(Math.max(0, 1 - cp * cp)), Zp = R * cp + X * sp, hp = 1 / (2 * o.fn);
    const t = [], d = []; for (let k = 0; k <= Math.ceil(o.T / hp); k++) { const x = k * hp; t.push(x); d.push((100 * (o.Iss + (o.Ipk - o.Iss) * Math.exp(-x / o.tau)) * Zp) / o.Un); }
    const dmax = Math.max(...d), dc = (100 * o.Iss * Zp) / o.Un, over = d.filter((x) => x > 3.3).length * hp;
    return { t, d, dmax, dc, over, Zp, Imax: (o.dlim / 100) * o.Un / Zp };
  };

  /* ---------- measurement chain (§6.1.3, §6.2, App. D.2) ---------- */
  E.afFromGain = (fMHz, G) => 20 * log10(fMHz) - 29.79 - G;
  E.noiseFloor = (rbw, nf) => -174 + 10 * log10(rbw) + nf + 107; // dBµV in 50 Ω
  E.cascadeNF = (stages) => { let F = 1, G = 1; stages.forEach((s, k) => { const f = Math.pow(10, s.nf / 10); F += k ? (f - 1) / G : f - 1; G *= Math.pow(10, s.g / 10); }); return 10 * log10(F); };


  /* ---------- fields of small sources (App. D.3.5, D.3.8) and of a resonant cable (D.3.6) ---------- */
  /* kind 'e': electric dipole, m = I·dl [A·m]; kind 'm': magnetic dipole (loop), m = I·A [A·m²]. Complex [re, im] components */
  E.dipole = (kind, f, m, r, th) => {
    const C = TK.C, b = (TAU * f) / c0, x = b * r, e = C.expj(-x), s = Math.sin(th), c = Math.cos(th);
    const t = (re, im, k) => C.scale(C.mul([re, im], e), k);
    if (kind === 'e') {
      const k = (m * b * b * Z0) / (4 * Math.PI), kh = (m * b * b) / (4 * Math.PI);
      const Er = t(1 / (x * x), -1 / (x * x * x), 2 * k * c), Et = t(1 / (x * x), 1 / x - 1 / (x * x * x), k * s), Hp = t(1 / (x * x), 1 / x, kh * s);
      return { Er, Et, Hp, E: Math.hypot(C.abs(Er), C.abs(Et)), H: C.abs(Hp), Zw: C.abs(Et) / C.abs(Hp) };
    }
    const k = (m * b * b * b) / (4 * Math.PI);
    const Hr = t(1 / (x * x * x), 1 / (x * x), 2 * k * c), Ht = t(1 / (x * x * x) - 1 / x, 1 / (x * x), k * s), Ep = t(1 / x, -1 / (x * x), Z0 * k * s);
    return { Hr, Ht, Ep, E: C.abs(Ep), H: Math.hypot(C.abs(Hr), C.abs(Ht)), Zw: C.abs(Ep) / C.abs(Ht) };
  };
  /* resonant cable (D.3.6): I is the largest current on the cable, so Im = I / sin(βL/2) while L < λ/2 */
  E.cableE = (f, L, I, R, th) => {
    const h = (Math.PI * f * L) / c0, Im = I / Math.sin(Math.min(h, Math.PI / 2)), s = Math.sin(th);
    if (Math.abs(s) < 1e-6) return 0;
    return Math.abs((60 * Im * (Math.cos(h * Math.cos(th)) - Math.cos(h))) / (R * s));
  };
  E.cablePeak = (f, L, I, R) => { let m = 0, a = 0; for (let i = 1; i < 180; i++) { const th = (i * Math.PI) / 180, v = E.cableE(f, L, I, R, th); if (v > m) { m = v; a = th; } } return { E: m, th: a }; };

  /* ---------- plane wave onto a two-wire line (App. D.5.4, A. A. Smith); X = V2 / E [m] at the load end ---------- */
  E.lineZ0 = (b, a) => 276 * log10((2 * b) / a);
  E.fieldToLine = (o, f) => {
    const C = TK.C, be = (TAU * f) / c0, Zc = E.lineZ0(o.b, o.a), x = be * o.s, Z1 = o.Z1, Z2 = o.Z2;
    const D = [Zc * (Z1 + Z2) * Math.cos(x), (Zc * Zc + Z1 * Z2) * Math.sin(x)];
    const xa = C.scale(C.div([Zc * (1 - Math.cos(x)), Z1 * Math.sin(x)], D), Z2 * o.b);
    const xb = C.scale(C.div([1 - Math.cos(2 * x), Math.sin(2 * x)], D), (Z2 * o.b * (Zc - Z1)) / 2);
    const xc = C.mul(C.div([0, (-2 * Math.sin((be * o.b) / 2) * Z2) / be], D), [Zc * Math.sin(x), Z1 * (1 - Math.cos(x))]);
    return { Z0: Zc, a: C.abs(xa), b: C.abs(xb), c: C.abs(xc) };
  };

  /* ---------- spectrum of a sampled waveform (App. D.7) ---------- */
  E.parseSamples = (txt) => {
    const rows = [];
    String(txt || '').split(/\r?\n/).forEach((l) => {
      const p = l.trim().split(/[\s,;]+/).filter(Boolean).map(Number);
      if (p.length && p.every(isFinite)) rows.push(p);
    });
    if (!rows.length) return null;
    const two = rows.filter((r) => r.length >= 2).length > rows.length / 2;
    return two ? { t: rows.filter((r) => r.length >= 2).map((r) => r[0]), y: rows.filter((r) => r.length >= 2).map((r) => r[1]) } : { t: null, y: rows.map((r) => r[0]) };
  };
  const fft = (re, im) => {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const a = -TAU / len, wr = Math.cos(a), wi = Math.sin(a);
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < len / 2; k++) { const u = i + k, v = u + len / 2, xr = re[v] * cr - im[v] * ci, xi = re[v] * ci + im[v] * cr; re[v] = re[u] - xr; im[v] = im[u] - xi; re[u] += xr; im[u] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
    }
  };
  /* one period of a repetitive waveform, y at spacing dt: the amplitude (peak) of each harmonic of 1/(N·dt).
     The samples are resampled to a power of two by linear interpolation so the period is kept */
  E.harmonics = (y, dt, win) => {
    const N0 = y.length, T = N0 * dt; let N = 1; while (N < N0) N <<= 1; N = Math.min(N, 1 << 16);
    const re = new Array(N), im = new Array(N).fill(0);
    for (let i = 0; i < N; i++) { const u = (i * N0) / N, k = Math.floor(u), fr = u - k; re[i] = y[k % N0] * (1 - fr) + y[(k + 1) % N0] * fr; }
    let g = 1;
    if (win === 'hann') { g = 0.5; for (let i = 0; i < N; i++) re[i] *= 0.5 - 0.5 * Math.cos((TAU * i) / N); }
    fft(re, im);
    const f = [], a = [];
    for (let k = 1; k < N / 2; k++) { f.push(k / T); a.push((2 * Math.hypot(re[k], im[k])) / (N * g)); }
    return { f, a, dc: re[0] / (N * g), T };
  };
  /* trapezoid fitted to a waveform: top − base, 10–90 % rise and fall, 50 % width */
  E.fitTrapezoid = (y, dt) => {
    // top and base as an oscilloscope takes them: the median of the samples above and below the middle, so overshoot and ringing do not count
    const mn = Math.min(...y), mx = Math.max(...y), mid = (mn + mx) / 2, med = (a) => { const s = a.slice().sort((p, q) => p - q); return s.length ? s[s.length >> 1] : mid; };
    const lo = med(y.filter((q) => q < mid)), hi = med(y.filter((q) => q >= mid)), A = hi - lo, N = y.length, lv = (q) => lo + q * A;
    const cross = (q, up) => { const r = []; for (let i = 0; i < N; i++) { const a = y[i], b = y[(i + 1) % N]; if (up ? a < lv(q) && b >= lv(q) : a > lv(q) && b <= lv(q)) r.push(i + (lv(q) - a) / (b - a)); } return r; };
    const u1 = cross(0.1, true), u9 = cross(0.9, true), d9 = cross(0.9, false), d1 = cross(0.1, false), u5 = cross(0.5, true), d5 = cross(0.5, false);
    const span = (a, b) => { if (!a.length || !b.length) return NaN; let best = Infinity; a.forEach((x) => b.forEach((z) => { const d = (((z - x) % N) + N) % N; if (d < best) best = d; })); return best * dt; };
    const tr = span(u1, u9), tf = span(d9, d1), w = span(u5, d5);
    return { A, lo, hi, pp: mx - mn, tr, tf, w, T: N * dt, duty: w / (N * dt) };
  };

  /* ---------- mains filter (§13.2.3, Fig. 13.25, Fig. 13.27): ABCD cascade, complex [re, im] ---------- */
  const abcd = (() => {
    const C = () => TK.C;
    const mul = (M, N) => { const c = C(); return [c.add(c.mul(M[0], N[0]), c.mul(M[1], N[2])), c.add(c.mul(M[0], N[1]), c.mul(M[1], N[3])), c.add(c.mul(M[2], N[0]), c.mul(M[3], N[2])), c.add(c.mul(M[2], N[1]), c.mul(M[3], N[3]))]; };
    const ser = (Z) => [[1, 0], Z, [0, 0], [1, 0]], sh = (Y) => [[1, 0], [0, 0], Y, [1, 0]];
    const vload = (M, Zs, Zl) => { const c = C(); const den = c.add(c.add(M[0], c.div(M[1], Zl)), c.mul(Zs, c.add(M[2], c.div(M[3], Zl)))); return c.div([1, 0], den); };
    return { mul, ser, sh, vload };
  })();
  const zC = (w, Cv, esl) => [0, w * esl - 1 / (w * Cv)];
  const zPar = (a, b) => TK.C.div(TK.C.mul(a, b), TK.C.add(a, b));
  E.lisnZ = (f, n) => zPar([50 * n, 0], [0, TAU * f * 50e-6 * n]); // n = 2: two arms in series (DM), 0.5: in parallel (CM)
  /* o: {Cx1, Cx2, Cy (each), L (CM choke), Llk (leakage per winding), Cw (winding capacitance), esl, Rdm, Ccm} in SI.
     Returns the insertion loss [dB] in differential and common mode: the drop in LISN voltage when the filter is inserted */
  E.mainsFilterIL = (o, f) => {
    const c = TK.C, w = TAU * f, A = abcd, Cv = (x) => Math.max(x, 1e-15);
    const ind = (L, Cp) => zPar([1e-3, w * L], [0, -1 / (w * Math.max(Cp, 1e-16))]);
    // differential: equipment (Rdm) → Cx2 + Cy/2 → 2 × leakage → Cx1 → LISN 100 Ω // 100 µH
    const Zl = E.lisnZ(f, 2), Zs = [o.Rdm, 0];
    let M = A.mul(A.sh(c.div([1, 0], zC(w, Cv(o.Cx2 + o.Cy / 2), o.esl))), A.ser(c.scale(ind(o.Llk, o.Cw), 2)));
    M = A.mul(M, A.sh(c.div([1, 0], zC(w, Cv(o.Cx1), o.esl))));
    const dm = 20 * log10(c.abs(c.div(Zl, c.add(Zs, Zl))) / c.abs(A.vload(M, Zs, Zl)));
    // common: equipment through its stray capacitance Ccm → 2·Cy → choke L (with Cw) → LISN 25 Ω // 25 µH
    const Zl2 = E.lisnZ(f, 0.5), Zs2 = zC(w, Cv(o.Ccm), 0);
    const M2 = A.mul(A.sh(c.div([1, 0], zC(w, Cv(2 * o.Cy), o.esl / 2))), A.ser(ind(o.L + o.Llk / 2, o.Cw)));
    const cm = 20 * log10(c.abs(c.div(Zl2, c.add(Zs2, Zl2))) / c.abs(A.vload(M2, Zs2, Zl2)));
    return { dm, cm };
  };

  /* ---------- DC-DC converter, buck or boost (§12.1.5 in outline; circuit analysis) ----------
     The switch and the diode are replaced by sources: a voltage trapezoid Vs(t) (0 … Vsw) behind the inductance L and resistance R of
     the hot loop, feeding the switch node with its capacitance C (and an RC snubber), where a current trapezoid I(t) is drawn.
     With Y = jωC + Ysnub, Z = R + jωL and H = 1/(1 + Z·Y):  I_loop = (Vs·Y + I)·H,  V_node = (Vs − Z·I)·H.
     The phase between Vs and I depends on the switching details, so their parts are added in amplitude (worst case).
     o in SI: {topo, Vin, Vout, Iout, fs, te, Lo, eta, Cin, esr, esl, flt, Lf, Rlf, Cwf, Cf, Cd, Rd, L, C, R, snub, Csn, Rsn, Cs, A (cm²), Lc, Zc, d, lim} */
  E.dcdcOp = (o) => {
    const buck = o.topo === 'buck', ok = buck ? o.Vout < o.Vin : o.Vout > o.Vin;
    const D = buck ? o.Vout / o.Vin : 1 - o.Vin / o.Vout, Pin = (o.Vout * o.Iout) / o.eta, Iin = Pin / o.Vin;
    const T = 1 / o.fs, dIL = buck ? (o.Vout * (1 - D) * T) / o.Lo : (o.Vin * D * T) / o.Lo;
    const Isw = buck ? o.Iout : Iin, Vsw = buck ? o.Vin : o.Vout;
    const w = E.trapezoid(o.fs, Math.min(Math.max(D, 0), 1), o.te, o.te, 1);
    // current drawn from the input capacitors: the switch current (buck) or the triangular ripple of the inductor (boost)
    const Irms = buck ? Isw * Math.sqrt(D * (1 - D) + sq(dIL / Isw) * D / 12) : dIL / Math.sqrt(12);
    const ripple = buck ? (Isw * D * (1 - D) * T) / o.Cin : (dIL * T) / (8 * o.Cin);
    return { buck, ok: ok && w.fits, D, Pin, Iin, dIL, Isw, Vsw, w, tri: { T, tr: D * T, th: 0, tf: (1 - D) * T, amp: dIL }, Irms, ripple, Rin: sq(o.Vin) / Pin };
  };
  const inv = (z) => TK.C.div([1, 0], z);
  E.dcdcLoop = (o, f) => {
    const c = TK.C, w = TAU * f, Z = [o.R, w * o.L];
    let Y = [0, w * o.C];
    if (o.snub) Y = c.add(Y, inv([o.Rsn, -1 / (w * o.Csn)]));
    return { Y, Z, H: inv(c.add([1, 0], c.mul(Z, Y))) };
  };
  /* noise current at the input capacitors → voltage across one of the two LISN arms */
  E.dcdcDM = (o, f, flt = o.flt) => {
    const c = TK.C, w = TAU * f, Zl = E.lisnZ(f, 2), Yc = inv([o.esr, w * o.esl - 1 / (w * o.Cin)]);
    if (!flt) return c.abs(inv(c.add(Yc, inv(Zl)))) / 2;
    const Zs = zPar([o.Rlf, w * o.Lf], [0, -1 / (w * o.Cwf)]), Zp = zPar([o.esr, w * o.esl - 1 / (w * o.Cf)], Zl), branch = c.add(Zs, Zp);
    let Y = c.add(Yc, inv(branch));
    if (o.Cd > 0) Y = c.add(Y, inv([o.Rd, -1 / (w * o.Cd)]));
    return (c.abs(inv(Y)) * c.abs(c.div(Zp, branch))) / 2;
  };
  /* output impedance of the input filter as the converter sees it, with a stiff supply */
  E.dcdcZo = (o, f) => {
    const c = TK.C, w = TAU * f;
    let Y = c.add(inv([o.esr, w * o.esl - 1 / (w * o.Cin)]), inv([o.Rlf, w * o.Lf]));
    if (o.Cd > 0) Y = c.add(Y, inv([o.Rd, -1 / (w * o.Cd)]));
    return c.abs(inv(Y));
  };
  /* every harmonic from 150 kHz to 1 GHz, r.m.s. as a receiver reads it: conducted [dBµV] and radiated [dBµV/m] */
  E.dcdc = (o) => {
    const op = E.dcdcOp(o), c = TK.C, cond = [], rad = [];
    if (!op.ok) return { op, cond, rad };
    const rms = Math.SQRT1_2, N = Math.floor(1e9 / o.fs + 1e-9);
    for (let n = Math.ceil(150e3 / o.fs - 1e-9); n <= N; n++) {
      const f = n * o.fs, u = E.harmonic(op.w, n) * rms, k = E.dcdcLoop(o, f), h = c.abs(k.H);
      const iL = u * (op.Vsw * c.abs(k.Y) + op.Isw) * h, vN = u * (op.Vsw + c.abs(k.Z) * op.Isw) * h;
      const icm = (R) => vN / c.abs(c.add(R, [0, -1 / (TAU * f * o.Cs)]));
      if (f <= 30e6) {
        const Zc = E.lisnZ(f, 0.5), src = op.buck ? iL : E.harmonic(op.tri, n) * rms;
        const cm = icm(Zc) * c.abs(Zc), dm = src * E.dcdcDM(o, f), raw = src * E.dcdcDM(o, f, false);
        cond.push({ n, f, dm: E.dBuV(dm), cm: E.dBuV(cm), tot: E.dBuV(dm + cm), raw: E.dBuV(raw + cm), lim: E.condLimit(o.lim, f, 'av') });
      }
      if (f >= 30e6) {
        const dm = E.eLoop(f, o.A, iL * 1e3, o.d), cm = E.eCable(f, o.Lc, icm([o.Zc, 0]) * 1e3, o.d);
        rad.push({ n, f, dm: E.dBuV(dm), cm: E.dBuV(cm), tot: E.dBuV(Math.hypot(dm, cm)), lim: E.radLimit(o.lim, f, o.d) });
      }
    }
    return { op, cond, rad };
  };
  /* the rising edge at the switch node, from rest and without load current (Runge–Kutta): {t, v, peak} */
  E.dcdcEdge = (o, V, snub = o.snub) => {
    const T0 = TAU * Math.sqrt(o.L * o.C), tau = snub ? (o.Rsn * o.C * o.Csn) / (o.C + o.Csn) : Infinity;
    const dt = Math.min(T0 / 60, tau / 2, o.te / 20), W = Math.min(Math.max(8 * T0, 4 * o.te), 60000 * dt), N = Math.ceil(W / dt), keep = Math.max(1, Math.floor(N / 500));
    const g = (t, [i, v, q]) => { const is = snub ? (v - q) / o.Rsn : 0; return [(V * Math.min(1, t / o.te) - v - o.R * i) / o.L, (i - is) / o.C, snub ? is / o.Csn : 0]; };
    let s = [0, 0, 0], peak = 0;
    const t = [0], v = [0], to = (a, b, h) => [a[0] + h * b[0], a[1] + h * b[1], a[2] + h * b[2]];
    for (let k = 0; k < N; k++) {
      const x = k * dt, k1 = g(x, s), k2 = g(x + dt / 2, to(s, k1, dt / 2)), k3 = g(x + dt / 2, to(s, k2, dt / 2)), k4 = g(x + dt, to(s, k3, dt));
      s = s.map((y, j) => y + (dt / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      peak = Math.max(peak, s[1]);
      if ((k + 1) % keep === 0) { t.push(x + dt); v.push(s[1]); }
    }
    return { t, v, peak };
  };

  /* ---------- transient suppressors (§13.2.5, Tables 13.3–13.4) ---------- */
  /* source: 'surge' IEC 61000-4-5 combination wave (short-circuit shape 8/20 µs), 'ring' 0.5 µs – 100 kHz ring wave (IEEE C62.41) */
  const RING = { t1: 0.533e-6, t2: 9.788e-6, w: TAU * 1e5 };
  const ringRaw = (t) => (t <= 0 ? 0 : (1 - Math.exp(-t / RING.t1)) * Math.exp(-t / RING.t2) * Math.cos(RING.w * t));
  const ringK = (() => { let m = 0; for (let i = 1; i < 2000; i++) m = Math.max(m, ringRaw((i * 5e-6) / 2000)); return m; })();
  E.ringWave = (t) => ringRaw(t) / ringK;
  /* device: {type:'mov', Vn, Vc, Ic} | {type:'tvs', Vbr, Vc, Ic} | {type:'gdt', Vs, Varc}; V(i) for i ≥ 0 */
  E.clampV = (d, i) => {
    if (d.type === 'mov') { const al = Math.log(d.Ic / 1e-3) / Math.log(d.Vc / d.Vn); return d.Vn * Math.pow(Math.max(i, 1e-9) / 1e-3, 1 / al); }
    if (d.type === 'tvs') return d.Vbr + ((d.Vc - d.Vbr) / d.Ic) * i;
    return d.Varc;
  };
  /* the current that solves v = Zs·i + V(i) (bisection), 0 if v is below the device's turn-on */
  const solveI = (d, v, Zs) => {
    const s = Math.sign(v), a = Math.abs(v);
    if (d.type === 'tvs' && a <= d.Vbr) return 0;
    let lo = 0, hi = a / Zs;
    for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (Zs * m + E.clampV(d, m) > a) hi = m; else lo = m; }
    return s * lo;
  };
  E.suppress = (o) => {
    const T = o.src === 'ring' ? 40e-6 : 80e-6, n = 4000, h = T / n, Zs = o.Zs;
    const shapeI = o.src === 'ring' ? E.ringWave : E.surgeI, shapeV = o.src === 'ring' ? E.ringWave : E.surgeV;
    const t = [], vo = [], vc = [], ic = [];
    let fired = false, done = false, pv = 0, vmax = 0, en = 0, ipk = 0, vpk = 0, didt = 0, last = 0;
    const d = o.dev, knee = d.type === 'tvs' ? d.Vbr : d.type === 'mov' ? d.Vn : d.Vs;
    for (let k = 0; k <= n; k++) {
      const tt = k * h, vth = o.Vp * shapeI(tt), vopen = o.Vp * shapeV(tt);
      let i = 0, v;
      if (d.type === 'gdt') {
        let fire = false;
        if (!fired && !done && Math.abs(vopen) >= d.Vs) fired = fire = true;
        if (fired && Math.abs(vth) > d.Varc) { i = (Math.sign(vth) * (Math.abs(vth) - d.Varc)) / Zs; v = fire ? Math.sign(vopen) * d.Vs : Math.sign(vth) * d.Varc; }
        else { if (fired && Math.abs(vth) < Math.abs(pv)) { fired = false; done = o.src !== 'ring'; } v = fire ? Math.sign(vopen) * d.Vs : fired || done ? 0 : vopen; } // the arc goes out as the current falls to zero; a unipolar surge has spent its energy
      } else {
        i = solveI(d, vth, Zs);
        vmax = Math.max(vmax, Math.abs(vth));
        if (d.type === 'mov' && Math.abs(vth) < 0.98 * vmax) v = Math.abs(i) > 1e-9 ? Math.sign(i) * E.clampV(d, Math.abs(i)) : 0; // after the peak the voltage follows the device current
        else v = Math.abs(i) > 1e-3 ? Math.sign(i) * E.clampV(d, Math.abs(i)) : Math.sign(vopen) * Math.min(Math.abs(vopen), knee);
      }
      pv = vth; t.push(tt); vo.push(vopen); vc.push(v); ic.push(i);
      en += Math.abs(v * i) * h; ipk = Math.max(ipk, Math.abs(i)); vpk = Math.max(vpk, Math.abs(v));
      if (k) didt = Math.max(didt, Math.abs(i - last) / h); last = i;
    }
    return { t, vo, vc, ic, en, ipk, vpk, didt };
  };

  /* ---------- mains harmonics, EN 61000-3-2 (IEC 61000-3-2:2018+A1:2020, Tables 1–4) ---------- */
  E.harmA = (n) => {
    const odd = { 3: 2.3, 5: 1.14, 7: 0.77, 9: 0.4, 11: 0.33, 13: 0.21 }, even = { 2: 1.08, 4: 0.43, 6: 0.3 };
    if (n % 2) return odd[n] !== undefined ? odd[n] : n <= 39 ? (0.15 * 15) / n : null;
    return even[n] !== undefined ? even[n] : n <= 40 ? (0.23 * 8) / n : null;
  };
  /* limit for harmonic n in amperes; P input power [W], I1 fundamental [A], lam circuit power factor (Class C) */
  E.harmLimit = (cls, n, P, I1, lam) => {
    if (cls === 'A') return E.harmA(n);
    if (cls === 'B') { const a = E.harmA(n); return a === null ? null : 1.5 * a; }
    if (cls === 'C') { if (n === 2) return 0.02 * I1; if (n % 2 === 0) return null; const pc = { 3: 30 * lam, 5: 10, 7: 7, 9: 5 }[n]; return ((pc !== undefined ? pc : n <= 39 ? 3 : 0) / 100) * I1 || null; }
    if (cls === 'D') { if (n % 2 === 0 || n > 39) return null; const mw = { 3: 3.4, 5: 1.9, 7: 1.0, 9: 0.5, 11: 0.35 }[n]; return Math.min(((mw !== undefined ? mw : 3.85 / n) / 1000) * P, E.harmA(n)); }
    return null;
  };
  /* input current over one mains cycle: capacitor-input rectifier (half-cosine pulses of the conduction angle w, deg, a little ahead of the peak)
     or phase-angle control of a resistive load (firing angle a, deg). Scaled to the input power P at Vrms */
  E.mainsCurrent = (o, N = 2048) => {
    const th = [], i = [], v = [];
    const pulse = (x) => { const w = (o.w * Math.PI) / 180, c = Math.PI / 2 - 0.15 * w * (1 - w / Math.PI), d = x - c; return Math.abs(d) < w / 2 ? Math.cos((Math.PI * d) / w) : 0; }; // half-cosine pulse, a sine at 180°
    for (let k = 0; k < N; k++) {
      const x = (TAU * k) / N, hx = x % Math.PI, sg = x < Math.PI ? 1 : -1;
      th.push(x); v.push(Math.SQRT2 * o.V * Math.sin(x));
      i.push(o.kind === 'triac' ? (hx >= (o.a * Math.PI) / 180 ? Math.sin(x) : 0) : sg * pulse(hx));
    }
    let p = 0; for (let k = 0; k < N; k++) p += v[k] * i[k]; p /= N;
    const s = o.P / p; for (let k = 0; k < N; k++) i[k] *= s;
    const h = []; // rms of harmonics 1..40
    for (let n = 1; n <= 40; n++) { let a = 0, b = 0; for (let k = 0; k < N; k++) { a += i[k] * Math.cos(n * th[k]); b += i[k] * Math.sin(n * th[k]); } h.push((Math.hypot(a, b) * 2) / N / Math.SQRT2); }
    const irms = Math.sqrt(i.reduce((s2, x) => s2 + x * x, 0) / N), thd = Math.sqrt(h.slice(1).reduce((s2, x) => s2 + x * x, 0)) / h[0];
    return { th, i, v, h, irms, I1: h[0], thd, pf: o.P / (o.V * irms) };
  };

  /* ---------- receiver scan (§6.1.3, Table 6.1, eqs. 6.1–6.2) ---------- */
  E.CISPR_BANDS = [
    ['A', 9e3, 150e3, 200, 45e-3, 500e-3, 24], ['B', 150e3, 30e6, 9e3, 1e-3, 160e-3, 30], ['C', 30e6, 300e6, 120e3, 1e-3, 550e-3, 43.5],
    ['D', 300e6, 1e9, 120e3, 1e-3, 550e-3, 43.5], ['E', 1e9, 18e9, 1e6, 0, 0, 0],
  ]; // [band, f0, f1, RBW (6 dB), QP charge, QP discharge, overload factor dB]
  E.bandOf = (f) => E.CISPR_BANDS.find((b) => f >= b[1] && f < b[2]) || E.CISPR_BANDS[E.CISPR_BANDS.length - 1];
  E.scanTime = (f0, f1, step, dwell) => (Math.max(0, f1 - f0) / step) * dwell; // eq. 6.2

  /* ---------- 80/80 rule (§2.2.4.1, eq. 2.1, Table 2.1; CISPR 16-4-3) ---------- */
  E.K8080 = { 3: 2.04, 4: 1.69, 5: 1.52, 6: 1.42, 7: 1.35, 8: 1.3, 9: 1.27, 10: 1.24, 11: 1.21, 12: 1.2 };
  E.BINOM8080 = [[7, 0], [14, 1], [20, 2], [26, 3], [32, 4]];
  E.normCdf = (z) => { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp((-z * z) / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; };
  E.stats = (xs) => { const n = xs.length, m = xs.reduce((a, b) => a + b, 0) / n, s = n > 1 ? Math.sqrt(xs.reduce((a, b) => a + sq(b - m), 0) / (n - 1)) : 0; return { n, m, s }; };

})();
