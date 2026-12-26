# The Long Answer · [chapter title]

Copy this worksheet into the local review folder as `20-findings.md`. Use the existing `40-ledger.md` and `50-changelog.md` for shareable findings. Replace brackets with observations. Mark something untested if it was not checked.

**Draft** [version and date] · **Sources checked through** [date and scope] · **Clinician review** [pending, or documented reviewer and scope]

## The case in six lines

1. The call in the caller’s words — [one question]
2. My first sentence back — [action, urgency, necessary exception, bedside protocol link]
3. What could fool me — [plausible error and consequence]
4. What I need to explain — [mechanism and the one claim worth tracing]
5. My callback — [what I know, what I cannot infer, what I will recheck and when to escalate]
6. If one fact changed — [what would change my answer and why]

## Build the story before the prose

| Moment | Observation and units | What changed or stayed fixed | What would I do next? |
|---|---|---|---|
| First call | | | |
| New finding or intervention | | | |
| Reassessment and handoff | | | |

## Place the teaching

Repeat this row for each major question. Reorder or cut a section if the case never needs it.

| Patient question | Define before use | Explain or show here | What changes back at the bedside? | Optional depth |
|---|---|---|---|---|
| | | | | |

## Check the evidence

Log search terms, sources consulted, date, contrary findings, corrections and access limits. Give each material claim its own row. Record a primary source and current guidance separately when they answer different questions.

| Section and exact claim | Evidence type, version and link | Page, figure, table or paragraph | Population, method, limits and exception | Disposition and date |
|---|---|---|---|---|
| | | | | |

## Challenge every figure

| Figure and intended lesson | Source or model, permission and units | Input changed and controls held fixed | Independent expected values vs observed | Label, placement or accessibility fix |
|---|---|---|---|---|
| | | | | |

## Review the rendered page

| Pass | Record what happened |
|---|---|
| Phone, patient links only | [first action, dangerous exception, next check, callback, first point of confusion] |
| Full read, including disclosures | [first undefined term, misplaced explanation, unnecessary detour, what to move or remove] |
| Evidence challenge | [strongest objection, exact source rechecked, affected text and any remaining limits] |
| Numbers and images | [calculation, legibility, anatomy, controls, alternatives to interaction] |
| Cross-page review | [bedside target, protocol version, related chapter, urgent search result and study search result] |
| Final test after fixes | [preview build, page checker, mobile and desktop widths, touch, keyboard, dark mode, dialogs, anchors and reread] |
| Human review | [who read it, what they could teach back, or explicitly pending] |

## Handoff

**Changed** [what, why and where] · **Open** [unresolved items and clinical implications] · **Recheck when** [specific trigger] · **Preview** [local link] · **Publication** [local draft unless separately authorized]

### Running the structural checks

From the current source checkout, use the project environment and a new, separate build directory. Substitute the chapter slug and an unused preview path. The last command can also take a self-contained HTML preview. It uses Beautiful Soup 4 from the current project requirements and reads local files only.

```sh
python3 -m mkdocs build --strict -d ../NEW-PREVIEW
python3 tools/lint_page.py --all --strict --no-baseline
python3 tools/check_chapter.py ../NEW-PREVIEW/the-long-answer/CHAPTER-SLUG/index.html
```

The bedside linter skips the study body. The chapter checker checks the reader structure, patient links, figure labels and citation wiring. It cannot evaluate medical truth, readability or the correctness of a clinical action. Inspect the rendered pages yourself.
