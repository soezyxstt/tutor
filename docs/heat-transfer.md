# Heat Transfer (MS3103)

The course lives in `apps/heat-transfer` and uses the shared Tutor app. Its primary domain is `perpan.tutor.adihnursyam.com`, with `heat-transfer.tutor.adihnursyam.com` retained as an alias. The previous Perpan Pages deployment remains available at `perpan.pages.dev` as the source archive for imported UP3 mocks.

## Spatial additions

Three lazy-loaded spatial models use `@tutor/sim-3d` with shared controls, motion, and fullscreen. They appear on three material pages, three matching historical worked problems, and the new UP-1 heat-generating-sphere mock solution:

- Heat-generating sphere: radial steady temperature, interior cutaway, surface heat flux, and a synchronized profile/probe. The symbolic 2025 problem uses clearly labeled exploration values.
- Insulated wire: source-matched 2024 geometry and fixed 80 W input. Thickness controls compare the original, doubled, and critical-radius cases. Neutral metal avoids inventing an internal temperature without wire conductivity.
- Transient brick: source-matched 2025 dimensions and convection on all six faces. A converged three-direction series supplies the field and center-to-face probe. At 1800 seconds, the center is about 956.57 degrees Celsius and the corner about 1177.54 degrees Celsius. Playback uses 60 physical seconds per display second, with explicit start and exam-state presets.

Cutaways change the visible surfaces without changing the full physical body. Fixed color scales allow comparison between states. The profile and numeric values remain usable when WebGL is unavailable. The domain migration preserves the Pages archive; `/mock-up3`, `/mock-up3/`, and `/mock-up3.html` redirect to the shared mock selection page.

The three original download URLs redirect to the same files on `perpan.pages.dev`. A small Heat Transfer entry helper recognizes the 275 exact question IDs from the preserved archive. Root question fragments open the matching current historical item's slug when one exists; older or unmatched questions open the same archive fragment. Old mock fragments `mc01` through `mc40` and `es01` through `es08` stay in the archived mock, including after the static redirect to `/?mock=all`. This does not unlock new mock solutions. Other fragments, paths, and queries, including any current `?item=`, remain unchanged.

## Sources and coverage

- [Lecture folder](https://drive.google.com/drive/folders/1idHNUWU1Ab8qKmtFLB0dvlQ1Fq_tWt6R): 16 unique slide sets, plus a duplicate of set 16 and a separate problem sheet for set 03. File suffixes identify source files; a slide's printed module number can differ.
- [Exam folder](https://drive.google.com/drive/folders/1D_ghZ_gMZo8P6lR0bOLjwq7hufkUnEUI): 2024/2025 and 2025/2026 papers. Course grouping uses the academic-year starting year, consistent with the previous bank.
- [Previous UP3 mocks](https://perpan.pages.dev/mock-up3): imported from the user's preserved Perpan site archive. The live site returned a network denial during preparation, so the archive supplied the content. The new app does not import the old site's layout or scripts.
- Formula references link to the lecture file and PDF page or to the supplied *Fundamentals of Heat and Mass Transfer*, 7th edition. References distinguish PDF pages from printed pages when they differ.

The course has 16 topic chapters, 16 main lessons, a start guide, 16 practice sets, and 136 historical worked questions. Each practice set includes two model-choice questions, a guided correction, and an essay with hints and a rubric. Chapters follow the slide sets: modes/balances, conduction equation, steady conduction, insulation/fins, two-dimensional conduction, transient conduction, multidimensional/semi-infinite conduction, convection foundations, external flow, internal flow, free convection, boiling/condensation, heat exchangers, spectral radiation, radiation exchange, and mass transfer.

| Paper group | Multiple choice | Essays |
| --- | ---: | ---: |
| 2024 UP-1 | 38 | 2 |
| 2024 UP-2 | 42 | 2 |
| 2024 UP-3 | 0 | 2 |
| 2024 UP-4 / UAS | 0 | 2 |
| 2025 UP-1 | 0 | 2 |
| 2025 UP-2 | 40 | 2 |
| 2025 UP-3 | 0 | 2 |
| 2025 UP-4 / UAS | 0 | 2 |
| **Total** | **120** | **16** |

Historical statements are clear summaries with original paper links and page locators; they are not labelled verbatim transcriptions. Original numbering is retained, including MC sheets beginning at question 5. Questions allowing several true options remain worked analyses of all options rather than being converted to single-answer quizzes. Handwritten student responses are not official keys. Preparation PDFs are linked as supplements; their nested links do not imply additional papers were fully imported.

## Mock blueprint

UP-4 and UAS are aliases for the same stage. The shared mock contract and authoring instructions are in [mock-exams.md](mock-exams.md).

| Pack | Questions | Time | Basis |
| --- | --- | ---: | --- |
| UP-1 multiple choice | 40 | 50 min | 2024 UP-1 reasoning and difficulty; mechanisms, balances, conduction, generation, insulation, fins and 2D conduction |
| UP-1 essays | Heat-generating sphere; buried pipe | 60 min practice target | 2024/2025 UP-1 models, with new data and complete model conditions |
| UP-2 multiple choice | 40 | 50 min | 2024/2025 UP-2 reasoning and difficulty; transients, boundary layers, external and internal convection |
| UP-2 essays | Heating sphere; heated internal pipe | 60 min practice target | 2024/2025 UP-2 models, with new data and complete model conditions |
| UP-3 multiple choice | 40 | 60 min | Existing Perpan questions, answer keys and explanations |
| UP-3 essays A | Natural convection; exchanger design | 60 min | Existing essays 01 and 07 |
| UP-3 essays B | Boiling; film condensation | 60 min | Existing essays 03 and 05 |
| UP-3 essays C | Plate orientation; effectiveness–NTU | 60 min | Existing essays 02 and 08 |
| UP-3 essays D | Heater limit; condenser tube arrangement | 60 min | Existing essays 04 and 06 |
| UP-4 / UAS multiple choice | 40 questions: 12 surface/spectral radiation, 14 radiation exchange, 14 mass transfer | 50 min | UP-1/UP-2 MC reasoning patterns; 23 questions × 2, 14 × 3, 3 × 4 = 100 points |
| UP-4 / UAS A | Concentric-cylinder radiation; transient carburizing | 60 min | 2024 pattern: two 30-minute essays, 50 points each |
| UP-4 / UAS B | Spectral/enclosure radiation; diffusion with reaction | 70 min | 2025 pattern: 40 + 30 minutes, 60 + 40 points |

Both UAS essay packs use new numerical data and explicit model conditions. Pack A tests the radiation network, area basis, erf/erfc inversion, mass-fraction basis and depth/time scaling. Pack B tests band emission, reciprocity, radiosity, conservation, wall boundary conditions, and finite reaction resistance. The prompts supply the required properties, view factors and lookup values. Each essay has a complete worked solution and a 100%-weight reasoning rubric. These are practice papers, not official papers or forecasts.

The UAS choice pack adds 40 original questions and 40 full bilingual thermal solutions. Its source audit and scope are in [heat-transfer-up4-choice-audit.md](heat-transfer-up4-choice-audit.md). It preserves the source papers' emphasis on reasoning: 26 concept/application decisions, 10 model checks, and 4 numerical results. Sixteen questions adapt multi-answer source reasoning into one correct combination of statements; the other 24 use a direct single best answer. Practice time is based on the printed 50-minute labels in the 2024 UP-1 and UP-2 MC papers, not an official UAS MC duration.

The new UP-1/UP-2 packs add 80 original choices and four essays, with 84 full bilingual thermal solutions. Their 40-question choice format is a practice choice: the actual papers contain 38, 42 and 40 choices. The printed 50-minute source labels inform choice timing. The 60-minute essay duration is a practice target, not an official duration. Their blueprint, source locators and calculation checks are recorded in [heat-transfer-up12-mock-audit.md](heat-transfer-up12-mock-audit.md).

The complete mock bank now contains 12 packs, 160 choices, 16 essays and 136 linked full solutions. Every choice explains the correct option and each distractor. Explanations include the model, derivation, units and checks where needed; concise concept decisions retain short explanations. Review-only diagrams support relevant geometry, balance, profile and spectrum reasoning. The audit of the original UP-3/UAS review improvements is in [heat-transfer-mock-review-audit.md](heat-transfer-mock-review-audit.md).

Students choose a timed attempt or direct study. The formula sheet stays available throughout an attempt. The UI saves local answers and flags, uses an absolute deadline, and opens feedback after submit or expiry. Choice scoring is automatic; essay review uses the rubric without inventing a numeric grade. Direct study opens the prompt, all option explanations, relevant diagrams, essay rubric and linked solution without creating an attempt, score or timer. Switching into study preserves existing answers and the original deadline; an active exam clock continues. If browser storage fails, an in-memory fallback preserves the attempt while switching modes within the current page session.

All 136 linked solutions stay out of ordinary study navigation. Their routes require either a completed associated attempt or an explicit matching study context. A bare locked solution offers direct study as a student choice. Mock ID, mode and question use shared URL state, so reload, Back and Forward restore the same view. Answers and essay drafts stay off the URL. See [url-state.md](url-state.md).

## Property and constant tables

The shared navbar now exposes the course's property/reference tables; small
constant and supplied-data tables appear in inline disclosures. Worked steps
point to exact cells and both interpolation brackets. Source excerpts retain
their printed precision and cite the PDF and printed table/page. Problem data
and supplementary model values remain separately labelled. The full inventory,
source checks, and usage mapping are in [heat-transfer-reference-tables.md](heat-transfer-reference-tables.md).

## Source issues retained in the teaching

- The 2024 coated-wire question omits metal conductivity. The interface temperature can be calculated, but the maximum temperature retains the unknown conductivity.
- The 2024 ammonia sheet lacks enough reliable property data for an unconditional boiling answer. The solution keeps the dependence on missing properties explicit.
- The 2025 brick's smaller Fourier number is about 0.126. The full series is used to check the center temperature; the common one-term shortcut is outside its usual range for that direction.
- The 2025 free-convection question asks for a laminar estimate although its Rayleigh number is about \(1.8\times10^{12}\). The formal requested estimate is distinguished from a valid prediction, and the boiling condition is discussed.
- The 2025 UAS spectrum prints millimetres while its table uses micrometre-kelvin. The solution names the micrometre interpretation. Reflectivity alone also does not determine the wall's thermal state; cold-wall and reradiating cases need distinct conditions.
- The 2025 diffusion sheet prints a dimensionally invalid diffusivity unit. The solution states the correction to square metres per second and the condition required by the linear diffusion model.

The new mocks remove these missing inputs while retaining the source questions' reasoning and workload.

## Visuals and numerical checks

Source schematics use the shared math-label renderer, theme colors and static playback mode. The concentric-cylinder and wire problems include their resistance networks. Three material labs use the shared simulation controls:

- Steady wall conduction: conductivity, thickness, temperature difference, signed heat flux and linear temperature profile.
- Lumped transient response: exact exponential solution, Biot validity check, Play/Pause/Reset and a time slider. One playback second represents 60 physical seconds; the interval ends at 1800 seconds.
- Two diffuse gray plates: temperature and emissivity controls, signed net flux, equilibrium and blackbody limits.

Independent calculations checked the eight imported UP3 essays and four new UAS essays. Representative UAS results are 44.7045 W/m for the initial cylinder case, 3.14869 h for the carburizing target, 948.31294 W for source band emission, 1185.99698 W for the reradiating opening, and 0.001152 mol/(m²·s) for the original film/reaction flux. Doubling the reaction coefficient raises that last flux by 25%.

The course test checks historical coverage after chapter grouping, pack structure, all ID/EN math strings, and physical limits of the lab models. Shared tests check timer persistence, scoring, language invariants, guarded solution routes, cross-tab retakes and review when browser storage fails. Run the repository gates before release: `pnpm validate`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.
