/* Module: the 80/80 rule for series production (§2.2.4.1, eq. 2.1, Table 2.1) */
{
  const E = TK.emc;
  TK.register({
    id: 'sampling', short: '80/80 rule', title: 'Production sampling: the 80/80 rule', area: 'Test', chapter: '2.2.4.1',
    blurb: 'Whether a sample of 3 to 12 units shows, with 80 % confidence, that 80 % of production meets the emission limit: L ≥ X + k·S from their mean and standard deviation, and the failures allowed in a sample.',
    lede: 'One unit passing the test says little about the next thousand. The CISPR sampling scheme asks for a margin that grows with the spread between units and shrinks with the number you measured.',
    presets: [
      { name: '5 units, mean 4 dB under the limit, spread 2 dB', values: { n: 5, X: 36, S: 2, L: 40, nb: 7, c: 0 } },
      { name: 'Same mean, spread 4 dB: fails', values: { n: 5, X: 36, S: 4, L: 40, nb: 7, c: 0 } },
      { name: '3 units only (k = 2.04)', values: { n: 3, X: 35, S: 2, L: 40, nb: 7, c: 0 } },
      { name: '12 units (k = 1.20)', values: { n: 12, X: 37, S: 2, L: 40, nb: 14, c: 1 } },
    ],
    inputs: [
      { id: 'n', label: 'Units measured', unit: '', value: 5, min: 3, max: 12, group: 'Measured sample' },
      { id: 'X', label: 'Mean of their emission levels at the worst frequency', unit: 'dBµV(/m)', value: 36, min: -20, max: 140 },
      { id: 'S', label: 'Standard deviation between the units', unit: 'dB', value: 2, min: 0.1, max: 15 },
      { id: 'L', label: 'Limit at that frequency', unit: 'dBµV(/m)', value: 40, min: -20, max: 140 },
      { id: 'nb', label: 'Units tested (pass or fail)', unit: '', value: 7, min: 7, max: 32, group: 'Counting failures' },
      { id: 'c', label: 'Units that failed', unit: '', value: 0, min: 0, max: 10 },
    ],
    layout: `<div class="grid2"><div class="fig" id="sa-d"></div><div class="fig" id="sa-k"></div></div>`,
    explain: `<div><h2>Measured levels</h2>
      <p>The CISPR emission standards aim for at least 80 % of series production to meet the limit, with 80 % confidence. With the emission levels of n identical units, 3 ≤ n ≤ 12, at the critical frequency, the product complies if (eq. 2.1)</p>
      <div class="eq"><div data-tex="L\\ \\ge\\ \\bar X+k\\,S_n,\\qquad S_n=\\sqrt{\\frac{\\sum (X_i-\\bar X)^2}{n-1}}"></div></div>
      <p>k comes from the non-central t-distribution and falls from 2.04 for three units to 1.20 for twelve:</p>
      <table class="t"><thead><tr><th>n</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody><tr><td>k</td><td>2.04</td><td>1.69</td><td>1.52</td><td>1.42</td><td>1.35</td><td>1.30</td><td>1.27</td><td>1.24</td><td>1.21</td><td>1.20</td></tr></tbody></table>
      <p>Units that vary little need little margin; units that vary a lot need a lot. In practice, meeting the 80/80 rule means aiming for about 95 % of products within the limit.</p>
      <h3>Counting failures</h3>
      <p>The second scheme, for emissions and immunity alike, counts units that fail: in a sample of n, no more than c may fail (Table 2.1, binomial distribution):</p>
      <table class="t"><thead><tr><th>n</th><th>7</th><th>14</th><th>20</th><th>26</th><th>32</th></tr></thead><tbody><tr><td>c</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr></tbody></table></div>
      <div><h3>Design hints</h3><ul><li>The spread between units is set by things that vary in production: cable routing, the contact of screens and gaskets, component tolerances, the lay of a ribbon cable. Fix them in the design, and the margin you need falls.</li><li>Measuring more units lowers k, but the real gain is a better estimate of the spread.</li><li>The sampling scheme only works for emissions measured as levels; immunity is judged by counting failures.</li><li>The page also shows the share of production above the limit if the levels are normally distributed with the measured mean and spread: an estimate, not a guarantee.</li></ul>
      <p class="ref-tag">Book: 2.2.4.1 (production control, CISPR sampling schemes, eq. 2.1, Table 2.1). Standard: CISPR 16-4-3 (statistical considerations for compliance of mass-produced products).</p></div>`,
    update(v, el) {
      const n = Math.max(3, Math.min(12, Math.round(v.n))), k = E.K8080[n], need = v.X + k * v.S, ok = need <= v.L;
      const above = 1 - E.normCdf((v.L - v.X) / v.S);
      const xs = []; for (let i = 0; i <= 300; i++) xs.push(v.X - 4.5 * v.S + (9 * v.S * i) / 300);
      const pdf = (x) => Math.exp(-0.5 * ((x - v.X) / v.S) ** 2) / (v.S * Math.sqrt(2 * Math.PI));
      TK.plot(el.querySelector('#sa-d'), {
        xlabel: 'Emission level [dBµV(/m)]', ylabel: 'Share of production per dB', xname: 'level', xfmt: (q) => `${TK.num(q, 3)} dB`, yfmt: (q) => `${TK.num(100 * q, 3)} %`, legend: true, xr: [Math.min(xs[0], v.L - 2), Math.max(xs[xs.length - 1], v.L + 2)],
        series: [{ x: xs, y: xs.map(pdf), name: 'Estimated spread of production', width: 2.4 }, { x: xs.filter((q) => q >= v.L), y: xs.filter((q) => q >= v.L).map(pdf), name: 'Above the limit', color: 'var(--warn)', width: 3.2 }],
        vlines: [{ x: v.L, label: 'L' }, { x: need, label: 'X + kS' }],
      });
      const nn = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      TK.plot(el.querySelector('#sa-k'), {
        xlabel: 'Units measured, n', ylabel: 'Margin needed below the limit [dB]', xname: 'n', xfmt: (q) => TK.num(q, 2), yfmt: (q) => `${TK.num(q, 3)} dB`, legend: true, xr: [3, 12],
        series: [{ x: nn, y: nn.map((q) => E.K8080[q] * v.S), name: TK.td(`k·S with S = ${TK.num(v.S, 3)} dB`), width: 2.4 }],
        hlines: [{ y: v.L - v.X, label: TK.td(`your margin ${TK.num(v.L - v.X, 3)} dB`) }], points: [{ x: n, y: k * v.S }],
      });
      const row = E.BINOM8080.filter((r) => r[0] <= Math.round(v.nb)).pop(), cOk = row && Math.round(v.c) <= row[1];
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'X + k·S', value: `${TK.num(need, 3)} dB`, big: true, ok, warn: !ok, sub: ok ? `meets the 80/80 rule: ${TK.num(v.L - need, 3)} dB below the limit` : `exceeds the limit by ${TK.num(need - v.L, 3)} dB` },
        { label: 'Factor k', value: TK.num(k, 3), sub: `for ${n} units` },
        { label: 'Margin needed', value: `${TK.num(k * v.S, 3)} dB`, sub: `your mean is ${TK.num(v.L - v.X, 3)} dB below the limit` },
        { label: 'Highest mean that passes', value: `${TK.num(v.L - k * v.S, 3)} dB`, sub: `with this spread and ${n} units` },
        { label: 'Share of production above the limit', value: `${TK.num(100 * above, 3)} %`, warn: above > 0.2, sub: 'if the levels are normally distributed' },
        { label: 'Counting failures', value: row ? (cOk ? 'passes' : 'fails') : '—', ok: cOk, warn: row && !cOk, sub: row ? `${Math.round(v.c)} failed; Table 2.1 allows ${row[1]} in ${row[0]}` : 'test at least 7 units' },
      ]);
    },
  });
}
