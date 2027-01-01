---
title: "Why seizures start and why they stop"
description: "“First seizure. He’s awake now. Can I send him home?” His wife has seen the first fifteen seconds of this seizure before."
template: "physiology.html"
updated: "1 January 2027"
number: "07"
headline: "Why seizures stop"
minutes: 21
diagram: "seizure-dynamics"
alt: "An advancing boundary between recruited cortical cells and adjacent cells receiving input with little local firing."
caption: "Cortical recruitment"
aliases: ["seizure termination","ictal recruitment","seizure dynamics","seizure physiology","inhibitory restraint"]
guides: {"First seizure":"seizure/#first-seizure-work-up-whether-to-treat","Status protocol":"seizure/#status-epilepticus-the-timed-escalation-ladder-the-code","ICU EEG":"presentation/eeg/#does-it-meet-seizure-criteria"}
study_sections:
  - {"id":"call","label":"The first seizure?","short":"Bed 9","group":"At the bedside"}
  - {"id":"witness","label":"Replay the first seconds","short":"Witness"}
  - {"id":"network","label":"When a neighbor joins","short":"Recruitment","group":"Inside the seizure"}
  - {"id":"chloride","label":"When inhibition changes","short":"Chloride","aliases":["GABA reversal potential"]}
  - {"id":"brakes","label":"How does it end?","short":"Termination","aliases":["adenosine seizures"]}
  - {"id":"rhythm","label":"Why the last jerks slow","short":"Timing"}
  - {"id":"risk","label":"One seizure or several?","short":"Recurrence","group":"The decision"}
  - {"id":"plan","label":"Who needs treatment?","short":"Treatment"}
  - {"id":"callback","short":"Callback","label":"The callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “He stopped on his own. Can I send him home?” {#call}

Bed 9 is 32. At breakfast he stopped speaking, picked at his shirt, stiffened and had bilateral jerking for about 90 seconds. He’s breathing on his own. His eyes are open. He’s answered every question so far with “Tuesday.”

**Stay with him and reassess.** Check airway, breathing, circulation, glucose, injury and the neurologic exam. Find the actual stop time. Treat ongoing convulsions at five minutes or recurrence without recovery as an emergency. Persistent confusion, subtle twitching or failure to improve should prompt urgent evaluation for continuing seizures and other causes, including EEG. Activate the stroke pathway for a new focal deficit. [@1,2,3,17]

[First seizure workup](../seizure/index.md#first-seizure-work-up-whether-to-treat) · [Status protocol](../seizure/index.md#status-epilepticus-the-timed-escalation-ladder-the-code) · [Callback](#callback)

The ED has established that this is his first ambulance ride. We still have to count the seizures.

<a class="continueCase firstCase" href="#witness">Ask his wife to start before the fall →</a>

## “What was he doing with the coffee cup?” {#witness}

His wife saw him put it down, stare and rub the seam of his shirt. He didn’t answer. A few seconds later he stiffened. On the second interview she adds, “He does the shirt thing sometimes.”

Read the strip from left to right. Decide where you would start the history and where you would start the convulsion clock.

{{breakfast}}

Behavioral arrest and an **automatism**, a seemingly purposeful repetitive movement during impaired responsiveness, can precede a focal seizure that spreads to both hemispheres. Ask about an odd smell, fear, a rising abdominal sensation or a gap in memory. No single one of those observations proves a temporal onset. Get witness video if available and consider syncope and other mimics. [@1,2,18]

<div id="again" class="bridge bed" markdown="1">
<div class="btag">Bed 9 · Eight minutes after jerking stopped</div>

He follows commands and now gives his name and location. Glucose is normal. There’s no new focal deficit. Keep tracking recovery. His wife is checking their calendar for the other episodes. If improvement stalls or awareness worsens, reassess immediately and request urgent EEG. [@2,3]

<a class="continueCase" href="#awake">What did he remember when he recovered? →</a>

</div>

The same small behavior can occur alone on a Tuesday and precede a bilateral convulsion on a Friday. What happened to the neurons next door?

## How does a seizure recruit a neighbor? {#network}

If the next EEG wave gets twice as tall, did every neuron fire twice as fast? We can actually ask a few of the neurons. In human recordings, nearby cells could change their firing in different directions during the same seizure. [@6]

[Chapter 6](action-potentials.md#gates) gave us a mechanism for making a single spike. The problem here is getting a group of cells to recruit another group. Excitatory input can activate principal cells and nearby inhibitory interneurons simultaneously. An incoming burst may therefore produce substantial electrical activity while the recipient cells fire very little. [@6,7,8]

The electroencephalogram (EEG) records voltage differences influenced by the summed currents of many cells. An electrode close enough to resolve spikes can ask a different question. How many local neurons actually fired?

Switch from **Field voltage** to **Local spikes**. Compare the recruited site with its neighbor. Which trace changes most?

{{array}}

Schevon and colleagues placed tiny electrode arrays in patients being evaluated for epilepsy surgery. They saw a sharp transition between intense local firing and nearby tissue with substantial field signals but relatively sparse firing. They called the surrounding zone an **ictal penumbra**. This shares a name with [Chapter 5’s threatened stroke tissue](ischemic-penumbra.md#tissue). Nobody measured a perfusion deficit by giving it that name. [@7]

Other human recordings found remarkably different firing patterns among individual neurons. “Every neuron fires together” is appealing, economical and a considerable imposition on the neurons. [@6]

For bed 9, the ability of a discharge to recruit distant networks could help explain the change from a brief arrest to bilateral movements. The movements alone cannot reconstruct that route.

### Why can the loudest electrode be over the wrong cells?

Draw a pyramid with its point facing the surface of the brain. Put a little excitatory synapse near the point. Positive charge enters the cell there. Current has to complete a circuit, so elsewhere across the cell membrane there will be return current. Out in the surrounding fluid the region where positive current disappears into the cell is a **sink**. The region where it comes back is a **source**. An electrode outside the neuron can detect the voltage differences that go with that arrangement. [@8]

Notice how far we got without making the cell fire a single action potential.

Line up several thousand similar cells with their long axes roughly parallel. Activate their inputs at similar times and the small contributions can add. Turn half of our imaginary pyramids upside down, or deliver the same inputs at widely scattered times, and the sum can become surprisingly small. A fold in the cortex alters the orientation presented to the scalp electrodes while leaving the local physiology quite capable of ruining somebody’s breakfast. [@6,8]

<details class="dig" markdown="1">
<summary>Does a negative voltage tell me the synapse was excitatory?</summary>

Go back to the drawing. Put the first electrode near the sink and a second near the return current. Subtract the second voltage from the first. Now leave every ion in exactly the same place and swap the order of subtraction. The recording changes sign. The synapse has declined to change its mind. [@8]

Even with the reference specified, the geometry remains ambiguous. An electrode can be near an active synaptic current or near the passive current completing a circuit generated somewhere else. The locations of the inputs on the cell, the ions carrying the current and the direction of their driving forces all matter. This is a remarkably large job description for one downward deflection.

The clever part of the human array experiment is that it added a second kind of observation. The investigators could compare slower field fluctuations with the rapid signatures of local neuronal firing. A site with rhythmic fields but little organized local firing was receiving a coordinated influence without displaying the same output as its recruited neighbor. The field by itself could have put both sites on the same side of the boundary. [@7]

</details>

Schevon’s group called this surrounding region the **ictal penumbra**. We’ve just spent [an entire chapter](ischemic-penumbra.md#tissue) on a different penumbra. The shared idea is that a dramatic signal can extend beyond the territory undergoing the process of interest. In one case we ask which brain tissue might survive restored flow. Here we ask which neurons have actually joined the discharge. The word has survived the trip. Its proposed treatment should stay in the other chapter. [@7]

There’s a humbling consequence for the answer in bed 9. Behavior gives us evidence about functions that became unavailable in sequence. By the time his arm stiffened, quite a few synapses may have been involved. The first body part his wife noticed moving need not identify the first patch of cortex that participated.

## Can an inhibitory signal depolarize a cell? {#chloride}

A receptor for gamma-aminobutyric acid, **GABA-A**, opens a channel that passes mostly chloride and some bicarbonate. Opening it tends to pull the membrane toward the channel’s reversal voltage. Chloride carries a negative charge, so its concentration ratio enters the [Nernst equation](action-potentials.md#battery) with the opposite sign from potassium. [@9,10,11]

For chloride alone at 37°C, **ECl ≈ 61.5 × log₁₀(inside / outside)** in mV. Hold the outside at 130 mmol/L and the cell at −65 mV before the channel opens. Bring intracellular chloride up from 5 to 20.

{{chloride}}

{{gate}}

The pull changes direction. At 5 the equilibrium voltage is about −87 mV. At 20 it’s about −50. A depolarizing response can still inhibit firing. Opening channels lowers membrane resistance, so another excitatory input may produce less voltage change. This is **shunting inhibition**. To predict a spike you also need threshold, timing and the other currents. [@9,10,11]

<details class="dig evidence" markdown="1">
<summary>Did anyone check the chloride transporter in the very cell they recorded?</summary>

Yes. Huberfeld’s group recorded from pyramidal neurons in slices of human subiculum removed during surgery for temporal lobe epilepsy with hippocampal sclerosis. They filled the recorded cell with a marker, then stained for **KCC2**, the transporter that normally takes chloride out with potassium. [@9]

Read [Figure 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC6672644/#F5) left to right. Match the voltage deflection to the labeled cell in the same row. Yellow in the merged image means the cell marker and KCC2 signal overlap. [@9]

<div class="paired"><div><b>Cells that hyperpolarized</b>All the cells tested in this group stained for KCC2.</div><div><b>Cells that depolarized</b>Most lacked detectable staining. “Most” is worth keeping. A positive stain alone can’t tell you the chloride gradient.</div></div>

Less chloride export can shift the reversal voltage upward. Return to the slider and ask whether that shift gets the cell to threshold. The recordings captured events between seizures in selected surgical tissue. Bed 9’s coffee cup is an excellent witness and a remarkably poor chloride electrode. [@9,11]

</details>

In a mouse experiment, Magloire’s group used light to activate a specific set of inhibitory cells. Change only **when** the stimulus arrived.

{{timing}}

### Put a number on the apparently helpful depolarization

Suppose the resting membrane behaves like a conductance of 10 nanosiemens with a reversal voltage of −70 mV. Inject 150 picoamperes of inward current indefinitely. In this passive calculation, **ΔV = I/g**. Dividing picoamperes by nanosiemens gives millivolts, so our current produces a 15 mV change and brings the cell to −55. Suppose, for the sake of argument, that the spike mechanism takes over at −56. [@8,9]

Now open an additional conductance of 20 nanosiemens with a reversal voltage of −60. Leave it open. Before injecting our test current, where does the membrane settle? The two open pathways pull toward different voltages. The second one has twice the conductance, so it gets twice the vote. The weighted average is about −63.3 mV. We’ve depolarized the cell by nearly seven millivolts. Surely it should be easier to make it fire.

{{shunt}}

The test current now has 30 nanosiemens of conductance to contend with. The increment is just 5 mV. Add that to −63.3 and the target is −58.3. The membrane started closer to threshold and failed to reach it. **Shunting inhibition** is what you call the loss of voltage response caused by opening another conducting path. A change in the starting voltage and a change in the response to a subsequent input can point in opposite directions.

<details class="dig" markdown="1">
<summary>Can we make the very same extra conductance help the next input?</summary>

Keep both conductances. Move the second reversal voltage to −50 mV. The new weighted resting value is (10 × −70 + 20 × −50) / 30, or about −56.7. The 150 pA still adds 5 mV. The predicted passive endpoint is −51.7. This time the trajectory crosses the illustrative threshold. The added pathway still reduces the size of the voltage increment. What changed was where the increment started. [@9,10]

You can derive the weighted average by setting the sum of the two currents equal to zero. Each is its own conductance multiplied by the distance from its own reversal voltage. Expand the brackets and collect the two terms containing membrane voltage. The denominator is the sum of the conductances, which is also why the same test current produces a smaller deflection in both experiments.

The real cell has a capacitance. Synaptic inputs are brief, spike threshold varies and the receptor passes more than one ion. Holding conductance permanently open is an extremely generous concession to the person doing the arithmetic. The model demonstrates a possibility. The investigators who changed chloride handling in actual cells had to do rather more work to show it mattered. [@9,10]

</details>

In the mouse experiments the investigators could also increase KCC2 expression in the principal cells receiving the inhibitory input. This prevented the late seizure-promoting switch. That is the link between the apparently unrelated experiments. One group asked which human cells had detectable transporter. The other changed how much transporter was available and tested what happened to the circuit. They differ in species, tissue and the kind of event they recorded. Neither measured intracellular chloride in our patient. [@9,10]

That experiment is an argument for specifying the preparation and timing. It gives no reason to withhold a benzodiazepine during convulsive status. [Chapter 9](status-epilepticus.md#call) follows that treatment decision in real time. [@10,17]

## Who turned it off at ninety seconds? {#brakes}

There are several candidates. Sustained firing changes the ionic environment. Synapses may become less effective. Cells recruit slower outward currents. Metabolites accumulate and influence excitability. Several processes can be active by the time the last visible jerk occurs. [@11]

In 1992 During and Spencer implanted depth electrodes modified for microdialysis in the hippocampi of four people with difficult epilepsy. Fluid sampled through a small membrane let them follow extracellular **adenosine**, a signaling molecule that can reduce excitatory transmission. Levels rose sixfold to 31-fold during seizures. [@12]

Compare what the investigators could establish by sampling fluid with what they could establish by changing a channel.

{{brakes}}

An increase during a seizure could contribute to termination, reflect energy use, or do both. Collected dialysate cannot tell us which molecule ended the discharge at second 90. In mice an acid-sensing channel called ASIC1a influenced seizure termination. That experiment offers a way to perturb the mechanism directly. It supplies no bedside indication to alter a patient’s pH. [@11,12,13]

### A four-person experiment with an awkward clock

Imagine the following two mechanisms. In the first, extracellular adenosine accumulates, reduces excitatory transmission and helps bring a seizure to an end. In the second, heavy metabolic work generates an increase in adenosine while something else stops the discharge. Both predict an elevated concentration in a sample collected across the seizure. Measuring that concentration with greater chemical precision would still leave us with two explanations. [@11,12]

<details class="dig" markdown="1">
<summary>What is the time written on a microdialysis sample?</summary>

A small membrane allows molecules in the surrounding extracellular fluid to enter the solution flowing through a probe. Molecules collected near the beginning of a sampling interval and molecules collected near its end can occupy the same vial. The measured concentration reflects exchange across that membrane and collection over time. There is also a trip through the tubing. A label on the vial is doing rather different work from a timestamp on an EEG sample. [@12]

Build two hypothetical one-minute records. In the first, a substance rises to six units for the first ten seconds, then falls to zero. In the second it stays at zero until the last ten seconds, then rises to six. Collect one ideal average sample from each. Both read one unit. If the discharge stops at thirty seconds, one rise precedes the end and the other follows it. We have discarded the very fact we wanted to know.

That is a deliberately invented sampling interval. The lesson for the published human study is to inspect what period a measurement spans before placing the rise on the correct side of the last discharge. To make a stronger causal claim we would also want to alter one component of the proposed mechanism while measuring the consequences. The acid-sensing channel experiment illustrates that style of question in a different preparation. [@12,13]

</details>

I would document “the motor activity ended without a rescue drug” if that is what happened. “His inhibitory mechanisms are intact” is a somewhat ambitious interpretation of the same observation, especially while he is still giving the wrong day of the week.

## Why are the last jerks so far apart? {#rhythm}

A continuous stiff contraction gives way to bursts of movement separated by pauses. Listen to a witness tap out the final seconds. Intervals can lengthen before the last burst. The rhythm has changed before it has stopped. [@11,14]

Keep burst width fixed and compare the gaps in these two invented records.

{{gaps}}

### Which part of the interval grew?

Ask the witness to tap with one finger each time the arm moved. For three illustrative bursts starting at 0, 0.6 and 1.6 seconds, the intervals between onsets are 0.6 and 1.0 seconds. If each burst lasts 0.2 seconds, the silent gaps have grown from 0.4 to 0.8 seconds. Now let the second burst last 0.6 seconds instead. The onset times are identical. Both silent gaps are now 0.4 seconds. The witness has tapped out a slower rhythm in both experiments. Only in the first have we demonstrated an increase in time spent quiet between bursts.

On video we could mark movement onset and offset separately. On an intracranial recording we could define a burst electrically, then compare several sites to see whether they slow together. These measurements needn’t agree. Recovery of the arm between jerks, electrical activity in one region and return of the ability to answer a question are three different events. When documenting the end of the event in bed 9, give each observation its own time. [@3,14]

Kramer and colleagues looked for signatures of a transition in human electrical recordings at several spatial scales. Near termination, activity could slow and signals become more correlated. Increased synchrony can accompany the end of a seizure. The word “synchronous” has been doing too many jobs in the introductory lecture. [@14]

What the nurse sees is motor output. A widening gap between jerks does not predict when cortical seizure activity will stop. If convulsions persist, follow the treatment clock. If they stop but the patient fails to improve, follow the exam and EEG. [@3,17]

<div id="awake" class="bridge bed" markdown="1">
<div class="btag">Bed 9 · Thirty minutes later</div>

He’s back to baseline. He remembers a rising sensation before losing the breakfast conversation. His wife dates two previous events three weeks apart. Each began with the same sensation, followed by unresponsiveness, shirt rubbing and a brief gap in recall. He slept poorly before breakfast. The history now matters more than the duration of this morning’s jerking. [@4,5,18]

<a class="continueCase" href="#risk">Count the episodes again →</a>

</div>

## How many unprovoked seizures has he had? {#risk}

Look for acute provoking causes, including a major metabolic disturbance, withdrawal, acute brain injury and infection. Obtain an ECG and appropriate labs, including a pregnancy test when applicable. Ask about medications and exposures. Order toxicology when the history or exam suggests it. Assess the need for emergency imaging and arrange epilepsy-protocol MRI and EEG. [@1,2,19]

Sleep deprivation can lower the threshold. By itself it generally doesn’t reclassify an event as an acute symptomatic seizure. [@1,2,5]

The International League Against Epilepsy allows a diagnosis with two unprovoked seizures more than 24 hours apart, a recognized epilepsy syndrome, or one unprovoked seizure with at least a 60% probability of recurrence over ten years. Two convincing prior focal seizures count even if neither knocked him out of a chair. [@4]

<a class="continueCase" href="#plan">See what the team decides about discharge →</a>

**Change one fact.** Suppose the previous episodes were ordinary distractions with preserved responses. Now the evidence for a first unprovoked seizure becomes relevant.

{{riskplot}}

The American Academy of Neurology and American Epilepsy Society estimate a 21–45% recurrence risk over the first two years after a first unprovoked adult seizure. Prior brain injury, epileptiform EEG findings, a relevant imaging lesion or nocturnal onset increase concern. A normal routine EEG does not exclude epilepsy. [@1,15]

<details markdown="1">
<summary>Why can’t I use the pooled 60% as the diagnosis?</summary>

A 2025 review combined 22 studies with 4,847 patients. Recurrence was more frequent with interictal epileptiform discharges. The association was stronger in children than adults. Cohorts differed in treatment and follow-up, and the pooled proportion does not give the ten-year probability for a specific adult. The two sixties have met entirely by coincidence. [@4,16]

</details>

### The same EEG report in two different histories

In the alternative history where breakfast is the first event, a reader asks whether finding interictal epileptiform discharges would settle the diagnosis. Start by locating the adults on this plot. The reference group in each comparison consists of people without these discharges after a first unprovoked seizure.

{{ages}}

Try applying the adult odds ratio to a deliberately hypothetical baseline probability of one in four over a chosen follow-up interval. The baseline odds are one to three. Multiply those odds by 1.55 and convert back to a probability by dividing 1.55 by 4.55. That gives about 34%. Start instead with even odds and the same operation gives about 61%. Multiplying the original *probability* by 1.55 would give two different and incorrect answers.

This little exercise is a particularly bad way to assign an individual ten-year risk. We supplied the starting probabilities ourselves, assumed the association transferred to both populations and ignored the different observation periods in the review. The point is how much information is missing from the sentence “the EEG doubles his risk.” [@4,16]

Now give him back his actual history. His wife has supplied dates several weeks apart and a description of what he stopped doing, what he kept doing and how he recovered. If those earlier events were unprovoked seizures, we have observations of recurrence. Spending the rest of the night estimating the probability that he might have a second seizure would be an eccentric use of the first two.

## What would change the discharge plan? {#plan}

First ensure complete recovery and address dangerous causes. Admit or continue urgent evaluation for persistent abnormalities, recurrence, concerning imaging, an unsafe situation or testing that can’t be completed promptly outside the hospital. Discuss driving restrictions, water, heights, machinery and a witnessed seizure plan before discharge. [@1,2]

For a true first unprovoked event, immediate treatment reduces early recurrence without a demonstrated improvement in sustained long-term remission. Weigh adverse effects and personal consequences. For bed 9, corroborated recurrent focal events would move the conversation toward starting maintenance therapy after specialist review. [@4,15]

<a class="continueCase firstCase" href="#callback">Answer the original question →</a>

## “Does he get to go home?” {#callback}

> “He’s back to himself. I want neurology to hear the three dates before we call this a first seizure. Finish the acute evaluation, make a treatment decision with him and confirm a safe plan before discharge. Call me immediately for any recurrence. If he convulses again without recovering, start the status pathway now.”

**Handoff.** Normal repeat exam. No acute metabolic explanation or emergent CT finding in this fictional course. The team considers the older episodes convincing, starts maintenance treatment with him and arranges MRI and early EEG. No take-home rescue drug was prescribed in this case. No driving until cleared under applicable rules. [@2]

**Have his wife talk you through the plan.** Protect his head, turn him on his side when safe and time the seizure. Nothing in his mouth. Call 911 at five minutes of convulsions, sooner for another seizure in close succession, injury, breathing trouble or difficulty waking. [@20]

[Back to the original call](#call) · [Counseling and rescue planning](../seizure/index.md#counseling-rescue-plan-driving)

## Try three changes on rounds {#rounds}

<details markdown="1">
<summary>He’s still repeating Tuesday at thirty minutes.</summary>

Recheck immediate threats, medications and glucose. Obtain urgent EEG and assess structural and systemic causes. A prolonged postictal state is possible. Don’t assume it. [@2,3]

</details>

<details markdown="1">
<summary>The EEG is normal. Can the earlier episodes still count?</summary>

Yes. Review the witnessed sequence and mimics. If uncertainty persists consider additional sleep-deprived, ambulatory or video EEG with the treating team. [@1]

</details>

<details markdown="1">
<summary>He’s stable and this really was the first event. When should the EEG happen?</summary>

Arrange EEG as soon as possible, ideally within 24 hours after an unprovoked seizure per the US clinical review. UK NICE specifies ideally within 72 hours if requested after a first seizure. Persistent impaired consciousness needs urgent assessment now. [@1,2,3]

</details>

## Words that change the count {#glossary}

**Ictal, interictal and postictal.** During a seizure, between seizures and in the recovery period.

**Recruitment.** Local participation in the seizure’s firing pattern.

**Reversal voltage.** Voltage at which net current through a particular pathway changes direction.

**Acute symptomatic seizure.** A seizure closely linked in time to an acute insult. A familiar trigger alone may be insufficient.

## Follow the evidence {#sources}

{{refs}}
