---
title: "Cerebral metabolism, oxygen delivery and ischemic thresholds"
description: "“His sat is 100%. Why can’t he name a pen?” A delayed deficit after aneurysm repair and a request to transfuse to 10."
template: "physiology.html"
updated: "1 January 2027"
number: "04"
headline: "Cerebral oxygen delivery"
minutes: 21
diagram: "oxygen-delivery"
alt: "Capillary blood carries oxygen on hemoglobin. Oxygen diffuses into tissue and reaches a mitochondrion."
caption: "Oxygen exchange"
aliases: ["oxygen extraction fraction","misery perfusion","CMRO2","oxygen metabolism","SAHARA trial","TRAIN transfusion"]
guides: {"Subarachnoid hemorrhage":"stroke/subarachnoid-hemorrhage/#nimodipine-the-delayed-cerebral-ischemia-watch","Acute stroke":"stroke/#acute-stroke-checklist-what-i-want-done-in-order","Chapter 1 · Flow":"the-long-answer/cerebral-autoregulation/#laws"}
study_sections:
  - {"id":"call","label":"The overnight call","short":"Bed 12","group":"At the bedside"}
  - {"id":"change","label":"Name the deficit","short":"Day seven","group":"","aliases":["delayed cerebral ischemia definition"]}
  - {"id":"content","label":"Saturation and content","short":"Oxygen content","group":"From lung to neuron"}
  - {"id":"flow","label":"Delivery per minute","short":"Delivery"}
  - {"id":"fick","label":"What the brain kept","short":"Extraction","group":"","aliases":["Fick principle"]}
  - {"id":"threshold","label":"Two kinds of failure","short":"Thresholds","group":"The experiments"}
  - {"id":"pet","label":"One unit under PET","short":"PET"}
  - {"id":"trials","label":"Transfuse to 10?","short":"Trials","group":"Decisions"}
  - {"id":"callback","label":"The callback","short":"Callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “His sat is 100%. Should I give him blood?” {#call}

Bed 12, day seven after an aneurysmal subarachnoid hemorrhage (SAH). The ruptured aneurysm was coiled and secured. At 2 a.m. he requested a different breakfast. At 2:15 he can’t name a pen, and his right arm drifts. Pulse oximetry reads 100%. Hemoglobin is 8.3 g/dL.

**Activate the acute neurologic change pathway now.** Get neurocritical care and the stroke and neurovascular teams involved. Document last known well, check airway, oxygenation, ventilation, perfusion and glucose, repeat the exam and arrange emergency brain and vascular imaging. Don’t wait for blood to arrive. [@1,2,3]

[Open the SAH guide](../stroke/subarachnoid-hemorrhage.md#nimodipine-the-delayed-cerebral-ischemia-watch) · [Jump to the callback](#callback)

He may have fully saturated hemoglobin, too little oxygen in each deciliter of blood and too little blood reaching his left hemisphere. The pulse oximeter was only hired for one of those jobs.

<a class="continueCase firstCase" href="#change">Go to bed 12 for the repeat exam →</a>

## Why did the nurse bring up breakfast? {#change}

It establishes a specific language baseline fifteen minutes ago. He follows a simple command with his left hand but cannot name or repeat normally. Confirm that this is new. Ask about sedatives, seizures and blood pressure changes. Compare glucose, sodium, oxygenation and ventilation with earlier values.

After SAH, **delayed cerebral ischemia (DCI)** is high on the list at day seven. Look urgently for rebleeding, hydrocephalus, a new arterial occlusion, a seizure or a systemic cause. A noncontrast CT and CT angiogram (CTA) answer different questions. Add perfusion imaging when helpful. Consider electroencephalography (EEG) for suspected seizure or an unreliable exam. [@1,3]

{{timeline}}

For studies, deterioration attributed to DCI can mean a new focal deficit or a fall of at least two points on the Glasgow Coma Scale. Either must last at least an hour, remain unexplained by another cause and be absent immediately after aneurysm treatment. The definition lets investigators count events consistently. **It gives us no reason to wait an hour before evaluating aphasia.** [@2,3]

<div id="image-case" class="bridge bed" markdown="1">
<div class="btag">Bed 12 · First images</div>

No new blood or ventricular enlargement. CTA shows new narrowing of the left middle cerebral artery without a new large vessel occlusion. Perfusion imaging suggests delayed transit on that side. He’s still aphasic. The team treats this as suspected symptomatic vasospasm while looking for other contributors. [@1,3]

<a class="continueCase" href="#scan-case">Would more oxygen fix this? →</a>

</div>

## How can fully saturated blood carry so little oxygen? {#content}

**Saturation** is the fraction of available hemoglobin binding sites occupied by oxygen. **Content** is the amount of oxygen in a volume of blood. Losing half the hemoglobin doesn’t require the other half to be any less saturated.

Arterial oxygen content, **CaO₂**, has two contributions. At full saturation, each gram of hemoglobin carries roughly 1.34 mL of oxygen. A much smaller amount dissolves in plasma in proportion to arterial oxygen pressure, PaO₂. [@4]

**CaO₂ ≈ 1.34 × Hb × SaO₂ + 0.003 × PaO₂.**

Use hemoglobin (Hb) in g/dL, arterial saturation (SaO₂) as a fraction and PaO₂ in mm Hg. The result is mL of oxygen per deciliter of blood. The pulse oximeter estimates saturation (SpO₂). It hasn’t measured the arterial pressure or content.

Give both samples full saturation. Change their hemoglobin, then see how much raising PaO₂ adds.

{{content}}

At Hb 8.3, assumed SaO₂ 1.00 and PaO₂ 100, we have 11.12 mL bound plus 0.30 dissolved. Total **11.42 mL/dL**. At Hb 15 under identical conditions it would be 20.40. Both patients can earn a perfect score on the monitor. [@4]

<div id="scan-case" class="bridge bed" markdown="1">
<div class="btag">Bed 12 · Oxygenation</div>

Verify the signal and ventilation and address hypoxemia if present. The modeled PaO₂ of 100 was an assumption. His pulse oximeter cannot give us regional blood flow. The team is pursuing the symptomatic narrowing now while reviewing the anemia and his hemodynamics. [@1,4]

<a class="continueCase" href="#blood-case">Is a transfusion the next step? →</a>

</div>

### How much oxygen would it take to do hemoglobin’s job?

The oxygen on hemoglobin and the oxygen dissolved in plasma live in rapid communication. A molecule has to leave its binding site and enter solution before it can diffuse into tissue. So why do we spend most of the equation on the fraction that isn’t immediately available to diffuse?

Think about taking a few molecules out of solution in a capillary. The local oxygen pressure falls. Hemoglobin releases oxygen as the equilibrium changes. The dissolved pool can therefore supply far more molecules over the length of the capillary than it contained at the arterial end. It has a very substantial checking account attached to it. In anemia, even if the first sample of plasma has an entirely respectable oxygen pressure, that account is smaller. [@4]

<details class="dig" markdown="1">
<summary>What would it take to replace one gram of hemoglobin using only dissolved oxygen?</summary>

Hold saturation at one in the content equation. Each additional gram per deciliter of hemoglobin can then carry about 1.34 mL of oxygen per deciliter. The coefficient for dissolved oxygen is approximately 0.003 mL of oxygen per deciliter for every mm Hg of oxygen pressure. Divide 1.34 by 0.003. To get the same increment from oxygen dissolved in plasma alone requires an increase of roughly **447 mm Hg**. [@4]

Run the calculation the other way. In our invented sample, doubling PaO₂ from 100 to 200 adds 0.30 mL/dL. At a fixed flow of 50 that buys 0.15 mL of oxygen per 100 g per minute. Doubling the value on the blood gas has bought about a 2.6% increase in delivery. We deliberately started on the flat part of the saturation curve. If many binding sites had been empty, raising the oxygen pressure could have recruited those as well. The answer would be very different.

This is a comparison of the slopes in the equation. The 447 belongs on the back of an envelope. Please leave it there. The question in bed 12 is whether the part of the brain that supplies language can get enough oxygen from the blood actually reaching it.

</details>

One more useful distinction before leaving the blood gas. The units on a partial pressure report how strongly oxygen tends to diffuse down a gradient. The units on content tell us how much oxygen a given volume can deliver. If we want to know the number of molecules crossing a plane in the artery each second, neither number will do the job alone.

## How much arrives each minute? {#flow}

[Cerebral blood flow (CBF)](cerebral-autoregulation.md#laws) is commonly expressed in mL of blood per 100 g of tissue per minute. Content is per **100 mL** of blood. Forget the conversion and you have just supplied the brain with the oxygen budget of a small neighborhood.

**Delivery = CBF × CaO₂ / 100.** The answer is mL O₂ per 100 g of tissue per minute. At an illustrative flow of 50 and content of 11.42, delivery is 5.71. Halve local flow and only 2.86 arrives. We have no measurement of his actual regional flow. [@4,5]

The next calculation needs one more idea. **Oxygen extraction fraction (OEF)** is the share of arriving oxygen taken up by tissue. Suppose the tissue wants to keep using 3 mL O₂ per 100 g each minute. Dial down flow until the arithmetic becomes impossible.

{{delivery}}

The model asks what extraction would be **required** to sustain a fixed demand. Real tissue can run out of reserve long before the display reaches 100%. Oxygen still has to diffuse out of capillaries, through tissue and into mitochondria. Some blood leaves with oxygen still on board. [@4,7]

## How would you find out what it actually used? {#fick}

Take a sample going in and a representative sample coming out. Subtract venous oxygen content (CvO₂) from arterial content. Multiply that difference by flow, using matching units. This application of **Fick’s principle** gives the cerebral metabolic rate of oxygen, CMRO₂. [@4,5]

**CMRO₂ = CBF × (CaO₂ − CvO₂) / 100 = delivery × OEF.**

Keep the arterial content constant. Compare two hypothetical venous samples.

{{venous}}

If flow falls and tissue extracts a larger fraction, oxygen consumption may be preserved for a while. Baron and colleagues used positron emission tomography (PET) to show a region working under just such unfavorable conditions. They called this *misery perfusion*. [@8]

[Look at the paired maps in Figure 5 of this PET review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7554831/). Start with the low right-sided flow, then find the high extraction on the same side. This example is arterial occlusive disease in another patient. It illustrates compensation, without telling us how much extraction reserve bed 12 has left. [@18]

<details markdown="1">
<summary>Where should I get the venous sample?</summary>

That depends on the question. Kety and Schmidt used an inhaled tracer with arterial and jugular blood sampling to estimate global brain flow. Pair that with the oxygen difference to estimate global metabolism. Mixed jugular blood can dilute a striking abnormality in the left hemisphere. A central venous line sampling the body is a different experiment. [@5]

PET can estimate regional flow, extraction and metabolism using tracers. A tissue oxygen probe samples local oxygen tension. The probe could be functioning perfectly in the other hemisphere. Always ask where it sits. [@7,11,17]

</details>

Bed 12 has a focal deficit. Normal global measurements would still leave the most interesting few cubic centimeters unaccounted for.

### How does inhaling an anesthetic measure blood flow?

In the original [Kety and Schmidt paper](https://www.jci.org/articles/view/101994), look at the two concentration curves before looking at the answer. A subject starts inhaling a low concentration of nitrous oxide. The arterial blood brings the gas in. At first the tissue is relatively empty of tracer, so less comes out. As the brain loads up, the venous concentration approaches the arterial one. The gap between the curves shrinks. [@5]

Imagine the apparatus taking a photograph of the last second of the experiment. Arterial and venous concentrations now agree beautifully. By the simplest reading of that photograph, the brain appears to have taken up no gas at all. It has in fact spent the preceding minutes doing exactly that. The missing information is the area between the curves.

<details class="dig" markdown="1">
<summary>Why does a smaller area sometimes mean faster flow?</summary>

Over a short interval, the amount retained is the volume of blood that passed through multiplied by the arterial minus venous concentration. Add those intervals together. If flow is approximately constant, the final amount in the tissue equals flow times the time integral of the concentration difference. Rearrange it and flow is the amount retained divided by the area between the curves. [@5]

Give two theoretical preparations the same final tracer content, say 4 arbitrary tracer units per 100 g. One has an integrated difference of 0.08 tracer units times minutes per mL of blood. Its flow is 4/0.08, or 50 mL per 100 g per minute. The other takes twice the area to acquire the same amount. Flow is 25. In the faster preparation, more blood passes through per minute, so each milliliter can leave behind less tracer.

There’s a fairly substantial technical difficulty with the numerator. We would prefer not to remove the subject’s brain at the end and weigh the gas. The investigators used the relation between gas dissolved in tissue and in blood at equilibrium to infer tissue content from the terminal venous concentration. That makes timing, equilibration and representative venous drainage part of the measurement. A slow region can make the equilibrium assumption particularly awkward. [@5]

</details>

### The vein has a sampling preference

Give two equal pieces of brain the same arterial oxygen content of 12 mL/dL. Let one receive 50 mL of blood per minute and return blood with a content of 8. The other gets only 10 and returns blood with a content of 2. Which tissue gets more votes in the jugular sample?

{{mixing}}

Suppose his local probe looks reassuring while his language worsens. Draw a circle around the tissue that sensor actually samples. Does it include the region you are worried about? Go back to the exam and investigate the change urgently. Even a perfect global average would still give the low-flow territory the smallest vote. [@1,4,5,11]

The low-flow piece is extracting five sixths of what arrives. Its neighbor extracts one third. If flow to the struggling piece falls further, it contributes *even less* to the outflow used to judge its welfare. With no outflow at all it could be the sickest tissue in the head and submit a completely blank ballot. [@4,5,18]

That is why I’d still be standing at the bedside with a pen after a reassuring global oxygen measurement. In a man who was articulating his objections to breakfast fifteen minutes ago, a naming task supplies regional information our sampling system just discarded.

## What stops first when delivery fails? {#threshold}

A firing neuron spends energy restoring ion gradients after activity. Synaptic signaling costs energy too. Oxygen supports the production of adenosine triphosphate (ATP), the fuel used by pumps such as the sodium–potassium pump. Suspend signaling and a cell may still maintain its membrane gradients for a time. Lose the gradients and potassium escapes, sodium accumulates and [water follows](cerebral-edema.md#water). [@6,9]

In 1977 Astrup and colleagues studied baboon cortex. They stimulated a sensory pathway and looked for the electrical response. They also measured local flow and extracellular potassium. The evoked response vanished at a higher flow than the large potassium rise. The two electrodes were watching different failures. [@9]

Switch from the electrical experiment to the awake animal. Watch what changes when the occlusion lasts longer.

{{thresholds}}

In awake monkeys, Jones and colleagues could observe paralysis and later look for tissue injury. Flow associated with irreversible damage depended on the duration of occlusion. Neither experiment hands us a universal human threshold. Even at the same measured flow, lowering hemoglobin would alter oxygen delivery. [@9,10]

This gap between losing function and losing tissue is the reason a patient who cannot speak now might recover language if perfusion improves. [Chapter 5](ischemic-penumbra.md#tissue) asks what our scans can see of that interval.

### Why a silent cortex might still be consuming oxygen

It would be convenient if every milliliter of oxygen used by a neuron produced a corresponding quantity of conversation. A substantial share of signaling work actually consists of putting ions back where they were before the last conversation. Even between messages there are leaks to offset. An axon, its terminals and the cells receiving the signal all contribute costs. [@6]

<details class="dig" markdown="1">
<summary>Can you build an energy budget from a single excitatory current?</summary>

Begin with a current of known size and duration. Multiply amperes by seconds and you get charge. For a pure sodium current, dividing the charge by the charge of a single sodium ion would tell you how many entered. The sodium pump can move three sodium ions outward per ATP hydrolyzed. In an intentionally stripped-down example, restoring the gradient after an inward transfer of three million sodium ions would consume a million ATP molecules through that pump.

Now try the calculation on a real synaptic record. The electrode measures a net current. An inward sodium movement can be partly canceled electrically by an outward potassium movement. The smaller net signal hides traffic in both directions. Add transmitter recycling, calcium handling and activity in surrounding cells and the electrode starts looking like an exceptionally incomplete expense report. This is why an energy budget depends on a model of the underlying fluxes. [@6]

Attwell and Laughlin assembled such a budget for rodent gray matter. Their numerical allocation depends on assumptions about how often cells fire and how much current each event carries. The useful part for our patient is the distinction between the cost of transmitting a message and the cost of maintaining tissue capable of sending another one. The first can fall while the second is still being paid. [@6,9]

</details>

A scan showing low metabolism therefore needs a companion question. Is there less demand, inadequate supply or tissue that can no longer use what arrives? The next experiment changed the amount of oxygen offered and measured what the brain did with it.

## What happened when someone actually gave blood? {#pet}

The blood bank issues a unit to one patient. The PET scanner will give us an answer for each of several pieces of that patient’s brain. Keep track of which one gets counted in the next paragraph. A hundred regions from eight people still leaves us with eight people. [@11]

Dhar and colleagues studied eight anemic patients with SAH using oxygen-15 PET before and after one unit of red cells. This is a much better way to challenge our equation than plugging a higher hemoglobin into it and congratulating ourselves. [@11]

Compare the whole brain with the territory that had angiographic narrowing.

{{pet}}

Global oxygen delivery increased. Measured oxygen metabolism stayed stable. In territories with vasospasm the delivery gain was smaller because flow fell. We changed the amount carried in the blood. Flow was free to have its own opinion. [@11]

<details class="dig evidence" markdown="1">
<summary>Did the extra hemoglobin reach the territory we’re worried about?</summary>

In [Dhar’s Figure 3B](https://pmc.ncbi.nlm.nih.gov/articles/PMC2742367/#F3), find flow first, then delivery. The eight patients each received one unit. The investigators sorted brain regions by angiographic vasospasm. A region is a piece of a patient, which makes counting every region as an independent transfusion trial rather ambitious. [@11]

<div class="paired"><div><b>Whole brain</b>Mean oxygen delivery rose 18%. The global flow measurement did not show a significant fall.</div><div><b>Territories with vasospasm</b>Regional flow fell 7%. Delivery still rose, but by only 10%. These are reported group changes.</div></div>

Now go back to the flow slider. At unchanged oxygen content a 7% flow loss costs 7% of delivery. If content also changes, multiply the two **ratios**. A 15% content gain and a 7% flow loss give 1.15 × 0.93 ≈ 1.07 in a hypothetical region. That calculation cannot recover the mean of individual PET responses. His new aphasia still needs a regional explanation. [@4,11]

</details>

<div id="blood-case" class="bridge bed" markdown="1">
<div class="btag">Bed 12 · Still aphasic</div>

His hemoglobin has been stable near 8.3. There’s no obvious active bleeding. A small study found higher average oxygen delivery after one unit, with a smaller gain in narrowed territories. The team is maintaining normal circulating volume, reviewing pressure tolerance and treating suspected symptomatic vasospasm. The question from the resident is narrower now. “Should we also transfuse everybody like him to 10?” [@1,11]

<a class="continueCase" href="#trials">Compare the transfusion trials →</a>

</div>

## Which transfusion trial enrolled the patient in front of us? {#trials}

**SAHARA** comes closest. Adults with aneurysmal SAH and anemia were assigned to mandatory transfusion at Hb **≤10** or optional transfusion at **≤8** g/dL. At 8.3 our patient would have crossed the liberal trigger. A trigger tells you when to intervene under a trial protocol. A maintenance target is a different instruction. [@12]

Compare the two groups within each trial. Values show the percentage with an unfavorable neurological outcome.

{{trials}}

Look for the vertical line at one. Read the two estimates for functional outcome before you move to the last row. Which pair of point estimates is actually further apart than you expected?

{{intervals}}

<details class="dig" markdown="1">
<summary>Why was the adjusted result in the SAH subgroup different?</summary>

SAHARA randomized 742 patients. Its primary analysis included 725. There were 122 unfavorable outcomes among 364 in the liberal arm and 136 among 361 in the restrictive arm. The observed difference was roughly four percentage points. The reported interval around the risk ratio includes relative reductions as large as 28% and increases up to 9%. “I know these policies produce the same outcome” is a remarkably specific conclusion to extract from that interval. [@12]

In the TRAIN subgroup, the unadjusted neurologic comparison included 57 events in 86 versus 78 in 102. Random allocation doesn’t guarantee that a particular subset will be balanced. Patients in the liberal subgroup were older. In a multivariable analysis, the estimated risk ratio for an unfavorable outcome was 0.83 with a 95% interval of 0.70 to 0.99. The adjusted and unadjusted estimates are quite close. A convention about the second decimal place makes them sound as though they were raised in different households. [@14]

Adjustment can account for measured prognostic differences under the model’s assumptions. It does not turn a subgroup into a second randomized trial, and we cannot add its patients to the entire TRAIN population a second time. A reduction in recorded cerebral ischemia is clinically interesting. The family is entitled to ask separately about recovery six months later. [@13,14]

</details>

Bring the question all the way back to 2:15 a.m. The studies compared transfusion policies over a period of care. None randomized a man at the instant he lost the word “pen” to a unit of blood versus immediate treatment of a symptomatic arterial lesion. Waiting to see whether the unit restores his vocabulary would introduce an experiment of our own.

SAHARA’s risk ratio was 0.88 with a 95% confidence interval of 0.72–1.09. The result leaves room for a useful benefit and for some harm. **We cannot claim the policies were equivalent.** [@12]

**TRAIN** found fewer unfavorable outcomes with a higher transfusion threshold in a mixed brain injury population. Its SAH analysis deserves attention. Of 188 patients with outcome data, 66.3% versus 76.4% had an unfavorable outcome. The unadjusted interval crossed one, the adjusted model favored the higher trigger and fewer cerebral ischemic events occurred in that group. These are patients already counted in TRAIN. [@13,14]

**HEMOTION** studied traumatic brain injury. Its primary outcome difference was uncertain. Quoting it to settle an aneurysmal hemorrhage question requires a considerable amount of diagnostic flexibility. [@15]

A 2026 SAH synthesis estimated about five fewer unfavorable outcomes per 100 with more liberal strategies, with a confidence interval from ten fewer to one more. There is a plausible benefit. There is no precise individual trigger hiding in that interval. None of these estimates isolates a rescue transfusion at the moment this man loses language. [@16]

<a class="continueCase" href="#callback">Call the resident back about bed 12 →</a>

## “So do I hang the unit?” {#callback}

> “Don’t place a standing order to keep him at 10. I’m coming now. Let’s reassess his speech and right arm, pressure and volume status together. Get the neurovascular team back to the bedside for the persistent drift. We’ll decide on blood now with the ICU team using the trend, evidence of ongoing ischemia, bleeding and transfusion risks.”

**Who sets the pressure?** His aneurysm is secured. For suspected symptomatic vasospasm, neurocritical care may trial a monitored rise in systolic pressure. Agree on a patient-specific ceiling and stop for cardiac ischemia or pulmonary edema. Recheck naming and drift with each step. Maintain euvolemia and avoid prophylactic augmentation. [@1]

Check the last enteral nimodipine dose against the pressure trace. Continue enteral dosing if standard measures can manage the hypotension. Significant pressure swings may require a temporary hold with the ICU team. Persistent deficits warrant immediate reassessment for other causes and, with severe vasospasm, neurointerventional evaluation for rescue. [@1,3]

**Handoff.** Last well 2 a.m. Left-sided narrowing without new hemorrhage. Naming improves with monitored pressure support, drift persists. Neurovascular reassessment is underway. Document the tolerated range, exam and next transfusion review. Improvement alone cannot prove the cause.

[Return to the call](#call) · [Open the DCI guide](../stroke/subarachnoid-hemorrhage.md#nimodipine-the-delayed-cerebral-ischemia-watch)

## Change one fact on rounds {#rounds}

<details markdown="1">
<summary>Now he’s hypotensive and actively bleeding. Still debating 8 versus 10?</summary>

No. Activate bleeding and resuscitation protocols, identify and control the source and address perfusion immediately. A stable-anemia comparison cannot direct hemorrhage resuscitation.

</details>

<details markdown="1">
<summary>The CTA looks normal. Have we excluded DCI?</summary>

No. Large-vessel narrowing is only one contributor. Reassess for alternative causes, consider perfusion studies and EEG as appropriate and escalate the ongoing deficit. [@1,3]

</details>

<details markdown="1">
<summary>He names the pen after twenty minutes. Do we erase the event?</summary>

Document onset, duration, treatment and recovery. A transient focal deficit still needs urgent investigation even if it fails a study duration criterion. [@1,2]

</details>

## What did we actually measure? {#glossary}

**SpO₂ and SaO₂.** Peripheral estimate and arterial oxygen saturation. Use a fraction in the equation.

**PaO₂ and CaO₂.** Arterial oxygen pressure in mm Hg and oxygen content in mL O₂/dL.

**CBF and delivery.** Blood flow and oxygen arriving per time, both normalized here to 100 g of tissue.

**OEF and CMRO₂.** Fraction extracted and oxygen consumed per time.

**Vasospasm and DCI.** Arterial narrowing and a delayed ischemic complication after SAH. They can occur separately.

**Euvolemia.** Adequate circulating volume without intentional volume overload.

## From the electrode to the randomized trial {#sources}

{{refs}}
