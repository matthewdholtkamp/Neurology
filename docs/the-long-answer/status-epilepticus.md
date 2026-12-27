---
title: "Who decided five minutes is status epilepticus?"
description: "“Do we have to wait for the IV?” Why an injection in the thigh can beat an IV drug that works faster, and which clock to watch once the jerking stops."
template: "physiology.html"
updated: "27 December 2026"
number: "09"
headline: "The five-minute rule"
minutes: 13
diagram: "status-epilepticus"
alt: "A five-minute operational threshold and a later estimate of risk shown on separate lines."
caption: "Two time points in convulsive status"
aliases: ["status physiology","ILAE t1 t2","why five minutes","RAMPART","ESETT trial"]
guides: {"Status protocol":"seizure/#status-epilepticus-the-timed-escalation-ladder-the-code","ICU EEG":"presentation/eeg/#does-it-meet-seizure-criteria"}
study_sections:
  - {"id":"call","label":"The emergency call","short":"Bed 11","group":"At the bedside"}
  - {"id":"clock","label":"Whose clock is running?","short":"The clock"}
  - {"id":"history","label":"How long is ordinary?","short":"Duration","group":"Origins of the rule","aliases":["Theodore seizure duration"]}
  - {"id":"injury","label":"Why thirty minutes?","short":"Injury"}
  - {"id":"receptor","label":"Why can treatment get harder?","short":"Resistance"}
  - {"id":"route","label":"Which route is faster?","short":"RAMPART","group":"Treatment decisions"}
  - {"id":"load","label":"What comes next?","short":"ESETT"}
  - {"id":"after","label":"Did the seizure stop?","short":"Recheck"}
  - {"id":"callback","short":"Callback","label":"The callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “He’s still convulsing. Can we give it without the IV?” {#call}

Bed 11 is an 80 kg adult. Continuous bilateral tonic–clonic activity began at 01:12. It’s 01:17. No IV access. The bedside team confirms he has received **no rescue medication**.

**Yes. Give midazolam 10 mg IM once now.** He weighs over 40 kg. The American Epilepsy Society’s single IM dose for 13–40 kg is 5 mg. [@1]

Activate emergency support. Protect the airway, support oxygenation and ventilation, monitor ECG, blood pressure and oxygen saturation, check glucose and correct hypoglycemia immediately. Get access and prepare the next drug in parallel. Confirm the dose actually reached him and record the time. [@1,2,3]

If alcohol withdrawal is suspected, give thiamine promptly per protocol. Never delay glucose for it. [@18]

[Open the full status protocol](../seizure/index.md#status-epilepticus-the-timed-escalation-ladder-the-code) · [Callback](#callback)

**Still convulsing after adequate rescue?** Start the prepared second-line load promptly. Here he’s still convulsing at reassessment five minutes after the full IM dose. For this 80 kg adult, levetiracetam 4,500 mg IV over 10 minutes. Call neurology and ICU, prepare airway support and continuous EEG. Ongoing seizures after both adequate lines require immediate refractory-status escalation. [@3,13,14,15,17]

<a class="continueCase firstCase" href="#clock">Follow the first five minutes →</a>

## Who gets to start the clock? {#clock}

The witness who saw the first sustained convulsion. Starting the timer when neurology enters the room is an elegant way to improve the department’s numbers.

Support begins at recognition. Treat a continuous convulsion at five minutes, or recurrent seizures without intervening recovery. If onset is unknown and the patient arrives actively convulsing with concern for status, act on the available history and treat promptly. There is no obligation to witness a fresh five minutes. Check the individualized rescue plan and prior doses. [@1,2,3]

{{clock}}

The International League Against Epilepsy separates **t₁**, when persistent activity should be treated as abnormally prolonged, from **t₂**, the estimated time beyond which continued activity carries risk of lasting consequences. For tonic–clonic status the working estimates are five and thirty minutes. Neither is an exact biological switch. Other seizure types have different definitions. [@2]

<div id="shot" class="bridge bed" markdown="1">
<div class="btag">Bed 11 · 01:17</div>

The team gives 10 mg midazolam IM while another clinician obtains access. A staff member documents the actual administration time. Glucose is normal. Ventilation is being supported and the second-line drug is being prepared. The order timestamp never enters the patient. [@1,3]

<a class="continueCase" href="#iv">Reassess after the injection →</a>

</div>

## What did investigators actually time? {#history}

Theodore’s group reviewed video EEG of 120 generalized tonic–clonic seizures in 47 patients. The average generalized phase lasted **62 seconds**. Much of the interest lies immediately to the left of that measurement. Many seizures had earlier focal or other manifestations. A study of a generalized phase answers a narrower question than “How long has the brain been seizing?” [@4]

Now compare an entirely different sample. Shinnar and colleagues studied children with a first unprovoked seizure. They modeled the observed duration distribution with a mixture of two exponential components. The shorter component had a mean of 3.6 minutes and weight of 76%. The longer one had a mean of 31 minutes and weight of 24%. [@5]

Move the clock forward. Among events still going, which component becomes more prominent?

{{mixture}}

At the start, the long component accounts for about a quarter of this **model**. At five minutes it accounts for just over half of the events still in progress. Short events have been removing themselves from the denominator with admirable efficiency. The model illustrates why elapsed time matters. It didn’t establish the adult threshold. [@5]

<details markdown="1">
<summary>Show me the calculation.</summary>

For an exponential duration with mean μ, the fraction still going at t is exp(−t/μ). The two initial contributions are 0.76 and 0.24. At five minutes they’re about 0.190 and 0.204. Divide the second by their sum to get about 52%. This is conditional membership in a fitted component. It is neither a prediction of permanent injury nor a claim that a particular child has one of two diseases. [@5]

</details>

Lowenstein, Bleck and Macdonald argued in 1999 for an operational definition useful while the patient was still in front of you. The pediatric study appeared in 2001. It cannot be the source of a proposal made two years earlier, a detail that occasionally proves inconvenient for an excellent retrospective explanation. [@5,6]

## What was the old thirty-minute rule trying to prevent? {#injury}

Convulsions change oxygen demand, ventilation, temperature and circulation. If an animal has neuronal injury afterward, how much came from the seizure and how much from systemic failure?

Meldrum and colleagues studied prolonged seizures in paralyzed, artificially ventilated baboons. The design helped separate intense neural activity from muscular work and some respiratory consequences. The experiment also makes an immediate clinical point. Paralysis removes movement from view. It supplies no evidence that cortical seizures have stopped. [@7,8,16]

Choose which observation is available after neuromuscular blockade.

{{paralysis}}

The thirty-minute estimate reflects concern about ongoing injury. Mechanism, etiology, age and systemic physiology all matter. There’s no assurance of safety at 29 minutes and no way to certify irreversible injury at 31. The first intervention was due much earlier. [@2,7,8]

## Does the same dose do less later? {#receptor}

Benzodiazepines enhance inhibitory signaling through susceptible GABA-A receptors. For the drug to modulate an inhibitory synapse, a suitable receptor needs to be available there. [Chapter 7](seizure-dynamics.md#chloride) added another requirement. Opening the channel has to have a useful effect on the receiving cell.

In experimental status, Naylor and colleagues found changes in receptor location and inhibitory currents consistent with loss of synaptic inhibition. Some receptors normally available at the surface were being internalized. A receptor inside a cell is poorly situated to respond to transmitter released across a synaptic cleft. [@9]

Switch between the two schematic synapses. Count the receptors facing the cleft.

{{receptors}}

This helps explain why an intervention can become less effective over time. The experimental clock is not a receptor census for bed 11. Before declaring drug resistance, establish **drug, route, dose, actual time and response**. Underdosing was common among patients reaching ESETT, a trial that selected for persistent seizures. Selection matters. [@9,10]

<details class="dig evidence" markdown="1">
<summary>Did all GABA currents get smaller?</summary>

Naylor’s group induced status in rats and recorded from dentate granule cells. Read the small, discrete inhibitory currents in [Figure 3A](https://pmc.ncbi.nlm.nih.gov/articles/PMC6725248/#FIG3) before looking at the baseline shift with a receptor antagonist in [Figure 5A](https://pmc.ncbi.nlm.nih.gov/articles/PMC6725248/#FIG5). One measures a brief synaptic event. The other reveals an ongoing current. [@9]

<div class="paired"><div><b>Brief synaptic current</b>Individual miniature inhibitory currents got smaller. Receptor staining shifted away from synaptic sites toward the cell interior.</div><div><b>Persistent background current</b>The tonic current grew. The authors modeled how more ambient GABA could produce this change.</div></div>

A larger background current can coexist with weaker precisely timed inhibition. “All the receptors disappeared” would make for a shorter lecture and a rather difficult Figure 5. These rat recordings give no minute at which to abandon first-line treatment. For bed 11, confirm what actually went in and have the next load ready. [@1,9,10]

</details>

## How can the slower route win? {#route}

A placebo-controlled paramedic trial reported termination by emergency department arrival in 59.1% with IV lorazepam versus 21.1% with placebo. The placebo group still had cardiorespiratory complications. Untreated convulsive status is itself a threat to ventilation. Treat promptly and have someone prepared to support breathing. [@11]

RAMPART then compared two prehospital strategies. For a patient without working IV access, one route has a preparatory procedure that the other route gets to skip.

{{rampart}}

In a subset whose seizures stopped before arrival, the median time to active drug was shorter by the IM strategy. Once active medication was given, cessation was faster by the IV strategy. Time spent obtaining access is very much a pharmacologically inactive ingredient. [@12]

<details markdown="1">
<summary>Can I add the two medians and report a median time to control?</summary>

No. The person in the middle of the access-time distribution needn’t be the person in the middle of the postdose distribution. The timing analysis also selects people who stopped before arrival. Use the randomized comparison for the primary outcome. It compared two drugs delivered by two routes in the field. It cannot answer which drug to choose when IV access is already working. [@12]

</details>

<div id="iv" class="bridge bed" markdown="1">
<div class="btag">Bed 11 · 01:22</div>

Five minutes after the injection he’s still convulsing. Access is in. The team confirms the full IM dose, reassesses breathing and starts the prepared IV load now. This pathway uses a single IM midazolam dose. Don’t add a repeat intended for a different route. [@1,3,14]

<a class="continueCase" href="#load">Check the load and ceiling →</a>

</div>

## Why is the order 4,500 instead of 4,800? {#load}

In ESETT the levetiracetam regimen was **60 mg/kg IV, capped at 4,500 mg, over ten minutes**. For 80 kg, multiplication gives 4,800 mg. The study ceiling is reached at 75 kg. For this patient the cap determines the dose. Verify the formulation, infusion and local emergency protocol. This is an acute loading example. Maintenance requires a separate order. [@3,13,14]

**Alternatives in ESETT** were IV fosphenytoin 20 mg phenytoin equivalents (PE)/kg, maximum 1,500 mg PE, or IV valproate 40 mg/kg, maximum 3,000 mg. Each trial infusion ran over ten minutes. Choose one agent. Verify contraindications and infusion limits and monitor ECG and blood pressure. [@1,3,13,14]

Compare the three study weights. Only the arithmetic is changing.

{{cap}}

**ESETT** enrolled patients with persistent or recurrent convulsions 5–30 minutes after their last adequate benzodiazepine treatment. That window defined who could enter the study. It didn’t test the best moment to start the next drug. Its endpoint required both absence of clinically apparent seizures and improved responsiveness at 60 minutes, without further antiseizure treatment. The trial was comparing drugs. It never assigned anyone to wait an hour with ongoing convulsions. [@13,14]

{{outcomes}}

There was no convincing winner. Levetiracetam, fosphenytoin and valproate have different contraindications and administration risks. Use comorbidities, interactions, pregnancy considerations, circulatory status and the verified local protocol to choose. Failure of an adequate benzodiazepine and one adequate second-line agent warrants immediate ICU-level management of persistent seizures, including airway control, continuous EEG and anesthetic therapy for refractory convulsive status. [@3,15,17]

<a class="continueCase firstCase" href="#after">Return to the bedside as the infusion runs →</a>

## What exactly stopped at 01:26? {#after}

The jerking stopped four minutes into the load. The prescribed infusion finishes at 01:32. He remains unresponsive. The team supports ventilation and initiates urgent continuous electroencephalography (EEG). Review sedatives and any paralysis, repeat glucose and the neurologic exam and look for acute structural, infectious, metabolic or toxic causes. [@3,16,17]

ACNS consensus suggests considering continuous EEG if alertness shows no clear improvement within ten minutes, or impairment persists more than thirty minutes after visible seizure activity ends. **Use it sooner when concerned.** Here the ten-minute interval runs from 01:26. The team is already acting. [@16]

{{recovery}}

Recording begins at 01:35 in this case. The first reviewed EEG segment shows slowing without an ongoing seizure. He begins following commands. Continue surveillance as indicated and confirm cause-directed care, disposition and the first maintenance dose with the accepting team. A short reassuring segment can’t account for the rest of the night.

<a class="continueCase firstCase" href="#callback">Give the handoff →</a>

## “What times do you need?” {#callback}

> “Onset 01:12. Midazolam 10 mg IM at 01:17. Still convulsing when we started levetiracetam 4,500 mg IV at 01:22. Movement stopped at 01:26. Infusion finished at 01:32. Still unresponsive, ventilation supported. EEG on at 01:35, slowing without seizure in the first segment. He’s following commands now.”

**Handoff.** Continue monitored care and review the next EEG interval, respiratory status, cause, recurrence plan and maintenance schedule. Recurrent convulsions without recovery or ongoing electrographic status require immediate escalation. [@3,16,17]

[Back to the call](#call) · [Open the emergency pathway](../seizure/index.md#status-epilepticus-the-timed-escalation-ladder-the-code) · [What if the EEG looks periodic?](icu-eeg.md#call)

## Three more calls {#rounds}

<details markdown="1">
<summary>EMS already gave the full IM dose. Do we start over?</summary>

Count it. Establish timing, delivery and response, support ventilation and promptly move to the next indicated step for persistent convulsions. [@1,3]

**What if EMS reports only a partial dose?** Reconcile the drug, route, amount delivered and time with EMS immediately. Have the resuscitation lead complete appropriate first-line treatment per the local pathway while supporting ventilation and preparing the next agent. Don’t automatically repeat a full dose or restart the clock. [@1,3,10]

</details>

<details markdown="1">
<summary>The patient is paralyzed after intubation. Can I document seizure cessation?</summary>

Document that motor assessment is unavailable. Obtain urgent continuous EEG and continue indicated treatment. Paralysis alone tells you nothing about electrographic control. [@16,17]

</details>

<details markdown="1">
<summary>Do five and thirty also apply to every staring spell?</summary>

No. The ILAE time estimates are seizure-type specific. Assess ongoing impairment, obtain urgent EEG when indicated and involve neurology early. [@2,16]

</details>

## Four different times {#glossary}

**t₁.** Operational time at which ongoing seizure activity is considered abnormally prolonged.

**t₂.** Estimated time beyond which continued activity carries risk of long-term consequences.

**Treatment time.** When medication actually entered the patient. Record the end of a prolonged infusion too.

**Clinical cessation.** Visible manifestations stop. Electrographic cessation requires a recording.

## Follow the evidence {#sources}

{{refs}}
