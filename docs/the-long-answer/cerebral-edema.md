---
title: "Cerebral edema and the blood–brain barrier"
description: "“Should we get her sodium to 155 first?” A hemisphere is running out of room. Follow the water from a swollen cell to the operating room."
template: "physiology.html"
updated: "27 December 2026"
number: "03"
headline: "Cerebral edema"
minutes: 14
diagram: "cerebral-edema"
alt: "A capillary wall with a tight junction between endothelial cells, a vesicle inside one and astrocyte endfeet outside"
caption: "The blood–brain barrier"
aliases: ["edema physiology","blood brain barrier","ionic edema","vasogenic edema","cytotoxic edema","BBB physiology","hemicraniectomy trials"]
guides: {"Elevated ICP":"neurocritical-care/increased-icp/#rapid-approach","Acute stroke":"stroke/#acute-stroke-checklist-what-i-want-done-in-order","Chapter 2 · Volume":"the-long-answer/intracranial-pressure/#volume"}
study_sections:
  - {"id":"call","label":"The overnight call","short":"Bed 8","group":"At the bedside"}
  - {"id":"scan","label":"Where did the CSF go?","short":"Repeat CT"}
  - {"id":"wall","label":"What the dye proved","short":"The barrier","group":"The water problem","aliases":["endothelial transcytosis"]}
  - {"id":"water","label":"A cell or a hemisphere?","short":"Water balance","group":"","aliases":["Klatzo"]}
  - {"id":"channel","label":"A two-way channel","short":"Aquaporin","group":"","aliases":["AQP4"]}
  - {"id":"gradient","label":"The problem with 155","short":"Osmosis","group":"Decisions","aliases":["van ’t Hoff"]}
  - {"id":"operation","label":"What survival means","short":"Surgery","group":"","aliases":["DESTINY II","HAMLET"]}
  - {"id":"callback","label":"The callback","short":"Callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “Should we get her sodium to 155 first?” {#call}

Bed 8 is 54, independent before a large right middle cerebral artery (MCA) infarct. It’s hour 30. An hour ago she could tell you her name and lift her right arm. Now she needs repeated stimulation to open her eyes. Her left side was already weak. Sodium is 147 mmol/L.

**Call neurosurgery and neurocritical care now.** Go to the bedside. Assess airway, breathing and circulation, check glucose, pupils and the change in exam. Arrange an emergency head CT and prepare for definitive care in parallel. If she’s herniating, start rescue treatment immediately while arranging imaging and surgery. A sodium result has no place in the phone tree. [@1,2]

[Open the emergency ICP guide](../neurocritical-care/increased-icp.md#rapid-approach) · [Jump to the callback](#callback)

The nurse’s instinct makes sense. Concentrate the blood and water can leave the brain. So why can’t we pick a concentration, get there and see what happens?

<a class="continueCase firstCase" href="#scan">Follow bed 8 to CT →</a>

## Where did all that black space go? {#scan}

There’s no new hemorrhage. The grooves over the right hemisphere have nearly disappeared, the right lateral ventricle is compressed and the septum has moved 7 mm to the left. Earlier today the grooves were shallow but still visible. She’s more difficult to wake.

Those black spaces contained **cerebrospinal fluid (CSF)**. As tissue expands, some CSF can move out of the skull. Intracranial venous volume can also fall. By the time you can measure a satisfying amount of midline shift, considerable displacement may already have occurred. A study of serial CT scans actually counted the disappearing CSF. [@3]

Compare the two right hemispheres by looking at the space around them. The patient’s right is on your left.

{{reserve}}

[Try the same exercise on the CT in Figure 1 of this separate published case](https://pmc.ncbi.nlm.nih.gov/articles/PMC5534693/). Start with the frontal horns. The compressed right frontal horn has been pushed all the way across the original midline. [@20]

It’s [Chapter 2’s volume problem](intracranial-pressure.md#volume) again. This time the extra volume is in the brain itself. A shift measurement describes geometry. The change in alertness makes it urgent. **Seven millimeters is a finding in this case, not a surgical cutoff.** [@1,3]

<div id="ct-case" class="bridge bed" markdown="1">
<div class="btag">Bed 8 · Hour 30</div>

Her declining arousal and CT fit dangerous swelling. While the surgical team evaluates her, the ICU team starts rescue osmotherapy under its emergency protocol. They’re also reviewing sedation, seizures and metabolic contributors. The surgeon needs her baseline function, onset time, imaging and exam trend now. [@1,2]

<a class="continueCase" href="#bridge">What happens after the rescue dose? →</a>

</div>

## Who actually found the barrier? {#wall}

Give an animal a dye through the circulation. Almost everything changes color except the brain. One explanation is that the cerebral vessels exclude the dye. Another is that the dye simply doesn’t stain brain very well.

The second explanation mattered to Paul Ehrlich, who usually gets credit for the first. Experiments putting dye directly into the fluid around the brain showed it could stain neural tissue. Goldmann’s work became famous. Others had already done relevant experiments. A century of lectures has been remarkably efficient at resolving the priority dispute by leaving out most of the contestants. [@4]

Even a beautifully blue brain won’t tell you **where along the route the dye stopped**. In 1967 Reese and Karnovsky injected mice intravenously with horseradish peroxidase, an enzyme they could localize by an electron-dense reaction product. Find the product in the lumen. Follow it into the cleft between adjacent cells. See where it stops. [@5]

Trace the two ways a large molecule could cross the capillary lining. Then compare the diagram with [the original electron micrographs](https://pmc.ncbi.nlm.nih.gov/articles/PMC2107213/).

{{wall}}

The **endothelium** is the lining in contact with blood. Tight junctions restrict passage *between* cells. Tiny packets called vesicles can carry material *through* a cell, a process called transcytosis. Healthy brain endothelium keeps that traffic remarkably low. Astrocyte endfeet and other neighbors help maintain this specialized lining. The endfeet are on the tissue side. A tracer stopping at one seam tells us little about transport through the rest of the wall. [@5,6,14]

<details class="dig evidence" markdown="1">
<summary>Can the barrier leak with the junctions still in place?</summary>

Suppose the endothelium is ferrying material across in tiny membrane pockets called **caveolae**. Knocking out a protein and finding a leak tells us surprisingly little about the route. What happens if we also remove the ferry? [@6]

In [Andreone’s Figure 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC5474951/#F6), compare the mouse capillary micrographs in C–D and G–H and look for vesicles. Then check for tracer outside the vessel in L and N. [@6]

<div class="paired"><div><b>Lose MFSD2A</b>Loss of lipid transport changes the endothelial membrane. More caveolae form and tracer escapes.</div><div><b>Also lose caveolin-1</b>Disabling caveola formation brings vesicle density and tracer leakage back toward control despite the missing transporter.</div></div>

That second intervention implicates a route through the cell. A junction can look quite respectable while the neighboring cell is running a delivery service. [@6]

Knowland’s group temporarily occluded the MCA in mice. They saw more vesicle transport by six hours and much later structural disruption of junctions. The timing belongs to their preparation. We wouldn’t use hour 30 to declare which route is open in bed 8. [@7]

</details>

There’s another problem. Water can move even across endothelium that still excludes the tracer. Does a cell have to wait for a protein leak to swell?

## Can a cell swell without enlarging the brain? {#water}

Yes. Deprive tissue of oxygen and fuel, and pumps that use adenosine triphosphate (ATP) lose ground. Sodium accumulates inside cells, other ions redistribute and water follows the effective osmotic gradient. The extracellular space shrinks. For a moment imagine the entire process taking place in a sealed jar. **The cells have gained water. The jar has gained nothing.** [@8,9]

Move water into cells. Then allow new fluid into the tissue. Watch the total.

{{balance}}

Klatzo’s 1967 distinction between **cytotoxic** and **vasogenic** edema gave us names for two different observations. To explain the expanding hemisphere, it helps to add the intermediate question in the middle row. [@8,9]

{{types}}

In bed 8, the tissue gained water. Where could it have come from? Cellular uptake can deplete extracellular sodium, helping sustain inward transport from blood. Electrolytes and water can enter before large amounts of plasma protein escape. As barrier injury progresses, protein-rich fluid can also accumulate outside cells. These mechanisms overlap within one scan. They are terrible at observing shift change. [@7,9]

<details markdown="1">
<summary>What if the extra water came from the CSF?</summary>

Mestre and colleagues followed tracers in mice after arterial occlusion. A wave of cellular depolarization and vascular constriction accompanied rapid influx of CSF along vessels. If water moves from a nearby CSF space into tissue, tissue volume can rise without the same increment in total intracranial water. Specify the boundary before doing the arithmetic. [@10]

That experiment challenges the idea that all early incoming water must have crossed from blood. It cannot partition this woman’s edema into percentages from each source.

</details>

We now have an explanation for both parts of her CT. Water can accumulate in tissue as the visible CSF spaces get smaller.

## Why would blocking a water channel make edema worse? {#channel}

Aquaporin-4 is a water channel concentrated in astrocyte endfeet. It makes water movement easier in either direction. Which way is useful depends on where the excess fluid starts and where it can go.

Choose the preparation first. Predict what deleting the channel would do.

{{aqp}}

In one setting a channel can accelerate entry. In another it can help clear excess extracellular fluid. A knockout mouse has been missing the protein all its life. It hasn’t been given a drug at 2 a.m. [@11,12]

The distinction matters for the drug question in bed 8. A mechanism worth testing can still disappoint at the bedside.

<details markdown="1">
<summary>A recent test of a very plausible mechanism</summary>

The SUR1–TRPM4 channel can contribute to ionic swelling after injury. CHARM studied early IV glibenclamide in large hemispheric infarction. Its primary analysis in adults aged 18–70 did not demonstrate a better distribution of disability at 90 days. The trial ended early, limiting precision. It tested an ion channel intervention, separate from the aquaporin experiments. [@9,19]

</details>

## What does a sodium of 155 buy us? {#gradient}

Start with a membrane that lets water through but holds back a solute. Extra particles on the blood side favor water movement toward blood. **Van ’t Hoff’s law** gives the pressure that would oppose this osmotic tendency in a dilute ideal solution. A reflection coefficient, σ, discounts the effect when the solute can get through. [@13,14]

**Effective osmotic pressure difference ≈ σ × R × T × ΔC.** R is the gas constant, T the absolute temperature and ΔC the difference in particle concentration across this particular membrane. At body temperature, one extra milliosmole per liter across an ideal barrier gives about 19.3 mm Hg.

Keep the concentration difference fixed. Let the membrane become less selective.

{{osm}}

**That is not a predicted fall in intracranial pressure (ICP).** Actual water flux also depends on pressure opposing movement, available surface, water permeability and how long the gradient lasts. A serum sodium reports one ion on one side. Multiplying 155 minus 147 by 19.3 would produce an impressively precise answer to a question we didn’t ask. [@13,14]

<details markdown="1">
<summary>Check the units</summary>

At 310 K, use R ≈ 0.08206 L·atm/(mol·K). Multiply by 0.001 osmoles/L and 760 mm Hg/atm. With full reflection the result is 19.33 mm Hg. This example uses osmolarity per liter. A clinical lab commonly reports osmolality per kilogram of water. The slider describes a single modeled solute.

</details>

For ischemic stroke with decline from swelling, the 2026 American Heart Association/American Stroke Association guideline supports osmotic therapy as a bridge to surgery. The Neurocritical Care Society allows either hypertonic saline or mannitol initially, with selection informed by circulation, electrolytes, renal status and local protocol. Studies targeting sodium in a range such as 145–155 have inconsistent results. Avoid scheduled preventive mannitol. [@1,2]

**Before the bolus**, verify concentration and approved IV access with the local protocol. Track volume status and renal function. With hypertonic saline, watch for rising sodium and chloride. With mannitol, follow the osmolar gap. No single lab cutoff guarantees a safe repeat dose. [@2]

<div id="bridge" class="bridge bed" markdown="1">
<div class="btag">Bed 8 · After treatment</div>

She opens her eyes to voice again, briefly. Sodium is now 150. Keep reassessing arousal, pupils, airway and hemodynamics and follow electrolytes and renal function. A transient response can buy time. The sodium alone cannot tell us how much water moved. Don’t cancel surgical evaluation or redose reflexively to reach 155. Escalate immediately for renewed decline. [@1,2]

<a class="continueCase" href="#operation">Join the discussion with her family →</a>

</div>

## What do we mean when we tell her family surgery works? {#operation}

A **decompressive hemicraniectomy** removes a large section of skull on one side and opens and expands the covering of the brain. Swollen tissue gets room to expand outward. The infarct remains. Those two sentences belong next to each other when we talk about outcomes. [@1,16]

In three European trials the investigators agreed to pool results for a defined group. Ninety-three patients aged 18–60 with a large space-occupying MCA infarct were treated within 48 hours. Our patient is close enough to ask what happened to them. [@16]

Read the endpoints from broadest to narrowest. **Modified Rankin Scale (mRS)** 4 can mean needing help with walking and bodily needs. At 3 a person needs some help but can walk without another person’s assistance. Independence is usually counted at 0–2.

{{survival}}

At one year 78% of the surgery group were alive versus 29% of controls. The 75% with mRS 0–4 after surgery includes people who need help getting out of a chair and going to the bathroom. The family asking “Will she be able to live by herself?” hasn’t had its question answered by that number.

**Why the urgency at hour 30?** The strongest early evidence concerns intervention within 48 hours. HAMLET allowed treatment up to 96 hours. Mortality fell in the overall trial but the primary functional endpoint did not improve. Some early participants also appear in the pooled analysis. We can’t count the same people twice, or infer that waiting is safe. If first called later, still escalate for individualized surgical assessment. [@1,16,17]

### Change one fact. She’s 74.

DESTINY II randomized older adults within 48 hours. At six months mortality was 33% with surgery versus 70% with medical care. Survival with mRS 0–4 was 38% versus 18%. **No participant in either arm reached mRS 0–2 at that assessment.** Most survivors needed substantial assistance. Different patients, different follow-up. Keep the urgent consultation and change the prognosis discussion. [@18]

Ask what activities she valued, what dependence she would accept and whether she had expressed wishes about life-prolonging treatment. A family can reasonably want to know both whether she might survive and what that survival could look like.

<a class="continueCase" href="#callback">Hear what the team tells the nurse →</a>

## “Do we wait for 155?” {#callback}

> “No. She’s a little easier to wake after treatment, but the swelling is already pushing the brain across midline. Keep preparing for the OR while neurosurgery and I speak with her family. Watch her exam and airway continuously. Call me immediately if she gets sleepier again or a pupil changes.”

The brief improvement doesn’t reset the clock. At hour 30, she’s still within the first 48 hours studied for early decompression. That’s a reason to act now. [@1,16,17]

**Handoff.** Previously independent, right MCA infarct, declining arousal at hour 30, new shift without hemorrhage. Brief response to rescue therapy. After discussing survival and likely dependence in light of her wishes, her surrogate elects surgery. On return from the OR, establish a fresh exam as sedation permits, review postoperative imaging and continue neurocritical monitoring. No promise about her eventual independence.

[Return to the original call](#call) · [Open the emergency guide](../neurocritical-care/increased-icp.md#rapid-approach)

## Three ways to get fooled on rounds {#rounds}

<details markdown="1">
<summary>If the scan says “vasogenic,” should I give dexamethasone?</summary>

Find the cause. Steroids can temporarily relieve symptoms from edema around a brain metastasis. They should not be used to treat swelling from this large ischemic stroke. The adjective in the radiology report cannot prescribe. [@1,15]

</details>

<details markdown="1">
<summary>Could she have dangerous swelling before the midline moves 7 mm?</summary>

Yes. Compare arousal, pupils, sulci, ventricles and cisterns with the prior exam and CT. The surgical discussion starts with the trajectory and risk, well before an arbitrary measurement. [@1,3]

</details>

<details markdown="1">
<summary>What would make the next osmotic dose a particularly poor reflex?</summary>

An improving exam with only a sodium number left to pursue, or emerging renal, electrolyte or volume problems. Reassess the clinical indication and safety. New deterioration demands immediate reassessment and escalation, including definitive treatment. [@1,2]

</details>

## What crossed which boundary? {#glossary}

**Blood–brain barrier.** Selective properties of brain microvascular endothelium, maintained with neighboring cells.

**Cytotoxic, ionic and vasogenic edema.** Cellular swelling, entry of electrolytes and water into tissue, and extracellular accumulation with increased permeability to plasma proteins. Several can coexist.

**Transcytosis.** Transport across a cell in vesicles.

**Reflection coefficient.** How effectively a barrier excludes a particular solute for osmotic purposes, from zero to one in this model.

**Malignant MCA infarction.** A large hemispheric infarct with life-threatening swelling. The word describes the course.

**mRS.** Modified Rankin Scale, from 0 for no symptoms to 6 for death.

## Follow the water back to the papers {#sources}

{{refs}}
