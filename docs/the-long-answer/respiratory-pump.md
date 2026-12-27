---
title: "Neuromuscular respiratory failure"
description: "“His oxygen saturation is 98%. Why are you talking about intubating him?” Count the part of each breath that reaches functioning alveoli. Then listen to the cough."
template: "physiology.html"
number: "20"
updated: "27 December 2026"
headline: "Neuromuscular respiratory failure"
minutes: 12
diagram: "respiratory-pump"
alt: "Two different tidal volumes contain the same dead space. Only the remaining volume contributes to alveolar ventilation."
caption: "Dead space and tidal volume"
aliases: ["Dead space and tidal volume"]
guides: {"Myasthenic crisis": "nmj/#myasthenic-crisis-acute-management"}
study_sections:
  - {"id": "call", "label": "A green number on the monitor", "short": "Start", "group": "At the bedside"}
  - {"id": "signal", "label": "Airway clearance", "short": "Three jobs"}
  - {"id": "mechanism", "label": "Alveolar ventilation", "short": "Dead space", "group": "Physiology"}
  - {"id": "pressure", "label": "Respiratory load", "short": "Pump load"}
  - {"id": "evidence", "label": "The GBS cohort", "short": "Warning values"}
  - {"id": "limit", "label": "Transfer to myasthenia", "short": "Myasthenia"}
  - {"id": "return", "label": "The blood gas", "short": "Recheck", "group": "At the bedside"}
  - {"id": "callback", "label": "Why intubate at 98%?", "short": "Callback"}
  - {"id": "rounds", "label": "On rounds", "short": "Rounds"}
  - {"id": "glossary", "label": "Terms used here", "short": "Glossary", "group": "Reference"}
  - {"id": "sources", "label": "Source notes", "short": "Sources"}
---
<!-- lint: nonclinical -->

## “His oxygen saturation is 98%. Why are you talking about intubating him?” {#call}

**Call the ICU and airway team now.** Sit with him. Assess speech, cough, secretion clearance, mental status and work of breathing. Provide oxygen for hypoxemia and support ventilation as needed. Prepare a controlled airway for failing protection, exhaustion or deteriorating ventilation. Obtain CO₂ assessment and bedside mechanics if feasible without delaying support. [@1,2,8,9]

A man with generalized myasthenia is on 2 L/min by nasal cannula. The monitor says 98%. He breathes 28 times a minute, gets three words into an answer and stops. His abdomen moves inward on inspiration. He has just asked for suction twice.

[Myasthenic crisis](../nmj/index.md#myasthenic-crisis-acute-management) · [Jump to the callback](#callback)

<a class="continueCase firstCase" href="#signal">Listen to what happens after the cough →</a>

## Gas exchange has more than one job {#signal}

The oximeter estimates the fraction of hemoglobin carrying oxygen. It doesn’t measure tidal volume, carbon dioxide or the ability to eject the material rattling in the pharynx. Ask three separate questions. Can he oxygenate? Can he ventilate? Can he protect and clear his airway? A reassuring answer to the first leaves quite a bit of work for the other two. [@1,3,8]

{{observation}}

Inspiration normally lowers the diaphragm and displaces abdominal contents outward. When the diaphragm is weak, accessory muscles can expand the rib cage and generate negative thoracic pressure that pulls the diaphragm upward. The abdomen moves inward. A cough also needs an adequate preceding breath, effective glottic closure and expiratory force. Bulbar weakness can defeat the middle step even when a maximal inspiration looks respectable. [@1,9]

<a class="continueCase" href="#return">See what changes while the team arrives →</a>

## Where the last 150 mL went {#mechanism}

A respiratory rate is a count of attempts. Multiply tidal volume **Vₜ** by frequency **f** to get total minute ventilation. Subtract the portion of each breath that contributes no effective gas exchange, **Vᴅ**, before multiplying to estimate alveolar ventilation. [@3]

**V̇A = (Vₜ − Vᴅ) × f**

Give our model a constant physiologic dead space of 150 mL per breath. Keep total minute ventilation at 6 L/min. Before switching patterns, predict what happens if we halve the breath size and double the rate.

{{model}}

At steady state the CO₂ produced per minute has to leave in the effective alveolar ventilation. With constant production, **PaCO₂ varies approximately as 1/V̇A**. Start at 40 mm Hg with 4.2 L/min. Reducing effective ventilation to 2.4 L/min gives 40 × 4.2 ÷ 2.4 = **70 mm Hg** in the simplified steady state. The respiratory rate doubled. So did the number of times we ventilated the conducting airways. [@3,9]

This calculation cannot predict his next blood gas. Production, dead space, perfusion, respiratory effort and CO₂ stores all change. Increased inspired oxygen can maintain alveolar oxygen tension even as CO₂ rises. Use blood gases to assess ventilation and pH. Capnography can help trend ventilation when the sample is reliable, but leaks and dead space can widen the gap between arterial and end-tidal CO₂. [@3,4,8,9]

## How much pressure buys a breath? {#pressure}

What changed first in Bed 20? A weak pump can compensate for smaller breaths by speeding up. It may even maintain a normal arterial CO₂ for a while. The price is more muscle work per useful liter. The effort can become unsustainable before a blood sample advertises the failure. [@1,3,9,11]

{{load}}

This is why I ask what the nurse has been doing. “Saturation stable” and “saturation stable because I just suctioned him for the fourth time” are very different progress notes. The second one tells you who has taken over part of the patient’s job.

## What the GBS cohort tells us about 20, 30 and 40 {#evidence}

Lawn and colleagues examined 114 patients with **severe Guillain-Barré syndrome** retrospectively. Warning findings included vital capacity below **20 mL/kg**, maximal inspiratory pressure magnitude below **30 cm H₂O**, maximal expiratory pressure below **40 cm H₂O**, or a fall exceeding 30% in any of those measures. Rapid progression, bulbar or facial weakness and dysautonomia mattered too. [@5]

With a signed negative inspiratory force, −18 cm H₂O is **weaker** than −35. State the convention. Use comparable position, interface, coaching, effort and weight convention. Document the raw volume as well. A poor lip seal can make an already sick patient look weaker on paper. Clinical distress remains real. [@1,5,10]

To see why risk and treatment are different questions, look at a randomized trial of early ventilation in high-risk GBS. Each group had 25 patients. Early support used a mask when swallowing was intact and a tube when swallowing was impaired. [@7]

{{study}}

<details class="dig evidence" markdown="1">
<summary>How did oxygen hide the warning?</summary>

[Read the two phases separately in Fu and colleagues’ abstract.](https://pubmed.ncbi.nlm.nih.gov/15539726/) [@4]

<div class="paired"><div><b>Operating room</b>In 45 anesthetized patients, controlled hypoventilation lasted up to five minutes on room air and ten minutes at inspired oxygen fractions of 0.25 or 0.30. Saturation fell only on room air.</div><div><b>Recovery room</b>A separate randomized phase followed 288 recovering patients and tested how supplemental oxygen affected the detection of desaturation.</div></div>

This was a perioperative experiment. It illustrates why the oximeter can miss inadequate ventilation. It provides no intubation cutoff for myasthenia. [@4]

</details>

## What did the myasthenia studies actually measure? {#limit}

**The evidence in myasthenia is mixed.** In 1995 Rieder’s group tested serial vital capacity and two cutoffs, below 20 and below 13 mL/kg. None distinguished the four episodes that required ventilation from the six that didn’t. Those ten episodes belonged to just five people. [@6]

Thieben and colleagues reviewed **55 ICU admissions in 42 people** with severe myasthenia. Mechanical ventilation was less likely with vital capacity above 20 mL/kg, maximal expiratory pressure above 40 cm H₂O or maximal inspiratory pressure more negative than −40 cm H₂O. A fall of **at least 30% in the magnitude of maximal inspiratory pressure** marked higher risk of needing invasive or noninvasive support. [@12]

{{decline}}

Which number should get the ICU on the phone? The 2025 Association of British Neurologists guidance recommends referral for a drop in **forced vital capacity (FVC) greater than 30% from baseline** or FVC **below 20 mL/kg**. That answers a referral question. Use the whole examination to decide whether to intubate. [@15]

Our patient’s vital capacity appears to have fallen 38%. We have a questionable lip seal and no confirmation that both measurements were forced maneuvers. Age and technique matter. Repeat reliable measurements if safe. The failing cough already warrants help. [@1,11,14]

An alert patient who protects the airway and clears secretions may tolerate a monitored trial of bilevel positive airway pressure (BiPAP) with immediate access to intubation. Reassess promptly for exhaustion, rising CO₂ or impaired alertness. A mask cannot perform a swallow. Rapidly progressive GBS carries additional risk. [@1,9,11]

Seneviratne and colleagues reviewed **60 crises in 52 patients**. Only 24 episodes started with BiPAP. Fourteen avoided intubation and ten required it. Among the factors studied, the only predictor of failure was **PaCO₂ above 45 mm Hg when BiPAP began**. That is a warning from a small, selected group. [@13]

## The monitor is still green {#return}

At 7:05 he is quieter. His respiratory rate has fallen to 20. The nurse has to suction him again. He is drowsier. An arterial sample drawn while help was arriving shows pH 7.28 and PaCO₂ 58 mm Hg. Saturation is still 98%.

{{recheck}}

His PaCO₂ of 58 was measured on nasal oxygen. He never started BiPAP. The drowsiness and retained secretions already made a mask unsafe. Flag altered sensitivity to neuromuscular blockers in MG for the airway team. [@1,11,13]

After airway control the ICU confirms ventilation and reassesses gases, while neurology treats the crisis and looks for a precipitant. See [the neuromuscular junction](neuromuscular-junction.md) for why strength can change over a conversation. [@1,2]

<a class="continueCase" href="#callback">Answer the oxygen question →</a>

## Why intubate at 98%? {#callback}

> “The oxygen is getting into his blood. He’s losing the strength to move air and clear his throat. He’s getting sleepy and retaining carbon dioxide. We’re supporting his breathing now.”

**Handoff.** ICU reassesses ventilation, gases and secretion clearance immediately after support begins. Confirm the crisis treatment plan with neurology. Escalate any deterioration without waiting for desaturation. [@1,2,9]

[Return to the call](#call) · [Myasthenic crisis](../nmj/index.md#myasthenic-crisis-acute-management)

## One more breath {#rounds}

<details markdown="1">
<summary>Should we take off the oxygen to see how bad he is?</summary>

No. Treat hypoxemia, assess CO₂ and provide the needed ventilation. Withdrawing oxygen to expose a problem creates another one. [@8,9]

</details>

<details markdown="1">
<summary>A 300 mL breath at 20 per minute looks good on the ventilator. What is missing?</summary>

At 150 mL dead space only 3 L/min is effective. In a real patient assess gas exchange, measured volumes, dead space and effort before judging adequacy. [@3]

</details>

## Glossary {#glossary}

**Vital capacity.** Maximum volume exhaled following a maximal inspiration.

**NIF.** Negative inspiratory force. A more negative pressure generally reflects greater inspiratory strength when technique is comparable.

**Physiologic dead space.** Conducting airway volume plus ventilation of alveoli that does not participate effectively in gas exchange.

## Source notes {#sources}

{{refs}}
