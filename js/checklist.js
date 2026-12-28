/* Interactive design checklist, after Appendix A and section 11.2.4 of the book (paraphrased, plus a few points of good practice).
   An item: id, t what to do, w why, need part of the product profile it applies to ('!x': only without x; a list: any of them),
   c calculator that helps, ro its readout shown as the user's own result. State: { on: {profile}, st: {id: 'done'|'na'}, note: {id: text}, name }.
   Nothing is ticked automatically: a result is shown, the decision stays with the user. */
{
  const C = TK.check = {};
  C.profile = [['cable', 'External cables'], ['mains', 'Mains supply'], ['metal', 'Metal or coated case'], ['analog', 'Analogue inputs'], ['series', 'Series production']];
  C.sections = [
    { id: 'plan', name: 'Plan and partition', ref: 'App. A', items: [
      { id: 'p1', t: 'Set the EMC target before the design starts', w: 'Write down the standards, the class and the immunity levels the product must meet. Every later choice is measured against them.', c: 'limits' },
      { id: 'p2', t: 'Estimate the emissions before the layout', w: 'An early estimate shows whether clocks, loops or cables are the problem, while a change is still cheap.', c: 'emission', ro: 'Worst margin to the limit' },
      { id: 'p3', t: 'Separate noisy, sensitive and interface circuits', w: 'Mark which circuits switch fast and which are easily disturbed, and give each group its own area on the board.' },
      { id: 'p4', t: 'Group the connectors in one place', w: 'When all cables leave at one side, no noise current has to cross the board from one cable to another.', need: 'cable' }] },
    { id: 'circuit', name: 'Circuits and components', ref: 'App. A, 12', items: [
      { id: 'c1', t: 'Use the slowest edges that still work', w: 'Choose slow logic families and limit the slew rate of data lines. The edge decides how far up the harmonics reach.', c: 'spectrum', ro: 'Envelope corners' },
      { id: 'c2', t: 'Put series resistors in fast clock and data lines', w: 'A small resistor at the driver slows the edge and damps the ringing that brings the harmonics back.', c: 'waveform', ro: 'Most above the envelope' },
      { id: 'c3', t: 'Decouple every IC at its power pins', w: 'Use small capacitors with short connections, so that the supply impedance stays below the target.', c: 'decouple', ro: 'Below the target' },
      { id: 'c4', t: 'Keep analogue bandwidth no higher than needed', w: 'A circuit that does not respond to radio frequencies is hard to upset with them. Check wideband amplifiers for stability too.', need: 'analog' },
      { id: 'c5', t: 'Filter sensitive analogue inputs', w: 'A resistor, a ferrite or a small capacitor keeps radio frequencies away from the first semiconductor, which would rectify them.', need: 'analog', c: 'filter' },
      { id: 'c6', t: 'Leave no input pin floating', w: 'Tie unused inputs to 0 V or to the supply. A floating pin picks up fields and can switch by itself.' },
      { id: 'c7', t: 'Give every processor a watchdog', w: 'After a discharge or a burst the program may hang. A watchdog restarts the product without help from the user.' },
      { id: 'c8', t: 'Avoid edge-triggered inputs, or protect them', w: 'One short pulse is enough to trigger them. Read the level more than once, or filter the line.' }] },
    { id: 'pcb', name: 'PCB layout', ref: '11.2.4', items: [
      { id: 'b1', t: 'Use an unbroken ground plane', w: 'The return current then flows right under its track. If a gap cannot be avoided, no fast track may cross it.', c: 'pcb', ro: 'Over a ground plane' },
      { id: 'b2', t: 'Keep fast loops within the allowed area', w: 'The loop area sets the differential mode field. The layout budget says how large it may be for your logic and clock.', c: 'budget', ro: 'Allowed loop area' },
      { id: 'b3', t: 'Keep critical tracks over one plane, away from its edge', w: 'A track that changes to another plane loses its return path. Stay at least ten times the track height away from the edge of the plane.' },
      { id: 'b4', t: 'Keep sensitive tracks away from fast ones', w: 'Distance, a low height over the plane and a short parallel run all lower the crosstalk.', c: 'coupling', ro: 'Near-end crosstalk' },
      { id: 'b5', t: 'Terminate long lines', w: 'A track longer than the critical length reflects its edges. Match it to the line impedance.', c: 'spectrum', ro: 'Critical line length' },
      { id: 'b6', t: 'Keep switching nodes small', w: 'A node with a fast voltage swing drives current through every stray capacitance. Give it no more copper than it needs.', c: 'dcdc', ro: 'Radiated margin' },
      { id: 'b7', t: 'Connect every copper fill to 0 V', w: 'A floating copper area passes noise on instead of blocking it.' },
      { id: 'b8', t: 'Spread ground pins along board connectors', w: 'Place them next to the fast and the sensitive signals, so that each has a return path close by.' }] },
    { id: 'cable', name: 'Cables', ref: 'App. A', items: [
      { id: 'k1', t: 'Keep signal and power cables apart', w: 'A long parallel run couples noise from one into the other.', c: 'coupling' },
      { id: 'k2', t: 'Connect cable screens all the way round, at both ends', w: 'A pigtail adds inductance, and a screen connected at one end only does little at radio frequencies.', need: 'cable', c: 'fieldline', ro: 'Worst-case voltage at the load' },
      { id: 'k3', t: 'Twist pairs that carry fast or balanced signals', w: 'Neighbouring twists pick up opposite voltages, which cancel.', c: 'fieldline' },
      { id: 'k4', t: 'Fit ferrites where common mode current flows', w: 'They damp the resonance of the cable and lower the current that radiates most.', need: 'cable', c: 'ferrite', ro: 'Attenuation' },
      { id: 'k5', t: 'Keep internal cables away from slots and close to metal', w: 'A cable near an opening carries the field through it.', need: 'metal', c: 'shield' }] },
    { id: 'ground', name: 'Grounding', ref: 'App. A, 11.2', items: [
      { id: 'g1', t: 'Draw the ground system as return paths', w: 'Ground is where the current flows back, not just a 0 V symbol. Decide early which current takes which path.' },
      { id: 'g2', t: 'Share no ground connection between noisy and sensitive circuits', w: 'The current of one circuit makes a voltage across the shared part, and the other circuit sees it as a signal.', c: 'coupling', ro: 'Shared ground connection' },
      { id: 'g3', t: 'Give the interfaces their own clean ground area', w: 'Filters and cable screens connect there, and no logic current flows through it.', need: 'cable', c: 'budget', ro: 'Allowed ground track' },
      { id: 'g4', t: 'Make earth straps short and wide', w: 'At high frequency their inductance counts, not their resistance.', c: 'pcb', ro: 'Track inductance' },
      { id: 'g5', t: 'Make metal contacts that stay good', w: 'Keep paint off the contact surfaces, give them a conductive finish, and pair metals that do not corrode each other.', need: 'metal' }] },
    { id: 'filter', name: 'Filters and protection', ref: 'App. A, 13.2', items: [
      { id: 'f1', t: 'Plan a mains filter for this product', w: 'Assume that you need one, and design it for the impedances of your equipment, not for 50 Ω.', need: 'mains', c: 'mainsfilter', ro: 'Worst margin to the average limit', ro2: 'Worst margin to the CE102 limit' },
      { id: 'f2', t: 'Check the earth leakage of the Y capacitors', w: 'Larger capacitors filter better, but safety limits the current through them.', need: 'mains', c: 'mains', ro: 'Earth leakage current' },
      { id: 'f3', t: 'Check the harmonic currents of the mains input', w: 'A rectifier without correction can exceed the limits of EN 61000-3-2.', need: 'mains', c: 'harmonics', ro: 'Worst harmonic against its limit' },
      { id: 'f4', t: 'Filter every input and output line', w: 'Use capacitors to the interface ground, common mode chokes, or both.', need: 'cable', c: 'filter', ro: 'Attenuation at the requirement' },
      { id: 'f5', t: 'Place filters right at the connector', w: 'A track between the filter and the connector picks up noise again. Keep the wires before and after the filter apart.', need: ['cable', 'mains'] },
      { id: 'f6', t: 'Give every filter a short path to ground', w: 'The capacitors can only divert noise if their ground connection has a low inductance.' },
      { id: 'f7', t: 'Suppress switches, relays and motors at their terminals', w: 'Stop the noise at its source, before the wires spread it.' },
      { id: 'f8', t: 'Protect the ports against surges and discharges', w: 'Choose a suppressor that clamps below what your circuit withstands, and connect it with short leads.', need: ['cable', 'mains'], c: 'suppressor', ro: 'Peak across the protected circuit' }] },
    { id: 'shield', name: 'Case and shielding', ref: 'App. A, 14', items: [
      { id: 's1', t: 'Find the largest slot or seam', w: 'The longest opening decides the shielding, not the metal. Keep it far below half a wavelength.', need: 'metal', c: 'shield', ro: 'Practical shielding' },
      { id: 's2', t: 'Use many small ventilation holes', w: 'They let the same air through as a few large ones and hold back more field.', need: 'metal', c: 'vent', ro: 'Grille shielding' },
      { id: 's3', t: 'Join panels along the whole seam', w: 'Use conductive gaskets or closely spaced screws. Every gap between two contacts is a slot.', need: 'metal' },
      { id: 's4', t: 'Check the case for resonances', w: 'At its resonances a case can strengthen the field inside. Several connections between board and case help.', need: 'metal', c: 'vent', ro: 'Lowest case resonance' },
      { id: 's5', t: 'Decide where 0 V connects to the case', w: 'Choose the points on purpose, and decide whether they connect for DC or only for radio frequencies.', need: 'metal' },
      { id: 's6', t: 'Prepare a plastic case for a conductive coating', w: 'Decide this before the mould is made, in case the tests show that you need a shield.', need: '!metal' }] },
    { id: 'test', name: 'Test and production', ref: 'App. A, 2.2, 6', items: [
      { id: 't1', t: 'Test early and often', w: 'Check each prototype with simple means, such as a near-field probe or a current clamp, instead of waiting for the test lab.' },
      { id: 't2', t: 'Check that your test setup can see the limit', w: 'The noise floor of receiver, cable and antenna must lie well below it.', c: 'chain', ro: 'System noise floor' },
      { id: 't3', t: 'Try discharges, bursts and surges on a prototype', w: 'Look for resets and wrong data, not only for damage.', c: 'transient', ro: 'Voltage induced in the loop' },
      { id: 't4', t: 'Plan a margin for series production', w: 'Units differ from each other. The 80/80 rule says how much margin that spread needs.', need: 'series', c: 'sampling', ro: 'Margin needed' },
      { id: 't5', t: 'Record why each EMC measure is there', w: 'Otherwise a later cost reduction may remove it.' }] },
  ];
  C.items = C.sections.flatMap((s) => s.items);
  const byId = Object.fromEntries(C.items.map((x) => [x.id, x]));
  const NOTE = 500, NAME = 80;

  /* keeps only what is valid, for the browser store and for design files; null if it is not a checklist */
  C.clean = (v) => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const obj = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {}), on = {}, st = {}, note = {};
    for (const [k] of C.profile) on[k] = typeof obj(v.on)[k] === 'boolean' ? v.on[k] : true;
    for (const x of C.items) {
      const s = obj(v.st)[x.id], n = obj(v.note)[x.id];
      if (s === 'done' || s === 'na') st[x.id] = s;
      if (typeof n === 'string' && n.trim()) note[x.id] = n.slice(0, NOTE);
    }
    return { on, st, note, name: typeof v.name === 'string' ? v.name.slice(0, NAME) : '' };
  };
  TK.extra.checklist = C.clean;
  C.get = () => C.clean(TK.store.get('checklist')) || C.clean({});
  C.set = (s) => TK.store.set('checklist', s);
  C.applies = (x, on) => !x.need || [].concat(x.need).some((n) => (n[0] === '!' ? !on[n.slice(1)] : on[n]));
  /* { done, all } of the items that apply and are not marked as not needed */
  C.progress = (s, items = C.items) => {
    const a = items.filter((x) => C.applies(x, s.on) && s.st[x.id] !== 'na');
    return { done: a.filter((x) => s.st[x.id] === 'done').length, all: a.length };
  };
  C.of = (mod) => C.items.filter((x) => x.c === mod);
  /* the user's own result for an item: only when they have used the calculator; example values do not count */
  const own = (x) => { const v = x.ro && (TK.store.get('mine:' + x.c) || TK.store.get(x.c)); return v && Object.keys(v).length ? v : null; };
  const runs = {}; // last run of each calculator, kept until its inputs change (some take half a second)
  C.result = (x) => {
    const v = own(x); if (!v) return null;
    const key = JSON.stringify(v);
    if (!runs[x.c] || runs[x.c].key !== key) runs[x.c] = { key, r: TK.capOf(x.c, v) };
    const r = runs[x.c].r;
    const k = [x.ro, x.ro2].find((n) => n && r.ro[n]); // ro2: the same result under its name for another limit
    return k ? { label: k, value: r.show[k], warn: !!r.warn[k] } : null;
  };

  /* ---------- page ---------- */
  C.count = (p) => TK.td(`${p.done} of ${p.all} done`);
  const STATES = [['', 'Open'], ['done', 'Done'], ['na', 'Not needed']];
  const bar = (p) => `<span class="ck-bar" aria-hidden="true"><i style="width:${p.all ? (100 * p.done) / p.all : 100}%"></i></span>`;
  C.resHTML = (x, r) => (r ? `${TK.t('Your result')}: ${TK.td(r.label || x.ro)} <strong>${r.value}</strong>` : '');
  C.itemHTML = (x, s) => {
    const { t, esc } = TK, st = s.st[x.id] || '', n = s.note[x.id] || '', m = x.c && TK.byId[x.c];
    return `<li class="ck-i${st ? ' ck-' + st : ''}" id="ck-${x.id}" data-i="${x.id}"><div class="ck-tx"><b>${t(x.t)}</b><p>${t(x.w)}</p>
      ${m ? `<p class="ck-c">${own(x) ? '<span class="ck-r"></span>' : ''}<a href="#${m.id}">${t('Calculator')}: ${esc(t(m.short || m.title))}</a></p>` : ''}
      <details class="ck-n"${n ? ' open' : ''}><summary>${t('Note')}</summary><textarea maxlength="${NOTE}" rows="2" aria-label="${esc(t('Note'))}: ${esc(t(x.t))}">${esc(n)}</textarea></details><p class="print-only ck-np">${esc(n)}</p></div>
      <div class="ck-st" role="radiogroup" aria-label="${esc(t(x.t))}">${STATES.map(([v, l]) => `<label><input type="radio" name="ck-${x.id}" value="${v}"${v === st ? ' checked' : ''}><span>${t(l)}</span></label>`).join('')}</div></li>`;
  };
  C.page = (host) => {
    const { t, esc } = TK, list = host.querySelector('.ck-list'), prof = host.querySelector('.ck-prof'), name = host.querySelector('.ck-name'), only = host.querySelector('.ck-only');
    let s = C.get(), turn = 0;
    /* results come in one by one after the list is on screen, so the page stays responsive */
    const fill = () => {
      const k = ++turn, todo = [...list.querySelectorAll('.ck-r')];
      const one = () => {
        if (k !== turn || !todo.length) return;
        const el = todo.shift(), x = byId[el.closest('[data-i]').dataset.i], r = C.result(x);
        el.innerHTML = C.resHTML(x, r); el.classList.toggle('warn', !!(r && r.warn));
        setTimeout(one, 0);
      };
      setTimeout(one, 0);
    };
    const counts = () => {
      const p = C.progress(s);
      host.querySelector('.ck-total').innerHTML = `${bar(p)}<b>${C.count(p)}</b>${p.done === p.all ? ` <span>${t('Everything that applies is done.')}</span>` : ''}`;
      for (const sec of C.sections) { const el = list.querySelector(`[data-sec="${sec.id}"] .ck-p`); if (el) { const q = C.progress(s, sec.items); el.innerHTML = `${bar(q)}${C.count(q)}`; } }
    };
    const draw = () => {
      prof.innerHTML = C.profile.map(([k, l]) => `<label><input type="checkbox" value="${k}"${s.on[k] ? ' checked' : ''}> ${t(l)}</label>`).join('');
      name.value = s.name;
      const secs = C.sections.map((sec) => [sec, sec.items.filter((x) => C.applies(x, s.on) && !(only.checked && s.st[x.id]))]).filter((x) => x[1].length);
      list.innerHTML = secs.map(([sec, items]) => `<section class="ck-sec" data-sec="${sec.id}"><div class="ck-h"><h2>${t(sec.name)}</h2><span class="ck-ref">${t('Section')} ${esc(sec.ref)}</span><span class="ck-p"></span></div><ul>${items.map((x) => C.itemHTML(x, s)).join('')}</ul></section>`).join('') || `<p class="note">${t('No open points.')}</p>`;
      counts(); fill();
    };
    prof.addEventListener('change', (e) => { s.on[e.target.value] = e.target.checked; C.set(s); const v = e.target.value; draw(); prof.querySelector(`[value="${v}"]`).focus(); });
    only.addEventListener('change', draw);
    name.addEventListener('input', () => { s.name = name.value.slice(0, NAME); C.set(s); });
    list.addEventListener('change', (e) => {
      const li = e.target.closest('[data-i]'); if (!li || e.target.type !== 'radio') return;
      const v = e.target.value; if (v) s.st[li.dataset.i] = v; else delete s.st[li.dataset.i];
      li.className = `ck-i${v ? ' ck-' + v : ''}`; C.set(s); counts(); // a point stays in view until the list is drawn again
    });
    list.addEventListener('input', (e) => {
      const li = e.target.closest('[data-i]'); if (!li || e.target.tagName !== 'TEXTAREA') return;
      const v = e.target.value; if (v.trim()) s.note[li.dataset.i] = v; else delete s.note[li.dataset.i];
      li.querySelector('.ck-np').textContent = v; C.set(s);
    });
    host.querySelector('[data-ck-clear]').addEventListener('click', () => { if (!confirm(t('Clear all marks and notes of the checklist?'))) return; s = C.clean({}); C.set(s); only.checked = false; draw(); });
    /* called on every visit: the results may have changed; id: item to show */
    return (id) => {
      s = C.get();
      if (byId[id] && !C.applies(byId[id], s.on)) id = null;
      if (id && s.st[id]) only.checked = false;
      draw();
      const el = id && host.querySelector('#ck-' + id); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('ck-hi'); }
    };
  };
}
