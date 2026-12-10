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
  E.limitOptions = E.LIMIT_IDS.map((k) => [k, LIMITS[k].name]);
  /* radiated limit at f, converted to distance d by 20·log(d₀/d) (far-field 1/d, as the standards do); null outside 30 MHz–6 GHz */
  E.radLimit = (id, f, d = 10, peak) => {
    const L = LIMITS[id], rows = peak ? L.peak : L.rad;
    const r = rows.find((x) => f >= x[0] && f < x[1]) || (f === rows[rows.length - 1][1] ? rows[rows.length - 1] : null);
    if (!r) return null;
    // at a boundary the lower limit applies
    const prev = rows.find((x) => x[1] === f);
    const v = prev ? Math.min(prev[2] + 20 * log10(prev[3] / d), r[2] + 20 * log10(r[3] / d)) : r[2] + 20 * log10(r[3] / d);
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
      const v = r[2] + 20 * log10(r[3] / d);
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
  E.stripline = (b, w, t, er) => ({ Z0: (60 / Math.sqrt(er)) * Math.log((4 * b) / (0.67 * Math.PI * (0.8 * w + t))), tpd: (1.017e-9 * Math.sqrt(er)) / FT });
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

})();
