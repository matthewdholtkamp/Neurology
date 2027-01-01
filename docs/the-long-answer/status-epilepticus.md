---
title: "Who decided five minutes is status epilepticus?"
description: "“Do we have to wait for the IV?” Why an injection in the thigh can beat an IV drug that works faster, and which clock to watch once the jerking stops."
template: "physiology.html"
updated: "1 January 2027"
number: "09"
headline: "The five-minute rule"
minutes: 22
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

**Still convulsing after adequate rescue?** Start the prepared second-line load promptly. Here he’s still convulsing at reassessment five minutes after the full IM dose. For this 80 kg adult, levetiracetam 4,500 mg IV over 10 minutes. Call neurology and ICU, prepare airway support and continuous EEG. Ongoing seizures after both adequate lines require immediate refractory-status escalation. [@3,13,15,17]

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

### What are the chances it stops in the *next* minute?

There’s a rather better question hiding in the mixture experiment. Suppose you call the ED every minute and remove from your list everyone whose seizure has stopped. At each call you ask what fraction of the remaining events will stop before you ring again. If the fraction gets smaller, did something happen to the brain during the last minute?

The answer could be yes. But first try the following experiment in which we have explicitly forbidden anything of the sort to happen.

{{conditional}}

<details class="dig" markdown="1">
<summary>How can the chance of stopping change when neither component changes?</summary>

For an exponential duration model with mean *m*, the fraction remaining after one more minute is exp(−1/m). It doesn’t matter how long an individual event has already lasted within that component. For the shorter component in the pediatric paper, the fraction ending in the next minute is about 24%. For the longer one it’s about 3%. Both of those percentages stay put. [@5]

At onset the weighted average is about 19%. By minute five a much larger share of the events still going belongs to the longer component. Weight the same two probabilities by those new shares and the chance of stopping during the next minute is about 13%. At minute ten it’s about 8%. We’ve drawn a convincing deterioration in the aggregate behavior of the group while programming absolutely no deterioration in either component.

To reproduce the curve, call the fraction of original events still going at time *t* S(t). The probability we want is **1 − S(t+1)/S(t)**. The denominator matters. S(t) minus S(t+1) alone gives the fraction of the original group that ends in this interval. It includes in the denominator a considerable number of children who have already gone home, mathematically speaking.

</details>

This is an explanation of selection. A second explanation is a change in the biology of a seizure while it is going on. We can have both. To distinguish them we need something more than a list of durations. In a few paragraphs we’ll look at precisely the same kind of synapse before and after prolonged activity. For bed 11, neither explanation supplies a reason to hold the midazolam while the departmental statistician locates a calculator. [@1,2,5,9]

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

### A miniature current is a fairly specific complaint

Consider what a small, fast inhibitory postsynaptic current asks a receptor to do. A packet of transmitter is released. Its concentration near the facing membrane rises briefly. The current decays as the transmitter leaves and the channels close. A receptor that has moved away from that particular patch of membrane can still be an entirely competent receptor and yet be of very little use during the brief local event. [@9]

<details class="dig" markdown="1">
<summary>How would you decide whether the problem was release, receptor number or driving force?</summary>

Begin with the record. Count the individual events in a fixed interval. Then measure their sizes. Fewer events could reflect fewer releases, a change in the number of functional contacts or a perfectly healthy event detector failing to find currents that have become very small. Smaller detected events might reflect less transmitter in a packet, fewer available channels or a different electrical driving force.

Return to [the current equation](action-potentials.md#gates). Holding voltage constant removes one source of variation. It makes the comparison easier to interpret if the relevant reversal voltage is also controlled. It does not produce a photograph of a receptor. For that, use a second measurement. Ask whether the receptor signal still overlaps the markers identifying synapses. The combination of smaller transient currents and changed localization makes a stronger trafficking argument than either measurement alone. [@9]

What about receptors exposed to lower transmitter concentrations outside the immediate synapse? Compare the sustained holding current before and after blocking the relevant conductance. A shift in that background can coexist with smaller discrete events. Adding the background back to the pulses and quoting one total would make it very difficult to explain why a well-timed inhibitory signal had failed.

</details>

The local timing matters. A brief inhibitory conductance arriving with a synchronized excitatory volley may determine whether neighboring principal cells cross threshold together. A similar amount of current distributed over the rest of the second need not prevent that volley. If you want the longer version of how a conductance can reduce the effect of a coincident input, [repeat the shunting experiment](seizure-dynamics.md#chloride). Then remember what the animal preparation cannot see. It has no idea whether a prehospital drug was ever delivered.

### The IV was already in when the trial clock started

One reason the route debate goes in circles is that two excellent questions have been assigned the same answer. Ask which drug works once it enters a vein. Now ask which drug will reach this patient first. Our nurse is still looking for the vein.

In the 1998 Veterans Affairs trial, Treiman and colleagues compared four **intravenous** regimens. Their definition of success required the motor and electrical seizures to stop within 20 minutes of starting the infusion and stay stopped for the next 40. Waiting for access was outside that clock. The endpoint was an hour-long research observation, never a reason to delay escalation. [@20]

In verified overt convulsive status, lorazepam outperformed phenytoin alone. The investigators could not show that it beat each of the other regimens. The overall comparison also depended on which patients entered the analysis. The distinction between confirmed overt status and everyone enrolled matters a great deal to the person who has to recognize status in the field. [@20]

Keep the VA endpoint on the left side of the page. On the right write down the time someone first opens the rescue kit. Which side of the page contains the minutes the nurse is trying to save?

## How can the slower route win? {#route}

A placebo-controlled paramedic trial reported termination by emergency department arrival in 59.1% with IV lorazepam versus 21.1% with placebo. The placebo group still had cardiorespiratory complications. Untreated convulsive status is itself a threat to ventilation. Treat promptly and have someone prepared to support breathing. [@11]

RAMPART then compared two prehospital strategies. For a patient without working IV access, one route has a preparatory procedure that the other route gets to skip.

{{rampart}}

### There are two different sets of patients in this figure

For the randomized comparison, ask how many people reached the ED free of seizures without rescue therapy. The investigators counted 329 of 448 in the IM midazolam group and 282 of 445 in the IV lorazepam group. The difference was ten percentage points, with a 95% confidence interval from 4.0 to 16.1 points. This comparison keeps the consequences of failing to establish access in the strategy to which the patient was assigned. [@12]

For the detailed timing plot in the paper, the investigators needed a successful endpoint *and* recorded times for drug administration and cessation. That left 317 people. The paramedics with the most difficult access problem may have supplied exactly the patients whose missing cessation times make them impossible to put on that plot. A stopwatch analysis restricted to successes can make the trip look much easier than it was. [@12]

<details class="dig" markdown="1">
<summary>When does the treatment clock in RAMPART actually start?</summary>

It starts with opening the study box. Our nurse started her seizure clock at 01:12. There may be an entire ambulance response between those two events. The 1.2 and 4.8 minute medians measure time to active treatment from the box opening in that subset. The 3.3 and 1.6 minute medians measure intervals starting when the active drug was given. The shorter interval changes sides when you change the starting point. [@12]

Now change the case. A nurse is already using a working IV. The largest practical obstacle to the IV strategy in the field has just disappeared from this comparison. We can’t simply subtract the study’s median access time and rerun the trial for this hospital bed. Choice of drug, administration method and setting traveled together in the original experiment.

I’d want the handoff to include the time sustained convulsions began, when the first effective attempt at administration occurred, the actual amount delivered, any interruption and the first time somebody could confirm the motor activity had stopped. “Got meds in the ambulance” turns out to be an extremely compact way to lose all five observations.

</details>

In a subset whose seizures stopped before arrival, the median time to active drug was shorter by the IM strategy. Once active medication was given, cessation was faster by the IV strategy. Time spent obtaining access is very much a pharmacologically inactive ingredient. [@12]

<details markdown="1">
<summary>Can I add the two medians and report a median time to control?</summary>

No. The person in the middle of the access-time distribution needn’t be the person in the middle of the postdose distribution. The timing analysis also selects people who stopped before arrival. Use the randomized comparison for the primary outcome. It compared two drugs delivered by two routes in the field. It cannot answer which drug to choose when IV access is already working. [@12]

</details>

<div id="iv" class="bridge bed" markdown="1">
<div class="btag">Bed 11 · 01:22</div>

Five minutes after the injection he’s still convulsing. Access is in. The team confirms the full IM dose, reassesses breathing and starts the prepared IV load now. This pathway uses a single IM midazolam dose. Don’t add a repeat intended for a different route. [@1,3]

<a class="continueCase" href="#load">Check the load and ceiling →</a>

</div>

### How can everyone get an adequate dose in a study of underdosing?

A review of treatment before entry into ESETT found that more than four fifths of the first midazolam doses and more than three quarters of the first lorazepam doses examined were below guideline recommendations. Yet eligibility required enough benzodiazepine treatment to establish ongoing seizures despite treatment. Check the noun after the word “dose.” The reviewers examined the *first administration*. The enrollment staff could count the *cumulative amount*. [@10,13]

<details class="dig" markdown="1">
<summary>Which patients never make it into the underdosing analysis?</summary>

Draw the entrance to ESETT on the right side of a page. Every path reaching that entrance has to include ongoing or recurrent convulsions after qualifying treatment. On the left draw two people. Both receive appropriate initial treatment. One stops promptly and stays well. The other keeps convulsing. Which treatment record are we now allowed to inspect in a study of enrolled patients? [@10,13]

Add a third person who receives several small administrations that eventually meet the qualifying cumulative amount. That person can enter if the other criteria are met. Add a fourth whose seizure stops after a small administration. That record disappears from our analysis too.

The study documents a real delivery problem in patients who reached established status. It cannot give us the probability of progressing to established status after a small first dose. To estimate that, start the registry at the first treatment attempt and keep the successes. We would also need to account for severity, route, elapsed time and why clinicians chose the amount in the first place.

</details>

A final wrinkle in this particular chart. The full IM dose in bed 11 is documented at 01:17. At 01:22 our patient still has motor activity. Entering the same medication again as the first dose on a new service would give him a second pharmacologic exposure and a fresh five-minute administrative history. The patient has retained the original history. Reconcile it aloud while the prepared next treatment proceeds. [@1,3]

## Why is the order 4,500 instead of 4,800? {#load}

In ESETT the levetiracetam regimen was **60 mg/kg IV, capped at 4,500 mg, over ten minutes**. For 80 kg, multiplication gives 4,800 mg. The study ceiling is reached at 75 kg. For this patient the cap determines the dose. Verify the formulation, infusion and local emergency protocol. This is an acute loading example. Maintenance requires a separate order. [@3,13]

**Alternatives in ESETT** were IV fosphenytoin 20 mg phenytoin equivalents (PE)/kg, maximum 1,500 mg PE, or IV valproate 40 mg/kg, maximum 3,000 mg. Each trial infusion ran over ten minutes. Choose one agent. Verify contraindications and infusion limits and monitor ECG and blood pressure. [@1,3,13]

Compare the three study weights. Only the arithmetic is changing.

{{cap}}

**ESETT** enrolled patients with persistent or recurrent convulsions 5–30 minutes after their last adequate benzodiazepine treatment. That window defined who could enter the study. It didn’t test the best moment to start the next drug. Its endpoint required both absence of clinically apparent seizures and improved responsiveness at 60 minutes, without further antiseizure treatment. The trial was comparing drugs. It never assigned anyone to wait an hour with ongoing convulsions. [@13]

The later age analysis extended enrollment, mostly in children. It still included the original ESETT cohort. Counting it as an independent trial gives those patients two votes. [@14]

{{outcomes}}

<details class="dig" markdown="1">
<summary>In which column would bed 11 actually appear?</summary>

Start the ESETT endpoint clock at 01:22, the start of the study-style infusion. Sixty minutes later would be 02:22. Our bedside description ends before we have a complete account of that interval. Jerking stopped early. The EEG recording started later. He began to follow commands. We would still need to know whether further anticonvulsant treatment was required and what his condition was at the assessment. It’s perfectly possible to give a sensible clinical handoff before having enough data to complete a research form. [@13]

Now imagine that he needed urgent additional treatment at 01:30. He might subsequently do very well, yet the assigned infusion alone would not have met the endpoint. Rescue care takes precedence over making the assigned drug look successful. A study endpoint an hour away is never an instruction to spend the next fifty-nine minutes watching a seizure. [@1,3,13]

</details>

There was no convincing winner. Levetiracetam, fosphenytoin and valproate have different contraindications and administration risks. Use comorbidities, interactions, pregnancy considerations, circulatory status and the verified local protocol to choose. Failure of an adequate benzodiazepine and one adequate second-line agent warrants immediate ICU-level management of persistent seizures, including airway control, continuous EEG and anesthetic therapy for refractory convulsive status. [@3,15,17]

<a class="continueCase firstCase" href="#after">Return to the bedside as the infusion runs →</a>

## What exactly stopped at 01:26? {#after}

The jerking stopped four minutes into the load. The prescribed infusion finishes at 01:32. He remains unresponsive. The team supports ventilation and initiates urgent continuous electroencephalography (EEG). Review sedatives and any paralysis, repeat glucose and the neurologic exam and look for acute structural, infectious, metabolic or toxic causes. [@3,16,17]

ACNS consensus suggests considering continuous EEG if alertness shows no clear improvement within ten minutes, or impairment persists more than thirty minutes after visible seizure activity ends. **Use it sooner when concerned.** Here the ten-minute interval runs from 01:26. The team is already acting. [@16]

{{recovery}}

### Somebody stopped the wrong clock

{{system}}

In this alternate course, movement stopped while ventilation worsened. Reassess and support the airway and ventilation immediately, check circulation, temperature, glucose and relevant labs, and account for the drugs just given. Arrange urgent EEG in parallel. A motionless arm cannot sign off on either gas exchange or electrical seizure control. [@3,16,17,19]

[Read the next tracing with the ICU team](icu-eeg.md#call).

<details class="dig" markdown="1">
<summary>What if the EEG starts after the event we’re trying to time?</summary>

Draw a line at 01:26 for the last observed jerk. Draw a second at 01:35 for the first recorded electrical sample. The strip between them contains nine minutes of important information that we do not possess. An EEG free of seizures from 01:35 onward is compatible with electrical cessation at 01:26. It is also compatible with a period of continuing electrographic activity that ended before the recording started. Smoothing the trend display will be of remarkably little assistance. [@16]

Could we use his failure to wake up to fill the gap? A postictal state, sedating medication, a continuing seizure and the illness precipitating the seizure can all contribute. What helps is serial examination alongside a recording that extends through the period of concern. If a recurrent event occurs, mark its time on the recording and describe what the patient actually did.

Report the motor stop time and the interval actually reviewed on EEG. Leave the exact electrical stop time unknown unless you saw it. The ESETT outcome also required a clinical change in responsiveness. A successful EEG snapshot cannot retroactively supply a trial endpoint or remove the need for continued care. [@13,16]
</details>

Recording begins at 01:35 in this case. The first reviewed EEG segment shows slowing without an ongoing seizure. He begins following commands. Continue surveillance as indicated and confirm cause-directed care, disposition and the first maintenance dose with the accepting team. A short reassuring segment can’t account for the rest of the night.

<a class="continueCase firstCase" href="#callback">Give the handoff →</a>

### What else was convulsing?

Almost every skeletal muscle was getting a workout that nobody had ordered. The EEG may improve while the lungs and kidneys are having an entirely different evening. Keep reassessing airway, breathing, oxygenation, circulation and temperature as the seizure is treated. If oxygenation worsens, evaluate ventilation and pulmonary complications including aspiration and, less commonly, pulmonary edema. [@17,19,21]

After prolonged intense contractions, muscle breakdown can release potassium and myoglobin. Check for muscle and renal injury when the duration or examination raises concern, and follow the abnormalities. The evidence on prolonged intensive care courses tells us what can go wrong. It cannot tell us the odds of each complication after this particular event. [@17,21]

When handing him over, separate **last motor activity**, **current airway and ventilation**, and **electrical seizure status**. One time stamp cannot do all three jobs.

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
