# The Long Answer · [chapter title]

Copy this worksheet into the local review folder as `20-findings.md`. Use the existing `40-ledger.md` and `50-changelog.md` for shareable findings. Replace brackets with observations. Mark something untested if it was not checked.

**Draft** [version and date] · **Sources checked through** [date and scope] · **Clinician review** [pending, or documented reviewer and scope]

## Compare with Chapter 1 before starting the next chapter

| Rendered measures | Original | Revision | What did the extra material explain? |
|---|---:|---:|---|
| Teaching words excluding bibliography and interface | | | |
| Distinct cited works | | | |
| Visual figures with captions and attribution | | | |
| Prose comparisons, outside the figure count | | | |
| Sourced investigations outside rounds | | | |

- Which unanswered question changed the direction of your investigation? Trace the first publication and its strongest challenge.
- Which two figures do the most work? Predict each result before revealing the graphic. Verify the print fallback and explain why a reader needs both.
- What belongs in another chapter? Cut repeated background. Read this chapter beside bed 6 and its two nearest predecessors. Flag unexplained drops in depth even if every minimum passes.
- Count the visible prose comparisons on a phone, desktop and print preview against the source. Check that zoom controls clear image labels, orientation is explicit when views change and paired diagrams stay together in print.
- Follow the patient shortcut without opening any disclosure. Point to the time, next decision and exception. Read the full chapter separately and flag where the case disappears.
- Record before and after counts, a substantive remaining uncertainty, and the source or review that would resolve it. Keep clinician status separate.

## The case in six lines

1. The call in the caller’s words — [one question]
2. My first sentence back — [action, urgency, necessary exception, bedside protocol link]
3. What could fool me — [plausible error and consequence]
4. What I need to explain — [mechanism and the one claim worth tracing]
5. My callback — [what I know, what I cannot infer, what I will recheck and when to escalate]
6. If one fact changed — [what would change my answer and why]

## Decision and source limits

| Before writing | After rendering |
|---|---|
| One inference the finding permits and one it cannot support | Point to the two sentences that teach the difference |
| Most dangerous alternative and action that cannot wait | Find both on the short patient route with every disclosure closed |
| Original observed result, population, units and measurement | Recompute with a second method and compare with diagram and print |
| Notice read, corrected abstract only, external review or unavailable | Document the affected claim, independent support, omission or explicit hold |
| Fictional recheck and escalation owner | Change one fact and give the revised callback |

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

## Five questions before sign-off

| Test | What I actually found, with a link or section | Revision or unresolved issue |
|---|---|---|
| Original experiment | What was changed, in whom, with which instrument? Which panel or result should I inspect? What is measured versus illustrated? | |
| Deeper mechanism | What two observations test the next physiological step? Does the main call still work with the explanation closed? | |
| Dogma | Earliest documented observation, later teaching and the unwarranted inference | |
| Failure case | Which changed fact breaks the rule? What changes in this patient’s care? | |
| Author’s judgment | Which line states a justified opinion and returns to the patient? Read it aloud. | |

## Reference identity and corrections

Reconcile the final bibliography after all additions. List counts for unique records, non-indexed items and missing records. Check publication types and related notices separately. Record exclusions, replacement evidence and the result of the repeat check.

| Note and exact title | DOI, PMID or edition and chapter ID | Correction or retraction check and date | Affected text, table or decision across chapters | Fixed or still open |
|---|---|---|---|---|
| | | | | |

Check the primary endpoint, absolute denominator, direction of effect, confidence interval and any adjusted analysis. Recheck the latest recommendation, relevant subgroup, treatment window and drug route against the issuing body. Preserve unknowns. Confirm that the PDF links to the same evidence as the reader.

## Check the evidence

Log search terms, sources consulted, date, contrary findings, corrections and access limits. Give each material claim its own row. Record a primary source and current guidance separately when they answer different questions.

| Section and exact claim | Evidence type, version and link | Page, figure, table or paragraph | Population, method, limits and exception | Disposition and date |
|---|---|---|---|---|
| | | | | |

## Challenge every figure

Record one observation a reader can make with the caption hidden. Confirm the cited original panel, orientation, axes, rights, normal comparator, and which portions were drawn or simulated. Check missing data, control states and print output. Trace the action in each scene. Can you see a hand grip the rail or bear weight on the chair? Check the patient’s left and right, points of support, gaze and movement across frames. Try every control and match the highlighted finding to the answer. Distinguish a single patient’s course from comparisons between groups. Count text-only panels separately. Describe one changed finding after the initial intervention and what the resident should report on the second call.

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

## Dogma, images and unresolved evidence

- Write the familiar claim in one sentence. Which original experiment supports it, what is the strongest counterexample, and which action changes for the patient?
- For each borrowed figure record the paper, figure number, license, credit, separate rights and any changes. Verify laterality, physical contact, scale, denominator and elapsed time in each view.
- Find the chapter by symptom in the atlas. Open its image and interactive views on a narrow screen. Record the actual destination and verify print states.
- Carry every unresolved item into the next edition’s review ledger. Include the affected statement, stable source link, what was actually read, what remains uncertain, any independent support and what would close it. Treat a notice listing, an abstract and the text of a correction as different evidence. Record medical approval separately.

## Handoff

**Changed** [what, why and where] · **Open** [unresolved items and clinical implications] · **Recheck when** [specific trigger] · **Preview** [local link] · **Publication** [local draft unless separately authorized]

### Running the structural checks

From the current source checkout, use the project environment and a new, separate build directory. Substitute the chapter slug and an unused preview path. The last command can also take a self-contained HTML preview. It uses Beautiful Soup 4 from the current project requirements and reads local files only.

```sh
python3 -m mkdocs build --strict -d ../NEW-PREVIEW
python3 tools/lint_page.py --all --strict --no-baseline
python3 tools/check_chapter.py --depth ../NEW-PREVIEW/the-long-answer/CHAPTER-SLUG/index.html
```

The bedside linter skips the study body. The chapter checker checks the reader structure, patient links, figure labels and citation wiring. It cannot evaluate medical truth, readability or the correctness of a clinical action. Inspect the rendered pages yourself.

## Final editorial pass

| Check | Evidence to record |
|---|---|
| Voice and setting | What task changes for this patient? Which sentence became easier to explain? |
| Internist teach-back | In plain English, which link in the chain changes the action? Who actually tested it? |
| Dogma | First observation, strongest challenge and what remains unproven |
| Illustration | Prediction, static alternative, source and reuse terms, clinical limitation |
| High-impact claims | Guidance or full-text locator, correction check, abstract-only limits and owner |
| Round trip | Search phrase → clinical decision → explanation → practical guide. Verify both widths. |
| One-screen answer | Observation, reason, next step and one exception with disclosures shut |
