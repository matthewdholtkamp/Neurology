---
title: "Cerebral metabolism, oxygen delivery and ischemic thresholds"
description: "“His sat is 100%. Why can’t he name a pen?” A delayed deficit after aneurysm repair and a request to transfuse to 10."
template: "physiology.html"
updated: "27 December 2026"
number: "04"
headline: "Cerebral oxygen delivery"
minutes: 14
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

## What stops first when delivery fails? {#threshold}

A firing neuron spends energy restoring ion gradients after activity. Synaptic signaling costs energy too. Oxygen supports the production of adenosine triphosphate (ATP), the fuel used by pumps such as the sodium–potassium pump. Suspend signaling and a cell may still maintain its membrane gradients for a time. Lose the gradients and potassium escapes, sodium accumulates and [water follows](cerebral-edema.md#water). [@6,9]

In 1977 Astrup and colleagues studied baboon cortex. They stimulated a sensory pathway and looked for the electrical response. They also measured local flow and extracellular potassium. The evoked response vanished at a higher flow than the large potassium rise. The two electrodes were watching different failures. [@9]

Switch from the electrical experiment to the awake animal. Watch what changes when the occlusion lasts longer.

{{thresholds}}

In awake monkeys, Jones and colleagues could observe paralysis and later look for tissue injury. Flow associated with irreversible damage depended on the duration of occlusion. Neither experiment hands us a universal human threshold. Even at the same measured flow, lowering hemoglobin would alter oxygen delivery. [@9,10]

This gap between losing function and losing tissue is the reason a patient who cannot speak now might recover language if perfusion improves. [Chapter 5](ischemic-penumbra.md#tissue) asks what our scans can see of that interval.

## What happened when someone actually gave blood? {#pet}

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
