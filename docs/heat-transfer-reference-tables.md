# Heat Transfer: property and constant table audit

The Heat course stores **43 tables, 378 rows** in
`apps/heat-transfer/src/content/property-tables.ts`. The shared renderer supplies
the navbar sheet and small inline disclosures. Course content does not implement
a second table UI.

Mappings cover all 16 material sections, the 15 historical numerical essays
(the remaining UP-1 2025 essay is symbolic), all 16 mock essays, and the UAS MC
calculation that explicitly substitutes the Stefan–Boltzmann constant. There are
84 step uses across 48 lesson contexts. A mock question receives its linked
solution's GIVEN DATA references; shared review gating keeps those references
out of an unfinished timed attempt.

## Source intake

The actual Drive ebook was downloaded and inspected:
[Buku_Fundamentals of Heat and Mass Transfer_Edisi7.pdf](https://drive.google.com/file/d/10-OLP5SNf4Lv32YZLL8rs3QK_CDYubKX/view).
It has 1076 physical PDF pages. The `pages` fields use physical PDF positions.

The table headings, units, scale factors, row precision and selected values were
checked against rendered page images. Text extraction supplied the matrices; it
did not replace the image check. This update also checked the UP-2 2024 and 2025
papers, both UP-3 2024 photos, and both UP-4 2024 photos. Other supplied-data
tables retain the already reviewed course transcription; this is not a claim of
fresh inspection of every historical exam.

| Table ID | Exact source excerpt | PDF / printed page | Rows |
| --- | --- | --- | ---: |
| `ht-metals-300k` | A.1: pure aluminum, 2024-T6 aluminum, pure copper, cartridge brass, pure iron, AISI 1010; four properties at 300 K | 1009–1010 / 983–984 | 6 |
| `ht-air-atmospheric` | A.4: atmospheric-air block, 100–3000 K | 1021 / 995 | 35 |
| `ht-engine-oil` | A.5: unused-engine-oil block, 273–430 K | 1026 / 1000 | 17 |
| `ht-water-saturated` | A.6: complete rows 273.15–420 K, liquid and vapor columns | 1029 / 1003 | 29 |
| `ht-plane-wall-transient` | Table 5.1: plane-wall columns only | 327 / 301 | 36 |
| `ht-annulus-nu` | Table 8.2: one insulated wall and one constant-temperature wall | 580 / 554 | 6 |
| `ht-rohsenow` | Table 10.1: eight water–surface pairs only | 688 / 662 | 8 |
| `ht-erf` | B.2: all 54 pairs, reordered into one increasing column | 1041 / 1015 | 54 |
| `ht-blackbody-fraction` | Table 12.2: all wavelength–temperature products and cumulative fractions; intensity columns omitted | 812–813 / 786–787 | 61 |
| `ht-physical-constants` | Six entries from Physical Constants | 1076 / no printed number | 6 |
| `ht-ammonia-exam2024` | Six used property columns and temperature from the questionable −15 °C exam row | [UP-3 2024 photo 2](https://drive.google.com/file/d/18RA3OrIL3bVD13mw4N9z1Y7DPK-cDpN0/view), “Ammonia Properties” | 1 |

The [UP-2 2025 appendix](https://drive.google.com/file/d/1NVVHbIPGmC-ce8lTFpwtAiYSrHFSnPrg/view)
(page 2) confirms the water interpolation rows and annulus values.
The [UP-4 2024 appendix photo](https://drive.google.com/file/d/1n6BmlrYkBIIfiIECTZSfBsf-oXI40G3z/view)
contains the same 54 erf pairs as B.2.

Cell strings retain source precision. A unit such as
$10^{-6}\,\mathrm{Pa\,s}$ means multiply the cell number by that scale.
Interpolated and computed rows are never inserted into a source excerpt.

## Exact selections and calculations

| Context | Table and cells | Purpose |
| --- | --- | --- |
| `ht-2025-e2-q2-s1` | `ht-water-saturated`: `t330`, `t335`; `temperature`, `cp-liquid`, `k-liquid`, `mu-liquid` | Both brackets for properties at 333.15 K |
| `ht-2025-e2-q2-s2` | `ht-annulus-nu`: `ratio-025`; `ratio`, `nu-inner` | Inner heated wall; `nu-outer` is unused |
| `ht-2024-e4-q2-s4` | `ht-erf`: `eta-1-60`, `eta-1-70`; `eta`, `erf` | Inverse interpolation for erf 0.98161765 |
| `ht-2025-e3-q1-s1` | `ht-water-saturated`: `t373-15`; T, liquid v, μ, k, cp, β | Pr is computed, so table Pr is unmarked |
| `ht-2024-e2-q2-s1` | `ht-engine-oil`: `t330`; T, cp, k, μ | These agree after conversion; supplied Pr differs |
| UP-3 mock es03/es04, step 2 | `ht-rohsenow`: `water-copper-polished`; `csf`, `n` | Specific pair gives 0.0128 and 1 |
| `ht-2025-e4-q1-s1` | `ht-blackbody-fraction`: `lt-4000`, `lt-7000` | Only the explicit alternative µm interpretation |
| UAS B enclosure, `band` | `ht-blackbody-fraction`: `lt-3000`, `lt-6000` | Fractions match supplied mock data |

The added bilingual annulus explanation evaluates

$$
f=\frac{333.15-330}{335-330}=0.63,
$$

then gives $c_p=4185.26\,\mathrm{J/(kg\,K)}$,
$k=0.65378\,\mathrm{W/(m\,K)}$ and
$\mu=466.32\times10^{-6}\,\mathrm{Pa\,s}$ before retaining the original rounded
inputs 4185, 0.654 and $0.466\times10^{-3}$. Final answers are unchanged.

Erf interpolation gives $\eta\approx1.67080$. The existing final time uses the
numerical inverse $\eta=1.667234$; the text keeps that distinction. Neither
number is presented as a printed B.2 row.

## Supplied and computed data

The other 32 tables record problem or model inputs. They cover historical wire,
soil, copper, sphere-air, oil-pipe, ammonia-coefficient, condenser, shield,
diffusion, concrete, brick, heat-exchanger and reaction data; five UP-1/UP-2
mock property sets; eight UP-3 mock sets; four UAS mock sets; brick eigenvalues;
and solution-specific constant precision. Every table has a source link and
notes for its scope. Authored mock sources open the matching study question.

Step uses mark only inputs consumed there. For example, the wire convection step
marks h, while plastic conduction marks k. A step using already computed
corrected latent heat does not mark the uncorrected latent-heat cell as a fresh
lookup.

### Differences preserved deliberately

- UP-2 2024 supplies copper k=392, ρ=8933 and cp=389, plus an inconsistent
  diffusivity. A.1 at 300 K gives k=401 and cp=385. The solution retains the
  supplied k, ρ and cp; its note explains the unused diffusivity.
- The paper supplies 573 K air values and the initial 303 K surface viscosity.
  They are not A.4 interpolation results. Their problem-data table cites page 1.
- A.5 prints oil Pr=1205 at 330 K; the exam gives 1200. The solution keeps 1200
  and does not mark 1205 as an input.
- A.6 prints water Pr=1.76 at 373.15 K. The hot-plate solution computes 1.7302
  from μ, cp and k; its marks follow that calculation.
- The ammonia appendix lacks k and Pr and prints questionable cp and other
  properties. The excerpt preserves its values and units, stays unavailable as
  a neutral in-exam table, and does not invent a unique boiling heat flux.
- Brick coefficients are numerical roots for the actual three Bi values,
  labelled model-data. They are not rows of the printed one-term table.
  The z direction still needs a series because Fo < 0.2.
- Historical radiation uses σ=5.6704×10⁻⁸; the book prints 5.670×10⁻⁸.
  The former stays in a model-convention table.
- Original UP-4 2025 prints mm. The 4000/7000 lookup remains restricted to
  the separately stated alternative µm reading.
- UAS A supplies erfc(0.81342)=0.25000. B.2 has no such row; that small
  table uses problem-data.
- Mock air, oil, condensation-film and heat-exchanger properties keep their
  supplied-practice label. Rounded values are not relabelled as exact book rows.

## UI and validation

Seven long or wide tables use the shared sheet. The other 36 use inline
disclosures. Only the ten neutral book excerpts have `examAvailable: true`.
Problem and model inputs stay review-only. Table labels, row labels, notes,
source labels and lookup captions have English overlays. IDs, numbers, units,
source URLs and highlights stay fixed.

`apps/heat-transfer/tests/reference-tables.test.ts` checks source scopes and
dimensions, both interpolation brackets and conversions, the annulus column,
the radiation-unit caveat, supplied-data distinctions, unchanged final answers
and mock signatures, complete English, and real MathMarkdown/KaTeX rendering
for every table cell, unit and lookup caption.

Useful browser checks:

- `?item=ht-2025-e2-q2&table=ht-water-saturated`: both water rows.
- `?item=ht-2024-e4-q2&table=ht-erf`: both inverse-interpolation rows.
- `?item=ht-2025-e2-q2`: the small annulus table at step 2.
- UAS B enclosure in study mode: surface data and both radiation-band rows.
- Unfinished mock: only neutral source tables, no solution highlights.
