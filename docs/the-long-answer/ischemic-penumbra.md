---
title: "The ischemic penumbra and collateral circulation"
description: "“The core is 78 mL. Should I cancel the transfer?” An M1 occlusion, some very late contrast and a trial criterion still answering the phone years after enrollment closed."
template: "physiology.html"
updated: "1 January 2027"
number: "05"
headline: "The ischemic penumbra"
minutes: 22
diagram: "ischemic-penumbra"
alt: "Surface connections let blood from a neighboring artery enter branches beyond a blocked artery"
caption: "Pial collateral flow"
aliases: ["penumbra physiology","pial collateral circulation","CT perfusion mismatch","DEFUSE 3 criteria","SELECT2 trial","core overestimation"]
guides: {"Thrombectomy":"stroke/#reperfusion-step-2-endovascular-thrombectomy-lvo","Acute stroke":"stroke/#acute-stroke-checklist-what-i-want-done-in-order","Chapter 4 · Thresholds":"the-long-answer/oxygen-delivery/#threshold"}
study_sections:
  - {"id":"call","label":"The transfer call","short":"Transfer","group":"At the bedside"}
  - {"id":"tissue","label":"What can recover?","short":"Viability","group":"What keeps tissue alive"}
  - {"id":"detour","label":"The long way around","short":"Collaterals","group":"","aliases":["leptomeningeal collaterals"]}
  - {"id":"phase","label":"Watch contrast arrive","short":"CTA phases","group":"","aliases":["multiphase CTA"]}
  - {"id":"maps","label":"What the colors mean","short":"Perfusion maps","group":"Reading the study","aliases":["Tmax","relative CBF"]}
  - {"id":"quality","label":"When the map lies","short":"Artifacts","group":"","aliases":["ghost core"]}
  - {"id":"mismatch","label":"The mismatch arithmetic","short":"Mismatch"}
  - {"id":"trial","label":"Who got randomized?","short":"Evidence","group":"Decisions","aliases":["MR CLEAN-LATE","ATLAS thrombectomy"]}
  - {"id":"callback","label":"The callback","short":"Callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “We’re over 70 mL. Should I cancel the transfer?” {#call}

At 6 a.m. a referring emergency department calls about a 68-year-old woman who woke up aphasic with right-sided weakness. Last known well at 8 p.m., ten hours ago. She was independent without symptoms before this. Her National Institutes of Health Stroke Scale (NIHSS) score is 17.

**Keep the transfer moving. Activate the receiving thrombectomy team now and send the images.** The CT shows no hemorrhage or significant mass effect. CT angiography (CTA) shows an occluded left M1, the first segment of the middle cerebral artery. Review IV thrombolysis eligibility with the stroke team in parallel using the available images. Don’t hold the ambulance for MRI or a repeat color map. [@1]

[Open the thrombectomy pathway](../stroke/index.md#reperfusion-step-2-endovascular-thrombectomy-lvo) · [Jump to the callback](#callback)

The **Alberta Stroke Program Early CT Score (ASPECTS)** is 5. Start with ten regions and subtract a point for each with early ischemic change. The regions are different sizes. Losing five points does not mean losing half a hemisphere. [@2]

Read the two volumes separately. Which one did the caller compare with 70?

{{docket}}

**At 6:04 a.m.** the stroke team documents no IV thrombolytic. The corrected perfusion pathway for wake-up stroke within nine hours of the midpoint of sleep, or 4.5–9 hours from last known well, requires **salvageable tissue and ineligibility for thrombectomy**. She’s a thrombectomy candidate. Her 78 mL estimate also exceeds EXTEND’s core criterion (under 70 mL). No other IV pathway is established here. This restriction is specific to that extended window. Neither finding cancels the transfer. [@1]

This patient fits the major features of a selected group for whom the 2026 US stroke guideline recommends endovascular thrombectomy (EVT). The decision still requires patient and image review. The referring physician remembers a real cutoff. So why are we accepting her? [@1,15]

<a class="continueCase firstCase" href="#cta-case">Follow the transfer and review the CTA →</a>

## How much brain is still worth reaching? {#tissue}

A completely silent patch of cortex poses an inconvenient question. Is nothing happening because the cells are dead, or because the cells are busy staying alive?

**Ischemic penumbra** is tissue threatened by inadequate blood flow that may still recover if perfusion improves in time. **Infarct core** refers to irreversibly injured tissue. An imaging estimate of core is a prediction about that biology. **Benign oligemia** means reduced flow in tissue likely to survive even without immediate reperfusion. All three can live downstream of one clot. [@3,4,5,10]

In [Chapter 4](oxygen-delivery.md#threshold) the electrical response in baboon cortex disappeared before a major rise in extracellular potassium. Astrup and colleagues already called this interval an *ischemic penumbra* in their 1977 abstract. The 1981 paper developed the idea. The first penumbra had no color palette. [@3,4]

<details class="dig evidence" markdown="1">
<summary>What would the electrodes have called dead?</summary>

The [1977 experiment](https://pubmed.ncbi.nlm.nih.gov/13521/) asked whether the loss of an evoked cortical response coincided with a large potassium release. Astrup’s group occluded the middle cerebral artery in baboons, lowered systemic pressure and measured local flow, evoked responses and extracellular ions. Read the order of failure before looking at any cutoff. [@4]

<div class="paired"><div><b>First · evoked response disappears</b>The cortex stops answering the stimulus. The large extracellular potassium rise has yet to occur.</div><div><b>At still lower flow · potassium rises</b>The potassium gradient across the membrane is failing. A silent recording alone couldn’t distinguish these states.</div></div>

An important part of the experiment was turning flow back up. Under some conditions the response returned. Silence was a lousy death certificate. This is the inference behind the word *penumbra*. The scanner in our transfer case tracks contrast. It never measured either of those electrical events. [@3,4,10]

</details>

<details markdown="1">
<summary>How do you prove that human tissue was alive before it died?</summary>

One approach is to register an early metabolic image to a late image showing where infarction ultimately occurred. In a 1996 study, eight patients underwent positron emission tomography (PET) 7–17 hours after onset. Some tissue destined for infarction still had substantial oxygen metabolism on the first scan. [@5]

It’s compelling evidence that injury can evolve over hours. The investigators couldn’t repeat the same stroke in the same person with immediate reperfusion to see exactly which voxels would have survived.

</details>

Why would there be any metabolism ten hours after loss of a major artery? Find the other end of the plumbing.

## Can blood go backward? {#detour}

Branches of neighboring arteries meet through small surface vessels called **leptomeningeal or pial collaterals**. Normally the pressures at either end may be close. Occlude the left M1 and pressure beyond the clot falls. Now blood can cross from adjacent territories and run backward along distal middle cerebral artery branches. [@6]

Start at the neighboring artery. Trace the arrow toward the blocked vessel.

{{pial}}

A vessel you can see is a possible route. How much oxygen it delivers depends on the pressure gradient along it, its resistance, the rest of the network and the oxygen content of the blood. That connects [Chapter 1’s flow equation](cerebral-autoregulation.md#laws) to [Chapter 4’s delivery equation](oxygen-delivery.md#flow).

**Flow through a connection ≈ (donor pressure − recipient pressure) / resistance.** Use the local pressures at the two ends. The cuff reading on her arm is neither of them.

Lower the donor pressure while holding the downstream pressure fixed. Then increase resistance.

{{circuit}}

The same clot can coexist with very different residual flow. The principle helps explain why we recognize and address hypotension during transport. It doesn’t give us a target for induced hypertension. Follow the stroke team’s pressure plan. [@1,6]

## Did the contrast get there late, or never? {#phase}

CTA is a photograph taken during passage of contrast. Take it early and a long detour looks remarkably like a road closure. Multiphase CTA samples additional moments after the initial arterial acquisition. Look for how many vessels fill, how far they extend and how far behind the opposite side they are. [@7]

Step through one schematic acquisition. The clot stays put.

{{phases}}

<div id="cta-case" class="bridge bed" markdown="1">
<div class="btag">Transfer · Source images</div>

On later images, some left-sided surface branches fill beyond the occlusion. That makes residual perfusion plausible. The aphasia and arm weakness are still severe, and the proximal artery remains blocked. Send all phases to the receiving team. Delayed collateral filling is no reason to slow down. [@1,7,20]

<a class="continueCase" href="#map-case">Read her perfusion report →</a>

</div>

<details markdown="1">
<summary>Can you put a number on the delay?</summary>

One approach uses the proportion of markedly delayed tissue inside the broader delayed region. The hypoperfusion intensity ratio divides volume with Tmax above 10 seconds by volume above 6 seconds. Tmax is the time to peak of a processed contrast response. We’ll derive it in the next section. With 45 mL above 10 seconds out of 150 mL above 6, the ratio is 0.30. [@8]

DEFUSE 2 used **MR perfusion**. Higher ratios tracked with poorer collaterals and faster infarct growth. [Look at the MR example in Figure 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC4047639/#F3). Our patient’s **CT** report supplies only the denominator. A ratio calculated with an invented numerator has excellent reproducibility and a few other problems. [@8]

</details>

## What did the scanner actually measure? {#maps}

**What did the scanner see?** If we could watch one piece of cortex during the scan, we would see contrast arrive, accumulate and wash out. Everything from there to the word *dead* on the transfer call requires an inference. Let’s find the first one.

During **CT perfusion (CTP)** the scanner repeatedly samples tissue as iodinated contrast passes through. Each tiny volume of tissue supplies a curve of changing attenuation. A selected artery provides an estimate of the input arriving upstream. Software works backward from those curves to estimate what happened within tissue. [@9,10]

**Cerebral blood flow (CBF)** describes blood passing through each minute. **Cerebral blood volume (CBV)** describes blood present at an instant. **Mean transit time (MTT)** is the average passage time. The central volume relationship links them.

**MTT in seconds = 60 × CBV / CBF**, with volume in mL/100 g and flow in mL/100 g/min. A volume of 4 with a flow of 40 gives six seconds. Keep the volume and halve the flow. Now it takes twelve. [@9]

That is **not** the six seconds printed on this report.

<details markdown="1">
<summary>So what is Tmax, exactly?</summary>

Imagine an instantaneous input of tracer. The residue function describes how much remains in tissue over time. Real injections have width, so the software estimates a flow-scaled response by mathematically separating out the measured arterial input. That operation is called deconvolution. **Tmax** is the time to the peak of that estimated response, sensitive to delay and dispersion. It differs from MTT and from time to peak of the raw tissue curve. [@9,10]

An arterial input chosen poorly, a bolus arriving late, patient motion or incomplete acquisition can change the estimate. Software packages can produce different volumes from the same patient.

</details>

### The two labels on the report

**Relative CBF below 30%.** In one common implementation, tissue with very low flow compared with reference tissue is labeled estimated core. Thirty percent of a reference flow of 50 is 15. Thirty percent of 30 is 9. This is a ratio. It has no fixed equivalence to an absolute flow in an animal experiment. [@10,11]

**Tmax above six seconds.** Tmax is the time to peak of the estimated tissue response after accounting for the arterial input. This threshold identifies substantially delayed tissue. Some of that region may already be injured. Calling all of it salvageable would misclassify tissue already in the estimated core. [@10,15]

Compare pink with green in this published example from a different patient. Tap to enlarge.

{{scan}}

<details markdown="1">
<summary>Why was 30% a plausible number?</summary>

Campbell and colleagues compared CT perfusion with closely timed diffusion MRI in 54 patients. Relative CBF performed best among the assessed parameters. The optimal threshold in their data was below 31% of mean contralateral flow. The comparison was against diffusion imaging. The reference standard had its own assumptions about tissue viability. [@11]

Thresholds depend on the algorithm and reference standard. Use the conventions validated for the software in front of you. Avoid reverse engineering an absolute perfusion threshold from a screenshot. [@10]

</details>

### Move the normal hemisphere

The word *relative* has quietly enrolled the other hemisphere in this consultation. Put a tiny volume of tissue on the left at an estimated flow of 14 mL/100 g/min. Use 50 as the reference. Fourteen divided by fifty gives 28%. It acquires the color of estimated core. Now keep the tissue and its blood supply absolutely unchanged and replace the reference value with 40. Our little patch is now at 35% and loses its color. No catheter has yet left the tray.

That calculation isolates the denominator in a ratio. Clinical software selects and processes reference tissue in more complicated ways. The useful question is whether the comparison is credible in this particular head. Severe bilateral vascular disease, an old contralateral infarct or a generally poor bolus should make you inspect the source images before accepting an impressively exact volume. [@10,11]

<details class="dig" markdown="1">
<summary>What did the investigators have to call “truth” to find the best cutoff?</summary>

Campbell and colleagues had 98 CT perfusion slabs from 54 patients. The median gap from CT to MR was thirty minutes. They could register the images and ask whether a particular part of the perfusion study lay inside the diffusion abnormality. Vary the flow threshold and you change the balance between missing abnormal tissue and coloring tissue that looks normal on diffusion. [@11]

Imagine sliding the boundary high enough to call almost the entire hemisphere abnormal. You will find nearly all the diffusion lesion. You will also have recommended a very large funeral for normal white matter. Slide the boundary the other way and the apparent specificity looks wonderful at the cost of overlooking part of the lesion. A receiver operating characteristic curve shows how sensitivity trades against the false positive rate as that boundary moves.

The investigators found an area under this curve of 0.79 for relative flow versus 0.74 for absolute blood volume. Neither number is the fraction of this woman’s colored voxels that will die. The study also tells you where some mistakes came from. In the setting of weak contrast enhancement or white matter disease, low values in noninfarcted white matter reduced specificity. [@11]

Diffusion imaging was a practical reference for injury close to the time of scanning. To identify tissue that would die *despite immediate reperfusion* would require knowing both its future and the exact moment its blood supply returned. The validation study answered a different question. Its result tells me where to start checking the pink map.

</details>

## How do you know the map deserves a vote? {#quality}

Match side and territory to the deficit and CTA. Inspect source images for motion and the time curves for adequate contrast passage. Compare noncontrast CT changes with the automated result. Ask whether the reference hemisphere is a reasonable reference. [@10]

Switch between two acquisitions of a hypothetical bolus. Look at the right edge of the curve.

{{bolus}}

Ending the acquisition before the contrast passes can distort both volumes. A different problem is **ghost core**. The initial CT estimate exceeds the infarct seen later. Overestimation was more common with early imaging and poor collaterals. Prompt reperfusion can also change the final lesion. Check the acquisition, timing and vessels before trusting the number. There’s no standard discount on a large core. [@10,12]

<div id="map-case" class="bridge bed" markdown="1">
<div class="btag">Transfer · Perfusion review</div>

Her clinical deficit, left M1 and delayed territory agree. The acquisition captures the bolus without obvious gross motion. Reported low-flow volume is 78 mL and delayed volume 150 mL. The transfer is already underway. The 72 mL difference and 1.92 ratio meet the old DEFUSE 3 mismatch requirements. The 78 mL core misses its separate size criterion. [@1,10,15]

<a class="continueCase" href="#trial">Which evidence applies to her? →</a>

</div>

## Which of the three boxes did she miss? {#mismatch}

In the DEFUSE 3 approach, subtract estimated core from delayed volume to get **mismatch volume**. Divide delayed volume by estimated core to get **mismatch ratio**. These summary measures assume appropriately processed, anatomically plausible maps. A subtraction by itself cannot check whether the masks actually overlap. [@10,15]

Try her values. Then change just the estimated core from 78 to 69.

{{mismatch}}

At 78, the difference is 72 mL and the ratio is 1.92. Both meet the old mismatch requirements. The estimated core fails the separate **less than 70 mL** criterion. A core of exactly 70 fails it too. At 69, all three numerical conditions are satisfied. That nine-milliliter change alters historical trial enrollment. It does not determine whether we take the call.

### If you subtract two volumes, do you get a place?

Try to point to her 72 mL on a scan. This is harder than pushing the subtraction button. To get a location, you need to know which voxels are counted by *both* measurements. Two separate totals have thrown that information away.

{{intersection}}

In the second example our arithmetic still gives 150 minus 78. What would be wrong with carefully outlining 72 mL on her scan and telling her family this is the portion we can save? We would have made two promises. We would have claimed to know where the two masks overlap. We would also have claimed that everything delayed outside the low-flow region needs the artery opened in order to survive. Neither promise came with the subtraction. [@9,10,15]

<details class="dig" markdown="1">
<summary>What should we do with a patch that appears in the wrong place?</summary>

Open the registered images side by side. Check the orientation and the slice. Is the discordant patch in the territory supplied by the artery that is actually occluded? Does it follow a vascular territory, trace the edge of the skull or line up with an old cavity on the noncontrast scan? A vessel can make an interesting detour. It is rarely interested in outlining the entire inner table of the skull.

Return to the time series. Motion can put a different piece of tissue into the same location from one acquisition to the next. A time curve assembled from different pieces of anatomy ceases to describe contrast passing through a single piece of brain. The algorithm can still supply a number to several decimal places. It is contractually obliged to be more optimistic about the input than you are. [@10]

In this case the receiving team has a left M1 occlusion, a matching disabling syndrome and a noncontrast CT it can review directly. Send the raw studies with the patient. A request for a second look at a technical discrepancy and a request for an ambulance can be placed during the same telephone call. [@1]

</details>

### Can a very late red patch still have been adequately supplied?

Collateral flow can lengthen the route without reducing delivery below the level needed to maintain tissue. A long delay can therefore include tissue that would survive the present occlusion. Conversely, a region that still conducts just enough blood to avoid the low-flow threshold now can go on to infarct if collateral support falls. A single contrast passage cannot watch the rest of the night. [@6,7,8]

This is the clinical version of the problem the animal investigators met when they changed the duration of an occlusion. A threshold that appears to separate two tissue states at one time may perform poorly after a substantially different exposure. That is also why “last known well ten hours ago” and “ten hours at the flow printed on this scan” are different histories. We have evidence for only the first one in the woman on the phone.

## Who was allowed into the trial? {#trial}

**DAWN** selected patients 6–24 hours after last known well whose deficits were severe relative to their estimated core. At her age and NIHSS 17, the relevant core limit was below 31 mL. **DEFUSE 3** selected a perfusion mismatch 6–16 hours after last known well, with the three numerical tests above. Both trials showed substantial benefit in the people they enrolled. Neither randomized this woman’s imaging profile. [@14,15,21]

**MR CLEAN-LATE** asked a different question. Dutch investigators used CTA collateral flow for late selection, excluding patients eligible under their established late-window criteria. Disability outcomes shifted in favor of intervention. It is evidence for that selection approach, with actual collateral flow required for enrollment. [@16]

**SELECT2** enrolled selected internal carotid or proximal middle cerebral artery occlusions within 24 hours with ASPECTS 3–5 or estimated core at least 50 mL on advanced imaging. Here the patient starts to look familiar. [@17]

Compare the chance of independent function *within* each randomized comparison. Then look at what the primary outcome was.

{{outcomes}}

### What does a shift in disability look like to one family?

Take two fictional outcomes at 90 days. In one the patient needs help with walking and basic care. In the other she can walk alone but still needs help managing her affairs. These are approximately grades four and three on the modified Rankin Scale. If the trial counts only whether she reached zero through two, both outcomes go in the same box. Ask her daughter whether being able to get to the bathroom without waiting for someone to come home would have mattered.

A trial using the ordered scale can pick up shifts across the range of disability even when few patients regain complete independence. The same property makes an overall effect estimate a poor substitute for describing the range of eventual outcomes. Neither the odds ratio nor the median tells us how this particular woman’s language will recover. [@17,19]

<details class="dig" markdown="1">
<summary>Why was it useful to get the original scans and individual records back?</summary>

The ATLAS investigators pooled individual records for 1,886 patients from six trials. A central imaging team reassessed ASPECTS and reanalyzed core volumes. This allowed a more comparable question across studies that had used different ways to admit someone to the large-core club. It also preserved the ability to ask how an individual’s imaging related to the outcome in that individual’s trial. [@19]

At 90 days the median disability grade was four in the intervention group and five with medical management. The adjusted generalized odds ratio favoring a better distribution was 1.63, with a 95% confidence interval of 1.42 to 1.88. Resist the temptation to subtract the medians and issue everyone a one-grade improvement. Two distributions can move their middle observation while leaving many people at either extreme.

Now ask the question from the opening call with one number changed. Suppose the estimate of **core** were 150 mL. The uncertainty around that subgroup is much greater, particularly late. The original woman has 150 mL of **delayed tissue**. Her estimated core is 78. Someone reading only the biggest number on her printout could do a fine literature search and still have the wrong patient. [@19]

</details>

In SELECT2 the primary analysis asked whether the **whole distribution of disability** moved in a better direction. It did, with a generalized odds ratio of 1.51 and 95% confidence interval 1.20–1.89. A person who still needs help can have benefited. Conversely, telling the family that independence is likely would be a considerable extrapolation from 20%. [@17]

<details markdown="1">
<summary>Where is the evidence still thin?</summary>

**Who is less well represented?** The guideline flags limits to applying starred recommendations in underrepresented groups, including patients with renal failure, refractory hypertension, a confounded exam or very short life expectancy. A limit on confidence does not create a new automatic exclusion. Check the population for the particular recommendation. [@1]

**What if the referring hospital has no perfusion scanner?** Review the noncontrast CT and CTA with the receiving team now. Advanced imaging can help if immediately available. Observational comparisons found similar rates of independence and a mortality signal favoring perfusion selection. Differences between centers could explain some of that signal. Don’t make a repeat map the price of admission. [@1]

**How much should we trust the volume?** In 48 of 352 SELECT2 participants, the core lab used a measurement of hypodensity on noncontrast CT to estimate core volume. See the corrected methods description in the results. For IV lysis, extensive clear hypodensity explaining the deficit excludes treatment. That judgment requires looking at the scan. A perfusion volume alone cannot make it. [@1,17]

Very few participants in an exploratory SELECT2 analysis had minimal penumbra. The 2026 ATLAS individual patient analysis supports treatment across many large-core profiles but leaves meaningful uncertainty for estimated cores of at least 150 mL, particularly later. The 150 on our report is **delayed volume**. Her estimated core is 78. [@18,19]

</details>

**Today’s decision.** For selected patients 6–24 hours out with proximal internal carotid or M1 occlusion, age under 80, NIHSS at least 6, prestroke modified Rankin Scale (mRS) 0–1, ASPECTS 3–5 and no significant mass effect, the 2026 AHA/ASA guideline recommends EVT. She fits these features. Review the actual images, timing, comorbidities and preferences with the treating center. A late window is an opportunity to proceed urgently. [@1,20]

<a class="continueCase" href="#callback">Give the referring ED the answer →</a>

## “Keep the ambulance?” {#callback}

> “Yes. Send her now. She was independent, last known well at 8 p.m., left M1 occlusion, NIHSS 17, ASPECTS 5 without significant mass effect. No IV lytic after stroke review at 6:04. Send the source images and treatment record. Please call us immediately for deterioration or a change in the exam.”

**During transfer**, relay the agreed BP plan. For planned EVT without IV thrombolysis, maintaining BP at or below 185/110 mm Hg before the procedure is reasonable. Avoid hypotension and abrupt drops. Reassess any change in the exam immediately. [@1]

**Different clock.** During thrombectomy and for 24 hours afterward, the guideline considers BP at or below 180/105 mm Hg reasonable. After IV thrombolysis, the limit is **below** 180/105 for at least 24 hours. A ceiling is not a target to chase. [@1]

**Receiving handoff.** Confirm timing again on arrival. Repeat the exam, review images and hemodynamics and go directly through the receiving team’s EVT pathway. In this case the team proceeds with thrombectomy. After reperfusion document the angiographic result, new exam and ordered pressure range. If reperfusion succeeds (mTICI 2b–3), **do not target systolic BP below 140 mm Hg for the first 72 hours** absent another indication. This warning concerns active lowering. A spontaneously lower pressure does not need to be raised on this basis. New decline warrants immediate assessment for hemorrhage, reocclusion and [swelling](cerebral-edema.md#call). An open artery is one outcome. Whether she can speak is another. [@1]

[Return to the original call](#call) · [Open the stroke pathway](../stroke/index.md#reperfusion-step-2-endovascular-thrombectomy-lvo)

### The artery was open. Why did she stop speaking again? {#after-evt}

**Treat a new deficit as an emergency.** Reactivate the stroke and procedural teams immediately. Recheck the exam, airway, glucose and pressure, establish the last reliable exam and obtain emergency repeat brain and vascular assessment per protocol. Evaluate for bleeding, reocclusion and swelling while the team reviews procedural details. [@1]

For a second call, suppose she could name a pen after reperfusion. Twenty minutes later she cannot name it or lift the right arm. Someone reads you the final angiographic grade. Ask what time that picture was taken. [@1,22]

{{secondcall}}

Bring the two clocks back together. What was the vessel doing when the operator finished, and what is it doing now? What occupied the bright tissue on the repeat scan? A useful callback gives the last good examination, time of decline and what the team is doing to resolve both questions. [@1,22]

## Change the report on rounds {#rounds}

<details markdown="1">
<summary>Same patient, now with major mass effect. Same answer?</summary>

That takes her outside the selected group just described. Escalate immediately for joint stroke, neurointerventional and neurosurgical review, including the swelling emergency. Avoid treating the perfusion ratio as authorization to proceed. [@1]

</details>

<details markdown="1">
<summary>The software reports zero core. Is the ratio infinite?</summary>

Division by zero is undefined. Verify the scan, look at absolute volumes and territory and discuss candidacy immediately. A zero estimate cannot exclude tissue injury. [@10]

</details>

<details markdown="1">
<summary>Both hemispheres show delayed patches, but only one artery is blocked. Add them up?</summary>

Review bolus timing, motion, reference selection and the vascular anatomy. Ask for expert image review in parallel with transfer. Summing artifacts can manufacture a spectacular mismatch. [@10]

</details>

## Which numbers go together? {#glossary}

**M1.** Proximal segment of the middle cerebral artery.

**ASPECTS.** Ten-region score for early ischemic change. Lower scores indicate more regions involved.

**Collateral.** An alternative vascular route supplying a threatened territory.

**Core and penumbra.** Irreversible injury and threatened potentially recoverable tissue. Imaging provides estimates.

**Relative CBF.** Flow expressed relative to reference tissue.

**Tmax.** Time to peak of the deconvolved tissue response. MTT instead describes average transit time.

**EVT.** Endovascular therapy, here catheter-based thrombectomy.

**mRS.** Modified Rankin Scale, from 0 for no symptoms through 6 for death. Scores 0–2 generally indicate functional independence.

## Go back to the scans and trials {#sources}

{{refs}}
