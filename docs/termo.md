# Termodinamika Teknik MS2103

The app lives in `apps/termo`, uses the shared Tutor UI, and deploys to `https://termo.tutor.adihnursyam.com` through Worker `tutor-termo`. It follows the 12 topics of the updated MS2103 curriculum. The energy-course format is explicit in the course, Worker, and runtime allowlist.

## Content and sources

The package contains 12 material pages, a study guide, 12 practice sets, 41 historical main questions, and 14 worked mock questions. Practice sets have two decision checks, one error-repair task, and one essay. Historical exams and timed mocks are entirely essays. The 80 content items have Indonesian and English display text; source excerpts keep their original language.

| Archive year | UP-1 | UP-2 | UP-3 | UP-4 / UAS | Main questions |
| --- | --- | --- | --- | --- | --- |
| 2023 | 4 | Not supplied | 3 | 3 | 10 |
| 2024 | 5 | 4 | 4 | 4 | 17 |
| 2025 | 3 | 3 | 4 | 4 | 14 |

The supplied folders contain 11 exam papers, with UP-3 2024 split across two image files. No exam before 2023 is included. No 2026 exam paper was available; folder creation dates do not determine the exam year.

- [Updated exams](https://drive.google.com/drive/folders/18VztTsVNGiSUejMh_zq2z2nNdcrTfDx4)
- [Updated lecture material](https://drive.google.com/drive/folders/1N3OT7P5bkKpzjlorctPk15_VkJJvA0sg)
- [Older exam archive](https://drive.google.com/drive/folders/1WSIM2nr1DYSA-PsRfx8MkUtaFsfGMplQ)
- [Older lecture material](https://drive.google.com/drive/folders/1cKDOjf8zV9M4P5dBToKmM6rRBFJrbmlm)

Each historical question links to its source file and page. Statements organize all available subparts for reading. Source excerpts are labeled separately, and supplementary property estimates are identified as author calculations rather than official answers. Formulas link to the specific lecture pages used in each step.

## Original mock exams

| Pack | Essays | Minutes | Points | Main coverage |
| --- | --- | --- | --- | --- |
| UP-1 | 3 | 100 | 100 | Quality, filling/cooling, closed-system energy |
| UP-2 | 3 | 105 | 100 | Feasibility, entropy/exergy, heat pumps |
| UP-3 | 4 | 120 | 100 | Diesel, Brayton, reheat Rankine, refrigeration |
| UP-4 / UAS | 4 | 180 | 100 | Humid-air mixing, dehumidification, combustion energy, flame temperature |

The 2025 papers set the format and reasoning demand. New mock data include a defined variable-specific-heat practice gas and a flame-temperature problem with air preheated to 350 K. Needed property tables appear in the questions. UP-4 and UAS refer to one pack. The shared exam engine preserves answers and elapsed time, with rubrics and worked solutions available after submission. It does not automatically grade essays.

## Source issues handled in the lessons

- A liquid/vapor height split is a volume fraction, not mass quality. The 2024 piston problem gives about 0.415% vapor by mass.
- The 2025 water cycle consumes work. A refrigeration COP needs a stated useful cooling load; the solution distinguishes possible definitions.
- The low-quality turbine outlet in UP-2 2025 violates the entropy balance. The solution rejects it before presenting performance numbers.
- The 2024 refrigerator data establish a Carnot bound unless reversibility is added. A heater problem lacks an exact pressure drop, so its exergy answer retains the general relation and labels the approximation.
- The UAS 2024 image has conflicting printed and handwritten dates. Its archive year remains 2024, with the conflict visible.
- UAS 2025 question 4 crosses out oxygen in favor of air. The main solution uses air and explains the literal-oxygen alternative.
- Missing psychrometric charts are replaced with calculated coordinates and labeled plots, not fabricated source images.

## Visuals and numeric verification

The piston lab uses `@tutor/sim-3d` and the shared fullscreen controls. Cylinder height, gas volume, pressure, temperature, boundary work, and the p-V curve share one ideal-gas state. Temperature is uniform in this model; the color is not a resolved spatial field. Controls compare polytropic states, without claiming a physical time scale. The lab supports isobaric, isothermal, and reversible adiabatic limits.

System schematics use shared mathematical labels. Open gas turbines and jets stay open; reheat Rankine shows six components and six states. State plots distinguish a known process curve from isolated endpoints and break invalid data rather than connecting across missing segments.

Supplemental water properties use CoolProp 8.1 IF97; R134a and real air use HEOS. Combustion uses cited NIST formation enthalpies and Shomate coefficients within their stated temperature ranges. Practice gas heat capacity is explicitly defined in the mock.

Authoring checks are reproducible with `apps/termo/scripts/recalculate-mock-properties.py` and `recalculate-water-path.py` (CoolProp 8.1.0 and SciPy). They write audit outputs beside the scripts for comparison with published JSON, without changing lesson content. Independent tests check conservation, feasibility, cycle limits, property-data consistency, translation identity, equation parsing, coverage, and mock access rules. The p-V water-path integral agrees with its energy balance within 0.005 kJ/kg at the supplied sampling density.
