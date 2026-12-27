---
title: "How neurons generate action potentials"
description: "“Her vision went gray in the shower. Does she need steroids?” A hot bathroom, an old optic neuritis and a nerve impulse that didn’t make the trip."
template: "physiology.html"
updated: "27 December 2026"
number: "06"
headline: "The action potential"
minutes: 13
diagram: "action-potentials"
alt: "Three gaps in a myelinated axon. Local current reaches the next node through an intact segment and leaks across a damaged one."
caption: "Nodes and internodes"
aliases: ["nerve impulse","Nernst potential","voltage clamp","Uhthoff physiology","action potential"]
guides: {"Vision loss":"presentation/neuro-ophthalmology/#what-to-do-in-order","MS relapse":"ms/#acute-relapse-management","Acute stroke":"stroke/#acute-stroke-checklist-what-i-want-done-in-order"}
study_sections:
  - {"id":"call","label":"The shower call","short":"Bed 14","group":"At the bedside"}
  - {"id":"eye","label":"Which eye?","short":"Localization"}
  - {"id":"battery","label":"Why negative inside?","short":"Voltage","group":"Making a spike","aliases":["Nernst equation"]}
  - {"id":"overshoot","label":"Inside a squid axon","short":"Overshoot","aliases":["Hodgkin Huxley"]}
  - {"id":"gates","label":"Why the spike ends","short":"Gates"}
  - {"id":"myelin","label":"Getting to the next node","short":"Conduction","group":"Following the impulse","aliases":["saltatory conduction"]}
  - {"id":"heat","label":"The temperature experiment","short":"Heat","aliases":["Uhthoff phenomenon"]}
  - {"id":"decision","label":"Is this a relapse?","short":"Reassessment"}
  - {"id":"callback","short":"Callback","label":"The callback"}
  - {"id":"rounds","label":"Questions on rounds","short":"Rounds"}
  - {"id":"glossary","label":"Glossary","short":"Glossary","group":"Reference"}
  - {"id":"sources","label":"Source notes","short":"Sources"}
---
<!-- lint: nonclinical -->

## “Same left eye, same gray patch. Do I order steroids?” {#call}

Bed 14 is 36 and has multiple sclerosis (MS). Two years ago she had left optic neuritis, inflammation of the nerve connecting the eye to the brain. Tonight, after a hot shower, the center of the page she was reading went gray. The nurse says it’s improving.

**Go examine her now. Establish onset and last normal vision.** Sudden or unexplained monocular loss, even if it clears, can be retinal ischemia. Activate the emergency eye and stroke pathway for suspected ischemia or a new focal deficit. Don’t wait for cooling to decide that. Hold off on reflex steroids while you establish what happened. [@1,2,3,4]

[Open the vision loss guide](../presentation/neuro-ophthalmology.md#what-to-do-in-order) · [Jump to the callback](#callback)

We have an unusually good laboratory for studying an action potential. Unfortunately it’s a bathroom, so we have to do a history first.

<a class="continueCase firstCase" href="#eye">Follow her back to the bedside →</a>

## What does “left” mean? {#eye}

“Cover the right eye. Now cover the left.” She could see the whole page with the right eye alone. With the left, print near fixation faded and the red bookmark looked washed out. A missing left half of the page with **either** eye would send us behind the optic chiasm, where information from the two eyes has already been sorted by visual field. [@3,4]

Get acuity with correction, color comparison, fields, pupils, fundus appearance, ocular pain and a focused neurologic exam. Look for an asymmetric pupil response when light swings to the affected eye. A normal-looking disc leaves plenty of optic nerve behind it unexamined. Compare with her actual prior measurements. [@4]

{{field}}

<div id="history" class="bridge bed" markdown="1">
<div class="btag">Bed 14 · Reconstruct the onset</div>

The blur built over several minutes in the heat. She has had the identical deficit with exercise since the original attack. No curtain, eye pain or other neurologic change. She’s afebrile. The team reviews her prior eye exam and assesses for competing causes while she cools. The history raises a possibility. It doesn’t clear her of an emergency. [@1,2,3]

<a class="continueCase" href="#cool">What happened when she cooled? →</a>

</div>

Why should an injury from two years ago still care how hot the shower is? Follow one impulse along a retinal ganglion cell’s axon. First, give it a voltage.

## Why is the inside negative? {#battery}

Fill the inside of an imaginary cell with potassium and large negative molecules that can’t get out. Leave less potassium outside. Now provide a path out for potassium alone. Positive charge moves out, leaving the inner surface negative. The developing electrical force pulls potassium back. Eventually the forces balance. Ions still cross in both directions. **Net** potassium current is zero. [@5,6]

The **Nernst equation** gives the inside voltage relative to outside at that balance. For a singly charged positive ion at 37°C, the equilibrium voltage in millivolts is approximately **61.5 × log₁₀(outside concentration / inside concentration)**. The ratio has no units if both concentrations use the same units.

Hold intracellular potassium at 140 mmol/L. Double extracellular potassium from 4 to 8.

{{nernst}}

The potassium equilibrium voltage stays negative. It moves from about **−95 mV to −76 mV**. That’s an 18.5 mV shift before rounding. The membrane of a real neuron also passes sodium, chloride and other ions. Resting voltage depends on which paths are available. We haven’t measured her serum potassium, much less the voltage of her optic nerve. [@5,6]

<details markdown="1">
<summary>How much potassium has to leave to charge a cell?</summary>

Surprisingly little. Separated charges accumulate on the two faces of the membrane, like a capacitor. Charge equals capacitance times voltage change. For an illustrative 10 picofarad patch, a 0.1 volt swing needs 1 picocoulomb of net separated charge. Most of the fluid on both sides remains electrically neutral. Pumps maintain the concentration gradients over many impulses. [@5,6,9]

</details>

## Why was going above zero such a problem? {#overshoot}

Suppose excitation just opens a nonspecific hole. The voltage should collapse toward zero. In 1939 Hodgkin and Huxley threaded an electrode inside a squid giant axon and recorded an inconvenient detail. The inside went **positive** during the spike. An explanation that stopped at zero had run out of voltage before the axon did. [@7]

Hodgkin and Katz then changed the sodium concentration outside the axon. Lowering it reduced the spike’s height. The peak was following the gradient of a particular ion. If sodium is high outside and low inside, its equilibrium voltage is positive. A sudden increase in sodium permeability can pull the membrane toward that positive voltage. [@8]

Follow the membrane through zero. Notice that the peak turns around well before the sodium equilibrium voltage.

{{spike}}

<details markdown="1">
<summary>How did they measure a current that changes the voltage that changes the current?</summary>

A voltage clamp uses feedback to hold the membrane at a commanded voltage and measures the current required to do it. Now time can pass while voltage stays put. After a depolarizing step the investigators could distinguish a transient inward component and delayed outward current. The irony of understanding an action potential by preventing one is worth a moment. [@7,9]

</details>

## Why doesn’t sodium keep coming in? {#gates}

For a simple channel model **current = conductance × (membrane voltage − equilibrium voltage)**. Conductance tells you how readily charge passes. The voltage difference is the driving force. With the usual outward-positive convention, at −60 mV a sodium equilibrium of +60 gives a negative driving force. A potassium equilibrium of −95 gives a positive one. [@6,9]

Choose the same membrane voltage for both ions. Then close the sodium pathway without changing either concentration.

{{drive}}

Sodium channels activate quickly with depolarization. Enough inward current depolarizes neighboring membrane and opens more channels. Sodium channels then inactivate while potassium conductance rises. The membrane repolarizes. Recovery from inactivation takes time. A stimulus arriving too soon finds too few available sodium channels to regenerate the spike. This is the **absolute refractory period**. During relative refractoriness, a larger input may succeed. [@9,10]

<details markdown="1">
<summary>What do m³h and n⁴ actually mean?</summary>

In the 1952 model, available sodium conductance is its maximum multiplied by m³h. The activation variable m rises rapidly and the availability variable h falls. Potassium conductance scales with n⁴, where n activates more slowly. Hold m at 0.8 and cut h from 1 to 0.5. Available sodium conductance falls from 51.2% to 25.6% of maximum. Those powers fitted the squid data. Counting gates on a modern channel drawing is a different enterprise. [@9]

</details>

So far we’ve made one piece of membrane fire. Our reader needs the impulse several centimeters farther along.

## What jumps from node to node? {#myelin}

Current spreads through the axon to the next exposed patch, the **node of Ranvier**, where concentrated sodium channels regenerate the spike. Myelin raises the resistance to leakage across the insulated segment and lowers its effective capacitance. Less charge leaks away and less is needed to change the voltage across that segment. [@11,12,13]

Trace the yellow path. Which part needs a fresh action potential?

{{nodes}}

Strip away insulation and more current goes into charging and crossing exposed membrane. A perfectly good impulse at one node may deliver too little charge to recruit the next. In demyelinated rat nerve roots, investigators could measure the delay across individual internodes. [@12]

<details class="dig evidence" markdown="1">
<summary>Can the same axon be too excitable and too slow?</summary>

Compare [Figure 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC4420788/#F6) with [Figure 9](https://pmc.ncbi.nlm.nih.gov/articles/PMC4420788/#F9) in Hamada and Kole. They recorded from layer V cortical neurons in a mouse model of demyelination and stained their axons for channel proteins. Start with the timing of the spike, then look at where it began. [@13]

<div class="paired"><div><b>Send a spike down the axon</b>Propagation slowed. At some nodes, sodium and potassium channel clusters were disrupted or spread into the adjacent membrane.</div><div><b>Wait for a spontaneous spike</b>Some began farther down the axon and ran backward toward the cell body. These neurons were more excitable.</div></div>

Initiating an impulse and getting it to the far end are separate jobs. A nerve can produce plenty of unscheduled traffic and still miss a delivery. This mouse experiment cannot tell us why her vision returned. Test the narrower question below. Could an unchanged first spike fail at the next node? [@12,13]

</details>

Call the ratio of available depolarizing charge to the amount needed for propagation the **safety factor** in this simplified model. Lower what arrives without changing the first spike.

{{margin}}

At an available charge of 12 arbitrary units and a requirement of 10, the margin is two units. Lose a quarter of the available charge and only nine arrive. The failure is local. No new lesion is required. A real axon has a distributed, time-dependent load, so this isn’t a way to calculate anyone’s shower temperature.

## What did Uhthoff actually measure? {#heat}

Exercise. More precisely, the historical reports describe visual worsening with exertion in four of a series of 100 patients. That observation from 1890 is still repeated as if the ophthalmologist had installed a thermistor in the optic nerve. Exercise changes several variables at once. [@14,18]

Rasminsky studied temperature and conduction in individual demyelinated fibers. Warming changes how rapidly channels open, inactivate and recover. Shortening the useful inward current can matter much more for a fiber already close to conduction failure. In a healthy pathway warming may actually shorten transit time. [@15,17]

Compare the recording methods before you compare the conclusions.

{{heat}}

In a visual evoked potential test, scalp electrodes record the response to a visual stimulus. **Latency** asks when a component arrives. **Amplitude** reflects the size and synchrony of the contributing response. Some surviving fibers can conduct faster while others drop out. A smaller response needn’t mean every axon got slower. [@17]

<div id="cool" class="bridge bed" markdown="1">
<div class="btag">Bed 14 · Twenty minutes later</div>

After cooling, acuity is back to her documented 20/25 on the left. The central blur is gone. A mild color asymmetry and a left afferent pupil defect were recorded last year and are unchanged. Dilated exam shows no retinal whitening, visible embolus or new disc swelling. A normal retinal exam after transient loss cannot exclude ischemia. Twenty minutes is her course tonight, not a diagnostic cutoff. [@1,2,4,19]

<a class="continueCase" href="#decision">Decide about the steroids →</a>

</div>

## Does this count as another attack? {#decision}

Why favor **Uhthoff phenomenon**? The same central blur repeatedly builds with heat in the previously affected eye, then clears with cooling. The team found no new deficit. Recovery alone wouldn’t settle it. The prior demyelinated pathway temporarily conducted less effectively. Treating that event as fresh inflammation would expose her to corticosteroids without a clear target. [@1,2,18]

Cleveland Clinic describes a typical MS relapse lasting at least 24 hours without fever or infection. The UK NICE definition specifies more than 24 hours after at least a month of stability, without infection or another explanation. Ask about urinary or respiratory symptoms and other triggers. A persistent or atypical change needs assessment now. The definition is for classification. Waiting for tomorrow to investigate acute visual loss is dangerous. [@1,2,3,20]

<a class="continueCase firstCase" href="#callback">Call the nurse back →</a>

## “What do I tell her about the shower?” {#callback}

> “Her left eye is back to its documented baseline. I wouldn’t start steroids for this episode. Have her avoid overheating and call us right away if the vision changes again, persists or feels different. Sudden loss needs emergency assessment even if it clears.”

**Handoff.** Old left optic neuritis, stereotyped heat-related central dimming, baseline acuity and color exam restored. Document both exams and the time course. Confirm eye and MS follow-up. Escalate immediately for new loss, pain, a field cut or another focal finding.

[Return to the call](#call) · [MS relapse pathway](../ms/index.md#acute-relapse-management)

## Change the story on rounds {#rounds}

<details markdown="1">
<summary>She describes a painless black curtain that came down all at once. It’s gone now.</summary>

Treat possible retinal ischemia as an emergency and activate the appropriate stroke and eye evaluation. The history of MS does not reduce the urgency. [@3]

</details>

<details markdown="1">
<summary>The same eye still looks worse after cooling. Now it hurts to move it.</summary>

Recheck acuity, pupils, color and fields and obtain urgent specialist evaluation for optic neuritis and competing eye disease. The heat may have exposed a new deficit. [@1,4]

</details>

<details markdown="1">
<summary>Would opening potassium channels at the peak of the spike make the inside more positive?</summary>

With membrane voltage above the potassium equilibrium voltage, potassium current is outward. Increasing its conductance pulls membrane voltage downward. [@6,9]

</details>

## A few terms worth separating {#glossary}

**Equilibrium voltage.** Voltage giving zero net current for one permeant ion.

**Threshold.** The state at which inward current becomes self-reinforcing. It varies with channel availability.

**Internode.** The insulated length of axon between nodes.

**Conduction block.** Failure to regenerate a traveling impulse farther along a pathway.

**Pseudo-relapse.** Temporary worsening related to a trigger without evidence of a new inflammatory attack.

## Follow the evidence {#sources}

{{refs}}
