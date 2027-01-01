---
title: "Neuromuscular respiratory failure"
description: "“His oxygen saturation is 98%. Why are you talking about intubating him?” Count the part of each breath that reaches functioning alveoli. Then listen to the cough."
template: "physiology.html"
number: "20"
updated: "1 January 2027"
headline: "Neuromuscular respiratory failure"
minutes: 23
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

{{constant}}

This calculation cannot predict his next blood gas. Production, dead space, perfusion, respiratory effort and CO₂ stores all change. Increased inspired oxygen can maintain alveolar oxygen tension even as CO₂ rises. Use blood gases to assess ventilation and pH. Capnography can help trend ventilation when the sample is reliable, but leaks and dead space can widen the gap between arterial and end-tidal CO₂. [@3,4,8,9]

### Rearrange the equation so the cost of each breath shows up

Write alveolar ventilation as frequency times tidal volume minus frequency times dead space. The first term is the number everyone admired on the ventilator. The second term is the part we spent moving gas through spaces that made no effective contribution to exchange. Keep minute ventilation fixed at six liters and assume the same 150 mL dead space. Each additional breath per minute now costs 0.15 L/min of useful ventilation. [@3]

At twelve breaths a minute the cost is 1.8 liters. At twenty it is three. At twenty-four we spend 3.6 of the six liters and have 2.4 left. Now try to pay the bill in reverse. How much total ventilation would be necessary at twenty-four breaths per minute to maintain the original 4.2 liters of effective ventilation? Add back 3.6. The patient would need to move 7.8 liters every minute. That means breaths of 325 mL instead of 250. A difference of 75 mL sounds modest until you ask a failing diaphragm for it twenty-four times a minute. [@3,9]

{{expense}}

The model is deliberately unfair to anyone trying to predict a particular blood gas. A constant 150 mL is useful for isolating the effect of frequency. In a real patient some ventilated alveoli receive too little blood flow to exchange gas effectively. That component of physiological dead space can change during the illness. Breathing through an interface can add apparatus dead space. The volume of conducting airways changes with lung volume. The arithmetic still works if we know the effective dead space. The problem is knowing it. [@3,9]

<details class="dig" markdown="1">
<summary>Why does the carbon dioxide curve bend while the lost ventilation is a straight line?</summary>

Imagine a fixed number of carbon dioxide molecules arriving from the tissues each minute. At steady state the same number has to leave. Reduce the number of liters available to carry it away and each liter has to carry a larger fraction of carbon dioxide. The concentration needed to eliminate the same amount rises as the reciprocal of effective ventilation. [@3]

With the assumptions above the product of arterial CO₂ tension and alveolar ventilation is approximately 40 × 4.2, or 168 in our chosen units. Remove 0.6 L/min from 4.2 and the new equilibrium estimate is 46.7 mm Hg. Remove the same 0.6 from 3.0 and the estimate rises from 56 to 70. The second loss costs more because there is less ventilation left to do the work. [@3,9]

That is a comparison between hypothetical equilibria. Body stores have to change before a new equilibrium is reached. Pain, fever and the work of breathing can change CO₂ production. We have neither the time nor the inclination to let the patient reach the last point on the curve to see how accurate it was. [@1,9]

</details>

### What the nasal cannula can change

Alveolar oxygen comes from inspired gas. Alveolar carbon dioxide comes largely from the blood. Supplying a mixture richer in oxygen raises the amount of oxygen available at the beginning of the exchange. It can offset some of the fall in alveolar oxygen associated with a rise in carbon dioxide. The cannula has no comparable means of removing the extra carbon dioxide his muscles are failing to ventilate away. [@3,4,8]

Once most available hemoglobin sites are occupied, a considerable change in oxygen tension can produce very little movement in the displayed saturation. A value near the top of the dissociation curve gives remarkably little information about how much oxygen tension remains in reserve. Add the uncertainty about the actual inspired fraction delivered by low-flow nasal oxygen to a man breathing through his mouth. We cannot solve for his ventilation from the number 98 and the flow setting of two liters. [@3,4,8]

Keep providing oxygen when he needs it. Taking it away to unmask hypoventilation would turn a limitation of the monitor into a problem for the patient. Look at the patient, measure carbon dioxide and pH, and provide respiratory support according to the clinical situation. In the [oxygen delivery chapter](oxygen-delivery.md) a high saturation also failed to settle how much oxygen the tissue was receiving. Here it fails even earlier in the chain. [@3,4,8,9]

## How much pressure buys a breath? {#pressure}

What changed first in our patient? A weak pump can compensate for smaller breaths by speeding up. It may even maintain a normal arterial CO₂ for a while. The price is more muscle work per useful liter. The effort can become unsustainable before a blood sample advertises the failure. [@1,3,9,11]

{{load}}

This is why I ask what the nurse has been doing. “Saturation stable” and “saturation stable because I just suctioned him for the fourth time” are very different progress notes. The second one tells you who has taken over part of the patient’s job.

### The price of a breath in centimeters of water

Think of the respiratory system as having an elastic load and a flow-dependent load. To take a larger breath you have to expand lung and chest wall against their recoil. To move air more quickly you need a pressure difference across the resistance to flow. In a simple passive linear model the pressure above the starting level is approximately **volume change divided by compliance, plus flow times resistance**. Ignore inertia and any extra pressure needed to start flow for the moment. [@3,9,11,20]

Use a compliance of 0.05 L per cm H₂O. Expanding by 0.4 L costs 8 cm H₂O in elastic pressure. With a resistance of 10 cm H₂O per L/s, moving gas at 0.5 L/s adds 5 cm H₂O. At a moment when that volume and flow coexist, someone needs to produce a total of 13 cm H₂O. Double the resistance and the same maneuver costs 18. Keep resistance at the original value but halve the compliance and the cost becomes 21. [@3,9,20]

These fictional numbers explain why the team should be interested in secretions and atelectasis even if the primary disorder is at the neuromuscular junction. Narrow an airway with secretions and the pressure needed for flow can rise. Lose aerated lung and the remaining system can be harder to expand. As his available pressure falls, the amount required to take the next breath can be increasing. [@1,9,17,19]

{{pressurecost}}

<details class="dig" markdown="1">
<summary>How could two men generate the same inspiratory pressure and have different endurance?</summary>

Give each man a mean transdiaphragmatic pressure swing of 10 cm H₂O during inspiration. One can generate a maximum of 50 and spends one third of the breathing cycle inspiring. The other can generate 25 and spends half the cycle inspiring. Multiply the fraction of maximum pressure by the fraction of time contracting. The first product is about 0.067. The second is 0.20. The external pressure requirement looks the same while the relative demand has tripled. [@16]

Bellemare and Grassino varied the inspiratory resistance and timing in four healthy subjects. Endurance fell with increasing pressure fraction and inspiratory duty cycle. The frequently quoted tension-time index near 0.15 came from the conditions under which these subjects could sustain the effort for about 45 minutes. It is a long way from four cooperative volunteers and transdiaphragmatic pressure measurements to a drowsy man with myasthenia and a bedside mouth pressure. Do not use the experimental value as an intubation threshold. [@11,16]

</details>

### The abdomen moves the wrong way

With an effective inspiratory contraction, the diaphragm normally descends and displaces the abdominal contents. The abdominal wall can move outward as the chest fills. Now let the accessory muscles expand the rib cage while the diaphragm contributes very little. The fall in intrathoracic pressure can draw the weak diaphragm upward. The abdominal wall moves inward during inspiration. It is worth looking under the blanket before deciding that a patient taking twenty-eight breaths a minute has twenty-eight adequate contractions of his diaphragm. [@1,11,18]

Posture changes the mechanical problem. Lying flat allows the abdominal contents to load the diaphragm differently. A substantial fall in vital capacity when supine can be a clue to diaphragm weakness in a stable patient being assessed under controlled conditions. Ask whether he has been sleeping upright and what happens when he tries to lie back. Do not put a distressed patient who needs repeated suction flat to complete the demonstration. [@11,18]

<details class="dig" markdown="1">
<summary>Where did the idea of comparing sitting and supine vital capacity come from?</summary>

Fromageot and colleagues studied 24 patients with generalized neuromuscular disease in a rehabilitation hospital. They compared noninvasive measurements with pressure measurements during breathing and a sniff maneuver. Fifteen patients had a pressure pattern consistent with paradoxical motion during quiet breathing. Nine did not. The fall in vital capacity on lying down was greater in the first group. [@18]

A fall exceeding 25% had a reported sensitivity of 79% and specificity of 90% against their definition of diaphragm weakness. That definition used pressure relationships and sniff pressure. It was not defined by what happened to patients after extubation or by which patients needed an emergency airway. A positional change measured in one session also answers a different question from a decline over an hour in the same position. Our nurse has very helpfully told us the position stayed the same. [@18]

</details>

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

### Why wasn't there a clear difference in pneumonia?

In the small GBS trial, ten people in the early group and nine in the control group developed pneumonia. Take a single event out of the first group and the rates are identical. You would need considerably more information to claim that the strategies have the same consequences. The trial asked whether starting support earlier in patients selected for risk could prevent a complication. It did not randomize people who were already losing their airway to support versus a little more time alone with the oximeter. [@7]

There is a physiological reason the endpoint is complicated. Better alveolar ventilation can lower PaCO₂. It does not restore the coordinated sequence of glottic closure and pharyngeal movement that keeps secretions out of the lungs. Airway instrumentation introduces additional risks. Two plans can change the timing of ventilation and still produce similar counts of a complication with several causes. That is a reason to read the primary outcome literally and keep asking the bedside questions separately. [@1,7,11]

## What did the myasthenia studies actually measure? {#limit}

Before borrowing a rule from the GBS cohort, ask which job he is losing first. An excellent effort through a mouthpiece lasts a few seconds. Clearing saliva is a full-time occupation.

**The evidence in myasthenia is mixed.** In 1995 Rieder’s group tested serial vital capacity and two cutoffs, below 20 and below 13 mL/kg. None distinguished the four episodes that required ventilation from the six that didn’t. Those ten episodes belonged to just five people. [@6]

Thieben and colleagues reviewed **55 ICU admissions in 42 people** with severe myasthenia. Mechanical ventilation was less likely with vital capacity above 20 mL/kg, maximal expiratory pressure above 40 cm H₂O or maximal inspiratory pressure more negative than −40 cm H₂O. A fall of **at least 30% in the magnitude of maximal inspiratory pressure** marked higher risk of needing invasive or noninvasive support. [@12]

{{decline}}

Which number should get the ICU on the phone? The 2025 Association of British Neurologists guidance recommends referral for a drop in **forced vital capacity (FVC) greater than 30% from baseline** or FVC **below 20 mL/kg**. That answers a referral question. Use the whole examination to decide whether to intubate. [@15]

Our patient’s vital capacity appears to have fallen 38%. We have a questionable lip seal and no confirmation that both measurements were forced maneuvers. Age and technique matter. Repeat reliable measurements if safe. The failing cough already warrants help. [@1,11,14]

An alert patient who protects the airway and clears secretions may tolerate a monitored trial of bilevel positive airway pressure (BiPAP) with immediate access to intubation. Reassess promptly for exhaustion, rising CO₂ or impaired alertness. A mask cannot perform a swallow. Rapidly progressive GBS carries additional risk. [@1,9,11]

Seneviratne and colleagues reviewed **60 crises in 52 patients**. Only 24 episodes started with BiPAP. Fourteen avoided intubation and ten required it. Among the factors studied, the only predictor of failure was **PaCO₂ above 45 mm Hg when BiPAP began**. That is a warning from a small, selected group. [@13]

### Check the denominator before you compare the measurements

The decrease from 2.1 to 1.3 L is 0.8 L. Divide by 2.1 to get 38%. Suppose the actual second volume were 1.6 L and 0.3 L escaped around the mouthpiece. The true decline in that invented example would be 24%. We have no way to reconstruct the volume that escaped in this man's room. The sensible entry is the measured volume with a note about the leak. Adding an optimistic 300 mL to his chart would turn a teaching example into a very bad clinical instrument. [@1,11,14]

Now divide the measured 1,300 mL by two different hypothetical weights. At 65 kg it is 20 mL/kg. At 100 kg it is 13. The volume did nothing between calculations. A report expressed per kilogram needs the actual denominator and the convention used by the service and reference. For trends, keep the raw volume, effort, maneuver and interface beside it. Ask whether poor seal itself reflects new facial weakness. A technically unreliable reading can come with a rather reliable change in the face. [@1,5,11,14]

{{leak}}

<details class="dig" markdown="1">
<summary>Which pressure did somebody mean by “he's down to thirty”?</summary>

The inspiratory pressure at the mouth during a maximal effort against an occluded airway goes negative relative to atmosphere. A chart may record the signed value or the positive magnitude of the effort. Going from −50 to −30 means the magnitude fell from 50 to 30, a 40% decrease. Going from −20 to −30 means it increased by half. The same final entry has managed to convey either substantial deterioration or appreciable improvement. [@5,11,12]

An expiratory pressure of 30 describes an entirely different effort. A vital capacity of 30 mL/kg is a volume divided by a weight. And a drop of 30% needs both a named measurement and a prior value. Ask the respiratory therapist to read the last two results with their units and technique while you look at the patient together. None of the conventions supplies the missing observation of what happened when he tried to cough. [@1,5,11,12,15]

</details>

### The last part of a cough is easy to overlook

A useful cough begins with enough inspired volume to move air later. Glottic closure lets the expiratory muscles raise pressure. Opening the glottis allows rapid flow to carry secretions toward the mouth. A weak inspiration can leave too little volume. Bulbar weakness can prevent an effective seal or leave the patient unable to handle what reaches the pharynx. Weak abdominal muscles can prevent the pressure rise. Listen for the difference between making a noise and actually clearing the secretion. [@1,11,17]

Noninvasive assistance can supply part of the inspiratory pressure. It cannot reliably substitute for the patient's ability to protect the airway, and a mask between a nauseated patient and the suction catheter presents some practical difficulties of its own. The 24 people in the BiPAP comparison were selected to start a trial. Our man is struggling with secretions before anyone has put a mask on him. That difference matters more than where his blood gas falls on a graph from the trial group. [@1,11,13]

{{clearance}}

<details class="dig" markdown="1">
<summary>Why bring up extubation while the airway team is still arriving?</summary>

Because the same job can defeat us again in a few days. Wu and colleagues described 13 failed extubations among 33 invasively ventilated crisis episodes. The most frequent explanation for failure was retained sputum in the setting of a poor cough. In a separate series, Rabinstein and Mueller-Kronast saw seven failures in 26 episodes. The median interval to reintubation among failures was 36 hours. Pulmonary complications were associated with failure. [@17,19]

These are small retrospective series involving episodes, including repeated admissions. The time interval is a reason to plan for ongoing observation and clearance after tube removal. It does not establish a time by which every patient is safe. At handoff, tell the ICU which functions failed first and what the nurse had to do to maintain them. The ability to move a satisfactory volume for a few minutes will eventually answer only part of the question of whether he can manage without the tube. [@1,17,19]

</details>

At seven the falling vital capacity and the lip leak deserve separate entries. He already has a failing cough, paradoxical motion and difficulty getting through a sentence. Help is on the way. The next thing we want to know is whether the quieter breathing that the nurse has just noticed comes with more useful work per breath or with less ability to keep trying.

## The monitor is still green {#return}

At 7:05 he is quieter. His respiratory rate has fallen to 20. The nurse has to suction him again. He is drowsier. An arterial sample drawn while help was arriving shows pH 7.28 and PaCO₂ 58 mm Hg. Saturation is still 98%.

{{recheck}}

After the airway is secured, ask whether weakness **led to** critical illness or **appeared during** it. [Compare the two ICU histories](guillain-barre.md#icu-weakness).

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
