# Heat Transfer: UP3 and UP4 multiple-choice review audit

This revision covers the existing 40 UP3 and 40 UP4/UAS multiple-choice questions in Indonesian and English. UP1 and UP2 authoring has a separate scope; its independent content review is recorded in the final section below. The original 80 question records retain their prompts, option labels, answer keys, weights, time limits, revisions, and solution links.

## What changed

- UP3 now expands 25 worked derivations with a physical model, intermediate calculation, and a unit, sign, or limiting-case check. All four option reasons were strengthened on 24 numerical or model questions. The remaining concept explanations already identify the relevant physical distinction and stay concise.
- UP4 review now uses the worked steps from the complete thermal solution. The former one-sentence summaries no longer stand in for the analysis. The complete solution also contains a separate step explaining all four choices.
- Each of the 80 questions has four distinct option reasons in both languages: 640 reasons in total. Combination choices identify the false included statement or the true statement they omit.
- Nine UP3 questions and all 40 UAS questions expose a review-only schematic. No question gains answer-revealing graphics during a timed attempt. The shared mock renderer controls access.
- Display equations occupy complete Markdown blocks. This prevents prose after a closing `$$` from becoming part of a math block or hiding a subsequent equation.
- Pack instructions describe both timed practice and reading solutions directly. Direct study does not change the assessment data or claim an exam result.

The existing UAS full solutions retain KNOWN, FIND, SCHEMATIC, GIVEN DATA, ENGINEERING MODELS, and ANALYSIS. Short UP3 review answers use a proportional model, derivation, and check. The eight original UP3 essay records, including their `sourceDetails`, are identical as parsed objects to main `77bc21e`.

## Source and attempt fidelity

The preserved UP3 archive is `https://perpan.pages.dev/mock-up3`. New explanation text is explicitly an author expansion, not a new official key. Existing textbook and lecture URLs, page locators, and historical-pattern references remain in place. This edit derives and checks the reasoning already supported by those records; it does not claim a fresh extraction of inaccessible original files.

Every UAS worked step retains its formula references. The added option-review step links the item's lecture source, while the existing historical paper remains a reference for question form and demand. It is not a source of an official UAS answer.

A projection of all 80 prompts, option labels and IDs, keys, points, durations, revisions, and linked solution IDs has the same SHA-256 before and after the edit:

`9f655d88187c6cdf8d7611512c111c17eb99317aace960464dc3dc4e1499eacc`

The regression test also checks identical attempt signatures after switching languages. Editorial feedback and review diagrams do not invalidate saved answers.

## Per-question reasoning review

Each row records the decision checked in both languages. All four choices were compared with that decision, including choices whose original feedback was already sufficient.

| No. | UP3 decision and check | UP4/UAS decision and check |
| --- | --- | --- |
| 01 | Density difference plus gravity causes buoyant flow; wall friction resists it. | Separate self-emission, reflection, radiosity, and net radiation at equilibrium. |
| 02 | Film temperature must become kelvin before taking its reciprocal. | Opacity removes transmission but does not require black-surface emission. |
| 03 | Rayleigh is Grashof times Prandtl; check magnitude for Prandtl below one. | Gray describes wavelength dependence; diffuse describes angular dependence. |
| 04 | Rayleigh changes with the cube of vertical height; recheck correlation range. | Increased irradiation raises reflection but lowers outward net heat. |
| 05 | Convert the Nusselt ratio to a coefficient ratio by dividing by height. | Total absorptivity and emissivity use different spectral weights. |
| 06 | Heat rate includes both the changing coefficient and the temperature difference. | Subtract cumulative band fractions, then multiply total emission. |
| 07 | Compare stable and unstable buoyant motion at hot and cold faces. | Apply Wien to peak wavelength and Stefan-Boltzmann to total emission. |
| 08 | Area divided by perimeter gives a length; a wrong length also changes Rayleigh. | The blackbody emission bound does not bound reflected plus emitted radiosity. |
| 09 | Diameter defines Nusselt; tube length defines area; units alone do not select the right model. | Irradiation is required to infer emissivity, except a zero-denominator experiment still cannot identify it. |
| 10 | Radial conduction around an isolated sphere gives the Nusselt limit of two. | A semitransparent sheet needs transmitted radiation from its other side. |
| 11 | No slip and still far-field air require an interior velocity maximum. | Area sets power, time sets energy, and directional power still includes projected area. |
| 12 | A stationary wall does not imply laminar flow; use a correlation valid at the calculated Rayleigh number. | Fixed spectral properties can yield changing total emissivity as the spectrum shifts. |
| 13 | Surface superheat uses saturation temperature, not subcooled bulk temperature. | A convex inner cylinder does not view itself; the concave outer one does. |
| 14 | Invert the cubic Rohsenow relation; retain the nucleate-boiling limit. | Reciprocity equates area times view factor, not the two factors alone. |
| 15 | Flux-controlled heating above the critical heat flux can cause a sharp wall-temperature rise. | Fixed geometry preserves view factors while temperature and emissivity change heat rate. |
| 16 | The surface-fluid coefficient appears with inverse cubic dependence. | Finite plates need a radiation path to the surrounding room. |
| 17 | Use saturated phase properties in the boiling correlation. | A black surface has zero surface resistance but finite space resistance. |
| 18 | Divide net power by latent heat; verify kg/s and g/s conversion. | Changing emissivity cannot create net heat in an isothermal enclosure. |
| 19 | Dryout removes effective liquid contact without making all heat transfer vanish. | A steady insulated reradiating wall balances incoming and outgoing radiation. |
| 20 | Stable film boiling retains vapor-film heat transfer and can include radiation. | Apply reciprocal areas and require a view factor between zero and one. |
| 21 | Condensate-film conduction adds resistance relative to sustained dropwise condensation. | A thermocouple losing radiation to colder walls reads below gas temperature. |
| 22 | A local film coefficient follows position to the negative quarter power. | Uniform temperature does not make radiosity uniform under nonuniform irradiation. |
| 23 | Retain the Reynolds factor of four, then compare both stated regime limits. | A radiation shield adds resistance even when its own surfaces are black. |
| 24 | Use corrected latent heat consistently in the specified condensation model. | N identical shields form N+1 equal radiation gaps in series. |
| 25 | Use the explicitly specified column exponent; distinguish mean from bottom-tube coefficient. | Participating gas requires absorption and emission within its volume. |
| 26 | A noncondensable gas adds a mass-transfer obstacle near the interface. | Add both surface resistances and one space resistance; check against the blackbody limit. |
| 27 | Low-speed internal condensation includes a liquid pool with greater resistance. | Equal mole fractions do not mean equal mass fractions when molar masses differ. |
| 28 | Long-term condenser estimates should not assume untested sustained dropwise performance. | A negative concentration gradient gives positive Fickian flux along the stated axis. |
| 29 | Compare mass-flow times specific heat, not the mass flows alone. | Diffusive molar fluxes sum to zero in their reference frame; absolute fluxes need not. |
| 30 | Maximum heat uses the inlet difference and the smaller capacity rate. | At fixed mole-fraction boundaries, increasing concentration offsets decreasing diffusivity. |
| 31 | Resolve the equal-terminal-difference LMTD limit instead of treating 0/0 as zero. | Fixed boundary values do not remove transient accumulation inside a membrane. |
| 32 | Counterflow pairs temperatures at the same physical end; check the LMTD interval. | Interfacial flux continuity coexists with a partition jump in concentration. |
| 33 | Phase change at fixed temperature gives the zero-capacity-ratio effectiveness limit. | An impermeable boundary fixes its flux, not the concentration everywhere. |
| 34 | Add fouling resistance to inverse U on a common area basis. | Convert thickness, calculate molar flux, then use a consistent molar-mass basis. |
| 35 | Conductance UA remains invariant when the reference area changes. | Volumetric consumption changes flux with position even at steady state. |
| 36 | Check both energy balances, local terminal differences, and effectiveness. | Equal concentration ratio requires time proportional to depth squared. |
| 37 | Known inlet states and UA favor effectiveness-NTU; LMTD would require unknown outlets. | A semi-infinite diffusion problem requires initial, surface, and far-field conditions. |
| 38 | Use the equal-capacity counterflow limit; finite NTU still gives effectiveness below one. | Fast surface reaction leaves a finite diffusion-limited supply even as surface concentration falls. |
| 39 | Divide ideal counterflow area by the LMTD correction factor. | Large mass Biot number indicates substantial internal diffusion resistance. |
| 40 | Parallel flow approaches a common outlet temperature and a limit below unity at positive capacity ratio. | Positive declining flux still produces increasing cumulative uptake. |

## Independent numerical audit

Python calculations used the stated model and input units, not values copied from a choice label. The audit also recalculated numerical distractors when feedback explains their origin.

| Question | Checked result |
| --- | --- |
| UP3 02 | Film temperature 313.15 K; expansion coefficient 0.003193357816 K⁻¹. |
| UP3 03, 04 | Rayleigh 2.10 × 10⁸; doubled-height Rayleigh ratio 8. |
| UP3 05 | Mean coefficient ratio 0.8408964153; fixed-width heat-rate ratio 1.681792831. |
| UP3 06 | Doubled-temperature-difference heat-rate ratio 2.378414230. |
| UP3 08 | Characteristic length 0.15 m; using side length would multiply Rayleigh by 64. |
| UP3 10 | Sphere conduction coefficient k/R with D = 2R gives Nusselt 2. |
| UP3 14, 16 | Required superheat ratio 2; surface-coefficient flux ratio 8. |
| UP3 18 | 0.0008861320337 kg/s, or 0.8861320337 g/s. |
| UP3 22, 23 | Local coefficient ratio 0.5; film Reynolds number 120. |
| UP3 24 | Corrected latent heat 2317.12 kJ/kg; condensate rate 0.004315702251 kg/s. |
| UP3 25 | Mean column coefficient 4000 W/(m² K). |
| UP3 29, 30 | Minimum capacity rate 1200 W/K; maximum heat rate 96 kW. |
| UP3 31, 32 | Equal-difference limit 40 K; counterflow LMTD 44.81420118 K. |
| UP3 33 | Effectiveness 0.8646647168. |
| UP3 34 | Fouled coefficient 571.4285714 W/(m² K); 0.7142857143 of the clean value. |
| UP3 36 | Both streams transfer 60 kW; maximum 80 kW; effectiveness 0.75. |
| UP3 38, 40 | Both specified limits give 2/3 for their different model conditions. |
| UP3 39 | Required area 10 m²; the 12.5 m² distractor would transfer 125 kW. |
| UAS 06 | Total 907.2 W; desired band 317.52 W; upper cumulative 544.32 W; incorrect fraction sum 771.12 W. |
| UAS 07 | Peak-wavelength ratio 1/2; total-emission ratio 16. |
| UAS 20 | Reverse view factor 0.15; both area-factor products are 0.30 m². |
| UAS 26 | Gray-plate transfer 3594.286957 W; black limit 6889.05 W. The incorrect denominator gives 2361.96 W and a single emissivity gives 5511.24 W. |
| UAS 34 | Molar flux 3.0 × 10⁻⁸ kmol/(m² s); mass flux 9.6 × 10⁻⁷ kg/(m² s). A separate mol-based calculation gives the same mass flux. |
| UAS 36 | Doubling target depth requires time ratio 4 at the same concentration ratio. |

## Visual and language checks

UP3 review diagrams accompany questions 05, 14, 18, 21, 22, 25, 32, 33, and 36. They reuse the registered `heat-transfer-diagram` renderer. UAS review diagrams reuse each full solution's `heat-transfer-uas-diagram` model and data. Review IDs are separate from full-solution diagram IDs, and translations cannot modify physics data.

The tube-column caption explicitly says its drawn tube count is schematic; the calculation still uses 16 tubes. The subcooled-boiling question does not reuse a saturated-bulk schematic. Counterflow diagrams only accompany questions whose stated arrangement supports that geometry.

The latest `bahasa-ajar` and `instructional-language` rules were read from `soezyxstt/agent-skills` tree `eb8ea8681398bb4c5b1c9bb95e80df7959f8837c`. Prose lint checks exclude equations from prose sentence-length statistics. Mathematical content receives separate KaTeX and actual-render checks. Short feedback cards use direct statements rather than adding conversational pronouns just to meet a density metric.

`apps/heat-transfer/tests/mock-review.test.ts` checks all 80 review explanations and all option feedback in both languages with the actual `MathMarkdown` renderer. It compares the authored equations with rendered KaTeX annotations and rejects raw math or parser errors. It also renders every step in all 40 linked UAS solutions in both languages, checks option-review coverage, verifies translated review diagrams, and locks the original assessment projection.

These are content, calculation, localization, and server-render checks. They do not replace an interactive browser check of the shared mock controls, diagram dimensions, fullscreen behavior, or mobile layout.

## Independent review of the new UP1 and UP2 packs

The review read all 80 new choice prompts, models, correct answers, distractors, and explanations in both languages. It also independently recomputed all four new essays from their supplied data before comparing the numerical solutions. New prompt and solution text is original practice. Historical references remain references for subject scope and reasoning tasks, with an explicit statement that the practice is not an official key.

The final provenance pass compared every primary topic with the existing course material's title, body, and main formulas. It checked all 80 generated topic labels and solution tags, all 85 primary and supporting lecture filenames/Drive URLs, and the four essay tags. Energy balances use M1, conduction equations and boundaries M2, steady resistances M3, insulation and fins M4, and two-dimensional conduction M5. In particular, the two-plate conductivity comparison uses M3, and the roughened-channel pumping question uses internal-flow M10. Topic names now derive from the existing course catalog rather than a separate naming list.

Five cross-topic references provide precise support: UP1 question 06 adds M8 for wall velocity and heat conditions; question 08 adds M14 for opacity; question 39 adds M3 for external resistance; UP2 question 11 adds M7 for the per-direction transient check; question 39 adds M1 for energy storage. Final primary-topic counts are 8/11/8/6/7 across UP1 M1–M5 and 8/5/10/5/12 across UP2 M6–M10. Essay tags are M2, M5, M6, and M10. This verifies alignment with the audited repo materials and source links, not a fresh reading of the original lecture PDFs. A before/after projection confirmed that these reference corrections changed none of the 80 new question IDs, titles, prompts, options, keys, points, durations, revisions, or solution IDs.

The following model issues were resolved in the authoring source:

- UP1 radial-only conduction now states that material, initial conditions, and boundary conditions are uniform in the axial and angular directions. Geometric symmetry does not silently remove time dependence.
- UP1 calculations that require steady state now state it in the prompt, including layer reordering, critical insulation, fin efficiency, buried-pipe shape factors, and the underdetermined-center-temperature question.
- UP1's rectangular finite-volume question uses heat rate per unit depth, `q′`. Its coefficient `k Δy/Δx` has units W/(m K), with separate x and y spacing. The two-layer distractor based on an arithmetic mean conductivity now equals 468 W/m², consistent with the explained error.
- UP2's product solution states common, time-independent convection boundaries. The unheated plate uses constant fluid properties. The constant-flux pipe and outlet-temperature bound state steady flow. The glass-sphere diagram uses outward cooling arrows.
- The heated-sphere essay distinguishes its supplied uniform initial temperature from the later uniform-temperature approximation justified by Biot. The pipe essay distinguishes one mean coefficient from a continuous mean law: a valid function of length may support a further local estimate through the derivative of length times mean coefficient.

### Independent essay calculations

| Essay | Recomputed results |
| --- | --- |
| UP1 generating sphere | Total power 48.25486316 W; surface flux 2400 W/m²; surface 65°C; center 69°C; minimum convection coefficient 77.41935484 W/(m² K). |
| UP1 buried pipe | Shape factor per length 1.847949798; loss 90.08755267 W/m; total 10,810.50632 W; mass flow 13.67221123 kg/s; outlet estimate 79.62348006°C. Integrating the changing pipe-to-ground difference gives 79.62456847°C, supporting the stated near-constant-temperature approximation. |
| UP2 heated sphere | Reynolds 1497.6; Nusselt 23.37177795; convection coefficient 70.11533384 W/(m² K); Biot 0.003116237059; time constant 106.7954696 s; target time 144.6593401 s; absorbed energy 389.5615103 J. |
| UP2 thermal entrance region | Reynolds 101.8591636; velocity entry length 0.1273239545 m; thermal entry length 31.83098862 m; Graetz 63.66197724; mean Nusselt 6.256632143; mean coefficient 40.04244571 W/(m² K); outlet 72.50494105°C; heat rate 2600.395284 W; LMTD 82.68541165 K. The supplied properties independently give Prandtl 250. |

Choice calculations were checked separately, including the 85°C heater surface, 300 W/m² composite-wall flux, 88°C interface, 0.050 mm equivalent contact layer, 3 mm insulation thickness, 60 W/(m² K) lumped coefficient bound, 2 W/(m² K) wall-gradient result, 13.3333 W/(m² K) downstream mean, 3500-diameter thermal entry length, and 70.56964471°C pipe outlet. Radius, height, time, and flow-rate scalings were compared with the stated conditions rather than inferred from answer labels.

### New model diagrams

The new static renderer provides 26 model kinds. All 44 new MC uses of that renderer were compared with their question context; existing shared schematics remain in use elsewhere. The review checked the shifted maximum for an asymmetric generating wall, the rectangular node and quarter-cell corner geometry, distinct starts of velocity and thermal layers on an unheated plate, gradient-only diagrams without an unstated layer-thickness ordering, and exclusion of the leading segment from downstream averaging.

The symmetric-wall variant displays evenness and a zero midplane derivative. It does not infer constant conductivity from symmetry. Its parabola is labeled as an illustrative constant-conductivity, uniform-generation case. The generating-sphere schematic shows the convection boundary, and its optional 3D field uses the essay's initial-case radius, generation, conductivity, and 65°C surface. The radial probe spans the computed 65–69°C profile; changing the probe does not change the design-case convection coefficient.

### Source math and actual rendering

An authoring escape error can leave expressions that KaTeX accepts while displaying the wrong meaning. Examples include `T_infty`, `sigma`, and `85^circmathrm C`. A broad replacement can also insert commands into prose, as in the repaired neighbor label. The source was corrected directly; the renderer does not guess missing commands.

`mock-review.test.ts` now includes persistent checks across all new choice seed text and all four bilingual essay records. These checks reject control characters, unclosed math spans, commands outside math, and expected commands with missing backslashes, including after underscores. They parse each authored equation strictly and verify that it reaches the actual `MathMarkdown` output unchanged and in order. Valid literal text inside Roman/text commands remains allowed. Regression fixtures prove that the observed malformed examples fail.

The seven review tests pass. The original 80-question projection hash remains unchanged. Separate `mock-up12.test.ts` checks authoring integration, provenance, values, and the new 3D data; `mock-up12-diagram.test.ts` checks actual diagram variants, labels, mathematical curves, and boundary geometry. Browser evidence and interaction checks are recorded separately from this content audit.
