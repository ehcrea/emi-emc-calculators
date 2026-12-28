/* Module: emission limits (§4.8, current CISPR 32 / EN 55032 and FCC Part 15) */
{
  const E = TK.emc;
  const COL = { c32b: 'var(--s1)', c32a: 'var(--s2)', fccb: 'var(--s3)', fcca: 'var(--s4)' };
  TK.register({
    id: 'limits', short: 'Limits', title: 'Emission limits', area: 'Standards', chapter: '4.8',
    blurb: 'Radiated limits of CISPR 32 / EN 55032 and FCC Part 15, Class A and B, at any measuring distance, and the conducted limits on the mains port.',
    lede: 'The limit lines every product is measured against. Radiated limits are shown for your measuring distance: the values in the standards at 3 m and 10 m, and converted for other distances.',
    inputs: [
      { id: 'd', label: 'Measuring distance', unit: 'm', value: 10, min: 1, max: 30, log: true, group: 'Radiated' },
      { id: 'fmax', label: 'Plot up to', type: 'select', value: '1e9', options: [['1e9', '1 GHz'], ['6e9', '6 GHz']] },
      { id: 'f', label: 'Frequency of interest', unit: 'MHz', value: 100, min: 0.15, max: 6000, log: true, group: 'Look up' },
      { id: 'det', label: 'Above 1 GHz', type: 'select', value: 'av', options: [['av', 'Average limit'], ['pk', 'Peak limit']] },
    ],
    layout: `<div class="fig" id="li-rad"></div><div class="fig" id="li-cond"></div><div class="table-wrap" id="li-tab"></div>`,
    explain: `<div><h2>What the limits mean</h2>
      <p>Radiated emissions are measured with an antenna at a set distance from the product (3 m or 10 m), on a site with a reflecting ground plane, scanning the antenna height and turning the product to find the maximum. Below 1 GHz the quasi-peak detector is used; above 1 GHz the average and peak detectors.</p>
      <p>Conducted emissions on the mains port are measured as a voltage across a 50 Ω / 50 µH line impedance stabilisation network (LISN) between 150 kHz and 30 MHz, with a quasi-peak and an average limit. The Class B limit between 150 and 500 kHz falls linearly with the logarithm of frequency.</p>
      <div class="eq"><div data-tex="E_{d}=E_{d_0}+20\\log_{10}\\frac{d_0}{d}"></div></div>
      <p class="note">CISPR 32 lists its limits below 1 GHz for both 10 m and 3 m, and the 3 m values are a round 10 dB higher, not the 10.5 dB of the formula. This page uses the listed values at 3 m and 10 m, a straight line between them, and the 1/d formula for other distances and for the FCC limits. The formula assumes the far field, so it is optimistic close to a large product at low frequencies.</p></div>
      <div><h3>Class A and Class B</h3><p>Class B is for equipment that may be used in homes, close to radio and TV receivers; Class A is for commercial and industrial places only, and is about 10 dB more relaxed. The FCC classes play the same role in the USA.</p>
      <h3>Sources</h3><ul><li>CISPR 32:2015+A1:2019 / EN 55032:2015+A11:2020, Annex A: radiated limits 30 MHz–6 GHz, conducted limits on the AC mains port.</li><li>FCC 47 CFR Part 15: §15.109 radiated, §15.107 conducted, §15.35 peak limit 20 dB above the average limit above 1 GHz.</li></ul>
      <p class="note">Product standards for other equipment (CISPR 11, CISPR 14-1, CISPR 25) have their own limits. The military limits of MIL-STD-461H have their own page. Check the edition that applies to your product.</p>
      <p class="ref-tag">Book: 4.8 (RF emissions limits), 6.4 (test methods), 6.4.3 (tests above 1 GHz).</p></div>`,
    update(v, el) {
      const d = v.d, f = v.f * 1e6, fmax = +v.fmax, pk = v.det === 'pk';
      const series = [];
      for (const id of E.LIMIT_IDS) {
        const c = E.radCurve(id, d, 30e6, Math.min(fmax, 1e9));
        if (fmax > 1e9) { const u = E.radCurve(id, d, 1e9, fmax, pk); c.x.push(...u.x); c.y.push(...u.y); }
        series.push({ x: c.x, y: c.y, name: E.LIMITS[id].name, color: COL[id], dash: id.endsWith('a') ? '7 4' : null });
      }
      TK.plot(el.querySelector('#li-rad'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: `Radiated limit at ${TK.num(d, 3)} m [dBµV/m]`, xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), xr: [30e6, fmax], title: fmax > 1e9 ? `Radiated (above 1 GHz: ${pk ? 'peak' : 'average'})` : 'Radiated',
        series, vlines: f >= 30e6 && f <= fmax ? [{ x: f, label: TK.si(f, 'Hz') }] : [],
      });
      const cs = [];
      for (const id of ['c32b', 'c32a']) for (const k of ['qp', 'av']) {
        const c = E.condCurve(id, k);
        cs.push({ x: c.x, y: c.y, name: `Class ${id === 'c32b' ? 'B' : 'A'} ${k === 'qp' ? 'quasi-peak' : 'average'}`, color: id === 'c32b' ? 'var(--s1)' : 'var(--s2)', dash: k === 'av' ? '7 4' : null });
      }
      TK.plot(el.querySelector('#li-cond'), {
        xlog: true, xlabel: 'Frequency [Hz]', ylabel: 'Conducted limit [dBµV]', xname: 'f', xfmt: (x) => TK.si(x, 'Hz'), xr: [150e3, 30e6], title: 'Conducted, mains port (CISPR 32 and FCC 15.107)',
        series: cs, vlines: f >= 150e3 && f <= 30e6 ? [{ x: f, label: TK.si(f, 'Hz') }] : [],
      });
      const fmt = (x) => (x === null ? '—' : `${TK.num(x, 3)} dBµV/m`);
      el.querySelector('#li-tab').innerHTML = TK.tHTML(`<table class="t"><thead><tr><th>Standard</th><th>Radiated at ${TK.num(d, 3)} m</th><th>Detector</th><th>Conducted QP</th><th>Conducted average</th></tr></thead><tbody>${E.LIMIT_IDS.map((id) => {
        const r = E.radLimit(id, f, d, f >= 1e9 && pk), q = E.condLimit(id, f, 'qp'), a = E.condLimit(id, f, 'av');
        return `<tr><td>${E.LIMITS[id].name}</td><td class="n">${fmt(r)}</td><td>${r === null ? '—' : f >= 1e9 ? (pk ? 'peak' : 'average') : 'quasi-peak'}</td><td class="n">${q === null ? '—' : TK.num(q, 3) + ' dBµV'}</td><td class="n">${a === null ? '—' : TK.num(a, 3) + ' dBµV'}</td></tr>`;
      }).join('')}</tbody></table><p class="note">At ${TK.si(f, 'Hz')}. At a frequency where the limit steps, the lower limit applies.</p>`, true);
      const rb = E.radLimit('c32b', f, d, f >= 1e9 && pk), ra = E.radLimit('c32a', f, d, f >= 1e9 && pk), qb = E.condLimit('c32b', f, 'qp');
      TK.readouts(el.querySelector('.readouts'), [
        { label: 'Class B radiated', value: rb === null ? '—' : `${TK.num(rb, 3)} dBµV/m`, big: true, sub: `CISPR 32 at ${TK.num(d, 3)} m, ${TK.si(f, 'Hz')}` },
        { label: 'Class A radiated', value: ra === null ? '—' : `${TK.num(ra, 3)} dBµV/m` },
        { label: 'Class B conducted QP', value: qb === null ? '—' : `${TK.num(qb, 3)} dBµV`, sub: qb === null ? '150 kHz–30 MHz only' : '' },
        { label: 'Distance correction', value: `${TK.num(E.limitShift('c32b', 10, d), 3)} dB`, sub: 'CISPR 32 below 1 GHz, from 10 m to the measuring distance' },
      ]);
    },
  });
}
