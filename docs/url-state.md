# Shared navigation state

The shared navigation helpers live in `packages/core/src/navigation/url-state.ts`.
Course UI imports them from `@tutor/core`; catalog and admin import from
`@tutor/core/catalog` to avoid loading the lesson and simulation engines.

Use `useUrlState` for a select, tab, or toggle that changes which content the
user is viewing. Keep Radix and Motion components controlled, so Back, Forward,
reload, and a copied link all restore the same view.

```tsx
const [group, setGroup] = useUrlState('group', ['chapter', 'exam'], 'chapter');

<Tabs value={group} onValueChange={setGroup}>
  {/* Existing animated TabsList and TabsContent. */}
</Tabs>
```

The allowed values must use stable IDs, with the fallback among them. Unknown,
removed, empty, or repeated values fall back safely. Normalization replaces the
current history entry. Selecting an already active value does nothing. A user
changing a view creates one history entry; neither operation scrolls the page.
The helper retains unrelated parameters, anchors, and `history.state`.

For related selections that must update together, use `useUrlSearch` and a pure
parser, then write one patch through `updateUrlSearchParams`. `null` removes a
key; `undefined` leaves it alone. Pass `{ history: 'replace' }` for normalization
or frequent location updates such as the current mock question. Pass
`{ clearHash: true }` only when moving to another lesson or page. Do not call
`history.pushState` or `replaceState` directly in application components, because
that would skip the shared subscription.

## Parameters

| Page | Parameters | Behavior |
| --- | --- | --- |
| Catalog | `course`, `program`, `semester`, `content` | Stable course/program codes, semesters, and content types. `?course=MS3103` opens Heat Transfer packages. |
| Course | `item` | Lesson slug; older lesson IDs still resolve and normalize to the slug. |
| Course sidebar | `group`, `category`, `year` | Chapter/exam grouping, lesson kind or saved-items view, and an available exam year. |
| Mock exams | `mock`, `mode`, `question` | Pack ID (`all` for the pack list), `exam` or `study`, and a valid question ID. |
| Mock solution | `item` with `mock`, `mode`, `question` | Keeps the parent pack and current question while reading its worked solution. The return button preserves that context. |
| Shared UI | `lang` | `id`, `en`, or `system`; explicit valid URL choice wins over saved browser preferences. |
| Reference tables | `table` | Opens a course table by its stable ID. Removing it closes the shared sheet. The eligible list narrows to neutral exam tables during an unfinished mock or locked solution. |
| Component showcase | `view=components`, `showcaseTopic`, `showcaseDifficulty`, `showcaseView`, `showcaseTab` | Shareable select, toggle, and tab examples. |
| Admin model list | `provider`, `input` | Listing filters only; they do not alter the saved model settings. |

`item` takes precedence over `mock` only when it resolves to an existing lesson.
A mock solution keeps context only for an exam that actually contains that
solution. An ordinary lesson discards attached mock context. URLs carry no
completion grant: exam review still checks the saved completed attempt, while
explicit study mode grants only the matching solution in that exam.

Table URLs contain no cell selection or answer data. Highlights come from the
current lesson or reviewed question, and disappear during an unfinished exam.
An invalid, repeated, removed, or ineligible table ID closes the panel and is
removed with `replace`. Table changes, opening, and closing use `push`, preserve
the lesson/mock context, and restore through Back/Forward and reload. Small
inline table disclosures remain local reading state.

## Catalog preferences

A link with any catalog filter defines the whole filter selection. Unspecified
filters use `all`, and a saved search does not narrow the linked result. This
ensures a shared `?course=MS3103` link works even if the receiving browser last
selected another program. On a visit without filter parameters, the catalog
restores available saved choices and adds their canonical URL with replacement.
Reset writes `course=all`, so the reset is also explicit in a shared link.

Program and semester must still occur in one curriculum placement. Parent
changes clear incompatible children. Stale, invalid, and repeated values do
not restore hidden filters from local storage. The catalog saves valid choices
for the next visit; unavailable storage does not block the controls.

## State that stays local

Never place student answers, essay drafts, quiz choices, scores, completion,
bookmarks, chat, credentials, or unsaved admin settings in the URL. Free-text
search fields, reading preferences, disclosure state, slider values, and camera
controls also retain their existing local behavior. A saved-items *filter*
may be linked, but it does not expose or carry the saved item IDs.

The base `Select`, `Tabs`, and other UI primitives stay general purpose. They
do not serialize their values automatically. Bind only navigation controls to
the shared hook, and give each control a documented, non-conflicting key.

## Checks

`url-state.test.tsx` covers multiple mounted controls, actual Back/Forward,
fresh mounts, malformed/repeated/stale values, retained history state and
unrelated parameters, no-op history writes, and no scrolling. Route tests cover
mock/solution context, stable IDs, and removed lessons or exams. Catalog tests
cover URL precedence, reset links, and dependent filters. Language tests check
history, explicit URL precedence, and denied storage.

For browser review, select a catalog course and change sidebar group/category/
year, then reload and use Back/Forward. Open a mock in both modes, select a
question, open its solution and return. Copy each URL into a fresh tab. Check
that normal/reduced motion works and filters keep the current scroll position.
