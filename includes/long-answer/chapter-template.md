---
title: "[Full question or chapter title]"
description: "“[Caller’s words]” [One sentence explaining the puzzle.]"
template: physiology.html
number: "[NN]"
updated: "[Day Month Year]"
headline: "[Short cover title]"
minutes: 0  # estimate after reading the finished chapter and its optional material
diagram: "[slug]"
alt: "[What is visible, including the direction of any change]"
caption: "[What the drawing represents]"
aliases: ["[distinctive study phrase]"]
guides: {"[Specific action]":"[bedside/path/#anchor]"}
study_sections:
  - {id: call, label: The call, short: Start, group: At the bedside}
  - {id: signal, label: "[What was observed?]", short: "[Sign]"}
  - {id: mechanism, label: "[Which link failed?]", short: "[Mechanism]", group: Physiology}
  - {id: measurement, label: "[What did the instrument measure?]", short: "[Technique]"}
  - {id: evidence, label: "[Where did the rule come from?]", short: "[Study]"}
  - {id: dispute, label: "[Which study disagreed?]", short: "[Dispute]"}
  - {id: limit, label: "[When does it fail?]", short: "[Limit]"}
  - {id: return, label: "[What changed?]", short: Recheck, group: At the bedside}
  - {id: callback, label: The callback, short: Callback}
  - {id: rounds, label: Questions on rounds, short: Rounds}
  - {id: glossary, label: Glossary, short: Glossary, group: Reference}
  - {id: sources, label: Annotated sources, short: Sources}
---
<!-- lint: nonclinical -->
<!-- Read guide.md. Plan 4,000–7,000 words, 8–12 visual figures excluding prose panels, 4–8 substantial
     optional investigations outside rounds and 15–30 distinct sources.
     Rename the sections for the actual science and update navigation above.
     Each figure block needs its own definition in the matching figure file.
     Leave the patient shortcut in place. Remove all drafting instructions. -->

<!-- Begin with the patient's task and setting. Keep labels out of the case until explained.
     Plan a prediction and a real counterexample. Link the bedside decision both ways.
     Use guide.md and complete the final editorial pass in review-template.md. -->

## “[One question in the caller’s words]” {#call}

**[Safe immediate response, who to call and urgency.]** [Dangerous exception. Name the protocol where necessary.] [@1]

[Time, one fictional patient and the single finding tempting us to make a mistake.]

[Open the on-call pathway](../REPLACE.md#specific-anchor) · [Jump to the callback](#callback)

<a class="continueCase firstCase" href="#signal">[Follow one change in this patient] →</a>

## [Which observation can I trust?] {#signal}

[Record the site, time, technique, units, baseline and confounder. Ask the reader to predict what happens. Make the comparison work in print.]

{{observation}}

[Interpret it for this patient. State what is still unknown.]

<a class="continueCase" href="#return">[See the recheck] →</a>

<details class="dig" markdown="1">
<summary>[How could I get the same result in a patient with a different problem?]</summary>

[Take apart the method. Give a worked observation, the confounder and the discriminating test. Link the relevant method or figure. Return to the opening observation.] [@2]

</details>

## [How does one step produce the next?] {#mechanism}

[Explain in ordinary language. Label a drawing, derive an equation or change one variable. Hold the rest fixed.] [@2]

{{anatomy}}

[Trace the signal from input to output. Stop at a specific synapse, compartment or force. Ask what the reader would see if only that step failed.]

{{model}}

[Work one example. Name the key assumption. Aim a dry observation at the shortcut if it helps.]

<details class="dig" markdown="1">
<summary>[What makes the mechanism work one level down?]</summary>

[Derive the relationship or reconstruct the perturbation. Explain every term and unit. Show which part of the model fails when you relax the assumption.] [@3,4]

</details>

## [What did the instrument actually record?] {#measurement}

[Rebuild an original experiment. Give the preparation, intervention, scale, comparator, time course and instrument. Ask for a prediction before revealing the actual result.] [@5]

{{apparatus}}

[Read the axes. Identify the inference the recording cannot support. Apply that limitation to our patient.]

## [Which observation became a rule?] {#evidence}

[Historical source, what was actually measured, later inference. Give an instruction for reading the data.] [@3]

{{study}}

[What does that change in this case? Keep all safety-critical information visible.]

<details class="dig evidence" markdown="1">
<summary>[What did the control or second measurement reveal?]</summary>

[Identify the preparation and the comparison. Point to the exact panel or paragraph in the original study](https://REPLACE). [@3]

<div class="paired"><div><b>[Observation A]</b>[Method and result]</div><div><b>[Observation B]</b>[Control and result]</div></div>

[One physiological layer deeper. State the inference, its boundary and a consequence for the patient.] [@2,3]

</details>

## [Why did a second group get a different answer?] {#dispute}

[Trace the easy teaching back to its origin. Place the strongest objection alongside it. Name a difference that could actually change the result.] [@6,7]

{{comparison}}

[Give the resident your judgment. Revisit the patient and say what you would still need to know.]

<details class="dig" markdown="1">
<summary>[Where did the rule pick up an extra assumption?]</summary>

[Compare the first report with the paper or guideline that made it familiar. Trace a denominator, subgroup or surrogate. Show how the same evidence could mislead this team.] [@6,7,8]

</details>

## [Which patient breaks the rule?] {#limit}

[Strongest counterexample. Say what must be checked next and what remains urgent.] [@1]

{{failure}}

[Change one fact. Work out the predicted answer and the observed answer. Show the next decision in this patient with all optional material closed.]

<details class="dig" markdown="1">
<summary>[Can a rival mechanism explain both findings?]</summary>

[Follow it far enough to find the testable difference. Give the best contrary data and their limitations. Explain which finding would change your mind.] [@9,10]

</details>

## [What happened on repeat examination?] {#return}

[New observation, who acted, interval, consequence, uncertainty.]

{{recheck}}

<a class="continueCase" href="#callback">[Return the call] →</a>

## [The caller’s question, answered] {#callback}

> “[Spoken reply. Give the action, why it matters and when I want to hear back.]”

**Handoff.** [Current state, owner, next timed check, deterioration trigger.] [@1]

[Return to the call](#call) · [Bedside guide](../REPLACE.md#specific-anchor)

## [Change one fact] {#rounds}

<details markdown="1">
<summary>[Counterfactual that changes management]</summary>

[Answer and clinical implication.] [@1]

</details>

<details markdown="1">
<summary>[Teach-back using the diagram or arithmetic]</summary>

[Answer, with limit.] [@2]

</details>

## Glossary {#glossary}

**[Term].** [How the term is used in this case.]

## Annotated sources {#sources}

<!-- Cover the caption and identify the finding. Record the exact source panel,
     image rights, measured versus simulated values, scale and missing intervals.
     Count prose comparisons separately. For an example see the distinction between
     illustrated recordings and aside.comparison in the pressure chapter.
     Before closing the case, ask what a second call after apparent success would change. -->
{{refs}}
