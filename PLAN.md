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

## Phase 2
P1 rest: cavity resonances (G5), crosstalk and coupling (E1, E2, E5), transient waveforms and induced voltage (H1, H2), ferrite divider and Y-capacitor leakage (F3, F4), measurement chain (I1), flicker inrush (H4), capacitance formulas (D4), ground bounce (D6).

## Phase 3
P2: field equations (A7), slotted-box model (G6), waveguide below cut-off (G4), field-to-line coupling (E6), DFT of a pasted waveform (B3), resonant cable (C5), mains filter DM/CM (F5), transient suppressors (F6), mains harmonics (H5), 80/80 rule (I4), noise floor and scan time (I2, I3).

## Phase 4
P3, the interactive design checklist (Appendix A), animations (a pulse becoming a spectrum, a wave hitting a shield, a cable resonating).
