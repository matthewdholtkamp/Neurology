# The Long Answer
## How to build a chapter a resident can use

**Write the callback first.** If the resident can explain what to do, why, what could change the answer and what remains unknown, the chapter has done its job. Use the [worksheet](review-template.md) as a working document. Keep the published chapter in the existing reader.

### Use the bed 6 chapter as the editorial benchmark

Write one chapter at a time. The [worked example](../../docs/the-long-answer/cerebral-autoregulation.md) follows an apparent pressure change through the hardware, the physics and the original observations. It asks which conclusion survives each challenge. Choose a sequence that fits this chapter’s actual problem. The resident needs a short route to the callback and a student needs enough material to reconstruct the argument.

| Measure in the rendered reader | Usual range | Editorial test |
|---|---:|---|
| Teaching words | 4,000–7,000 | Cut repetition. Spend the space on the next physiological step or unresolved question. |
| Distinct annotated sources | 15–30 | Trace the first report, the contrary result and the applicable guidance. Cite each where it earns its place. |
| Figures in the body | 8–12 | Include an original result, a mechanism the reader can manipulate, a labeled measurement and a counterexample. A paragraph in a box earns no credit in editorial review. |
| Optional investigations outside rounds | 4–8 | Each answers its own question with evidence, an argument and a consequence for the same patient. Keep urgent exceptions visible. |

The upper ends are guides. Chapter 1 exceeds several. A lower count should expose a gap before the next draft. Never inflate a count with repeated explanations, unused papers, artificial subdivisions or decorative art. Read the main path with disclosures shut and the whole chapter with them open. Compare the last two revised chapters with the benchmark, then record your judgment and the remaining limits in the ledger. An unanswered research question is a legitimate finding.

Use the chapter checker with `--depth` on the rendered file. The build checks every rendered chapter. Run the source and reader checks below separately. Meeting the counts says nothing about the quality of a clinical inference.

### Before the first paragraph

Copy [the chapter starter](chapter-template.md) into `docs/the-long-answer/SLUG.md`. Replace every prompt. Match the section IDs in the front matter, the headings and the patient links. Adapt titles and order to the reasoning. Use the [review worksheet](review-template.md) alongside it. Preserve one continuous chapter with a short route through the same patient.

For each chapter prepare its diagram in `docs/assets/physiology`, labeled figures in `tools/study/SLUG-figures.html` and a tab-separated source list in `tools/study/SLUG.tsv`. Include a case observation, a mechanism the reader can change, an original result and a reassessment. State which values are fictional. Label the instrument and denominator on published results. Show the default, changed state and interpretation without requiring a pointer. Add the chapter to its part in the library and the navigation. Check bedside search terms still lead to urgent care.

For each new study chapter, add the Markdown path to the Long Answer list in `mkdocs.yml` and the matching shelf in `docs/the-long-answer/index.md` in the same order. The library takes its art and caption from the chapter metadata. Verify that the title, thumbnail and section links on the rendered shelf all open the same chapter. Use the image's true license and distinguish historical illustrations from patient observations.

Make an evidence decision before the first draft. If a correction is inaccessible, record exactly what remains unknown, independently support any decision that survives and remove any unsupported detail. Track a corrected abstract, an outside review and a directly read notice separately. Keep the unresolved limitation in the reader when it could change interpretation. Keep review artifacts and publication approval separate.

### Make the reasoning recognizable and the story specific

- **Choose a setting that changes the question.** A family member, therapist, resident or nurse notices something different in clinic, in the recovery room or at home. Give the patient a concrete task to recover. A chapter number is never a room assignment.
- **Pass the internist test.** Describe what the patient does, explain one causal step in ordinary language, then name it. Ask a reader to teach it back without the glossary. If the explanation needs an unstated intermediate step, write that step before adding terminology.
- **Investigate one real disagreement.** Find the earliest relevant observation, the strongest competing explanation or negative study, and the detail that decides how far you can apply either. Use an actual trial only when one addresses this question. Label animal, model and human evidence.
- **Show a prediction.** Use a worked relationship with units when appropriate. Choose a continuous control for a continuum, paired exams for a classification, or an observed trace for timing. Ask which result would change the call. Include a legible static state. Seek authentic, permission-cleared images when they add evidence. Record provenance, license, credits and modifications. Never present a schematic as patient data.
- **Teach from the image.** Tell the reader where to look and what to conclude. Aim for two short sentences. Keep a clinically important exception beside the result. Remove generic repeated caveats.
- **Audit the evidence by consequence.** Obtain full text for new treatment decisions and numeric study plots, identify the relevant table, supplement, corrections and exclusions, or narrow or omit the claim. Distinguish a verified label or guideline from a trial, an abstract and an untested interpretation. Record open items by claim. A citation count cannot establish validity.
- **Return the call in one screen.** Give the observation, the mechanism and the action, then change one detail on rounds. Vary the central investigation and preserve familiar navigation. Add a short question at the related bedside decision with a link into this chapter, plus a return link to the practical pathway. Test symptom wording and ambiguity on both screens.

### 1. Start with a decision

Choose one fictional patient, one question a nurse or resident might actually ask and one tempting mistake. Give the safe first response before the history lesson. Link to the matching section of the on-call guide. Keep the full protocol there. Repeat a safety condition in the chapter if omitting it would make the answer unsafe.

Write the case timeline before drafting. For each event list what changed, what was held constant, what the team observed and what they inferred. Check the opening, interactive defaults, callback and handoff against that timeline.

**The test from bed 6.** A reading changed when the arterial transducer moved. Later, pressure changed after treatment. Only one event changed the measurement setup. A reader who merges the two events has learned the wrong lesson.

### 2. Investigate the part everybody quotes

1. Record the decision, population and search date. Start with current guidance from the issuing body, its scope, updates and any corrections. Look for newer evidence that could materially change the answer.
2. Follow the key claim backward. Find the original experiment, figure or trial. Read methods, denominators, comparator, timing, instrument, units and reference level. Check the protocol or supplement for the patient who could not enter the study.
3. Look for the best evidence against the easy explanation. Identify whether the disagreement comes from populations, definitions, measurements, follow-up or a genuine conflict. State the consequence for this patient.
4. Record the exact page, table, figure or section supporting every decision-changing claim and important number. Distinguish recommendations, observed findings, models, local orders and interpretation. Record if access stopped at an abstract. Narrow or remove unsupported claims. Flag unresolved safety questions for clinician review.

A citation belongs beside the sentence it supports. A historical study can explain where a number came from. Check current guidance separately before turning it into an instruction.

#### Five tests for a Long Answer

Apply these to **one load-bearing idea** before expanding the chapter. Record the answers and links in the evidence ledger. A resident should be able to follow the call with every optional section closed.

1. **Show the experiment.** Tell me who or what was studied, what the investigators changed, what the instrument could measure and what happened. Put a prediction next to the illustration. Point the reader to a specific panel or result and say where to look. Link to original work. Reproduce it only with documented rights and attribution. Label independent reconstructions and invented numbers. A published group mean, a cartoon and a bedside reading must be distinguishable even in print.
2. **Go one level deeper.** Follow the mechanism one more step to a channel, a compartment, an equation with units or a measurement assumption. Pair two observations that test it. Explain the control or the denominator. Use one optional disclosure at the point of curiosity. Keep the explanation needed for safe action visible.
3. **Trace the dogma.** Find the first observation you can document and the paper that made it familiar. Distinguish first use of a name from later popularization. Write down the precise leap from the measured endpoint to the rule people repeat. Resist inventing a historical first or a convenient opponent.
4. **Break the model.** Change one fact or find a counterexample in the original data. Say what the model would predict, where it fails and how that changes the call. Name the subgroup, alternative mechanism or measurement that could reverse the inference.
5. **Let the author take a position.** Give a short, defensible interpretation in plain American English. Aim the dry aside at our assumptions, the equipment or the literature. Protect the patient and caller. Read the line aloud. Cut it if the joke delays treatment or substitutes for evidence. Return to the same patient.

For example, the two voltage traces in a schematic may start together. Ask which **contact** changed first if that is the comparison the figure actually shows. The reader should be able to answer every prompt from the material on screen.

#### Source and correction check for every edition

- Keep the exact indexed title, authors, publication year, DOI or PMID and stable link with each numbered source. A shortened reader label needs a matching full citation in the review record. Use the same identity wherever a paper recurs. For books record edition and chapter ID. For web criteria record the issuing body, section and access date.
- Inspect corrections, expressions of concern, retractions and current guideline text before transcribing a result. For each notice note what changed, each affected chapter and whether the decision changes. Record unread notices as open. Never infer that an unread correction was cosmetic.
- Run a final identity check on the **actual source list** after any additions. With Europe PMC core records, inspect both publication types and linked related-record types. “Retraction in” can appear where you expected an erratum. Exclude retracted support, document the rejected source in the ledger and check its replacement independently. The offline helper `python3 tools/check_study_records.py RECORDS.json tools/study/SLUG.tsv` checks PMIDs against a saved Europe PMC core search response or a mapping of PMIDs to records. It flags missing coverage and retractions. Review every notice and separately check sources without a PMID. Keep downloaded records outside the repository.
- Compare the claim with the study design, species, modality, timing and endpoint. Separate prespecified and post hoc analyses, binary odds and ordinal shifts, and episodes and patients. Show the direction of harm and uncertainty. Verify thresholds in the correct treatment branch. For drugs check route, dose, units, timing and exceptions against an applicable current source.
- Rebuild both reader and PDF from the same text. Follow the citation from the paragraph to the source, check the numbered notes and live external link targets in the PDF, then rerun the patient path. Preserve earlier reviews with their dates. Document the scope of any outstanding human review.

### 3. Put each explanation where someone needs it

| Reader’s next question | Where the answer belongs |
|---|---|
| What do I do right now? | In the opening screen and the callback, with the urgent exception in plain sight. |
| What exactly did we measure? | Before the first interpretation. Define the term, site, timing, units and reference. |
| Why could this happen? | Beside the relevant anatomy, tracing or equation. Explain it in words first. |
| Where did that rule come from? | When the rule first changes a decision. Show what the original paper tested and what gets lost in retelling. |
| What should I see in this figure? | Give a prediction or viewing instruction above it. Put labels on it. Interpret the result immediately below it and return to the patient. |
| What could make this wrong? | Next to the affected conclusion. Keep dangerous exceptions out of collapsed details. |
| Can I go deeper? | Put derivations, secondary studies and extended methods behind a descriptive disclosure. Include a glossary and annotated sources. |

Use question headings. Finish each major detour with a sentence about the original patient. After a change in the case, give the next decision and a link forward. Clearly identify other patients, animal preparations and hypothetical examples. End with the spoken callback, a brief handoff, one changed assumption and a few questions for rounds.

Use dry American humor after the useful point. Aim it at a teaching habit, a study design or the machinery of medicine. Leave patients, urgent instructions and uncertainty alone. If a joke requires explanation, it has already had a generous trial.

### 4. Make the figure do clinical work

Count 8–12 substantive illustrations. Keep text comparisons separate in an \`aside.comparison\` with a \`.panelSource\`. Two paragraphs, a switch between two paragraphs, a table of recommendations or an equation alone cannot meet the illustration minimum. The build recognizes images, plotted values and named drawing surfaces. An editor must still check the content.

- Start with the finding that would be hard to recognize from prose. Show the source recording or a licensed figure where possible. If drawing it yourself, distinguish original measurements, reconstructions and simulated signals in the caption. Give the figure or panel locator with the source.
- At the original experiment, ask what the reader would point to before revealing the interpretation. Use consistent axes, orientation and units across conditions. Mark missing samples explicitly. A plausible curve through unmeasured time is still invented.
- At the hardest decision, give the nearest competing explanation the same observations. Change one condition, then return to the patient after the apparent success. What could still go wrong? Link directly to the next bedside question.
- Prefer a joke that exposes a questionable assumption. Cut any sentence that simply announces how peculiar the patient is.
- Review each control with keyboard, touch, reduced motion and print. Require a text equivalent. A slider, image enlargement or two nearly identical drawings never earns a second figure.

Use a real image with credit, rights and accessible description when anatomy matters. Distinguish the teaching image from the fictional patient. Identify measured, redrawn and simulated data. Include axes, scale, units, assumptions and a way to read the result without manipulating a control.

For a law, name the variables, show a small worked example, say what stays fixed and identify where the model breaks down. Recompute independently. For a control, move the thing the clinician actually changes. In bed 6 the MAP transducer moves and the ICP reference stays put. Test the starting point, a midpoint, both limits and reset. Check the wording and arrows as carefully as the arithmetic.

#### Check the scene, then find it in the atlas

Look first for an actual recording, examination, image or plot when the reader must learn to recognize a finding. Check the figure legend, orientation, time points, license and any separate credit inside the article. A public abstract does not grant image rights. Credit the actual figure and link the license next to the image. If the original cannot be reused, link the report and build an independent teaching example with the assumptions visible.

Write one sentence describing what the patient does in each frame. Cover the caption and check the image against that sentence. If a hand is supporting weight, find its contact point. If attention shifts, identify what moved and what stayed fixed. If two images share colors, check the scales before comparing them. Test every alternate state on a phone and in print.

The build collects the rendered figures at `the-long-answer/atlas.html`. Supply a unique figure anchor and a question a resident would recognize. Search for the clinical term and one likely abbreviation, then open the result and check where it lands. Add a search synonym in `render_atlas` only when the chapter title and current figure text cannot supply it.

### 5. Read the finished chapter three ways

- **Resident on call.** Read only the opening, patient links, figures and callback on a phone. Can you state the first action, the dangerous exception and what to recheck? Note where the answer first becomes clear.
- **Skeptical attending.** Reopen the decisive sources. Try to disprove the most confident sentence. Trace each consequential number back to the source, then trace the source forward through the body, captions, controls, handoff and linked bedside guide. Resolve differences.
- **First-time learner.** Read the full rendered chapter continuously, including captions and optional sections. At each heading, ask why this comes next. Move definitions ahead of first use. Read the callback aloud. Explain the case without looking, then change one variable and explain what should change.

After edits, rerun the checks and reread both routes. Record a concrete finding or evidence for each pass. Distinguish an author walkthrough from feedback by an actual resident or clinician. Keep the review status visible.

### 6. Leave a trail for the next revision

Use the project’s [review folder convention](../../review/README.md). Keep working notes in the local review folder. Use an original, shareable claim ledger and changelog for the durable record. Keep copied source material and private notes out of the repository. Send the owner a local preview, the material corrections and unresolved questions. Publication is a separate decision.

Reopen the relevant sources when a guideline, safety notice, trial, figure or linked protocol changes, or when readers flag an ambiguity. Recheck every occurrence affected, including search shortcuts and the teach-back answer. Record the date and scope of that check. Never advance the clinical review date on the strength of a technical test.

### Counting and reporting

The reader check counts expanded article text, headings, captions, rounds and glossary. It excludes the bibliography, scripts, controls, navigation labels and citation buttons. A counted investigation has its own question, at least 60 words beyond the summary and a source. Tables without interpretation, answers on rounds and nested disclosures cannot substitute for the four investigations. Inspect figures for substance and compare source identifiers for duplicate works even when their URLs differ. During this revision, remove the matching key from `tools/study-backlog.json` when a chapter passes. Build checks use the source files as well as the rendered output, so changing the reader’s HTML cannot hide an older manuscript’s status.
