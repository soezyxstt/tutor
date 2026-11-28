# Heat Transfer UP3 migration audit

## Source and scope

The UP3 content comes from the existing Perpan deployment artifact, `mock-up3.html`, which embeds `window.UP3_DATA`. The original public source is <https://perpan.tutor.adihnursyam.com/mock-up3>. A live read in this session returned a generic HTTP 403, so this migration claims fidelity to the recovered source artifact, not a fresh comparison with the live deployment.

The migration keeps all **40 multiple-choice questions and 8 essays**, their option order and answer keys, their supplied physical values, and the original five practice packages:

| Package | Contents | Time |
| --- | --- | --- |
| UP3 multiple choice | MC01 to MC40 | 60 minutes |
| Essays A | ES01 vertical plate, ES07 exchanger sizing | 60 minutes |
| Essays B | ES03 nucleate boiling, ES05 condensing plate | 60 minutes |
| Essays C | ES02 horizontal plate, ES08 exchanger rating | 60 minutes |
| Essays D | ES04 heater power limit, ES06 condenser tubes | 60 minutes |

Topic counts are 12 free-convection MC, 8 boiling MC, 8 condensation MC, and 12 exchanger MC, plus two essays per topic. The timer values belong to the old practice packages. They do not claim the official UP3 duration.

Original statement evidence remains in `sourceDetails.original`. UI content uses Markdown and LaTeX extracted from the source's KaTeX annotations, avoiding duplicate visual and MathML text. The course renderer owns presentation. Both languages include every prompt, option, feedback message, explanation, essay subpart, data note, assumption, analysis step, rubric, and formula sheet.

## What changed in the teaching content

The migration adds the shared thermal-fluid analysis structure to all eight essays: physical known state, requested results, schematic, supplied data, assumptions, and five progressive analysis steps. Every step points to its original question and the reference listed there. The book page references remain labelled as references from the original mock; the migration does not claim a fresh page-by-page verification of the book.

All 32 essay subparts have a rubric criterion. Rubric weights follow the original subpart points and sum to 100 per essay. The mock runner assigns 100 points per essay. It does not claim automatic grading for handwritten reasoning.

Each multiple-choice option now has specific feedback. The numerical answer keys and physical assumptions remain unchanged. Language edits remove long dashes and stiff or unclear phrases without altering equations.

## Independent numerical check

An independent Python calculation recomputed **42 quantities across all eight essays** from the supplied inputs. Every comparison passed a 0.2% relative tolerance; the largest difference from a displayed rounded value was **0.031%**. This is a rounding comparison, not a statement about the uncertainty of empirical correlations.

| Essay | Recomputed main results |
| --- | --- |
| ES01 | Initial heat 20.165 W; taller plate 46.283 W; Rayleigh-limit height about 0.688 m |
| ES02 | Upper heat 38.934 W; lower heat 17.907 W; total 56.841 W; upper fraction 68.50% |
| ES03 | Heater power 3227.52 W; evaporation 1.430 g/s; critical flux about 1.25865 MW/m²; working fraction 11.40% |
| ES04 | Surface temperatures 108.2313 °C at 800 W and 110.3708 °C at 1600 W; question-defined power limit 5034.59 W |
| ES05 | Heat 1189.36 W; condensate 1.88988 kg/h; film Reynolds 24.474; thickness 54.8865 μm; waveless-limit height 0.104949 m |
| ES06 | Six-tube heat 87.3756 kW; two-column heat 98.07579 kW; condensate 135.923 kg/h; gain 12.25% |
| ES07 | Water outlet 60.0877 °C; fouled coefficient 334.728 W/(m² K); counterflow area 5.04597 m²; parallel area 6.98316 m² |
| ES08 | Counterflow effectiveness 0.399807; heat 60.03106 kW; outlets 69.4836 °C and 50.9875 °C; target area 5.02057 m² |

The audit also checked all 40 MC keys against the stated assumptions and options. It preserves the explicit distinction between the tube-bank exponents minus one quarter and minus one sixth. It preserves corrected-latent-heat bookkeeping in the stated condensation model, the waveless-film check, and the question-specific 40% critical-flux criterion.

## Parsing and language checks

- All **2,172 mathematical expressions** across both generated language datasets parsed with KaTeX `throwOnError: true` and strict mode. The count includes intentional repetition between the practice prompt, solution, source evidence, and package formula sheets.
- The current `soezyxstt/agent-skills` Bahasa Ajar and Instructional Language linters passed with **zero P0 issues** in both languages. Formula strings and unchanged source evidence were excluded from prose metrics and checked separately.
- Remaining P1 notices concern a small number of long original prompts and low aggregate conversational-pronoun ratios in an exam-style corpus. Prompts stay direct, and worked steps explain the reason for each action without adding filler.

Repository type checks, integration tests, browser interaction checks, and deployment are reported by the enclosing course change. This content audit does not substitute for those checks.
