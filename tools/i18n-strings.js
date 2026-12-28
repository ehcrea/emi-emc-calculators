#!/usr/bin/env node
/*
 * Lists every interface string that js/i18n/<lang>.js should translate: module names, blurbs and
 * ledes, input labels, groups, options and presets, readout labels, and the page text marked
 * data-i18n in index.html. Explanations, plots and tables stay in English.
 *
 *   node tools/i18n-strings.js          print every string as  key<TAB>English
 *   node tools/i18n-strings.js de       print the strings js/i18n/de.js is missing
 * The key is TK.key(English): an FNV-1a hash, so a changed English text simply falls back to English.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/harness.js');

const UI = ['Preset', 'Choose a preset…', 'Reset to defaults', 'Download the inputs of every module as one JSON file', 'Save design', 'Load a design file saved earlier', 'Open design',
  'Overview', 'Section', 'Copy link', 'Print report', 'Copy this link:', 'Link copied', 'Report', 'Inputs', 'Open these inputs again:', 'Close', 'Language',
  'Compare', 'Add the current design as a reference', 'Add a reference from a design file…', 'Clear the references', 'Up to three references. Adding a fourth replaces the oldest.',
  'Reference', 'Reference #', 'Keep these inputs as a reference: plots and results then show it next to your changes',
  'This is not an EMI/EMC Design Calculators file.', 'This file has no inputs for this module.', 'Could not open this file.', 'Choose at least one module.',
  'Dotted curves and the “Reference” lines show the reference design.', 'Download the plotted data as CSV',
  'Play', 'Pause', 'Animation time', 'Animation speed', 'What the animation shows',
  'All calculators', 'In one sentence', 'Continue with', 'Predict, then check', 'Try it', 'Again', 'Example values are loaded.', 'Put my inputs back', 'Keep these',
  'Worked example, step # of #', 'Back', 'Next step', 'Leave the example', 'Finish',
  'Show fewer inputs', 'Show all inputs (+#)', 'Chart', 'highest', 'lowest', 'Marked', 'Calculators of this topic'];

/* Runs every module (defaults, every preset, every option of every select) in collection mode: each string the
   page would look up is recorded, values in dynamic texts replaced by # (TK.tpl). */
function strings() {
  const h = load();
  const { TK } = h;
  const out = new Set(UI);
  TK._collect = out;
  for (const m of TK.modules) {
    [m.title, m.short, m.blurb, m.lede, m.area].forEach((x) => x && out.add(x));
    for (const d of m.inputs) {
      out.add(d.label);
      if (d.help) out.add(d.help);
      if (d.group) out.add(d.group);
      if (d.options) d.options.forEach((o) => out.add(o[1]));
    }
    (m.presets || []).forEach((p) => out.add(p.name));
    TK.tHTML(m.explain || '');
    TK.tHTML(m.layout || '');
    const runs = [[null], ...(m.presets || []).map((_, i) => [i])];
    for (const d of m.inputs) if (d.options) for (const o of d.options) runs.push([null, { [d.id]: o[0] }]);
    // texts that only some combinations show: outside a requirement's range, over the limit, not specified
    if (m.id === 'mil') runs.push([null, { f: 0.005 }], [null, { f: 0.1 }], [null, { f: 30000 }], [null, { Em: 90 }], [null, { plat: 'shb', svc: 'af', f: 10 }]);
    if (m.id === 'emission') runs.push([null, { A: 0.1, trk: 0.05, se: 20, cma: 20 }]); // the verdict of a quiet design
    for (const [p, over] of runs) h.run(m.id, p, over);
  }
  // the learning layer: groups, main ideas, experiments, worked example, and the hero over its whole range
  TK.groups.forEach((g) => { out.add(g.name); out.add(g.lead); });
  for (const L of Object.values(TK.learn)) { out.add(L.idea); L.tries.forEach((x) => { out.add(x.q); out.add(x.a); }); }
  TK.path.forEach((x) => { out.add(x.q); out.add(x.d); });
  { const el = { innerHTML: '', textContent: '', value: '', className: '', addEventListener() {} };
    for (const p of ['0', '40', '80', '100']) TK.hero(el, { querySelector: (q) => (q === 'input' ? { ...el, value: p } : { ...el }) }); }
  // the design checklist, its results use the readout labels collected above
  { const C = TK.check;
    C.profile.forEach((x) => out.add(x[1]));
    C.sections.forEach((s) => out.add(s.name));
    ['Your result', 'Calculator', 'Note', 'Open', 'Done', 'Not needed', 'No open points.', 'Everything that applies is done.', 'Clear all marks and notes of the checklist?', 'On the design checklist:', 'Checklist'].forEach((x) => out.add(x));
    C.count({ done: 1, all: 2 });
    C.items.forEach((x) => { C.itemHTML(x, C.get()); if (x.ro) C.resHTML(x, { value: '1' }); }); }
  TK._collect = null;
  // page text marked data-i18n (inner HTML, whitespace collapsed, as index.html looks it up)
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const re = /<([a-z0-9]+)\b[^>]*\sdata-i18n(?:\s[^>]*)?>/g;
  let m;
  while ((m = re.exec(html))) {
    const end = html.indexOf(`</${m[1]}>`, re.lastIndex);
    out.add(html.slice(re.lastIndex, end).trim().replace(/\s+/g, ' '));
  }
  // a template that only stands for a fixed name with a number in it ("Invar #" for "Invar 36") is not needed
  for (const x of [...out]) if (!x.includes('#')) { const tp = TK.tpl(x); if (tp !== x) out.delete(tp); }
  // number-and-unit strings ("# dB", "#/√Hz") and bare symbols ("II", "Re") have nothing to translate
  const UNIT = /^(?:dB|dBm|dBµV|dBµA|fF|nF|pF|µF|mF|F|nH|pH|µH|mH|H|ns|ps|µs|ms|mA|µA|mV|µV|kV|mΩ|kΩ|MΩ|cm|nm|µm|mm|km|Hz|kHz|MHz|GHz|ppm|min|rad|kg|g|s|m|K|V|A|W|N|T|mT|Ω|Pa)$/;
  // proper names and symbols that stay as they are in every language (logic families, standards, variables)
  const NAME = /^(?:CMOS|HC|LS|ALS|AC|AS|B|CISPR|EN|FCC|FR|I|CM|DM|N|L|R|S|T|Z|fn|Q|QP|E|ESR|ESL|f|n|r|t|d|h|w|b|lambda|Rv|Rg|Qg|Qv|Hex|Lg)$/;
  const words = (x) => (x.replace(/<[^>]+>/g, ' ').match(/[A-Za-zµΩ]+/g) || []);
  return [...out].filter((x) => typeof x === 'string' && /[A-Za-z]{2}/.test(x.replace(/<[^>]+>/g, ''))
    && !words(x).every((w) => UNIT.test(w) || NAME.test(w)) && !/^\s*(?:[IVX]+|Im|Re)\s*$/.test(x));
}

module.exports = { strings };
if (require.main === module) {
  const list = strings();
  const lang = process.argv[2];
  const { TK } = load();
  if (!lang) { console.log(list.map((x) => `${TK.key(x)}\t${x}`).join('\n')); process.exit(0); }
  const ctx = { TK_I18N: {} };
  ctx.window = ctx;
  require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'js/i18n', lang + '.js'), 'utf8'), ctx);
  const d = ctx.TK_I18N[lang] || {};
  console.log(list.filter((s) => !d[TK.key(s)]).map((x) => `${TK.key(x)}\t${x}`).join('\n'));
}
