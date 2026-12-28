# EMI/EMC Design Calculators: plan

Source: Tim Williams, *EMC for Product Designers*, 4th ed. (Newnes/Elsevier, 2007). The feasibility study is in `../Calculator_Feasibility_Study.md` (62 calculators in 9 modules, 34 of them P1). Calculator ids below (A1, C3 …) refer to that study.

## Decisions

- **Same family and stack as the Mechatronics Design Toolkit.** The framework is copied from it: hash router, `TK.register` modules, SVG plots with hover and CSV, inputs remembered in the browser, design files, share links, print and combined reports, reference designs (Compare), offline PWA, five languages (EN/DE/NL/TR/ES), Node tests in CI, GitHub Pages. Repo `ehcrea/emi-emc-calculators`, then a card on tools.ehcrea.com.
- **The book gives the method; current standards give the numbers.** Limit lines live in one file (`js/emc.js`, `LIMITS`) with the standard, the edition and the date: CISPR 32 / EN 55032 Class A and B, FCC Part 15 Class A and B, radiated 30 MHz–6 GHz and conducted 150 kHz–30 MHz.
- **Estimates with margins, not compliance predictions.** Every emission result is a margin to a limit, with its model stated (short loop, short cable, ground reflection +6 dB, far field) and warnings when the model stops holding (loop larger than λ/4, cable longer than λ/4, near field).
- **One shared EMC library** (`js/emc.js`, `TK.emc`) holds the physics, so the modules chain: the spectrum feeds the emission estimate, the emission estimate uses the limits, the layout budget runs the same model backwards.
- Explanations are written in our own words; figures are redrawn. The book PDF is never committed.

## Phase 1 (this session): 9 modules, 19 calculators

| Module | id | Study ids | What it gives |
|---|---|---|---|
| Units, fields and lines | `units` | A1, A2, A6 | dBµV ↔ dBm ↔ V/W for any impedance, dBµV/m ↔ V/m ↔ dBµA/m ↔ µT, wavelength, near/far-field boundary λ/2π and Rayleigh distance, wave impedance, VSWR ↔ Γ ↔ return loss, mismatch uncertainty |
| Emission limits | `limits` | C9 | CISPR 32 and FCC 15 Class A/B radiated limits at any distance (1/d), conducted QP and average limits, the limit at a chosen frequency |
| Clock and switching spectrum | `spectrum` | B1, B2, B4 | exact harmonics of a trapezoid with unequal edges and any duty cycle, the 20/40 dB-per-decade envelope, a second edge rate for comparison, the waveform, critical transmission-line length |
| Radiated emission estimate | `emission` | C1, C2, C3 | the spectrum through a PCB loop (differential mode) and a cable driven by ground noise (common mode) to dBµV/m, against the limit, margin per harmonic; shielding and a common-mode choke as fixes |
| Layout budget | `budget` | C4, B4 | allowed loop area and allowed ground-track length for a logic family and clock (reproduces Tables 12.1 and 12.2), against clock frequency, and the full table for all families |
| PCB inductance and impedance | `pcb` | D1, D3 | wire and track inductance, return loops, wire over a plane, plane return path, microstrip and stripline Z0 and delay, loaded lines |
| Decoupling | `decouple` | D5 | minimum capacitance ΔI·Δt/ΔV, impedance of N capacitors with ESR, ESL and mounting inductance against the target impedance, self-resonance |
| Filter design | `filter` | F1, F2 | second-order LC low-pass from attenuation, load and damping, with real source and load resistances; filter insertion loss between other impedances from the 50 Ω figure |
| Shielding | `shield` | G1, G2, G3 | skin depth, reflection (E, H, plane wave), absorption and re-reflection loss of a sheet, aperture and hole-array leakage, the practical shielding effectiveness |

### Tests (book examples and closed-form checks)
- Eq. 10.12: 10 cm², 20 mA, 50 MHz → 42 dBµV/m. Eq. 10.13: 1 m cable, 20 µA, 50 MHz → 42 dBµV/m.
- Table 12.1 working (74ALS, 30 MHz): I(5) = 3.83 mA, allowed area 1.395 cm². Table 12.2 working (74HC, 10 MHz): I_CM 2.8 µA, V_N 4.18 mV, I(9) 0.826 mA, 8.95 nH, 3.19 cm. The rest of both tables within the book's rounding.
- Fourier: the exact coefficients of the piecewise-linear wave equal the book's D.7 formula for equal edges; asymmetric edges give even harmonics; 33.3 % duty nulls the third harmonic.
- Table 12.3: critical length 45 cm for 6 ns at 0.067 ns/cm; FR4 delay 56 ps/cm (microstrip) and 69 ps/cm (stripline).
- D.5.3: microstrip 130 Ω (with 35 µm copper), stripline 74 Ω. D.5.2 wire inductance ≈ 20 nH/inch.
- D.4: copper skin depth 66 µm at 1 MHz, aluminium 0.015 mm at 30 MHz, B = −0.53 dB at t = δ, plane-wave R for copper at 1 MHz = 108 dB. Aperture: 0 dB at L = λ/2; 100 holes cost 20 dB.
- D.6: the designed filter has the asked corner and damping; insertion loss between 50 Ω equals the published figure.
- dB: 0 dBm = 107 dBµV in 50 Ω; E = H + 51.5 dB. Limits: 10 m → 3 m adds 10.5 dB.
- Every module runs with defaults, presets and every select option without non-finite results; design files and share links round-trip; every string is translated.

## v1.1: Vent and grille designer (built 2026-12-10)

A tenth module, `vent`, for ventilation grilles in metal enclosures, with a computer case as the running example. It brings forward G4 (waveguide below cut-off), G5 (cavity resonances) and G6 (box with a slot) and adds two things the book does not: an airflow model and an optimizer. The `shield` module keeps its quick aperture estimate and links to this one.

### Model (book first, public literature where the book stops)
- **Hole pattern.** Round, square or hexagonal holes, or slots, on a staggered (60°) or in-line grid: hole size d, pitch p, sheet thickness t, panel width and height. Longest dimension L_max = d (round), d·√2 (square), 2d/√3 (hex, d across flats), slot length (slots).
- **Grille shielding (Fig. 14.14, §14.2.3.2):** SE = 20·log(λ/2L_max) − 20·log√n_eff + A_depth.
  - n_eff = holes within a λ/2 × λ/2 patch, capped at the total; the book says apertures more than λ/2 apart add nothing. A switch gives the conservative "all holes" count.
  - A_depth = 32·t/d (round) or 27·t/w (rectangular), the waveguide below cut-off. The exact form 8.686·(2π/λc)·√(1−(f/fc)²)·t is used, so it fades out towards cut-off. fc = 175.7/d GHz·mm (round, TE11) and 150/w GHz·mm (square).
  - Above L_max = λ/2 the grille gives 0 dB. Thin sheets (t/d < 0.3) are flagged: the depth term is then small.
- **Honeycomb:** the same with t/w ≥ 4 and the book's −10·log n for many cells in parallel.
- **Open area:** π/(2√3)·(d/p)² for round staggered (0.907), π/4·(d/p)² for round in-line, (d/p)² for square in-line, (d/p)² for hex on a hex grid.
- **Airflow:** the face velocity from the fan airflow (m³/h or CFM) and the panel area. Pressure drop ΔP = ζ·½ρv², with Idelchik's thin perforated plate ζ = (1 + 0.707·√(1−φ) − φ)²/φ² (φ = open area). The result is shown against the fan's maximum static pressure.
- **Enclosure resonances (eq. 14.3):** f = 150·√((k/l)² + (m/h)² + (n/w)²) MHz. A table of the first ten modes, marked on the frequency plot.
- **Box with a slot (G6):** the Robinson et al. transmission-line model (IEEE Trans. EMC 40(3), 1998). It gives the SE at depth p inside the box, against frequency, and reproduces the book's Fig. 14.3(c). In v1.1 it covers a single slot or rectangular aperture. A grille is shown as its free-space SE plus the resonance warnings; a hole-array version of the box model goes to Phase 3 (it needs a validated published method first).
- **Optimizer:** inputs are a target SE, a top frequency, a minimum open area or a maximum ΔP, the thickness, and punching rules (hole ≥ t and web ≥ t by default, editable). It searches standard hole sizes (0.5–10 mm) and pitches (0.1 mm steps) and lists the five best patterns with their DIN 24041-style names (Rv 3-5 = round 3 mm, staggered, 5 mm pitch). If no hole pattern meets the target at the needed open area, it says how much thickness or which honeycomb would.

### Visuals
1. **The grille to scale:** an SVG of the panel with its holes, a zoomed inset with d, p, web and a cross-section showing t. The panel edge is coloured by the margin to the target. Hovering shows the λ/2 patch that sets n_eff at the frequency of interest.
2. **SE against frequency:** the grille, the target, the solid sheet (from `shield`), the resonances as vertical markers and, with the box model on, the SE inside the box.
3. **Trade-off chart:** open area against SE at the top frequency for every candidate, with the Pareto front, the target line and the current design. Clicking a point loads that pattern.
4. **The case and its lowest mode:** an isometric box with the vent face, and a heat map of the lowest mode's electric field on a cut through the middle (the field is strongest in the middle and zero at the walls, Fig. 14.4).

### Presets
- Book: 100 holes of 4 mm (20 dB worse than one hole).
- Desktop PC rear 120 mm fan grille: steel 0.8 mm, Rv 5-6, 50 CFM.
- 1U server front bezel: steel 1 mm, hex 3 mm, against 3 GHz.
- Honeycomb panel: 3.2 mm cells, 12.7 mm deep (t/w = 4, over 100 dB).
- Book Fig. 14.3(c): box 480 × 400 × 133 mm, slot 100 × 20 mm, p = 30 / 120 / 200 mm.
- Robinson 1998: box 300 × 120 × 300 mm, slot 100 × 5 mm, first resonance at 707 MHz.

### Tests
- Open area: Rv 3-5 → 32.6 %, Rg 3-5 → 28.3 %, Qg 4-5 → 64 %.
- Cut-off: round 3 mm → 58.6 GHz, square 4 mm → 37.5 GHz. Depth at t/d = 4 (round) → 128 dB, matching the book's "over 100 dB". A 15 cm tube is at λ/2 at 1 GHz.
- 100 holes of 4 mm cost 20 dB against one; holes spaced beyond λ/2 add nothing.
- Eq. 14.3: 480 × 400 × 133 mm → lowest mode 488 MHz; a cube of side l → 212/l MHz (eq. 14.4).
- Robinson: 300 × 120 × 300 mm → 707 MHz, SE negative at resonance; the Fig. 14.3(c) curves match to within a few dB of the redrawn figure.
- Idelchik: φ = 0.5 → ζ = 4.0.
- The optimizer's answer meets the target, and no candidate with more open area does.
- The new module runs with defaults, presets and every option without non-finite results, and every new string is translated.

### Also in v1.1
- Fix the `shield` hint "first resonance near 150/l MHz" to the book's 212/l MHz (eq. 14.4).
- Translations DE/NL/TR/ES, home card, nav, README, sitemap, service worker rebuild, version 1.1.0.
- After the user's OK: commit and push, then change "Nine calculators" to "Ten" on ehcrea.github.io and on tools.ehcrea.com (Carrd, in Chrome).

## MIL-STD-461H (v1.6, built 2026-12-24)

Source: `../A965EB2F84FC4926829C7780659A4341.pdf` (17 April 2026, ignored by git). All numbers are read from its figures and tables, not from memory.

- New calculator `mil` (`js/m-mil.js`, data in `js/emc.js` as `E.MIL`): RE102 (Figs. RE102-1 to -4), CE102 (Fig. CE102-1), RS103 (Table XI), CS114 (Table VI, Fig. CS114-1), receiver bandwidth (Table II), for 13 platforms and three services. Gives the margin to RE102, and the shielding and cable filtering needed.
- Mains filter: CE102 for 28, 115, 220, 270 and 440 V as limit, with a new input for the lowest noise frequency, because CE102 starts at 10 kHz.

Decisions: RE102 is not offered in the emission estimate, the layout budget or the measurement chain. Those use far-field formulas and the 1/d rule, and RE102 is measured at 1 m, in the near field at low frequencies. The knee of the submarine curve (0.8 MHz) is read from the figure, the standard gives no number for it. The fixed-wing curves start at 2 MHz as in the figure, although section 5.18.1 names 10 kHz for Army and Navy aircraft.

Not included: the other 15 requirements, and the notes for submarine superstructures and hangar decks (named on the page).

## Phase 2 (v1.2, built 2026-12-10): five new modules, 11 calculators

| Module | Calculators | Book |
|---|---|---|
| `coupling` Coupling and crosstalk | E1 inductive and capacitive coupling, E2 NEXT/FEXT of two wires over a plane (LF model, with C and M against spacing as Fig. 10.4), D6 common ground impedance | 10.1.1–10.1.2, eqs. 10.1–10.8, D.5.1–D.5.2 |
| `transient` ESD, burst and surge | H1 the IEC 61000-4-2/-4/-5 waveforms with peak, rise, di/dt, energy and spectrum, H2 voltage induced in a nearby loop (M·di/dt), E5 field B = 0.2·I/r | 10.3.2–10.3.4, eqs. 10.14–10.15 |
| `ferrite` Ferrites and common-mode chokes | F3 attenuation as an impedance divider against frequency for a ferrite sleeve or a choke (parallel RLC) | 13.1.3.2, eqs. 13.2–13.3 |
| `mains` Mains port: leakage and flicker | F4 Y-capacitor leakage and the largest Y capacitor per limit, H4 inrush and relative voltage change d(t) against the 61000-3-3 limits | 13.2.3.3, eq. 13.4, Table 13.1; 8.1.4, eq. 8.1 |
| `chain` Measurement chain | I1 receiver reading + AF + cable − preamp → field, margin, system noise floor (Friis) and the CISPR 16 6 dB sensitivity check, as a level diagram | 6.1.3, 6.2, D.2.1–D.2.2 |

D4 (capacitance of plates, sphere, coax, two wires) goes into the `pcb` module as a card.

Waveforms: ESD from the IEC 61000-4-2 formula (15 A peak at 4 kV, 8 A at 30 ns, 4 A at 60 ns); EFT 5/50 ns as a double exponential; surge 1.2/50 µs as (1−e^(−t/τ1))e^(−t/τ2) and 8/20 µs as a t³ Heidler function, the time constants fitted to the front and half-value times (the voltage constants match the standard's 0.407 and 68.2 µs).

Checks: eq. 10.7/10.8 by hand; Fig. 10.4 shape; 0.2·I/r; −15.6 dB and −2.5 dB (eqs. 13.2–13.3); eq. 13.4; 23 A (eq. 8.1); 41 dBµV/m system floor at 1 GHz (section 6.2: 13 dBµV + AF + 3 dB); waveform front and half-value times.

## Phase 3
P2 (G4 and G6 moved to v1.1; the hole-array box model stays here): field equations (A7), field-to-line coupling (E6), DFT of a pasted waveform (B3), resonant cable (C5), mains filter DM/CM (F5), transient suppressors (F6), mains harmonics (H5), 80/80 rule (I4), noise floor and scan time (I2, I3).

## Phase 4: review for engagement and learning (v1.4, built 2026-12-24)
Same pattern as Phase 10 of the Mechatronics Design Toolkit. Content lives in `js/learn.js`.

| Finding | Improvement |
|---|---|
| Static plot on the overview page | live hero: edge-time slider, harmonics swept against the Class B limit |
| 23 text-only cards in one flat grid | cards in five topics, each with a picture that moves on hover |
| 23 tabs in one row, most off screen | "All calculators" menu by topic; the tabs show the current topic only |
| No path between calculators | worked example in 7 steps (clock to production), "Continue with" cards, guided tour |
| Explanations at the bottom, nothing to try | main idea in one sentence, "predict, then check" experiments; own inputs are kept |
| No animations | pulse built from harmonics, wave on a shield, resonating cable, crosstalk, surge clamp, wave over a line |
| Legends and marker labels covered curves and each other | legend above the plot, marker labels in rows |

Also fixed: negative inductance on the PCB page for a wire closer to the plane than its radius (default height now 1.6 mm), readout values cut off, about 15 Turkish strings with their numbers in the wrong order.

The tests run every experiment and check the change its answer names.

## Design checklist (v1.5, built 2026-12-24)

Page `#checklist`, content and logic in `js/checklist.js`: 49 points in eight groups (Appendix A, §11.2.4, some good practice), product profile, status and note per point, progress, print, saved in the design file (`TK.extra.checklist`). Points link to calculators and show the user's own result; calculator pages link back.

Decisions: nothing is ticked automatically, because a calculator result does not prove the point is done; example values from experiments do not count as own results; results are worked out after the page is shown and kept until the inputs change (Transients takes 0.5 s); a share link never changes the checklist.

## Phase 3 (v1.3, built 2026-12-14)

Eight new modules: Near and far field (`fields`), Field to cable (`fieldline`), Waveform spectrum (`waveform`), Mains filter (`mainsfilter`), Suppressors (`suppressor`), Harmonics (`harmonics`), Scan time (`scan`), 80/80 rule (`sampling`). Models in `js/emc.js`; tests in `tests/calc.test.js`; all strings translated (DE, NL, TR, ES). 23 modules in all.

Left out on purpose: short-term flicker (Pst, needs a flickermeter model); the common mode of a cable over a ground plane in the field-to-cable page (same model with height in place of b); Class C limits below 25 W; fluctuating-harmonic rules.

## Review fixes (v1.7, built 2026-12-28)
An honest review of content and usability gave a ranked list; its first five points are fixed here:
1. Phones: results, then inputs, then experiments and charts; the main result stays under the top bar (`#peek`) while the inputs are on screen.
2. Emission estimate: whole dB ("≈ −11 dB") and a verdict against the ±10 dB uncertainty. `exact` on a readout keeps the unrounded value for the experiments.
3. Stripline: Wheeler (1978) instead of the book's narrow-track formula, which read 10 % low for the default track.
4. CISPR 32 at 3 m: the tabulated 40/47 and 50/57 dBµV/m (`E.limitShift`), not 1/d from 10 m. Confirmed by several public sources that quote Table A.4; the standard itself was not at hand.
5. Tour prompt: a line above the calculator in the page flow, not on the overview, instead of a box over the page.

Still open from the review: IEC 61000-4-3 and 4-6, CISPR 25 limits, and a comparison with real measurements.

## Interface fixes (v1.8, built 2026-12-28)
- Tabs: overview, checklist and report in the top bar; the calculators of the current topic in a row below it that scrolls away with the page. Up to 900 px the three top links are in the "All calculators" menu.
- Axes (`TK.axis`): kHz, MHz, ns, mΩ instead of powers of ten, with steps at 3 or 2, 3 and 5 where the range is short and all labels fit. CSV files keep base units.
- Short form (`TK.more` in js/learn.js): inputs with a sensible default are hidden until asked for, changed or needed by a choice. The choice "Show all inputs" applies to every calculator (`emc:allInputs`).
- Screen readers and keyboard: every chart describes its axes, curves and marks (`TK.plotAlt`); the main result is announced 0.9 s after a change (`#live`); sliders say value and unit; a "Skip to the content" button.
- Correction to the review: the cards on the overview do fit; the cut-off cards came from a cropped screenshot.

Small points still open: "I_n" as plain text in tables, and a decimal comma in the input fields (set by the browser) next to a point in the results.

## Version tags (built 2026-12-28)
Browsers keep files for 10 minutes, so a visitor who had just been on the site could get the new page with the old stylesheet and scripts. `tools/build-sw.js` now puts a tag (`?v=<hash>`) on every stylesheet and script in index.html, and the offline worker stores the files under their tag. Tested in headless Chrome with a 10-minute cache: the untagged site shows the fault, the tagged one does not, with and without the offline worker; all 24 calculators open with the server off.

## DC-DC converter (v1.9, built 2026-12-28)
`js/m-dcdc.js`, models `E.dcdc*` in js/emc.js. The book covers converters only in outline (12.1.5), so the model is circuit analysis, checked against a simulation in time (tests).
- Buck and boost. Conducted: capacitor current through a damped input filter to two 50 Ω // 50 µH LISN arms, plus common mode through the stray capacitance of the switch node. Radiated: hot loop (eq. 10.12) and switch node with cable (eq. 10.13).
- Ringing of hot-loop inductance with switch-node capacitance, RC snubber, ceramic capacitance left under DC voltage (one percentage, read by the user from the part's curve), filter stability (Middlebrook).
- Harmonics count by r.m.s. value; the emission estimate page uses peak values like the book (3 dB more). The page says so.
- Left out: CISPR 25 limits, coupling past the filter, reverse recovery, spread spectrum, a CE102 option, isolated converters, voltage-dependent capacitor curves on the decoupling page.
