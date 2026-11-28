# Shared mock exams

All course apps can add `mockExams` to `CourseConfig`. The shared app provides the pack list, timed attempts, question navigation, flags, local answer storage, objective scoring and essay review. Keep this UI in `packages/core`; course apps only supply content.

## Routes and navigation

- `?mock=all` opens the pack list.
- `?mock=<exam-id>` opens one pack and resumes its saved attempt.
- The sidebar adds **Belajar / Mock-up** (Study / Mock exams) when at least one pack exists.
- `term: 'UP-4', aliases: ['UAS']` labels one exam stage as **UP-4 / UAS**. Do not duplicate the same stage as a separate UAS pack.
- Worked solutions for essays and linked choice questions use the existing problem view. Opening one from a completed attempt adds a link back to its results. They stay out of lesson lists, search and previous/next navigation. Direct links remain locked until the related attempt finishes.

## Content contract

Import `MockExam`, `MockChoiceQuestion`, `MockEssayQuestion` and `MockExamTranslation` from `@tutor/core`.

A pack has `id`, `title`, `term`, `durationMinutes`, `description`, `instructions` and `questions`. Optional fields are `aliases`, `revision`, `sources` and `formulaSheet`.

A choice question uses the `PracticeQuestion` fields, adds `kind: 'choice'` and positive `points`, and may add `title`, `topic`, `difficulty` and `sources`. Each option must have a unique ID. The answer key must refer to one of those IDs. An optional `solutionId` links a full `ProblemItem` in the same course; its button appears only in the completed review. Keep the short `explanation` as well. Choice questions without this link retain their existing review behavior.

An essay uses `kind: 'essay'`, `id`, `title`, `prompt`, `points`, `rubric` and `solutionId`. The rubric needs positive weights totalling 100%, and each criterion needs a stable ID, label and full-credit guidance. `solutionId` must point to a `ProblemItem` in the same course. That solution follows the course’s analysis format and includes the model, diagram, assumptions, steps and formula references. Generated mock solutions do not use historical `exam` metadata.

`formulaSheet` is Markdown with KaTeX. It holds only formulas and allowed reference data. Students can open it before, during and after the attempt. Put worked answers in explanations or linked solutions instead.

Use `sources` for specific files/pages or source sections that support the pack and its questions. Clearly distinguish adapted mock questions from historical exam questions.

## Attempts

Answers, flags and the current question persist in this browser under a key containing the course slug and pack ID. An absolute deadline keeps the timer running across reloads and closed tabs. Reopening an expired attempt opens its review. The UI freezes answers on submit or expiry; a confirmation precedes early submission. A new attempt replaces the previous result after confirmation.

Starting a retake in another tab locks an already open worked solution again. Storage changes, returning focus and visibility changes refresh access. A completed attempt can still open its solution within the current session if browser storage fails; that temporary access does not override a newer saved retake or a changed exam revision.

An attempt signature includes the revision, duration, question IDs, point weights, choice keys/options and worked-solution IDs. Choice packs without `solutionId` keep their original signature, so adding support for linked solutions does not reset older attempts. Adding or changing an actual link changes that pack’s signature. Change `revision` when a wording or source correction should invalidate existing attempts. Switching display language preserves the same attempt because IDs and grading data stay unchanged.

This is a local practice tool. It does not claim to enforce a supervised exam or provide server-side records. If browser storage fails, the UI explains that the student must keep the page open.

## Review and AI

Choice scores use each question’s points. Essay scores are not generated; students compare their written work with the rubric and worked solution. Active attempt controls are student-only. The mock view does not mount the selection AI popover or lesson search, and it does not show hints, answer feedback or solutions before completion.

## Translation and validation

Use `translations.en.mockExams[exam.id]` for English text. Arrays of questions, options and rubric criteria match by stable ID. Translate all visible fields, including instructions, source labels/notes, formula sheet and question explanations. Include the same term and aliases when they need no language change. Translation overlays cannot change IDs, answer keys, points, rubric weights, solution links or timing.

The locale resolver reports complete, missing and partial mock packs separately. The catalogue counts mock packs and includes their translation completeness when deciding whether a course is fully translated.

`pnpm validate` checks real bundled course exports for distinct IDs, positive duration/points, valid choice keys, required essay solutions, optional choice solution links and complete rubric weights. Tests cover persistent deadlines, expiry, immutable submitted answers, scoring, localization invariants and the actual answer/submit/review UI.
