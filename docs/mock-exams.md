# Shared mock exams

All course apps can add `mockExams` to `CourseConfig`. The shared app provides the pack list, timed attempts, question navigation, flags, local answer storage, objective scoring, direct study without answering, and essay review. Keep this UI in `packages/core`; course apps only supply content.

## Routes and navigation

- `?mock=all` opens the pack list.
- `?mock=<exam-id>` opens one pack with choices to take the exam or read solutions. An existing attempt can resume.
- `?mock=<exam-id>&mode=study&question=<question-id>` opens a specific question with its explanation. No attempt, answer or score is created.
- `?mock=<exam-id>&mode=exam&question=<question-id>` restores timed-exam navigation. Question changes replace the current history entry; page and mode changes push a new entry.
- Routes use the shared URL state layer, preserve unrelated query parameters, and respond to reload and browser Back/Forward. Answers, flags and essay text never enter a URL.
- The sidebar adds **Belajar / Mock-up** (Study / Mock exams) when at least one pack exists.
- `term: 'UP-4', aliases: ['UAS']` labels one exam stage as **UP-4 / UAS**. Do not duplicate the same stage as a separate UAS pack.
- Worked solutions for essays and linked choice questions use the existing problem view. Opening one from a completed attempt adds a link back to its results. They stay out of lesson lists, search and previous/next navigation. A bare solution link offers a timed attempt or explicit direct study. Direct study requires a matching exam, question and solution in the route. The solution route keeps that context so its return button and browser history preserve the chosen mode and question.

## Content contract

Import `MockExam`, `MockChoiceQuestion`, `MockEssayQuestion` and `MockExamTranslation` from `@tutor/core`.

A pack has `id`, `title`, `term`, `durationMinutes`, `description`, `instructions` and `questions`. Optional fields are `aliases`, `revision`, `sources` and `formulaSheet`.

A choice question uses the `PracticeQuestion` fields, adds `kind: 'choice'` and positive `points`, and may add `title`, `topic`, `difficulty` and `sources`. Each option must have a unique ID and specific `feedback` explaining why it is right or wrong. The review displays every option’s rationale, including options the student did not select. Use enough analysis to expose the model, assumptions, calculation and check; a short explanation is enough for a short concept question. The answer key must refer to one of those IDs. An optional `solutionId` links a full `ProblemItem` in the same course; its button appears in completed review and direct study. Keep a self-contained `explanation` as well. Choice questions without this link show their explanation and option feedback inline. Add `solutionSimulation?: SimulationSpec` when a diagram helps the reasoning; the shared simulation stage renders it only in review or direct study. Prompts must remain answerable without a review-only visual.

An essay uses `kind: 'essay'`, `id`, `title`, `prompt`, `points`, `rubric` and `solutionId`. The rubric needs positive weights totalling 100%, and each criterion needs a stable ID, label and full-credit guidance. `solutionId` must point to a `ProblemItem` in the same course. That solution follows the course’s analysis format and includes the model, diagram, assumptions, steps and formula references. Generated mock solutions do not use historical `exam` metadata.

`formulaSheet` is Markdown with KaTeX. It holds only formulas and allowed reference data. Students can open it before, during and after the attempt. Put worked answers in explanations or linked solutions instead.

Use the shared [reference tables](reference-tables.md) for property and constant
lookups. Neutral tables marked `examAvailable` remain available from the navbar
during an attempt, without solution highlights. Question `referenceTables` and
their exact cell highlights appear only during study or completed review. A
supplied or calculated solution-state table must not be marked exam-available.
Adding table references does not alter an attempt's grading signature.

Use `sources` for specific files/pages or source sections that support the pack and its questions. Clearly distinguish adapted mock questions from historical exam questions.

## Attempts

Answers, flags and the current question persist in this browser under a key containing the course slug and pack ID. An absolute deadline keeps the timer running across reloads and closed tabs. Reopening an expired attempt opens its review. The UI freezes answers on submit or expiry; a confirmation precedes early submission. A new attempt replaces the previous result after confirmation.

Starting a retake in another tab locks an already open exam-mode worked solution again. Explicit study remains available because the student chose to see solutions. Storage changes, returning focus and visibility changes refresh access. A completed attempt can still open its solution within the current session if browser storage fails; that temporary access does not override a newer saved retake or a changed exam revision.

An attempt signature includes the revision, duration, question IDs, point weights, choice keys/options and worked-solution IDs. Choice packs without `solutionId` keep their original signature, so adding support for linked solutions does not reset older attempts. Adding or changing an actual link changes that pack’s signature. Change `revision` when a wording or source correction should invalidate existing attempts. Switching display language preserves the same attempt because IDs and grading data stay unchanged.

This is a local practice tool. It does not claim to enforce a supervised exam or provide server-side records. If browser storage fails, an in-memory fallback keeps the current attempt across mode and route changes, including full solutions. A newer saved retake takes precedence. The UI explains that the student must keep the page open; a reload cannot restore an unsaved attempt.

Reading solutions uses a separate view. It never starts, submits, clears or rewrites a saved attempt. If an attempt is already running, the UI states that its absolute deadline still applies. Returning to exam mode restores the saved answers and checks expiry. Study mode shows no score, unanswered warning, answer form or essay grading controls.

## Review and AI

Choice scores use each question’s points. Essay scores are not generated; students compare their written work with the rubric and worked solution. Active attempt controls are student-only. The mock view does not mount the selection AI popover or lesson search, and exam mode does not show hints, answer feedback or solutions before completion. Direct study intentionally exposes solutions, while the linked problem view provides Tutor AI. Student answer and self-review controls stay hidden from the AI control bridge in both modes.

## Translation and validation

Use `translations.en.mockExams[exam.id]` for English text. Arrays of questions, options and rubric criteria match by stable ID. Translate all visible fields, including instructions, source labels/notes, formula sheet, question explanations, every option’s feedback and review visual titles/captions/parameter labels. Include the same term and aliases when they need no language change. Translation overlays cannot change IDs, answer keys, points, rubric weights, solution links or timing.

The locale resolver reports complete, missing and partial mock packs separately. The catalogue counts mock packs and includes their translation completeness when deciding whether a course is fully translated.

`pnpm validate` checks real bundled course exports for distinct IDs, positive duration/points, valid choice keys, feedback for every option, complete review visual specs, required essay solutions, optional choice solution links and complete rubric weights. Tests cover persistent deadlines, expiry, immutable submitted answers, scoring, localization invariants and the actual answer/submit/review UI.
