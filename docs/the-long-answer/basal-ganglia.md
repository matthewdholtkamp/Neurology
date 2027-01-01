---
title: "The basal ganglia"
description: "“He moves the most when his Parkinson medicine is working. How does that make sense?” Follow the medication clock, then try to explain what happens when a surgeon interrupts an output nucleus."
template: "physiology.html"
number: "26"
updated: "1 January 2027"
headline: "The basal ganglia"
minutes: 22
diagram: "basal-ganglia"
alt: "Direct, indirect and hyperdirect pathways converge on inhibitory output to the thalamus."
caption: "Three routes through the basal ganglia"
aliases: ["Three routes through the basal ganglia"]
guides: {"Parkinson motor fluctuations": "movement-disorder/#parkinson-disease-motor-fluctuations-choosing-the-adjunct"}
study_sections:
  - {"id": "call", "label": "Too much movement", "short": "Start", "group": "At the bedside"}
  - {"id": "signal", "label": "Dose timing", "short": "Clock"}
  - {"id": "mechanism", "label": "Two inhibitions", "short": "Circuit", "group": "Physiology"}
  - {"id": "experiment", "label": "Two mouse papers", "short": "Evidence"}
  - {"id": "evidence", "label": "The operation", "short": "Study"}
  - {"id": "limit", "label": "The paradox", "short": "Limits"}
  - {"id": "return", "label": "Second cycle", "short": "Recheck", "group": "At the bedside"}
  - {"id": "callback", "label": "The answer", "short": "Callback"}
  - {"id": "rounds", "label": "On rounds", "short": "Rounds"}
  - {"id": "glossary", "label": "Terms", "short": "Glossary", "group": "Reference"}
  - {"id": "sources", "label": "Source notes", "short": "Sources"}
---
<!-- lint: nonclinical -->

## “He moves the most when his Parkinson medicine is working. How does that make sense?” {#call}

**Identify the movement and verify actual dose times before changing levodopa.** Preserve the verified schedule, check the administration record for dopamine blockers such as metoclopramide and arrange specialist review. Sudden severe generalized movements, fever, confusion, new focal signs or impaired swallowing deserve urgent assessment. Abruptly withholding dopaminergic therapy can create a second emergency. [@1,9,10]

At breakfast a man with Parkinson disease needs two hands to get a spoon to his mouth. An hour after his usual levodopa he is eating unaided. His left shoulder rolls, his head drifts sideways and a foot makes a small excursion under the tray.

The nurse asks if the medication is working. He has a mouthful of eggs, which is already a fairly useful answer.

[Parkinson motor fluctuations](../movement-disorder/index.md#parkinson-disease-motor-fluctuations-choosing-the-adjunct) · [Jump to the callback](#callback)

<a class="continueCase firstCase" href="#signal">Put his breakfast on the dose chart →</a>

## How can moving more mean doing better? {#signal}

Separate what he intends to do from what else moves along with it. Record reach, hand opening, rising and gait when safe. Then describe the other movement. Is it flowing and irregular, a repetitive leg movement or a sustained painful posture? Ask the family when they see it relative to benefit. A short consented video can rescue a consultation scheduled for exactly the wrong twenty minutes. [@1]

{{observation}}

Ask which disability bothers him. The team sees the shoulder. He remembers how long it took to get the spoon out of the oatmeal.

<a class="continueCase" href="#return">See the second dose cycle →</a>

## Start at the exit and work backward {#mechanism}

{{nuclei}}

The internal segment of the globus pallidus, GPi, and the substantia nigra pars reticulata are major output stations. Many output neurons fire at rest and release GABA onto their targets. A thalamic neuron receiving this input lives under ongoing inhibition. Reduce the output and another excitatory input may now get a response. Removing an inhibition is called disinhibition. It supplies an opportunity. Somebody still has to supply the excitation. [@2]

Now trace three routes from cortex. On the direct route, cortex excites a striatal projection neuron that inhibits GPi. On the classical indirect route, the striatum inhibits external pallidum, GPe. GPe ordinarily inhibits the subthalamic nucleus, STN. Release STN and its glutamatergic projection can drive GPi harder. A faster hyperdirect route goes from cortex to STN, bypassing the striatal detour. [@2,3]

{{model}}

Dopamine from substantia nigra pars compacta tends to facilitate D1-expressing direct pathway neurons and reduce excitability in D2-expressing indirect pathway neurons in the basic model. Lose dopamine and both changes can favor stronger inhibitory output. That helps predict difficulty initiating and scaling movement. It does a considerably worse job of predicting which shoulder will roll forty minutes after breakfast. [@1,2]

### How to inhibit an inhibitory neuron without getting a headache

Put the spoon down halfway to his mouth and freeze the frame. The motor system has several jobs. Support the elbow against gravity. Tilt the wrist just enough to keep the spoon level. Leave the other shoulder somewhere near the mattress. Some of these tasks were already underway when he decided to eat. A system that simply turned all motor activity on and off would make breakfast a fairly athletic event. [@2,3]

Pick a single thalamic neuron in the drawing. Let one of its excitatory inputs supply eight arbitrary units of drive. Let its pallidal input subtract six. For the sake of the arithmetic say that it needs five units of net drive to respond. It has two. Now let a striatal neuron inhibit the pallidal neuron sufficiently to reduce the subtraction from six to two. The thalamic cell now has six units available. We gave it no extra excitation. We changed how much of the original eight could influence the result. [@2]

What if the excitatory drive were only three? Removing every bit of inhibition in the picture would still leave us two short. Disinhibition is a useful way of making an input effective at a particular time. The information about where to move the spoon and how far to rotate the forearm has to be present somewhere in the arriving activity. The pallidum does not keep a little collection of breakfast instructions. [@2,8]

{{threshold}}

<details class="dig" markdown="1">
<summary>What happens if you count the minus signs on the indirect route?</summary>

Start with an increase in activity of a striatal neuron projecting to the external pallidum. Its inhibitory projection reduces firing in its pallidal target. That target was inhibiting a subthalamic neuron. The subthalamic neuron has just lost some inhibition and can become more active. Follow the excitatory projection from there to the internal pallidum. More activity here means a stronger inhibitory influence on the thalamic target. [@2,3]

This is why the terms internal and external matter. Both pallidal neurons in the diagram release an inhibitory transmitter. The consequences of increasing their activity can point in opposite directions because they have different immediate targets. Write the sign beside each connection, name the target, and read from left to right. If you start with “the pallidum inhibits movement,” you will get through exactly one of the two pallidal segments before needing a lawyer. [@2]

</details>

### An extra route that takes less time

Consider a cortical volley heading toward the internal pallidum by two routes. One reaches the subthalamic nucleus without first traversing striatum and external pallidum. Excitatory input from the subthalamic nucleus can increase pallidal output early. Another part of the cortical activity recruits the inhibitory striatal projection to the internal pallidum. That can produce a pause. A later excitatory influence can arrive through the longer indirect route. A single cortical event can therefore give rise to several phases at the output. [@3]

The order depends on conduction, synapses and which cells were recruited. Simply counting synapses gives you a hypothesis about latency. It doesn't give you a stopwatch. The sequential excitation, inhibition and later excitation described in the experimental literature are more informative than three separate arrows drawn on opposite pages. Try following the net current into one downstream cell through those phases. [@3,8]

{{timing}}

<details class="dig" markdown="1">
<summary>Could the same sequence help one movement and interfere with another?</summary>

Put an excitatory volley into our imagined thalamic cell during the early rise in pallidal inhibition. Repeat the same volley in the middle of the pause. The second input has a better chance of getting through. Shift the pause by a few tens of milliseconds and exactly the same sequence of pallidal activity could admit a different input. The timing of the two signals relative to one another is now part of the explanation. [@3,8]

A widely discussed possibility is that broadly distributed early inhibition constrains several potential actions while a more selective reduction favors one. To test it we need to know which cells project where and how their activity relates to the individual components of the reach. Demonstrating the phases after an experimental stimulus is one step. Identifying the population that specifically kept our patient's oatmeal off his pajamas would require quite a different recording. [@3,5]

</details>

### Why dopamine loss can affect both routes at once

If dopamine ordinarily makes the direct projection easier to recruit under the relevant conditions, losing that influence can make the pause harder to obtain. If dopamine ordinarily restrains part of the indirect projection, removing it can let that projection have a larger effect. Work both changes through to the internal pallidum. The simplified model predicts too much inhibitory influence at the output for a given attempt at movement. That is a useful first account of why an intended action might become small or difficult to start. [@2]

Restoring dopamine availability changes the responsiveness of multiple populations at once. The patient who begins moving better after a dose has shown that some of the problem can be modified. He has supplied no direct observation of how much dopamine was released at a particular synapse, which cells changed their firing or when the best time to suppress a competing movement would have been. For that we need to ask what was measured in the experiments. [@2,4,5,15]

## Does one pathway wait politely for the other? {#experiment}

Before looking at the animal, decide what you would count as an improvement. Getting the spoon off the table? Getting it to his mouth? Keeping the cereal on it? The first of these is considerably easier to measure in a mouse.

In 2010 Kravitz and colleagues drove identified populations in mice. Activating the indirect pathway produced freezing and less movement. Driving the direct pathway increased movement and alleviated several motor deficits in a parkinsonian model. This is a powerful way to ask what a population can cause when recruited experimentally. [@4]

Cui and colleagues recorded from mice trained to press a lever at their own pace. Activity in both populations rose as the mice initiated movement. How could opposing pathways be active together? Imagine reaching for the spoon while leaving the cup alone. Activity in one collection of channels could facilitate the selected action while activity elsewhere constrains competitors. Population recordings also average across cells and across time. The appealing story about the cup remains a hypothesis. [@3,5]

{{methods}}

### A population average has no preferred spoon

Here is one way to make both populations rise at the start of movement. Take two sets of cells in each pathway. The direct population related to lifting the arm becomes active. The indirect population related to a competing movement also becomes active. Add up each population separately and they both rise. Alternatively, some cells in both pathways related to the very same action might be active at different times within the measurement interval. Average long enough and those rises will overlap too. [@3,5]

The observations in the lever experiment constrain the theory. The indirect population did not have to be completely silent before a movement could begin. The population result alone cannot tell us which of the two stories above is correct. If a resident asks whether the direct pathway is really excitatory, point them back to its synapse on the internal pallidum. If they ask whether it favors a particular behavior, ask which behavior was measured. Those two questions belong at different levels of the experiment. [@2,4,5]

<details class="dig" markdown="1">
<summary>What happened when investigators followed a cell through the transition into dyskinesia?</summary>

Papa and colleagues recorded internal pallidal neurons continuously in parkinsonian monkeys through the change from OFF to ON and then into a period with or without dyskinesia. On the initial transition some cells slowed, some changed little and some increased their rate. During dyskinesia there was a much more consistent and pronounced fall in firing across the recorded cells. [@14]

This gives a useful distinction between ordinary benefit and benefit accompanied by excess movement. The continuous recording tells us how a cell changed relative to its own earlier state. It cannot establish that reducing the firing of that cell alone produced the entire behavior. Keep the animal, the drug state and the recording site attached to the finding when comparing it with human surgery. [@8,14]

</details>

The corresponding human recordings are harder to obtain. In one intraoperative study two patients who had dyskinesias during surgery were compared with three unmedicated patients. Most internal pallidal cells in the medicated comparison discharged less frequently and less regularly. The external pallidum showed no uniform difference. The investigators could sample many cells in a small number of people. The study still involved five people, and the two medicated patients could differ from the other three in ways that have nothing to do with the last dose. [@12]

## Why would making a lesion improve movement? {#evidence}

Laitinen’s 1992 report revived an operation developed decades earlier by Leksell. In 1999 de Bie and colleagues randomized 37 patients with advanced Parkinson disease to early or deferred unilateral pallidotomy. Look at the motor examination during the OFF state six months later. Lower scores are better. [@6,7]

{{study}}

<details class="dig evidence" markdown="1">
<summary>Was the primary outcome the amount of extra movement?</summary>

[Read the trial’s endpoint definitions.](https://pubmed.ncbi.nlm.nih.gov/10568567/) [@7]

<div class="paired"><div><b>Primary</b>Motor impairment was rated in the OFF phase using UPDRS part III.</div><div><b>Separate assessment</b>During ON, the median dyskinesia score improved 50% after surgery and was unchanged in controls. Two treated patients had major adverse effects.</div></div>

The trial compared changes in OFF scores between groups. Subtracting the displayed medians cannot recover the median individual change. [@7]

</details>

### Change the outcome scale and see what still holds

A second randomized study by Vitek and colleagues enrolled 36 patients. Eighteen received medical therapy and eighteen underwent unilateral pallidotomy. Their principal comparison concerned change in the total Unified Parkinson's Disease Rating Scale at six months. The surgical group had a reported 32% decrease and the medical group a 5% increase. The investigators also described improvement in drug-induced dyskinesias. [@11]

{{trials}}

Notice what would happen if we copied those percentages onto the OFF motor plot above. The total scale includes information beyond the motor examination. The two studies used different comparisons and the scale can change for more than one reason. A 32% decrease in the total score does not mean a 32% increase in hand speed. The finding that matters for our puzzle is the coexistence of improved parkinsonian function and less dyskinesia after disruption of part of an output structure. [@7,8,11]

<details class="dig" markdown="1">
<summary>Would simply turning the output rate down explain both trials?</summary>

For a slow patient with excessive inhibition the first-order prediction is attractive. Interrupt some output and allow more movement. Now apply the same prediction to a patient whose abnormal movements were already associated with markedly reduced discharge in the recordings. Removing still more output ought to make the extra movements worse. Yet both surgical series describe improvement in dyskinesia. The contradiction belongs to the one-dimensional explanation. [@7,8,11,14]

A focal lesion removes a pattern of signals from a subset of the circuit. Changing dopamine availability alters many connected populations while leaving their axons in place. Even a similar change in an average firing rate would not make those interventions equivalent. The trial tells us which clinical outcomes changed under the conditions studied. The physiological explanation still has to account for the timing, distribution and recipients of the altered activity. [@2,8]

</details>

## One arrow too many {#limit}

The rate model makes it easy to imagine improving slowness by reducing excessive pallidal inhibition. It makes it harder to explain why interrupting output can also help excess movement. If all the thalamus needed was less inhibition, pushing further in that direction should make dyskinesia worse. [@2,8]

A train of spikes has timing, synchrony, pauses and bursts. Two trains with the same mean frequency can interrupt a downstream process at completely different moments. One proposed explanation is that surgery disrupts badly timed signals reaching a moving cortical network. This is a reason to keep the timing information in the physiology. It is a poor basis on which to recommend surgery to someone over breakfast. [@8]

### Take the average out of a spike train

Imagine a neuron that fires ten times in a second. Distribute the spikes one every hundred milliseconds. Now move the same ten events into the first part of the second, leaving a long silence at the end. Both trains will be described as 10 Hz. A downstream cell receiving a brief excitatory input late in that second may have two very different experiences of the preceding inhibition. Synaptic conductance decays with time, and closely spaced inputs can overlap. [@8]

{{spikes}}

Imagine two competing actions each receiving ten inhibitory spikes. One target gets a long pause just as its excitatory input arrives. The other receives a spike at that instant. Which channel would you predict to be easier to recruit? Now look at the [lesion maps in the chapter on unwanted movements](unwanted-movements.md#injury-map). They cannot tell you which cell paused. [@8,14]

The problem gets worse when several cells converge. If all of them fire together there may be a large transient followed by a shared pause. Spread their spikes evenly across the second and a target can receive almost continuous inhibition. An investigator averaging the spike counts of every cell will report that absolutely nothing happened. The time structure of the population is a different measurement from its mean activity. [@8,12]

<details class="dig" markdown="1">
<summary>Does a rolling shoulder tell us there is too much dopamine in the striatum?</summary>

A peak-dose pattern describes a temporal relationship between a medication cycle, useful motor benefit and involuntary movement. It is a reasonable place to start looking at drug exposure. It supplies no assay of striatal dopamine. Porras and colleagues reported that levodopa could change basal ganglia activity and produce dyskinesia in a primate model without an accompanying increase in the striatal dopamine release they measured. [@15]

That result challenges the proposition that every dyskinesia requires an experimentally detectable excess of striatal release. It does not settle the mechanism in a particular person or eliminate the clinical relationship to levodopa. We can identify a useful therapeutic problem by observation while holding several explanations for the underlying chemistry open. [@1,15]

</details>

### Calculate the morning he actually got back

Suppose he is awake for six hours before lunch. He spends two hours OFF, two ON without extra movements, one and a half ON with movements he barely notices and half an hour ON with movements that keep knocking the food off the tray. Total ON time is four hours. Useful ON time by a common diary convention is three and a half. The last half hour matters to him for a very particular reason. It was when the tray was in front of him. [@13]

{{diary}}

Now imagine an adjustment that removes the visible shoulder movement but replaces the entire hour and a half of comfortable movement with OFF time. The person watching from the doorway might be delighted. The man who just lost ninety useful minutes has a reasonable objection. Conversely, if those movements throw him off balance or interfere with eating, describing them as mild because he can still move quickly misses the disability. Ask about the cost before proposing a change. [@1,9,13]

The diary work by Hauser and colleagues separated sleep, OFF, ON without dyskinesia and ON with either troublesome or nontroublesome dyskinesia. Time in the two useful ON categories correlated better with patients' estimates of good response than all ON time lumped together. Reliability tended to improve with more days of observation while completion became a problem beyond three days. A diary the patient can actually finish has an unfair advantage over a beautifully detailed blank form. [@13]

### Write the request for the next shift

Have nursing record the actual time he swallowed the verified formulation, when his useful movement changed and when the extra movement began and ended. Put a brief functional observation next to each entry. Was he able to get the spoon to his mouth, open his hand and transfer safely? Ask specifically about early morning toe curling, discomfort and any movement that prevents a task. Keep ingestion time separate from the scheduled time in the electronic record. [@1,9,10]

If the next dose cannot be given safely on time, involve the treating team and pharmacy immediately for a suitable alternative plan. Look for a newly introduced dopamine blocker, intercurrent illness or a change in formulation before interpreting a hospital day as an accurate reproduction of his life at home. This observation is made during his usual verified treatment. Nobody needs to withhold it to produce a more dramatic before picture. [@9,10]

The referral should now contain two observations the circuit diagram could never supply. There is a part of the cycle during which he can feed himself and a part during which pain in the foot interferes with what he wants to do. Find out which he wants us to protect and which he would like us to change. Then look at what the shoulder does on the next cycle. [@1,13]

### The same shoulder at two different points in the cycle

Suppose the shoulder rolls just as he starts to get moving, settles for the entire time he can use the spoon and begins rolling again when the reach becomes slow. That gives us two episodes of excess movement separated by his best interval. Now suppose the shoulder stays quiet until the reach becomes easy, moves throughout his best interval and stops as the benefit fades. That gives us one episode centered on his best function. A twenty-second video from either episode could look remarkably similar. [@1]

Play the video beside the observations of useful movement, then mark when the dose was actually taken. Even without measuring a drug concentration we have evidence for two different temporal patterns. Ask about the first and last hour of the day separately. A sustained painful posture on getting out of bed can coexist with either pattern. Record its duration, distribution and effect on walking. The patient may regard that brief event as a much bigger problem than the shoulder on the video. [@1,9,13]

## The shoulder has a schedule {#return}

On the next cycle the flowing movements again cluster during best mobility, then fade as his reaches slow. That favors peak-dose dyskinesia. Movements concentrated on the way into and out of benefit suggest a diphasic pattern. Sustained painful toe curling before the morning dose suggests OFF dystonia. Those patterns can coexist. [@1]

{{recheck}}

<a class="continueCase" href="#callback">Answer the nurse →</a>

## The answer {#callback}

> “The medicine is helping him use the spoon. The extra movements show up when his hand works best. Keep his verified schedule and document the painful toe curling before the next dose. That’s the part he wants us to fix.”

**Handoff.** Nursing records actual administration and function over the next cycle. Neurology reviews the pattern before adjustment. Escalate delayed or unsafe medication delivery immediately. [@9,10]

[Return to the call](#call) · [Parkinson motor fluctuations](../movement-disorder/index.md#parkinson-disease-motor-fluctuations-choosing-the-adjunct)

## Reverse the pattern {#rounds}

<details markdown="1">
<summary>His legs move only as benefit begins and as it wears off. Still peak dose?</summary>

Think diphasic dyskinesia. Ask whether the middle of his best period is quiet. [@1]

</details>

<details markdown="1">
<summary>If a direct pathway neuron inhibits GPi, why can movement increase?</summary>

GPi itself inhibits a downstream target. Inhibiting that inhibitory input can make excitation more effective. [@2]

</details>

## Glossary {#glossary}

**ON.** A period of useful response to medication.

**OFF.** A period when motor benefit is inadequate or has worn off.

**Dyskinesia.** An involuntary movement, here occurring in relation to dopaminergic treatment.

## Source notes {#sources}

{{refs}}
