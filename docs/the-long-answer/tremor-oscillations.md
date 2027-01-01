---
title: "Tremor and pathological oscillations"
description: "“It stops when he holds his arms out. Why does it come back?” Keep watching after the arm reaches horizontal. The quiet interval is part of the exam."
template: "physiology.html"
number: "28"
updated: "1 January 2027"
headline: "Tremor and pathological oscillations"
minutes: 22
diagram: "tremor-oscillations"
alt: "A schematic wrist trace shows tremor at rest, a pause after posture change and re-emergence during sustained posture."
caption: "A tremor that returns after a pause"
aliases: ["A tremor that returns after a pause"]
guides: {"Tremor evaluation": "presentation/tremor/#what-to-do-in-order"}
study_sections:
  - {"id": "call", "label": "The pause", "short": "Start", "group": "At the bedside"}
  - {"id": "signal", "label": "Rest to posture", "short": "Exam"}
  - {"id": "mechanism", "label": "Frequency", "short": "Physics", "group": "Physiology"}
  - {"id": "lab", "label": "Motion and EMG", "short": "Signals"}
  - {"id": "evidence", "label": "The photocell", "short": "Study"}
  - {"id": "limit", "label": "Other patterns", "short": "Limits"}
  - {"id": "return", "label": "Associated signs", "short": "Recheck", "group": "At the bedside"}
  - {"id": "callback", "label": "The answer", "short": "Callback"}
  - {"id": "rounds", "label": "On rounds", "short": "Rounds"}
  - {"id": "glossary", "label": "Terms", "short": "Glossary", "group": "Reference"}
  - {"id": "sources", "label": "Source notes", "short": "Sources"}
---
<!-- lint: nonclinical -->

## “It stops when he holds his arms out. Why does it come back?” {#call}

**Watch the hand at rest, through the transition and during sustained posture.** Confirm the onset and check for new drugs, withdrawal, metabolic illness and associated neurologic signs. Sudden onset with focal deficits, severe ataxia or altered awareness requires emergency evaluation. Save a leisurely frequency analysis for the stable patient. [@1,3]

A man in the movement disorders clinic has had a shaking right hand for eight months. It shakes on his thigh. He puts both arms out and it stops. The resident checks “no postural tremor” and reaches for the keyboard.

By the time the cursor gets to the next box the tremor is back.

[Tremor evaluation](../presentation/tremor.md#what-to-do-in-order) · [Jump to the callback](#callback)

<a class="continueCase firstCase" href="#signal">Start the clock at horizontal →</a>

## The disappearing act is reproducible {#signal}

Support the forearms fully and let the hands relax. Look at the fingers and thumb during conversation and while the other hand works. Then ask him to extend both arms. Mark when he actually reaches the posture. Stay there long enough to detect a delay. Repeat with elbows flexed and hands facing each other, then compare writing, a spiral and a controlled reach. [@1,2,3]

{{observation}}

A rest tremor occurs in a supported, relaxed body part. A postural tremor appears while holding a position against gravity. A kinetic tremor accompanies voluntary movement. An intention component increases as a target approaches. These words tell the next examiner how to reproduce the finding. A hereditary diagnosis can wait its turn. [@1]

<a class="continueCase" href="#return">Find out what the other hand is doing →</a>

## Every wrist comes with an oscillator {#mechanism}

Displace the hand slightly. Elastic tissue and contracting muscles produce restoring torque. The hand has rotational inertia, so when it passes its equilibrium position it can keep going. Damping dissipates energy. Repeated neural activity, random force fluctuations or feedback can keep exciting a mechanical response. A moving accelerometer measures the resulting motion regardless of which contributor originated it. [@3,4]

For a simplified, lightly damped wrist, natural frequency is approximately **f = [1/(2π)] × √(k/I)**. Here k is rotational stiffness and I is rotational inertia. Stiffen the joint and the restoring torque grows for the same displacement. Increase inertia and the same torque produces less angular acceleration. The square root explains why doubling inertia does considerably less than halving frequency. [@3,4]

{{model}}

{{loading}}

### Where the square root came from

Set the neutral wrist angle to zero. Displace the wrist by a small angle θ. A linear spring supplies a restoring torque of −kθ. The minus sign points back toward center. Rotational inertia times angular acceleration equals net torque. For the moment let the spring have the joint to itself. That gives us **I × angular acceleration = −kθ**. [@3,4,9]

Try an oscillation shaped like a sine wave. Differentiate once and the angle becomes angular velocity. Differentiate again and the acceleration points the other way, multiplied by the square of the angular frequency. There is our minus sign. The equation balances when angular frequency squared equals k/I. Divide the square root by the 2π radians in a full turn and the answer arrives in cycles per second. Nobody had to put an 8 Hz clock in the spinal cord to make an 8 Hz peak appear. [@3,9]

Put damping back in. A resisting torque proportional to speed takes energy out of each cycle. Let go of the hand and a purely passive oscillation dies away. Now bring in the small irregular fluctuations in force that accompany maintaining a posture. The joint responds more readily to some frequencies than others. Close to resonance, successive inputs can keep adding to a movement already underway. An irregular input can leave a remarkably orderly output. [@4,9]

{{gain}}

For this patient this has an annoying consequence. Extending his arms changes the muscle activity required to hold them there, the joint mechanics and the sensory feedback, all at once. The bedside maneuver is an excellent way to describe his tremor. It is an exceptionally messy way to isolate the contribution of one brain nucleus. [@1,3,5]

<details class="dig" markdown="1">
<summary>Why should the position of the weight matter as much as its size?</summary>

Treat the weight as a point mass. The extra rotational inertia is **mass × distance from the axis squared**. Move the same mass from 5 cm to 10 cm from the wrist and its contribution quadruples. The forearm and hand have stubbornly retained their own inertia, so the total has increased by less than fourfold. [@3,4]

Give the unloaded hand four arbitrary units of inertia. At the near position the mass adds one unit. At the far position it adds four. The predicted frequency ratios relative to baseline are √(4/5) and √(4/8), about 0.89 and 0.71. An 8 Hz baseline would move to about 7.2 and 5.7 Hz. That calculation demands constant stiffness. The patient may tense up to support the weight and increase stiffness at precisely the moment we would prefer he leave it alone. [@3,4,9]

This is an argument for standardizing the site, posture and muscle recording in the lab. Leave the improvised wrist weights in the supply closet.

</details>

### The hand has a short memory of moving

Have you ever held your hand out, noticed a fine tremor and found it looked different a few seconds later? Reynolds and Lakie recorded an extensor muscle and vertical hand acceleration in eight healthy people. The participants moved their wrists at intervals and held the hand out in between. The investigators followed the frequencies over time so that the first second after moving could disagree with the tenth. [@10]

In the interval after movement, acceleration power fell by 63% while peak frequency rose from 7.2 to 8.0 Hz. The electrical signal showed no corresponding significant change. The authors proposed thixotropy, the tendency of muscle stiffness to depend on its recent movement history. Movement temporarily reduces stiffness. Let the muscle settle at a fixed length and resistance to a small displacement builds back up. The recovery took place on a scale of seconds. [@10]

{{history}}

If the entire frequency change came from stiffness at fixed inertia, k would change by a factor of (8/7.2)², about 1.23. That is a model estimate. The investigators measured acceleration and electrical activity. We have taken the liberty of making the spring responsible for the entire difference. The spring has retained counsel. [@9,10]

Notice which way the amplitude went. Healthy subjects had a stronger oscillation immediately after the movement that died down as they held still. Our patient has a conspicuous tremor at rest, loses it during the maneuver and develops a visible oscillation again later. The healthy experiment explains why the time since movement belongs in the description. It falls well short of explaining his entire sequence. [@2,10]

## Which signal moved when the weight changed? {#lab}

If the peak in the movement trace shifts when we load the wrist, look for the same shift in the muscle recording. We can change the mechanics of a hand in a few seconds. It would be quite a leap to announce that we had located the oscillator.

Surface EMG samples electrical activity in the muscles. An accelerometer attached to the hand records acceleration. If the movement peak shifts with a load, look at the electrical spectrum too. A mechanical oscillation can recruit muscle activity through stretch feedback. Finding a matching electrical peak does not by itself appoint the brain as pacemaker. [@3,4]

{{load}}

In Parkinson disease one influential model gives basal ganglia activity a role in triggering tremor and cerebellar–thalamic–cortical interactions a role in shaping its amplitude. That would allow the decision to start shaking and the size of the shake to vary separately. A quiet interval fits a change of state. We cannot work backward from eight seconds to the location of a particular generator. [@5]

### How many oscillators does a peak buy you?

First put the two recordings on a common clock. Is there a burst in the forearm every time the hand reverses direction, only every other time or at some unrelated interval? Record antagonists separately. A flexor and an extensor that alternate once per cycle can produce two conspicuous events per cycle in a combined trace. Counting every deflection as a fresh trip around the loop is an efficient way to double the frequency. [@3]

A frequency spectrum asks how much of a recording can be accounted for by oscillations at each frequency. It is particularly good at exposing a small, persistent rhythm in a noisy record. A spectrum computed over the whole visit has no column for “quiet while the resident was watching.” Plot shorter overlapping windows against time and the disappearance becomes visible. You pay for that in resolution. [@3,10]

{{window}}

<details class="dig" markdown="1">
<summary>Can a slow voluntary movement change the spectrum without adding a new rhythm to the brain?</summary>

Lakie and colleagues compared extensor EMG with the resulting acceleration during posture and slow movement. During posture the electrical spectrum was relatively flat while acceleration had a sharp peak near 8 Hz. The ratio between output and input was especially large near that frequency. During movement the gain increased and its peak moved toward 6 Hz. The changes in EMG alone could not explain the movement record. [@9]

This is one reason to ask which channel supplied a quoted frequency. Acceleration itself favors faster motion. For a sinusoidal displacement of constant size, peak acceleration scales with frequency squared. A 10 Hz movement with the same excursion as a 5 Hz movement produces four times the peak acceleration. Before calling one tremor four times as disabling, watch the man try to use a spoon. [@3,9]

</details>

### Who started it, and who kept it going?

Take the tremor recording and draw a loose envelope around the peaks. The height of the envelope tells you how large the movement is. The slope tells you how quickly that size changes. At the start of a tremor episode the slope can be steep while the movement is still small. During a sustained large tremor the slope can be nearly zero. You can now ask different questions of the same set of brain images. [@5,11]

Dirkx and colleagues combined forearm recordings with functional MRI in two cohorts and compared models of how activity traveled through a network. Their favored explanation linked changes in tremor amplitude to the basal ganglia and connected those structures to a cerebellar, thalamic and cortical circuit by way of motor cortex. The path came from comparing models fitted to the data. An MRI scanner has yet to photograph a message crossing a synapse. [@11]

{{envelope}}

<details class="dig" markdown="1">
<summary>What did an electrode inside the subthalamic nucleus add?</summary>

One patient had severe resting tremor in the legs and could interrupt it by repositioning the feet. An implanted stimulator could record local field potentials. This gave Hirschmann and colleagues repeated opportunities to observe tremor starting again, from the first postoperative week through two years. They could compare the brief transition with the much longer period in which tremor was already present. [@12]

Power in an alpha and low beta band increased transiently just **after** tremor onset. During maintenance, beta power remained suppressed and activity around the tremor frequency increased in subthalamic and cortical recordings. Different signals tracked different parts of the episode. A change after the first shake could reflect amplification or feedback. Calling it the original command would move it backward in time. [@12]

Repeated recordings are particularly persuasive about the sequence in that patient. They still leave us with one pair of legs. We should be fairly modest about assigning a specific trigger to his right hand. [@5,12]

</details>

## How long did the original investigators wait? {#evidence}

Jankovic and colleagues used an interrupted light beam to mark the instant the arm reached horizontal. That is a pleasingly literal solution to the problem of defining “now.” They could then measure the delay to an oscillation rather than including however long it took someone to lift an arm. [@2]

{{study}}

<details class="dig evidence" markdown="1">
<summary>Is nine seconds a useful cutoff?</summary>

[Read the reported mean and spread together.](https://pubmed.ncbi.nlm.nih.gov/10519872/) [@2]

<div class="paired"><div><b>Average latency</b>The reported mean in the re-emergent group was 9.37 seconds.</div><div><b>Variation</b>The standard deviation was 10.66 seconds. It exceeded the mean.</div></div>

In the comparison group, 19 of 20 people with essential tremor had no measurable delay. A group mean still cannot set a deadline for this wrist. Examine the transition more than once and record the delay you see. [@2]

</details>

### When did it start, and when could you see it?

Suppose an oscillation starts growing as soon as his arms reach horizontal. Your eye first detects it at an excursion of 2 mm. If it grows at a quarter of a millimeter per second, you will report eight quiet seconds. If it grows half as fast, your colleague will report sixteen. The nervous system in this example has very unfairly been doing the same thing since time zero. [@2,15]

{{detection}}

This is only one way to make a pause. The oscillation might actually stop and later restart. It might also persist in a muscle you did not record while the joint becomes mechanically quieter. A perfectly flat interval on the page means that the channel you selected showed nothing above its detection limit. That statement gets more interesting when you know the noise level, when the arm stopped rising and what the other muscles were doing. [@3,13,15]

Wilken and colleagues examined people with re-emergent tremor before and after a levodopa challenge, with accelerometers on the hands as well as clinical observation. Larger tremors tended to have shorter pauses in both conditions. Amplitude fell with medication, the rise became less steep and pauses lengthened. The recordings detected pauses that inspection could miss. The study provides a reason to document medication state when comparing visits. We cannot take our invented quarter millimeter per second and use it to time his next dose. [@15]

<details class="dig" markdown="1">
<summary>How well did nine seconds travel to other clinics?</summary>

In a clinical and electrical study, Mailankody and colleagues reported a mean silent period of 8.1 seconds with a standard deviation of 8.7. The average frequencies during re-emergence and rest were close at 4.8 and 4.7 Hz. The investigators also looked at the pattern of contraction. A second team using accelerometry reported a mean latency of 9.48 seconds with a standard deviation of 9.2 among 18 patients with re-emergence. [@13,14]

Those averages sit comfortably near the first report. The spreads ought to make anyone using a nine-second stopwatch uncomfortable. A pause has a floor at zero. In one series even subtracting a single standard deviation from the mean would put the onset before the posture. The summary cannot tell you what fraction would be missed at ten or twenty seconds. We would need the individual delays and the rules used to end observation. [@2,13,14]

If he tires and lowers his arms after six seconds without a visible tremor, write down the six seconds. A missing observation is extremely easy to promote to a negative test once it arrives in a checkbox.

</details>

### The tremor that shows up promptly

What if his hand had shaken as soon as he put it out? A patient with Parkinson disease is allowed to have more than one kind of postural tremor. Dirkx and colleagues studied 73 people with tremulous Parkinson disease using forearm EMG in two medication states. For the postural tremors they considered three features together. How much did the frequency differ from rest? Did the amplitude fall after adopting the posture? How much did the tremor respond to dopamine replacement? [@16]

{{clusters}}

The less common cluster is important on rounds. An immediate, faster postural component could persist while the resting component improves. If you rate only the hand held out, the patient can appear to have failed a treatment that helped the hand in his lap. Repeat the task that prompted the original complaint. Carrying a plate across a room and resting a hand on a knee are different requests. [@1,16]

The comparison has a limit built into the method. Response to dopamine was one of the variables used to form the groups. Finding that those groups differed in dopamine response is hardly an independent prospective prediction of what a new patient will do. And everyone entered with Parkinson disease. The proportions say very little about a waiting room full of undiagnosed shaky hands. [@16]

## Four ways to make a shaky hand less mysterious {#limit}

Look for subtle dystonic posturing, a preferred direction and a position where tremor quiets. Ask about medication changes and stimulant exposure. Examine for bradykinesia and rigidity away from the oscillating joint. Finally, test reproducible distractibility or a change toward a rhythm tapped by the other hand. [@1,3,7,8]

Entrainment means the frequency takes on an externally imposed rhythm. Functional tremor is diagnosed using positive features of inconsistency or incongruence. A validation study combined recordings during different postures, loading, several tapping rates and rapid movements of the other hand. A single distracted moment in a noisy clinic has done considerably less work than that battery. Functional symptoms can coexist with another movement disorder. [@3,6]

Essential tremor under the MDS syndrome definition requires bilateral upper limb action tremor for at least three years without other defining neurologic signs such as parkinsonism, dystonia or ataxia. A short history of otherwise isolated action tremor may need time and reassessment. Three years is a classification convention. It is an awfully long time to withhold help with a coffee cup. [@1]

### Make the other hand earn its keep

Ask him to tap a comfortable rhythm with the left hand. Check that he can actually do it. Change the pace and watch both hands. If he continues at his original pace, there has been little in the way of a frequency challenge. If the right hand quiets, note whether he changed its position or pressed it against his leg. A surprisingly effective tremor suppressor is the side of a chair. [@3,6]

Now distinguish three outcomes. The right tremor becomes smaller while keeping its rate. It stops briefly with a rapid left reach. Or its rate repeatedly shifts toward a series of prescribed rhythms while you verify the left hand follows them. Only the last description establishes the frequency change we set out to test. Keep track of mirror movements and listen for a speed that is a multiple of the requested rhythm. A laboratory recording helps when the distinction matters. [@3,6]

<details class="dig" markdown="1">
<summary>How much confidence did the formal battery earn?</summary>

Schwingenschuh and colleagues recruited 38 patients with functional tremor and 73 with other tremors for a validation study. Raters blinded to the clinical diagnosis used a predefined threshold of three points out of ten. The team reported 89.5% sensitivity and 95.9% specificity. With those denominators the rounded figures correspond to about 34 of 38 correctly identified and 70 of 73 correctly classified in the comparison group. [@6]

The protocol included tapping at 1, 3 and 5 Hz, loading, rest, posture, action and rapid movements of the less affected hand. The attractive percentages belong to the combination. They do not belong to the three seconds during which he stopped shaking to look for his glasses. A positive diagnosis deserves a demonstrable examination finding that you can explain to him. [@1,3,6]

</details>

### Write the observation another neurologist can repeat

Record the support under his right arm, the moment you started timing, the duration you watched and whether the pause recurred. Compare the returning oscillation with the one in his lap. Then ask what actually brings him in. Does the fork spill food on the way to his mouth? Does writing pull the wrist into a particular posture? Does the tremor stop him doing anything, or has the family noticed that the hand is getting slow? [@1,7,8]

That last question earns a separate examination. Stabilize the rest of the limb enough to see deliberate thumb and finger contacts. Compare their opening width over the series. Look again for rigidity when the oscillation quiets. If the only abnormality is a rhythmic movement, record that uncertainty and follow the evolution. In clinic we are about to get two additional findings. [@1,8]

One last control is almost embarrassingly simple. Go back to the initial supported position. Does the same movement reappear while his attention is on the conversation? If the resting tremor has disappeared for the rest of the visit, you have lost the comparison that made the first transition so useful. Describe which attempts reproduced the sequence and how long the arm was supported between them. His family may have seen the same transition a hundred times over breakfast. Asking them to describe one of those breakfasts is often more useful than asking whether the tremor is “constant.” [@1,2,3]

## The left hand keeps its size {#return}

His left taps stay large. Right taps slow and shrink, with two interruptions. There is right wrist rigidity even between bursts of tremor. The repetitive movement exam in [the preceding chapter](bradykinesia.md) has changed the interpretation of the first eight seconds. [@8]

{{recheck}}

<a class="continueCase" href="#callback">Return the call →</a>

## The answer {#callback}

> “It pauses when he raises the arm and returns after he holds it there. That’s re-emergent tremor. His right taps slow and shrink, and the wrist stays rigid between bursts. That combination points to parkinsonism. We still need the cause.”

**Handoff.** Document side, rest support, delay, tasks, medication exposures and functional impact. Arrange movement assessment and reassess promptly if the course changes. [@1,8]

[Return to the call](#call) · [Tremor evaluation](../presentation/tremor.md#what-to-do-in-order)

## Change the trace {#rounds}

<details markdown="1">
<summary>You count 15 complete oscillations in three seconds. Which disease is that?</summary>

Five hertz describes frequency. Several syndromes overlap at that frequency. Start with activation condition and associated signs. [@1,3]

</details>

<details markdown="1">
<summary>Doubling inertia leaves the peak unchanged. Did you prove a central oscillator?</summary>

Check compensatory stiffness and other spectral peaks. A stable peak is useful evidence in context. [@3,4]

</details>

## Glossary {#glossary}

**Latency.** Time between the defined start of posture and tremor onset.

**Hertz.** Complete cycles per second.

**Entrainment.** Coupling of oscillation frequency to another imposed rhythm.

## Source notes {#sources}

{{refs}}
