---
title: "[Full question or chapter title]"
description: "“[Caller’s words]” [One sentence explaining the puzzle.]"
template: physiology.html
number: "[NN]"
updated: "[Day Month Year]"
headline: "[Short cover title]"
minutes: 0
diagram: "[slug]"
alt: "[What is visible, including the direction of any change]"
caption: "[What the drawing represents]"
aliases: ["[distinctive study phrase]"]
guides: {"[Specific action]":"[bedside/path/#anchor]"}
study_sections:
  - {id: call, label: The call, short: Start, group: At the bedside}
  - {id: signal, label: "[What was observed?]", short: "[Sign]"}
  - {id: mechanism, label: "[Which link failed?]", short: "[Mechanism]", group: Physiology}
  - {id: evidence, label: "[Where did the rule come from?]", short: "[Study]"}
  - {id: limit, label: "[When does it fail?]", short: "[Limit]"}
  - {id: return, label: "[What changed?]", short: Recheck, group: At the bedside}
  - {id: callback, label: The callback, short: Callback}
  - {id: rounds, label: Questions on rounds, short: Rounds}
  - {id: glossary, label: Glossary, short: Glossary, group: Reference}
  - {id: sources, label: Annotated sources, short: Sources}
---
<!-- lint: nonclinical -->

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

## [How does one step produce the next?] {#mechanism}

[Explain in ordinary language. Label a drawing, derive an equation or change one variable. Hold the rest fixed.] [@2]

{{model}}

[Work one example. Name the key assumption. Aim a dry observation at the shortcut if it helps.]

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

## [Which patient breaks the rule?] {#limit}

[Strongest counterexample. Say what must be checked next and what remains urgent.] [@1]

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

{{refs}}
