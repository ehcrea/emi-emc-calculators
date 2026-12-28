# EMI/EMC Design Calculators

**Live page:** https://tools.ehcrea.com/emi-emc-calculators/

Free, browser-based design calculators for **electromagnetic compatibility**. Each module pairs a live calculator (inputs, readouts, spectrum and impedance plots) with the model behind it: the key equations, the design rules and the book section. The aim is to estimate emissions before the first test, from the clock edge to the field at 10 m and the margin to the limit, and to compare fixes. Everything runs in the browser, with no server and no build step. Inputs and results stay on your device; **Save design / Open design** store the inputs of all modules in one JSON file. **Share link** copies a link that opens a module with your inputs, **Print report** gives a one-module report (or PDF), **Compare** keeps up to three reference designs, every plot has a **CSV** button, and the **combined report** prints any set of modules in one document. The interface and the explanations are available in English, German, Dutch, Turkish and Spanish. It also works **offline** and can be installed as an app.

The models follow *EMC for Product Designers*, 4th edition (Tim Williams, Newnes/Elsevier, 2007). Section numbers in the tool refer to that book. Limit lines come from the current editions of CISPR 32 / EN 55032 and FCC Part 15. Figures are redrawn and the text is paraphrased; the book itself is not part of this repository. This project is not affiliated with or endorsed by the author, the publisher or the standards bodies.

## Modules

| Module | Book | What it gives you |
|---|---|---|
| Units, fields and lines | D.1–D.3, 10.1.4, 6.5 | dBµV, dBm, V and W in any impedance; V/m, dBµV/m, A/m, T and W/m²; wavelength, near/far boundary λ/2π, Rayleigh distance; wave impedance against distance; VSWR, return loss and mismatch uncertainty |
| Emission limits | 4.8, 6.4 | CISPR 32 / EN 55032 and FCC Part 15, Class A and B: radiated limits at any measuring distance (CISPR tables at 3 m and 10 m, otherwise 1/d), above 1 GHz average and peak; conducted QP and average limits on the mains port |
| Military limits: MIL-STD-461H | standard 5.5, 5.12, 5.18, 5.21 | RE102 and CE102 emission limits and RS103 and CS114 test levels for 13 platforms and three services, next to CISPR 32; margin of your equipment, and the shielding and cable filtering the test levels ask for |
| Clock and switching spectrum | 12.1.1, D.7 | exact harmonics of a trapezoid with any duty cycle and unequal edges, the 20/40 dB-per-decade envelope, comparison with another edge time, critical line length |
| Radiated emission estimate | 10.2.1, 12.1.2 | differential mode from a PCB loop and common mode from ground noise onto a cable, harmonic by harmonic against the limit; shielding and cable attenuation needed |
| DC-DC converter | 12.1.5, D.7 | buck or boost: conducted harmonics through a damped input filter against the average limit, the field of the hot loop and the switch node, ringing and an RC snubber, ceramic capacitance lost under DC voltage, and the filter's output impedance against the converter's input resistance |
| Layout budget | 12.1.2, Tables 12.1–12.2 | the largest loop area and the longest ground track a logic family may have at a given clock; all families at 4/10/30/100 MHz |
| PCB inductance and line impedance | 11.2, D.5 | capacitance of plates, a sphere, coax and two wires; wire, track, go-and-return pair and conductor over a plane; microstrip and stripline Z₀ and delay, also loaded with device capacitance |
| Decoupling capacitors | 12.1.3 | minimum capacitance and target impedance from ΔI, Δt and ΔV; impedance of local and bulk capacitors with ESR, ESL and mounting inductance; self- and parallel resonance |
| Filter design and insertion loss | 13.2, D.6 | second-order LC low-pass from the required attenuation, rounded to an E-series, with its response between the real source and load; a 50 Ω catalogue figure translated to your impedances |
| Shielding effectiveness | 14.1, D.4 | skin depth, reflection, absorption and re-reflection loss of a sheet for E, H and plane-wave sources; slots, seams and hole arrays; the practical shielding of the combination |
| Vent and grille designer | 14.2.3.2, 14.1.3.1, eqs. 14.3–14.4 | shielding of round, square, hexagonal and slotted perforations and honeycomb with hole size, pitch and thickness (waveguide below cut-off, holes within λ/2); open area and pressure drop at the fan airflow; a search for the most open pattern that meets a target; case resonances and the field inside a box with a slot (Robinson model) |
| Coupling and crosstalk | 10.1, D.5.1–D.5.2 | capacitive and inductive coupling of two conductors over a plane, near- and far-end crosstalk of an edge (eqs. 10.4–10.8) against time and frequency, C and M against spacing (Fig. 10.4), the noise across a shared ground track |
| Ferrites and common-mode chokes | 13.1.3, eqs. 13.2–13.3 | attenuation of a ferrite sleeve or a choke (parallel RLC) as an impedance divider between the cable's source and load impedances, against frequency |
| Mains port: leakage and flicker | 13.2.3.3, 8.1.4 | Y-capacitor earth leakage (eq. 13.4) against typical limits and the largest Y capacitor; inrush voltage change d(t), dmax, dc and time above 3.3 % against EN 61000-3-3 |
| ESD, burst and surge | 10.3.2–10.3.4 | the IEC 61000-4-2, -4-4 and -4-5 pulses: peak, rise, di/dt, energy and spectral density; the voltage induced in a loop beside the current path (M·di/dt) and the field 0.2·I/r |
| Measurement chain | 6.1.3, 6.2, D.2 | receiver reading + antenna factor + cable − preamp → field and margin; the system noise floor (Friis) against the limit and the CISPR 16 6 dB rule, as a level diagram |
| Near and far field | D.3.2, D.3.5–D.3.8, 10.1.4 | E and H of a short wire and a small loop against distance from the full field equations, the wave impedance through the near and far field, and the lobes and field of a resonant cable (60·I/R at λ/2) |
| Field to cable | D.5.4, 10.1.3 | voltage driven into the load of a two-wire line by a plane wave for Smith's three incidence cases, against frequency, with the low-frequency loop estimate |
| Waveform spectrum | D.7, 12.1.1 | paste or load one period of an oscilloscope record (CSV): FFT harmonics, optional Hann window, the fitted trapezoid's envelope and where ringing rises above it |
| Mains filter | 13.2.3.2–13.2.3.4, D.6 | differential- and common-mode insertion loss of an X/Y/choke filter between the CISPR 16 LISN and real equipment impedances, with ESL and winding capacitance, and the conducted emissions left against the QP and average limits |
| Transient suppressors | 13.2.5, Tables 13.3–13.4 | varistor, TVS diode or gas tube against the IEC 61000-4-5 surge or the IEEE ring wave, solved against the source impedance: clamp voltage, current, energy, L·di/dt, and the working-voltage, rating and withstand checks |
| Mains harmonics | 8.1, 10.4 | harmonic currents of a capacitor-input rectifier or a phase-angle controller from conduction or firing angle and power, against EN 61000-3-2 Class A, B, C and D, with THD and power factor |
| Receiver scan time | 6.1.3, Table 6.1 | noise floor and narrowband, noise and impulse readings against bandwidth (eq. 6.1); stepped scan time with each detector and the number of antenna positions |
| 80/80 rule | 2.2.4.1, eq. 2.1, Table 2.1 | whether a sample of 3–12 units meets L ≥ X + k·S, the margin needed, the share of production above the limit, and the failures allowed by the binomial scheme |

## Learning by trying

- **Overview:** a live example (how fast may the clock edges be?), the calculators in five topics, and a worked example that takes one board from its clock to series production in 7 steps.
- **On each calculator:** the main idea in one sentence, "predict, then check" experiments that load example values and put your own back afterwards, and links to the calculators that come next.
- **Animations** computed from your inputs: a pulse built from its harmonics, a wave meeting a shield, a cable resonating, crosstalk during an edge, a surge meeting a suppressor, a wave rolling over a line.

Calculators with many inputs start in a short form. "Show all inputs" brings back the rest; an input that differs from its default always stays visible.

## Design checklist

`#checklist` holds 49 points in eight groups, from the first plan to series production, paraphrased from Appendix A and section 11.2.4 of the book with a few points of good practice added. A short product profile hides what does not apply. Each point can be marked open, done or not needed and take a note, and shows the user's own result from the calculator that helps with it. Nothing is ticked automatically. Marks and notes are kept in the browser, saved in the design file, and can be printed.

## Validation

`tests/calc.test.js` runs the real module code headless in Node (`tests/harness.js` stands in for the browser) and checks it against the book's worked examples and tables, the limits of the standards and closed-form results. It runs on every push (GitHub Actions). Run it locally with:

```
node tests/calc.test.js
```

Examples of what is checked:

- Section 10.2.1: a 10 cm² loop with 20 mA at 50 MHz gives 42 dBµV/m at 10 m, 12 dB over Class B; 20 µA of common-mode current on 1 m of cable gives 42 dBµV/m, 5 µA meets 30 dBµV/m.
- Table 12.1 working: 74ALS at 30 MHz, the 5th harmonic is 3.83 mA at 150 MHz and the allowed loop area 1.395 cm². Table 12.2 working: 74HC at 10 MHz, I<sub>CM</sub> 2.8 µA, V<sub>N</sub> 4.18 mV, I(9) 0.826 mA, 8.95 nH, 3.19 cm. Every entry of both tables is reproduced within the book's rounding.
- CISPR 32 limits at 3 m are the tabulated 40/47 (Class B) and 50/57 dBµV/m (Class A), not the 10 m limits plus 10.46 dB.
- Stripline impedance (Wheeler 1978) agrees within 0.5 % with the exact zero-thickness solution for w/b from 0.05 to 3; the book's formula is 3 % low at w/b = 0.19 and 13 % low at 0.75.
- Exact Fourier coefficients equal the book's formula for equal edges; unequal edges give even harmonics; a 1/3 duty cycle removes the 3rd; Fig. 12.1's 1 ns against 7 ns edges differ by 20·log 7 ≈ 17 dB in the envelope.
- Appendix D.5.3: microstrip 130 Ω and stripline 74 Ω on 1.6 mm FR4 with a 0.3 mm track, 56 and 69 ps/cm; Table 12.3 critical lengths.
- Appendix D.4: skin depth 66 µm in copper at 1 MHz, re-reflection −0.53 dB at t = δ, plane-wave reflection 108 dB; a λ/2 slot gives 0 dB and 100 holes cost 20 dB.
- Vents: open areas of Rv 3-5, Rg 3-5 and Qg 4-5; cut-off 58.6 GHz for a 3 mm hole and 32 dB per diameter of depth; 100 holes of 4 mm 20 dB worse than one; Idelchik ζ = 4 at 50 % open area; the pattern search checked against a brute-force sweep.
- Case resonances: the 480 × 400 × 133 mm box of Fig. 14.3 at 488 MHz, a cube at 212/l MHz. The box-with-slot model reproduces Fig. 14.3(c): dips below 0 dB at 488 and 812 MHz and about 37 dB at 200 MHz 120 mm inside; Robinson's 300 × 120 × 300 mm box resonates at 707 MHz.
- Phase 2: about 50 pF/m for two insulated wires 0.1 in apart (§10.1.1.3); eqs. 10.7–10.8 by hand; the IEC ESD current (3.75 A/kV, 0.8 ns, 2 and 1 A/kV at 30 and 60 ns) and the 1.2/50, 8/20 µs and 5/50 ns front and half-value times; B = 0.2·I/r; a ferrite of 100 Ω gives 15.6 dB between 10 Ω and 2.5 dB between 150 Ω (eqs. 13.2–13.3); 23 A inrush gives dmax 4 % (eq. 8.1); an analyser alone floors at 41 dBµV/m at 1 GHz (Fig. 6.7).
- Phase 3: the loop and monopole fields of App. D.3.5 and the near-field wave impedances; a half-wave cable gives 60·I/R; Smith's case (c) tends to β·E·s·b at low frequency; a 600 MHz ringing on a clock stands 11 dB above the trapezoid's envelope; a quasi-peak scan of 150 kHz – 30 MHz in 4.5 kHz steps with 3 time constants takes 53 minutes (§6.1.3.4); 10 → 120 kHz raises the noise floor by 10.8 dB (eq. 6.1); k = 2.04 for 3 units and 1.20 for 12 (eq. 2.1); EN 61000-3-2 Class A, C and D limits; varistor energies for the Table 13.3 cases.
- Limits of CISPR 32 and FCC 15 at 3 and 10 m, the step rule and the conducted slope; LC filter design meets the required attenuation; a filter rated in 50 Ω gives its rating in 50 Ω.
- Every "predict, then check" experiment and every step of the worked example is run, and the change its answer states is checked.
- The checklist points to existing calculators and readouts, survives a design file, and rejects invalid data; a share link leaves it alone.
- MIL-STD-461H: corner values of Figures RE102-1 to -4, CE102-1 and CS114-1, and the entries of Tables II, VI and XI; the mains filter against CE102.
- Every module runs with its defaults, presets and options without non-finite results; design files and share links round-trip; every interface string is translated in each language with the same HTML tags and placeholders.

## Files

```
index.html            shell, hash router (#emission, #shield, …), About dialog
css/style.css         shared ehcrea tools palette, light/dark theme
js/lib.js             complex maths, SVG plots, input UI, design files, share links, reports
js/emc.js             EMC models (TK.emc): dB, fields, spectrum, emission, limits, inductance, lines, filters, shielding
js/learn.js           topics, experiments, worked example, card pictures and the overview's live example
js/scenes.js          the animated scenes (TK.scene)
js/checklist.js       the design checklist: points, saved state and page
js/m-*.js             one file per module (TK.register → inputs, update, explainer)
js/i18n/*.js          interface strings per language (keys are TK.key(English); list them with node tools/i18n-strings.js de)
tests/                calculation tests (node tests/calc.test.js) and the headless harness
js/pwa.js             service-worker registration and the "Install app" button / About section
js/analytics.js       Google Analytics (page address and module only, tools.ehcrea.com only, off with Do Not Track / GPC or the About-page switch)
sw.js                 offline cache, GENERATED by tools/build-sw.js from tools/sw.template.js
icons/, manifest.webmanifest, sitemap.xml
PLAN.md               build plan and roadmap
```

After changing, adding or removing any site file, run `node tools/build-sw.js` and commit the new `sw.js` and `index.html` (CI checks this with `--check`). It also updates the version tags (`?v=…`) on the stylesheets and scripts, so that a new page never runs with older files a browser still has.

To change an interface text, edit the English in the module or `index.html`, then run `node tools/i18n-strings.js de` (and nl, tr, es): it lists the strings each language file is missing. Until a translation is added the English text is shown. The tests fail while a string is untranslated.

Run locally by opening `index.html` through any static server, for example `python3 -m http.server`.

## Caveats

Design estimates from simplified models, meant to find problems early and compare fixes. Radiated-emission estimates in particular carry the book's ±10 dB uncertainty (cable resonances, stray coupling, real cable impedance). They do not replace a compliance test.

## License

MIT © 2026 E. Tozlu. More engineering tools at [tools.ehcrea.com](https://tools.ehcrea.com).
