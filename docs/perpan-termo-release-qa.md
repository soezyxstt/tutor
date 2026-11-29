# Perpan and Thermodynamics release checks

## Scope

The branch adds three shared-3D Heat Transfer labs and the bilingual MS2103 Thermodynamics course. It follows main commit `6d4899b`, including the scoped energy-course template and current shared animation/fullscreen components.

Thermodynamics covers 41 main questions in 11 supplied papers from 2023–2025, 12 topic lessons, a study guide, 12 practice sets, and four all-essay mock exams with 14 worked questions. No 2026 exam paper was supplied. Heat Transfer retains the 40-question UP-4/UAS multiple-choice mock.

## Browser observations

Checked the changed app in the cloud browser at a 1363 × 936 desktop viewport and in a 390 × 844 iframe for responsive layout. The iframe is a layout check, not a physical-device test. Both themes and Indonesian/English content were inspected. Mobile content measured 384 px client width and 384 px scroll width.

- Heat Transfer: sphere source strength at zero and maximum, insulation thickness and critical radius, transient brick initial/exam time, play/pause/reset, probe position, fullscreen close/Escape, and focus restoration. Label sizes and the compact fallback were rechecked on the small layout.
- Piston: isothermal default and reversible adiabatic compression. At volume ratio 0.5 and exponent 1.4, the page shows 263.9 kPa, 1.5 L, 395.85 K, work −0.2396 kJ, energy change +0.2396 kJ, and zero heat. Mobile controls and the p–V plot remain readable without horizontal overflow.
- Rankine: the English light-theme fullscreen schematic shows boiler, high-pressure turbine, reheater, low-pressure turbine, condenser, and pump, with six matching state labels and separate heat/work arrows.
- Mock exams: four essay packs display the expected counts and times. The UAS timer starts at three hours, typed answers update the saved count, and next-question navigation works. Browser QA caught a multiline display-math delimiter issue in the humidity prompts; the fix is checked against the actual shared Markdown renderer.

WebGL2 is unavailable in this cloud browser. The tests above verify the accessible fallback, controls, numbers, plots, and fullscreen behavior. They do not verify the appearance of rendered 3D meshes. Geometry, spatial temperature sampling, conservation, and model limits are separately checked in source review and numeric tests. The native desktop fallback also could not connect to its display provider.

## Numeric and source review

Independent tests cover thermal limits, brick eigenfunction convergence, piston geometry and work integrals, water-cycle balances, entropy feasibility, refrigerant/steam property data, combustion energy and flame-temperature brackets, translated content identity, complete paper coverage, and hidden mock solutions. Source-specific ambiguities remain visible in the lessons; supplementary property calculations are not labeled as official answer keys.

Reproducible property scripts are in `apps/termo/scripts`. The source inventory and authoring audit are summarized in `docs/termo.md` and `docs/heat-transfer.md`.

## Automated gates

`pnpm validate`, workspace typecheck, and all 359 tests pass. The entire workspace builds successfully; Heat Transfer was rebuilt after the legacy-link bridge landed. Heavy Three.js code remains in lazy simulation chunks.

The local `test:motion` attempt could not launch: `/usr/bin/chromium` is only a wrapper and its `/usr/lib/chromium/chromium` binary is absent. The pull-request workflow must run the unchanged motion/fullscreen suite in its Chromium environment before merge. This environment failure is separate from the completed manual browser checks above.
