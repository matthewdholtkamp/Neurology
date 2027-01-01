---
title: "Reading the ICU EEG and the ictal–interictal continuum"
description: "“The report says 1.5 Hz. Do you want propofol?” The difference between changing the tracing and treating a seizure."
template: "physiology.html"
updated: "1 January 2027"
number: "10"
headline: "The ICU EEG"
minutes: 22
diagram: "icu-eeg"
alt: "Generalized periodic complexes in three schematic channels and a timing scale below."
caption: "Periodic discharges"
aliases: ["ictal interictal physiology","TELSTAR trial","EEG burden math","ACNS terminology"]
guides: {"ICU EEG":"presentation/eeg/#does-it-meet-seizure-criteria","Postarrest care":"neurocritical-care/post-cardiac-arrest/#what-to-do-in-order","Status protocol":"seizure/#status-epilepticus-the-timed-escalation-ladder-the-code"}
study_sections:
  - {"id":"call","label":"The overnight page","short":"Bed 5","group":"At the bedside"}
  - {"id":"signal","label":"What is the electrode seeing?","short":"Signal"}
  - {"id":"count","label":"What does 1.5 mean?","short":"Frequency","group":"Read the tracing"}
  - {"id":"boundary","label":"Is it a seizure?","short":"ACNS rules","aliases":["IIC thresholds"]}
  - {"id":"hour","label":"How much of the hour?","short":"Burden","aliases":["electrographic status burden"]}
  - {"id":"risk","label":"Does the pattern matter?","short":"Risk"}
  - {"id":"trial","label":"What would count as a response?","short":"Drug trial","group":"The decision"}
  - {"id":"telstar","label":"What TELSTAR tested","short":"TELSTAR"}
  - {"id":"future","label":"What can we tell the family?","short":"Prognosis"}
  - {"id":"callback","short":"Callback","label":"The callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “He’s at 1.5 Hz. Do you want propofol?” {#call}

Bed 5 is 61, eighteen hours after return of spontaneous circulation following cardiac arrest. He isn’t following commands. His shoulders jerk intermittently. The preliminary electroencephalogram (EEG) report says **generalized periodic discharges at 1.5 Hz**.

**Get the current tracing and video reviewed with the EEG reader now.** Assess the patient, oxygenation, ventilation, circulation, temperature, glucose, electrolytes and drugs. Keep continuous EEG running. Treat definite seizures promptly. If he’s actively convulsing, use the emergency pathway immediately. I wouldn’t induce anesthetic coma on that frequency alone. [@1,2,3]

[ICU EEG pathway](../presentation/eeg.md#does-it-meet-seizure-criteria) · [Postarrest care](../neurocritical-care/post-cardiac-arrest.md#what-to-do-in-order) · [Callback](#callback)

A hertz is one cycle per second. We’ve been offered an excellent unit of frequency in response to a question about treatment.

<a class="continueCase firstCase" href="#signal">Get the reader on the phone →</a>

## Is the shoulder moving with the discharge? {#signal}

Ask for the time on the video, the time on the tracing and the time the nurse saw the movement. Mark an event. Review several examples for a consistent relationship, including segments with the discharge but no movement. Check electrodes, muscle artifact, the ECG channel, ventilator timing and what sedation was doing. [@1,2,3]

Berger’s early human recordings in the 1920s included people with skull defects. More sensitive equipment helped him get a signal through an intact skull. A century later the interesting question is still what made it to the scalp. [@15]

A **montage** is the arrangement of electrode comparisons on the screen. A bipolar channel displays one electrode voltage minus another. If both contain the same signal at the same amplitude, that component cancels. Changing the montage changes what is visible without changing the patient. [@4]

Keep the first electrode constant. Change the voltage at the second electrode.

{{synchronize}}

Now try the same subtraction with a single pair of values.

{{montage}}

This is why the raw tracing matters. The scalp sees a spatially weighted sum of currents, including synchronized synaptic inputs in aligned cortical cells. [Chapter 7](seizure-dynamics.md#network) showed why a field signal and recruitment of local neurons can disagree. Even a perfectly functioning scalp recording can miss a small or deep seizure. [@3,4]

<div id="read" class="bridge bed" markdown="1">
<div class="btag">Bed 5 · Live review</div>

The reader finds the jerks have no consistent time relationship to the discharges. The background between runs is continuous. The current pattern has been present for 18 minutes without definite evolution. There are 15 discharges in a representative ten-second window. Record sedative exposure and keep reviewing video if events change. [@1,2,3]

<a class="continueCase" href="#classification">What do the fifteen discharges mean? →</a>

</div>

## How do you count a periodic discharge? {#count}

Here are three questions the phone call has managed to roll into one. How many discharges occurred in a second? How long did this run last? How much of the hour did all the runs occupy? Write the units beside each answer. It saves a surprisingly long conversation.

A many-pointed complex can still be one discharge. **Periodic** means similar waveforms recur with a discernible interval between them at approximately regular spacing. In a **rhythmic** pattern the waves run into one another without those clear intervals. **Generalized** means the pattern is synchronous and symmetric across both sides. It can still be most prominent up front. None of those terms by itself means seizure. [@2]

Read the one-second bars on the published example first. Compare panel A with D.

{{real}}

Now count whole complexes in ten seconds. Change the count from 15 to 25 and then to 26. Assume unequivocally epileptiform discharges, static morphology, no evolution and no clinical correlate.

{{count}}

The American Clinical Neurophysiology Society (ACNS) chose **more than 2.5 Hz** averaged over at least ten seconds for one route into the electrographic seizure definition. Exactly 25 in ten seconds is 2.5. The word “more” does a surprising amount of night coverage. [@2]

### The reference electrode has an opinion

Here are three instantaneous scalp voltages relative to an arbitrary common reference. Let F3 be −20 microvolts, C3 be −80 and P3 be −30. In a longitudinal bipolar montage the first displayed channel is F3 minus C3, or +60. The next is C3 minus P3, or −50. Draw negative upward, as many EEG systems do. One line goes down and the next goes up. We have manufactured a phase reversal at C3 with a pencil. [@4,5]

{{montagemath}}

Hide the labels on the [bedside EEG examples](../presentation/eeg.md#eeg-examples). Find the shared electrode and the onset of each event. Ask the nurse to mark the movement on video. If a sharp deflection begins with a shoulder contraction, inspect channels less affected by muscle and review the seconds before movement. A change in montage can expose contamination. It cannot by itself establish the cause of his movements. [@1,2,4,5]

The opposing deflections locate an extremum of the *sampled potential field* along that chain. A very focal cortical source, the orientation of a more distant source and a troublesome electrode at C3 have quite different clinical implications. They can all make the two channels disagree rather vigorously. Before assigning a focus, ask whether neighboring electrodes show a plausible field, compare another montage and inspect the raw recording around the event. [@3,4,5]

<details class="dig" markdown="1">
<summary>What happens to the big generalized discharge in a bipolar chain?</summary>

Suppose the same broad deflection contributes −100 microvolts to F3, C3 and P3 simultaneously. Apply the subtraction again. The three values become −120, −180 and −130. Both bipolar differences are identical to the first calculation. A substantial shared component has vanished from these two displayed traces. Move to a reference that sees less of it and it can become prominent again.

If a technologist switches the display and the discharges seem to get much larger, first check the channel labels, sensitivity and filters. The question “Has the discharge spread?” deserves two samples processed the same way. The brain has no obligation to respect a montage change. [@4,5]

In bed 5 the practical payoff is the ability to compare what happened just before the shoulder moved with what happened during the movement. A muscle artifact can obscure an underlying discharge or itself make a very sharp waveform. Ask for the video and the uncompressed EEG at several marked events. A single conveniently selected frame can support quite a few incompatible diagnoses. [@1,3]

</details>

## How can a slower pattern still be a seizure? {#boundary}

There’s a second route. A pattern with **definite evolution** for at least ten seconds can qualify. Look for the defined sequential changes in frequency, morphology or location. Getting taller alone is insufficient. Ask the reader what changed, in what order and for how long. [@2]

Compare these two published excerpts from another patient. Find the left posterior channels in the upper panel. The largest complexes are near P7 and O1. Now look at the lower recording. The blue horizontal marker here spans two seconds, twice the interval in the previous example.

{{local}}

**Electroclinical seizure** is a different route. A definite time-locked clinical sign can establish it even with a shorter pattern. Another route is improvement in both the EEG and clinical state after a parenteral antiseizure medicine. A jerk in the same hour isn’t necessarily a jerk with the same discharge. [@2]

When none of those resolves the question, check for the **ictal–interictal continuum (IIC)**. These are patterns concerning enough to consider a contribution to dysfunction, but the label alone doesn’t establish a seizure.

{{iic}}

A **plus modifier** describes added seizure-like features, for example superimposed fast activity. **Fluctuation** refers to repeated changes falling short of evolution under defined terminology. If the report says “more active,” ask which one the reader means. [@2]

<div id="classification" class="bridge bed" markdown="1">
<div class="btag">Bed 5 · Static 1.5 Hz</div>

Fifteen discharges in ten seconds puts this static generalized pattern on the continuum. The 18 minutes tell us it persisted. That duration alone cannot turn it into electrographic status. No definite time-locked sign has been established. The ICU team continues EEG and reviews reversible drivers and the merits of a monitored medication trial. [@1,2]

<a class="continueCase" href="#response">What would a medication trial tell us? →</a>

</div>

## Where did twelve minutes come from? {#hour}

First identify actual electrographic seizures. Only then add their durations inside a moving hour. **Electrographic status** means at least ten minutes of continuous electrographic seizure, or seizure activity occupying at least 20% of any 60-minute period. Twenty percent of sixty minutes is twelve. [@2]

Try to reach status with less than twelve total minutes. Then try twelve minutes with no individual seizure longer than four.

{{burden}}

This definition uses **any** sixty minutes. A seizure at 01:58 and another at 02:04 don’t acquire diplomatic immunity because the hour changed. Report both the longest continuous run and the cumulative burden. Treat definite seizures when recognized. There’s no need to collect twelve minutes before responding. [@1,2]

<details markdown="1">
<summary>Who supplied the twenty percent?</summary>

The ACNS authors describe expert consensus and supporting pediatric observations. Payne and colleagues found that neurological decline became more likely above approximately twelve seizure minutes in an hour among critically ill children. ACNS operationalized a threshold of at least 20%. The pediatric association does not prove an adult postanoxic brain is safe at eleven minutes. [@2,7]

</details>

### A nurse calls at 02:07. Which hour do you want?

Ask for the preceding sixty minutes. Then slide the window across the recording. It is perfectly possible to submit two consecutive hourly summaries, each below the burden criterion, while a period spanning their boundary meets it. Take a different patient with two unequivocal electrographic seizures, each seven minutes long. The first runs from 01:51 to 01:58. The second runs from 02:00 to 02:07. Each has a clear beginning and end. [@2]

{{hours}}

No individual run reached ten minutes. In the hour ending at 02:07, though, qualifying activity occupied 14 of 60 minutes, about 23%. The cumulative criterion is met. The reporting period on the billing sheet has failed its first practical examination in neurophysiology.

<details class="dig" markdown="1">
<summary>How can the same fourteen minutes amount to zero minutes of definite electrographic seizure?</summary>

Leave the times alone. Replace the two unequivocal seizures with two static runs of the generalized periodic discharges we reviewed in bed 5, without evolution or a definite clinical correlate. The *pattern* occupies exactly the same fraction of the hour. The amount meeting the electrographic seizure definition by frequency or evolution has fallen to zero. You cannot rescue the classification by adding a third hour of the same thing. [@2]

This is where a trend display can be very persuasive. Power within a frequency band may remain high because the same periodic discharge keeps recurring. A compressed activity display can efficiently direct a reader to the relevant page. The color of a patch on the trend gives you little information about whether the individual complexes have a gap between them, change morphology in sequence or coincide with the patient’s movement.

State what you counted. “Generalized periodic discharges occupied fourteen minutes” preserves a clinically important observation. “Fourteen minutes of seizure” makes an additional diagnostic assertion. A clinical correlate or a convincing coupled response to treatment could still change how we classify the first observation. The duration calculation remains available when we need it.

</details>

## If it isn’t a seizure, why keep watching? {#risk}

In 4,772 critically ill adults, the association between later or accompanying seizures and periodic or rhythmic patterns depended on the type, frequency and added features. Lateralized periodic discharges carried substantial seizure risk. Generalized rhythmic delta activity behaved differently. [@8]

There is also a physiology question. What if repetitive discharges consume energy even when they miss a terminology cutoff? Investigators caring for patients with subarachnoid hemorrhage measured local brain tissue oxygen alongside EEG.

{{oxygen}}

The oxygen values were lower with faster periodic activity. The team measured a small region in a particular disease. Our patient had cardiac arrest. Applying the observed association as an automatic anesthetic threshold would require several assumptions and a different trial. [@9]

<details class="dig evidence" markdown="1">
<summary>When did the oxygen fall, and how many patients supplied the curve?</summary>

In [Witsch’s Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC5548418/#F3), zero is the onset of discharges at **2 Hz or faster**. Find the five to ten minutes before zero before you look to the right. The authors aligned 27 episodes from eight patients with subarachnoid hemorrhage. The graph did not recruit 27 patients. [@9]

<div class="paired"><div><b>At the probe</b>Median normalized tissue oxygen fell about 25% five to ten minutes after onset. That is a relative change, not a fall of 25 mm Hg. Oxygen had begun to drift down about five minutes before onset, though that early dip was not statistically significant.</div><div><b>Across frequency groups</b>Regional flow was numerically higher with faster discharges, but the difference was not statistically significant. No patient had flow recorded above 2 Hz. This is a different comparison from following one episode over time.</div></div>

One explanation is increased metabolic demand. Another is tissue already failing to compensate. The early dip raises the possibility that the discharges reflect metabolic failure rather than cause it. A local oxygen electrode can’t settle causality. Our patient has a 1.5 Hz pattern after arrest. Look for evolution, a time-locked clinical sign and a changing background before borrowing anyone’s oxygen curve to order propofol. [@1,2,9]

</details>

### What did the electroencephalographer know about the patient?

Take a new set of recordings from a hospital where clinicians had a reason to wonder about nonconvulsive status. Have two readers apply a formal set of EEG criteria without giving them the whole clinical story. Then compare their result with the diagnosis reached using the available clinical and ancillary data. This was the design of a prospective evaluation of the Salzburg criteria. There were 469 patients. The clinical reference diagnosis was nonconvulsive status in 53. [@14]

For the combined category of certain or possible nonconvulsive status the sensitivity was 94% and the specificity 77%. Before looking at the positive predictive value, count how many people were available to contribute a false positive.

<details class="dig" markdown="1">
<summary>How can a test with 94% sensitivity be right only about a third of the time when positive?</summary>

Apply the rounded study estimates to its denominators. Of the 53 people with the clinical diagnosis, 0.94 × 53 gives about 50 true positives. There are **416** other people in the room. A false positive rate of 23% of that much larger group gives about 96 false positives. Among the roughly 146 positive classifications, about 50 would agree with the clinical diagnosis. That is close to the reported positive predictive value of 34%. [@14]

This calculation uses rounded inputs to reconstruct the scale of the problem. It also depends on what the investigators counted as a positive. Restrict the category to certain status and you have asked another question. Move the same test to a more selected patient population and the proportion of positive results that are true can change again.

The reference diagnosis also deserves scrutiny. A clinical team using all available data can be wrong. Some of its information comes from the EEG itself. There is no independent tissue stain that turns blue in nonconvulsive status. The study gives us a concrete reason to examine postictal and encephalopathic mimics. It does not give us a 34% probability for a post-arrest patient classified with different terminology.

</details>

ACNS terminology lets us describe what we see in bed 5 before we have settled all of that. The next question is whether a carefully observed treatment response adds information the shape of the discharge could not supply.

## How do we keep a drug trial from proving itself right? {#trial}

Write down the exam **before** giving anything. Choose a reproducible task or response. Record the background and pattern burden, recent sedatives, testing time and the specific change you would accept. Ask who will reassess at the bedside and who will read the matching EEG segment. [@1,2]

For an adult with an IIC pattern who remains unable to follow commands after return of circulation, the 2025 AHA guidance says a therapeutic trial of a nonsedating antiseizure medicine may be reasonable. Routine seizure prophylaxis is a different intervention. Avoid treating myoclonus without an EEG correlate solely to suppress the movements. Continue evaluating events and managing problems such as interference with ventilation separately. [@1]

A useful caution predates the current terminology. Fountain and Waldman reviewed patients with metabolic encephalopathy whose triphasic waves disappeared after benzodiazepines. Mental status failed to improve. Silencing a waveform and making someone easier to examine can be competing projects. [@10]

<details class="dig" markdown="1">
<summary>How long does the pattern have to disappear before we give the drug credit?</summary>

Suppose a patient has periodic runs separated by quiet intervals of up to four minutes. You give a drug. The next two minutes are beautifully quiet. So were two minutes in the middle of the last four-minute gap, during which the patient received nothing more active than a blanket.

The Delphi proposal for a diagnostic IV antiseizure trial asks for a pattern-free interval at least three times the longest prior spontaneous interval if one was present, with a minimum of one continuous minute. In the four-minute example the comparison is twelve minutes. With a previous gap of ten seconds the one-minute minimum matters. The proposal standardizes the electrical observation. It does not solve the problem of interpreting an exam under sedation. [@16]

The team still needs to repeat the same task. Opening the eyes to a painful stimulus after previously failing a spoken command changes both the stimulus and the endpoint. Write down whether he tracked the same target or performed the same command under comparable conditions. If the clinical comparison is unreliable, say why and arrange another assessment. A convincing period of electrical quiet and an uninterpretable bedside exam are quite capable of coexisting. [@1,2,16]

</details>

<div id="response" class="bridge bed" markdown="1">
<div class="btag">Bed 5 · Paired assessment</div>

In the reviewed baseline, the longest spontaneous pause between runs was two minutes. The team agrees to look for at least six minutes without the pattern and to repeat the same tracking and command tasks. [@16]

At 02:00 the team records the exam and starts **IV levetiracetam** under continuous EEG. He weighs 75 kg. The team uses 40 mg/kg (3,000 mg) over five minutes in this monitored example. This off-label diagnostic regimen comes from expert consensus. Verify local pharmacy and EEG protocols. The AHA does not specify a regimen. Even a less sedating agent can cloud the exam. [@1,16]

At 02:20 the pattern has been absent for 15 minutes. On repeat testing he still doesn’t track or follow commands. Recent sedation complicates interpretation. With 18 uninterrupted minutes on the continuum followed by EEG improvement alone, the reader reports **possible electroclinical status epilepticus**. That one adjective matters. [@1,2,10,16]

<a class="continueCase" href="#telstar">What did the suppression trial find? →</a>

</div>

<details markdown="1">
<summary>Does another EEG criteria set settle this?</summary>

A prospective evaluation of the Salzburg criteria found false positives in conditions including encephalopathies and postictal states. These criteria address nonconvulsive status. ACNS terminology also supplies descriptive labels. State the actual observation and the diagnostic framework being used. [@2,14]

</details>

## Did making the EEG prettier help? {#telstar}

TELSTAR randomized 172 comatose survivors of cardiac arrest with rhythmic or periodic patterns to a strategy targeting suppression for at least 48 consecutive hours plus standard care, or standard care alone. Look first at whether the treatment changed the EEG. Then ask about the patient at three months. [@11]

{{telstar}}

<details class="dig" markdown="1">
<summary>Why can’t we compare only the patients whose patterns disappeared?</summary>

Start with assignment to the strategy. TELSTAR randomized 88 people to antiseizure treatment and 84 to control. Sustained suppression for 48 hours was observed in 49 of 88 versus 2 of 83 with data for that comparison. The ability to change the screen was real. The importance of the missing patient in that denominator is largely that it makes us check which outcome we are counting. [@11]

Now throw away randomization and line people up according to whether their recordings cleared. A less severely injured brain might respond more readily to a drug, recover on its own and be more likely to support independent function. A comparison conditioned on successful suppression would carry that difference along with any true effect of suppression. Even perfectly measured EEG data would leave the groups vulnerable to this bias.

For the question about starting an anesthetic infusion, keep the initial treatment assignments intact. For the question about an individual patient’s trajectory, describe the background, the exam and their evolution. The same trial can be very helpful with the first question and leave considerable work to do on the second.
</details>

The intervention changed the EEG endpoint substantially. The trial did not demonstrate better three-month neurologic outcomes. That argues against reflexively escalating every such pattern to prolonged suppression. It does **not** justify withholding treatment for a definite seizure. [@1,11]

A 2025 pooled analysis looked more closely at people with definite or possible postanoxic status. Among 94 selected patients remaining after excluding those with at least two specified unfavorable prognostic indicators, about a quarter had a good outcome. Preceding background mattered. The analysis included TELSTAR data and treatment associations were observational. It can’t tell us that inducing coma will improve this individual’s outcome. [@12]

<a class="continueCase firstCase" href="#future">What should the family hear tonight? →</a>

## “Does this mean he won’t wake up?” {#future}

No single discharge pattern at eighteen hours settles that. Separate the need for immediate seizure management from formal prognosis. Account for sedation, temperature and other confounders. Use a multimodal assessment after sufficient time, generally at least 72 hours after return of circulation without hypothermia or after rewarming if cooled below normal temperature. Allow longer for confounders to clear. Persistent coma by itself does not establish a poor outcome. [@1,13]

His family can hear what we know tonight, what is being treated, which findings remain uncertain and when we expect to review the exam again. They don’t need to wait three days for a conversation.

<a class="continueCase firstCase" href="#callback">Answer the propofol question →</a>

## “So do we start the infusion?” {#callback}

> “I wouldn’t start propofol solely to suppress these discharges. The reader calls this possible electroclinical status. The EEG improved without a matching change in his exam. Keep recording. Review the next segment with me and call immediately for evolution, a definite correlate, seizures or clinical deterioration.”

**Handoff.** Possible electroclinical status. Static generalized periodic discharges, 1.5 Hz for 18 minutes, no consistent jerk correlate. Levetiracetam 3,000 mg IV at 02:00–02:05. EEG-only response at 02:20. Continue EEG. ICU and EEG teams will repeat the paired exam and tracing review at 03:00 or sooner for change, then decide on maintenance treatment. Treat seizures promptly and escalate status urgently. Arrange the next family update separately from formal prognostication. [@1,2,13]

[Return to the call](#call) · [Postarrest pathway](../neurocritical-care/post-cardiac-arrest.md#what-to-do-in-order)

## Would the same tracing get a different answer? {#rounds}

<details markdown="1">
<summary>Every discharge has an unmistakable time-locked facial twitch.</summary>

That can establish an electroclinical seizure. An 18-minute continuous nonconvulsive electroclinical seizure meets status duration. Escalate immediately. [@1,2]

</details>

<details markdown="1">
<summary>There are 25 discharges in ten seconds but the pattern clearly evolves for twelve seconds.</summary>

The frequency route alone fails. The definite evolution route can qualify independently. Confirm the evolution with the reader and treat the seizure. [@2]

</details>

<details markdown="1">
<summary>We see only generalized rhythmic delta activity.</summary>

That pattern alone doesn’t meet IIC criteria. Check the background, toxic and metabolic drivers, clinical signs and any evolution. [@2,8]

</details>

## Tell the reader exactly what you saw {#glossary}

**Hz.** Repetitions per second.

**GPDs and LPDs.** Generalized and lateralized periodic discharges.

**Electrographic.** Defined by the electrical pattern.

**Electroclinical.** Established through a clinical correlate or qualifying paired response.

**Seizure burden.** Time occupied by qualifying seizures in a specified interval. Pattern prevalence and seizure burden can differ greatly.

## Follow the evidence {#sources}

{{refs}}
