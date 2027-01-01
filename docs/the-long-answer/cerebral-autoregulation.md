---
title: Cerebral autoregulation
description: "An overnight call about cerebral perfusion, from the arterial line to the original autoregulation experiments and the stroke unit."
template: autoregulation.html
updated: "1 January 2027"
aliases: [autoregulation, cerebral blood flow, The Long Answer cerebral autoregulation]
study_sections:
  - {"id": "call", "label": "The overnight call", "short": "ICU call", "group": "At the bedside"}
  - {"id": "level", "label": "Pressure at the head", "short": "Leveling", "aliases": ["transducer leveling", "head level MAP", "tragus", "CPP dogma", "heart versus head"]}
  - {"id": "wall", "label": "Flow laws and reserve", "short": "Flow laws", "aliases": ["Poiseuille", "Hagen-Poiseuille", "Laplace", "Ohm's law", "vascular reserve", "transmural pressure", "cerebrovascular resistance", "CBF CVR"]}
  - {"id": "curve", "label": "The textbook curve", "short": "The curve", "group": "The evidence", "aliases": ["Lassen", "Lassen curve"]}
  - {"id": "finnerty", "label": "The 1954 experiment", "short": "1954 study", "aliases": ["Finnerty"]}
  - {"id": "dynamics", "label": "Time and CO₂", "short": "Time and CO₂"}
  - {"id": "hypertension", "label": "Chronic hypertension", "short": "Hypertension"}
  - {"id": "experiment", "label": "Change the pressure", "short": "Experiment", "group": "Pressure and flow", "aliases": ["flow simulator", "pressure and flow model"]}
  - {"id": "intensive", "label": "The ICU monitor", "short": "Monitoring", "aliases": ["PRx", "CPPopt", "pressure reactivity index"]}
  - {"id": "stroke", "label": "After thrombectomy", "short": "After EVT"}
  - {"id": "bedside", "label": "Clinical applications", "short": "Applications", "group": "Clinical decisions"}
  - {"id": "callback", "label": "The callback", "short": "Callback"}
  - {"id": "rounds", "label": "Six laws, one call", "short": "Six laws", "aliases": ["bed 6 physiology", "flow equations"]}
  - {"id": "glossary", "label": "Glossary", "short": "Glossary", "group": "Reference", "aliases": ["autoregulation glossary", "cerebral perfusion glossary"]}
  - {"id": "sources", "label": "Source notes", "short": "Sources"}
---
<!-- lint: nonclinical -->

## “Can I come down on the norepinephrine?” {#call}

It’s 2:14 a.m. The ICU nurse calls about bed 6. He’s 54, intubated and sedated after a severe traumatic brain injury (TBI). Here’s what she sees.

{{numbers}}

His order reads **“CPP 60–70 mm Hg. Level the arterial and ventricular pressure transducers at the tragus.”** The monitor says 70. You have room, right?

**“Where are the two transducers?”** I’d hold off on weaning while we check the readings together. The monitor will happily subtract two numbers measured at different heights. The arithmetic is impeccable. [@13,14,29]

<a href="#level" class="continueCase firstCase">Follow bed 6 through the chapter →</a>

### The short answer

When perfusion pressure falls, small arteries can widen. That lowers resistance and helps preserve cerebral blood flow (CBF). When pressure rises, they can narrow. This buffering is **cerebral autoregulation**. Once the vessels run out of room to adjust, a change in pressure has more effect on flow. [@9]

{{map}}

The blue notes follow bed 6. His pressure goal comes from his order. [See all six laws in this case](#rounds) · [Glossary](#glossary)

## Where did 15 mm Hg go? {#level}

The arterial transducer is at the heart. The external ventricular drain (EVD) transducer is at the tragus, just in front of the ear canal, **20 cm higher**. That’s a measured vertical distance. You can’t get it from the bed angle alone. [@13,35]

For this case, **CPP ≈ MAP at the tragus − ICP at the tragus**. Every 10 cm up a fluid-filled line costs about 7.4 mm Hg. A heart-level MAP still answers the systemic pressure question. [@14,29,34]

{{height}}

<div class="bridge care" markdown="1">
<div class="btag">Why you care</div>

Raise the MAP transducer 20 cm to the tragus. The MAP reading goes from **85 to about 70**. ICP stays at 15. The displayed CPP goes from **70 to about 55 mm Hg**. Our original 70 was the displayed CPP. This 70 is the arterial pressure. Same number. Different job.

That’s below his ordered range. Assess him and alert the team while you verify both signals. **Once the A-line is leveled at the tragus, use that reading directly.** Subtracting the height difference again buys you a second, entirely fictitious episode of hypotension. [@13,14,28,34]

</div>

<div id="repeat" class="bridge bed" markdown="1">
<div class="btag">Back to bed 6</div>

The nurse raises the arterial transducer to the tragus, leaves the EVD reference there and checks the waveforms. With the EVD set for pressure measurement per unit protocol, MAP is **70** and ICP is **15**. Repeat CPP is **55**. The team acts on the confirmed value under his order. [@34,35]

<a class="continueCase" href="#flow-case">Bed 6 · How much flow does 55 buy him? →</a>

</div>

### The dogma · “Keep the CPP at 65.” Measured where? {#dogma}

Depreitere and colleagues went back through the **11 studies behind the 2007 Brain Trauma Foundation CPP recommendations**. When the methods were vague, they emailed the investigators. Five studies used the heart, three used the ear, and three remain a mystery. We got the pressure down to the millimeter. We misplaced the ruler. [@33]

The fourth edition describes heart-level MAP as conventional on page 145. On page 181 it recommends a CPP of **60–70 mm Hg** for adults with severe TBI. The evidence doesn’t establish that targeting 65 at the ear gives better outcomes than targeting 65 at the heart. [@28,36,37]

**In this chapter, we level both the A-line and the EVD pressure transducers at the tragus.** That gives us a common reference near the brain. With the ear 20 cm above the heart and ICP unchanged, targeting a CPP of 65 at the tragus requires about **15 mm Hg more systemic pressure** than targeting 65 with heart-level MAP. If the sending ICU used the heart, clarify the goal before changing the pressor. [@14,29,34]

<details class="dig" markdown="1">
<summary>Which studies gave us 60–70, and where did they measure it?</summary>

**Allen, 2014.** Among 1,757 adults in a New York registry, survival was better above 60 than with any recorded CPP below 50. The 50–60 group didn’t differ significantly from the group above 60. The paper doesn’t specify a uniform transducer height across centers. [@28,36]

**Sorrentino, 2012.** In 459 Cambridge patients, 70 best separated outcomes statistically. Later reports from the same center describe right atrial leveling during those years. Heart level is a reasonable inference. Nobody randomized those patients to a particular transducer height. [@28,37,38]

**COGiTATE, 2021.** The investigators explicitly used the tragus for arterial pressure and a parenchymal sensor for ICP. Their control arm targeted 60–70. The trial tested whether individualized CPP targets were feasible. Both groups used the same reference. [@22]

</details>

<details class="dig" markdown="1">
<summary>Does anyone actually give more norepinephrine over this?</summary>

McNett’s group made 324 paired observations in 136 patients. Mean CPP was **80.8 at the heart and 70.6 at the tragus**. In nearly one in five pairs, a reading that met the study’s adequacy threshold at the heart fell short at the ear. [@39]

In Lund, the unit changed both pressure references to the ear canal. Norepinephrine use rose from **42% to 98%**. Mortality and functional outcomes didn’t differ significantly. The team also changed its treatment protocol, including when it used norepinephrine. A before-and-after study can’t tell us how much of that increase was the transducer’s doing. [@40]

</details>

<details class="dig" markdown="1">
<summary>What exactly gets leveled at the tragus?</summary>

For this supine, head-up patient, level the A-line transducer used for CPP and the EVD’s pressure reference at the tragus. Recheck after repositioning. **Keep the drainage chamber at its prescribed height in cm H₂O above the reference** if the order calls for a positive drainage height. [@34,35]

Zeroing establishes atmospheric pressure as zero. Leveling sets the height. A parenchymal probe senses pressure at its tip, so there’s no external fluid column to relevel at the ear. [@14,22,28]

</details>

<details class="dig" markdown="1">
<summary>Why isn’t the downstream pressure always ICP?</summary>

Blood has to leave the skull. Cerebral veins can behave as collapsible tubes. When external pressure compresses a venous segment, changes in pressure further downstream may have little effect on the upstream gradient. If venous outflow pressure rises enough, that approximation can fail. Vascular wall tension can also make flow cease at a positive arterial pressure, the basis of the critical closing pressure concept. [@9,26]

This is one reason to be careful with calculated resistance. Divide pressure by flow and you get a number. You have yet to establish which combination of muscle tone, outflow pressure and vessel geometry produced it.

</details>

**Back to the bed.** Trace the path in order. The transducer tells us the pressure at a chosen height. Subtraction estimates the pressure available to drive flow. Dividing that pressure difference by resistance gives a flow estimate. A change of reference height can change the first two numbers on the chart without moving a drop of extra blood through his brain.

## Can flow hold steady as pressure falls? {#wall}

We corrected a measurement in bed 6. We have no evidence that his CPP actually fell from 70 to 55. **What can we say about his flow at 55?**

### One artery, two pressure differences {#laws}

Put a short, horizontal artery in a pressure chamber. Set **both ends to 60 mm Hg** and the fluid around it to **10 mm Hg**. Wait for things to settle. How much blood is going through it?

**Along the vessel · Ohm’s law for flow.** In the hydraulic analogy, **Q = ΔP / R**. Volume flow (Q) depends on the pressure drop from inlet to outlet (ΔP) and resistance (R). Here, 60 − 60 = **0 mm Hg**. Flow is zero. [@41]

**Across the wall · Laplace’s law.** Inside minus outside gives a transmural pressure of 60 − 10 = **50 mm Hg**. For a thin-walled cylinder, **T ≈ Pₜₘ × r**. At a given transmural pressure, a wider vessel needs more circumferential tension (T) to hold that radius (r). The wall is having quite a busy day for a vessel delivering absolutely nothing. [@42]

Now lower the outlet pressure. Blood flows. To predict how much, we need the resistance. To understand why that can change, watch what living muscle does to the radius.

### What makes the muscle respond?

In 1902, William Bayliss described a local arterial response to changes in internal pressure. In the 1930s, Mogens Fog watched pial arteries in cats dilate when pressure fell and constrict when it rose. By 1998, Knot and Nelson were measuring membrane potential, calcium and diameter together in small pressurized rat cerebral arteries. Each experiment gets you closer to the muscle. [@10,11,12]

{{vessel}}

<div id="flow-case" class="bridge bed" markdown="1">
<div class="btag">Bed 6 · One CPP, two possible flows</div>

<p class="flowLinks"><strong>CPP ≈ CBF × CVR</strong><span>or</span><strong>CBF ≈ CPP / CVR</strong></p>

His MAP of 70 minus his ICP of 15 gives us **55 mm Hg**. We haven’t measured his cerebral blood flow (CBF) or cerebrovascular resistance (CVR). Both examples fit. [@9,41]

<table class="flowPairs" aria-label="Two hypothetical flow and resistance pairs at a fixed CPP">
<thead><tr><th scope="col">CPP</th><th scope="col">CBF</th><th scope="col">CVR</th></tr></thead>
<tbody><tr><td>55</td><td>50</td><td>1.1</td></tr><tr><td>55</td><td>25</td><td>2.2</td></tr></tbody>
</table>
<p class="pairUnits">Illustrative values. CPP in mm Hg, CBF in mL/100 g/min and CVR in mm Hg per unit of CBF.</p>

**At the same CPP, doubling resistance halves flow.** The monitor displays 55 either way.

<a class="continueCase" href="#reserve-case">Bed 6 · Can his vessels compensate? →</a>

</div>

In the rat, 60 mm Hg was the pressure **inside** one artery. In bed 6, 55 mm Hg is our estimate of the pressure driving blood **through** the cerebral circulation. The link is radius. A narrower lumen offers more resistance and, for the same pressure drop along the vessel, less flow. How much less? [@9,12,41]

<details class="dig evidence" markdown="1">
<summary>Does the muscle know the CPP target?</summary>

**1. The wall feels a load.** Raise the pressure inside both ends of our artery equally. The wall stretches even with zero through-flow. Laplace tells you how much tension the wall must bear. The smooth muscle supplies the active response. [@9,12,42]

**2. Smooth muscle depolarizes.** Pressure-sensitive signaling changes the balance of currents across the membrane. Voltage-dependent calcium channels open. Calcium binds calmodulin, myosin light-chain kinase is activated and cross-bridge cycling increases. Calcium sensitivity and potassium-channel feedback help determine how much tone you end up with. The identity and relative importance of the upstream pressure sensors vary by vessel and experimental preparation. [@9,12]

Knot and Nelson put a microelectrode into the wall of a pressurized rat cerebral artery and followed calcium and diameter with fluorescence imaging. In [Figure 9](https://pmc.ncbi.nlm.nih.gov/articles/PMC2230857/), read the same voltage on both panels. As the voltage becomes less negative, which measurement falls? [@12]

<div class="paired"><div><b>Pressure rises from 10 to 100 mm Hg</b>Membrane voltage shifts from −63 to −36 mV. Wall calcium rises from 119 to 245 nM.</div><div><b>Block L-type calcium entry</b>The same pressure challenge loses its usual calcium rise and constriction.</div></div>

Those are experimental averages and a drug intervention. The active and relaxed lumens above are a separate comparison at **60 mm Hg**. Neither experiment finds a universal lower limit. A vessel already fully dilated can’t give bed 6 another increment of radius when pressure falls. The arterial line has yet to acquire a diameter channel. [@9,12]

</details>

### Poiseuille’s law · Why the fourth power? {#poiseuille}

Poiseuille ran water through fine glass tubes. Glass has the considerable experimental advantage of being unable to autoregulate. [@43,45]

Here’s the link to [Ohm’s law](#laws). For one ideal tube, **R = 8ηL / (πr⁴)**. Length (L) and viscosity (η) raise resistance. Inside radius (r) gets the fourth power. Substitute that resistance into **Q = ΔP / R** and you get the **Hagen–Poiseuille equation** below. Hold everything else fixed and **10% more radius buys 46% more flow**. [@41,44]

Now try a real pressure drop in the model. If driving pressure falls 30%, **resistance has to fall 30% to keep flow steady**. Guess how much wider the tube needs to be, then try **Restore baseline flow**.

{{radius}}

<details class="dig" markdown="1">
<summary>If area goes up as r², why does flow go up as r⁴?</summary>

For the same pressure drop, length and viscosity, doubling radius gives **four times the area** and **four times the mean speed**. Multiply them and you get 16 times the flow. The wider tube offers one-sixteenth the resistance. [@44]

Why does speed change? The fluid touching the wall is stationary. Speed increases toward the center. For this flow profile, **mean speed = ΔP × r² / (8ηL)**. That’s the other r². The [Doppler example](#doppler) asks what you can infer when you only know the speed. [@44]

</details>

<div id="reserve-case" class="bridge bed" markdown="1">
<div class="btag">Back to bed 6</div>

In the [tube model](#poiseuille), about 9.3% more radius offsets a 30% pressure drop. Does he have that much room to dilate? We don’t know. That remaining capacity is **vasodilator reserve**. His pressure is below his order, so we act now. The pressure alone can’t diagnose tissue ischemia. [@9,28,44]

<a class="continueCase" href="#average-case">Bed 6 · Would a whole-brain flow measurement settle it? →</a>

</div>

### Which vessel gets the credit?

{{atlas}}

The large cerebral arteries contribute resistance. Pial arteries distribute flow over the surface. Penetrating arterioles carry blood into tissue where the available routes around an obstruction change considerably. Further downstream, endothelial communication, mural cells and local metabolic signals influence distribution. Assigning the whole job to one size of arteriole is convenient for the person drawing the diagram. [@9]

Sympathetic input can modify the response, particularly during acute pressure surges. Endothelial mediators influence tone. Changes in local hydrogen ion concentration and CO₂ can change the starting diameter before anyone touches the pressure. If a vessel has already dilated to support threatened tissue, there may be very little room left for further dilation. That’s what **exhausted reserve** means at the bedside. [@9]

<details class="dig" markdown="1">
<summary>Three different ways to get a vessel to dilate</summary>

**Pressure autoregulation.** Lower perfusion pressure and ask how well flow is buffered.

**CO₂ reactivity.** Change arterial CO₂ and ask how flow or velocity changes. CO₂ crosses into the perivascular compartment and alters pH. Hypercapnia generally favors dilation.

**Neurovascular coupling.** Activate a patch of cortex and look for a local increase in flow. The visual cortex responding to a checkerboard is a useful example.

All three can recruit the same vascular anatomy. A response to one stimulus does not establish that the other two are intact. [@9,26]

</details>

## Where did the other end of the curve come from? {#curve}

Surely the textbook curve will tell us how far the pressure can drop in bed 6. Draw it from memory. Mean arterial pressure (MAP) across the bottom. Cerebral blood flow (CBF) up the side. Go up, go across, go up again.

Now open the paper we cite for that drawing.

**The last part isn’t there.** [@1,2,27]

I like that paper. Niels Lassen put a lot of work into it. We’ve added a fair amount of our own since then and, for the most part, left his name on it.

### Eleven dots and seven studies

In April 1959, on page 197 of *Physiological Reviews*, Lassen plotted 11 group means from seven studies. Each point summarized a group under a particular condition. Some people had hypertension. Some were pregnant. Some had received drugs that changed their pressure. Nobody spent the afternoon visiting all eleven dots. [@1,27]

{{curve}}

Take dots 5 and 6. In a small reproduction they almost merge. One represents pregnant women and the other young men. You could certainly draw a line between them. I’d have some questions about the follow-up.

The horizontal part made a serious physiological argument. Across large differences in pressure, these groups had surprisingly similar average flows. If resistance were fixed, flow would have climbed along with pressure. Something was adjusting.

Now ask a different question. If I lower the pressure in **one** of those people by 25 mm Hg over a minute, how far does their flow fall? How fast does it recover? Do both hemispheres behave the same way? The plot contains almost none of the information you need to answer that. [@2,9]

<div class="bridge trap" markdown="1">
<div class="btag">Where people get into trouble</div>

**“He’s on the flat part.”** Which axis did you just put him on? The chart uses mean arterial pressure. Our order uses cerebral perfusion pressure. Even with the right pressure on the axis, each dot represents a group. There isn’t a dot for bed 6. [@1,2,9]

</div>

<details class="dig" id="harper-design" markdown="1">
<summary>Which experiment actually lowered pressure in the same subject?</summary>

<svg class="labDrawing" role="img" aria-label="Three different group means above. Repeated observations during pressure reduction in the same preparation below." viewBox="0 0 340 208"><text x="170" y="19" fill="var(--ink)" font-size="13" text-anchor="middle" font-weight="700">Lassen · different human groups</text><ellipse cx="37" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M30 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="57" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M50 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="77" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M70 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><text x="57" y="82" fill="var(--mut)" font-size="12" text-anchor="middle" font-weight="500">Group 1</text><ellipse cx="150" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M143 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="170" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M163 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="190" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M183 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><text x="170" y="82" fill="var(--mut)" font-size="12" text-anchor="middle" font-weight="500">Group 2</text><ellipse cx="263" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M256 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="283" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M276 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><ellipse cx="303" cy="45" rx="5" ry="5" fill="var(--teal)" stroke="none"/><path d="M296 62q7 -20 14 0" stroke="var(--teal)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><text x="283" y="82" fill="var(--mut)" font-size="12" text-anchor="middle" font-weight="500">Group 3</text><path d="M14 99L326 99" stroke="var(--hair)" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><text x="170" y="123" fill="var(--teal)" font-size="12" text-anchor="middle" font-weight="700">Harper · follow the same animal</text><rect x="17" y="138" width="80" height="34" rx="9" fill="var(--soft)" stroke="none"/><text x="57" y="159" fill="var(--ink)" font-size="12" text-anchor="middle" font-weight="500">Start</text><rect x="130" y="138" width="80" height="34" rx="9" fill="var(--soft)" stroke="none"/><text x="170" y="159" fill="var(--ink)" font-size="12" text-anchor="middle" font-weight="500">Lower</text><rect x="243" y="138" width="80" height="34" rx="9" fill="var(--soft)" stroke="none"/><text x="283" y="159" fill="var(--ink)" font-size="12" text-anchor="middle" font-weight="500">Lower again</text><path d="M100 155L126 155" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><path d="M126 155L119.925 158.478" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><path d="M126 155L119.925 151.522" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><path d="M213 155L239 155" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><path d="M239 155L232.925 158.478" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><path d="M239 155L232.925 151.522" stroke="var(--teal)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="none"/><text x="170" y="195" fill="var(--mut)" font-size="12" text-anchor="middle" font-weight="500">Successive pressure measurements</text></svg>

In [Harper’s 1966 experiment](https://jnnp.bmj.com/content/jnnp/29/5/398.full.pdf), the investigators lowered arterial pressure in anesthetized dogs and repeated cortical blood flow measurements using krypton clearance. Compare normal arterial CO₂ with hypercapnia. When the vessels were already dilated, flow could fall with pressure where the other preparation still compensated. The sketch shows study design, with only three example groups above and no numerical flow data. [@2,47]

Before changing the norepinephrine in bed 6, find out whether the ventilator or PaCO₂ changed between those two pressure readings. That changes how much of the response you can attribute to pressure. [@9,47]

</details>

### What happened on the right?

The upper limit has experimental support of its own. In 1973, Strandgaard and colleagues reported flow increases in some people as pressure rose. In 1976, an experiment in eight baboons used angiotensin to raise pressure. Resistance peaked around a mean pressure of 130–139 mm Hg. With further pressure elevation, flow rose in the fast component of the xenon clearance signal. That last detail tends to fall off the slide. So does the baboon. [@6,7]

At high pressure, exhausted constrictor reserve and forced dilation can expose the downstream circulation to more pressure and flow. Endothelial injury, barrier leakage and vasogenic edema become concerns. Exactly where this happens depends on the preparation. An experimentally observed upper limit in one species supplies very little justification for drawing a vertical line through every human at the same number. [@5,7,9]

**Was Lassen wrong?** A modern reanalysis published in 2025 found considerable support for a relatively flat region in awake humans with healthy brains. That pattern was much less evident in critical illness and traumatic brain injury. The choice of anesthetic and vasoactive drug mattered. The interesting argument is over the conditions under which the plateau appears. [@8]

<details class="dig" markdown="1">
<summary>What Lassen said about his own figure in 1980</summary>

In 1980, Lassen wrote a one-page retrospective. He credited Mogens Fog, wondered whether some earlier investigators had inadvertently abolished the response they were trying to observe, and discussed the high-pressure findings that came **after** his review. He sounded rather less certain about several of these issues than most of us did the week before boards. [@5]

</details>

## How low was low enough to cause symptoms? {#finnerty}

Bed 6 is sedated and intubated. Our chances of getting him to report lightheadedness are poor. Would symptoms have told us when flow began to fall even if he were wide awake?

Finnerty, Witkin and Fazekas enrolled 44 people. Their methods included hexamethonium, a ganglionic blocker, and changes in posture. They watched for clinical signs of cerebral hypoperfusion, including confusion and difficulty following commands. When those appeared, they measured flow again. During that measurement, they adjusted the tilt to keep the clinical state reasonably stable. [@3]

In 37 participants they elicited signs the investigators attributed to ischemia. Table I splits them into five groups. Four were grouped by age and hypertension status in the drug-induced series. The fifth had postural hypotension. The remaining seven appear in Table II without those clinical signs. [@3]

{{old}}

The difference between **29 and 89 mm Hg** is worth more than another recitation of the textbook range. Those are the experimental mean pressures in the older normotensive and malignant hypertension groups, respectively. Both groups had reached a clinical endpoint. Their mean flows were much closer together than their pressures.

Now go back to the familiar left limb. The 1959 caption identifies two severe-hypotension points. The 1954 paper contains far more information than two dots can carry. Notice what happens if you include the severely hypertensive group. You can have a low flow at a pressure that sits comfortably under somebody else’s plateau.

There’s a second trap. **The pressure where a person becomes symptomatic is a different endpoint from the pressure where flow first begins to fall.** Compensation can continue after the curve bends. If you use symptoms to detect the bend, you’ve arrived late. [@3,6,18]

<details class="dig" markdown="1">
<summary>Read the fine print on page 1228</summary>

The investigators measured femoral arterial pressure and corrected for the vertical distance to the carotid artery. The table therefore reports estimated mean pressure at carotid level. They also noted the effect of prolonged tilt. A modern ICU note saying “MAP 80” sometimes gives you less information about where that pressure was measured than this paper did in 1954. [@3]

The results text and Table ID give a mean of 89 mm Hg for the malignant hypertension group. The paper’s closing summary prints 80. The seven entries are 95, 95, 106, 114, 69, 78 and 64. That’s 621 divided by seven, or 88.7. I used 89. [@3]

</details>

### How did they estimate flow? {#fick-method}

[Ohm’s law](#flow-case) left us with two unknowns in bed 6. **Fick’s principle** gives us a way to estimate one independently. Measure how much tracer the brain takes up and compare what goes in through the arteries with what comes out through the jugular veins. [@4,41]

<details class="dig" markdown="1">
<summary>How they measured blood flow in 1954</summary>

Kety and Schmidt used nitrous oxide as a diffusible tracer. As the subject inhaled it, investigators sampled arterial blood going in and jugular venous blood coming out. Early on, the brain takes up tracer, so the arterial concentration is higher. As the tissue approaches equilibrium, the gap narrows. The area between the curves carries the information. [@4]

{{fick}}

**Fick’s principle · CBF ≈ Δq / ∫(Cₐ − Cᵥ) dt.** The numerator is the tracer gained per mass of brain during the test. The denominator is the shaded area between the arterial and jugular concentration curves over that same interval. Estimate the gain from equilibration and the tissue–blood partition coefficient. If flow stayed reasonably steady, dividing gives **average flow per mass of brain**. [@4,41]

There is a reason the authors went to all that trouble to hold the subjects in the same state. A circulation that changes halfway through the measurement makes the arithmetic rather optimistic.

</details>

Now use the same accounting for oxygen. Across the 37 symptomatic subjects, mean flow fell from 51 to 31.5 mL/100 g/min. The arterial–venous oxygen content difference widened from 5.80 to 9.20 mL/dL. Multiply each pair and divide by 100 for the unit conversion. You get roughly **2.96 and 2.90 mL O₂/100 g/min**. Those are products of group means, so they’re a check on the scale of the result. The investigators found no appreciable change in overall oxygen consumption. [@3]

The subjects were still symptomatic. A whole-brain average can look remarkably reassuring while a person in front of you has stopped following commands.

<div id="average-case" class="bridge bed" markdown="1">
<div class="btag">Bed 6 · What a global average misses</div>

Even if we had a [whole-brain flow estimate](#fick-method), it could hide a poorly perfused region. We don’t have one. We do have serial exams. Compare his pupils and motor responses with his last reliable exam, accounting for sedation. A new focal change needs urgent evaluation. [@3,9,28]

<a class="continueCase" href="#vent-case">Bed 6 · What changed on the ventilator? →</a>

</div>

## Did the pressure change first, or did the ventilator? {#dynamics}

Pull up the last hour in bed 6. Line up the arterial pressure, ICP, blood gases and ventilator changes. A MAP that drifts down over ten minutes and the same drop over two heartbeats lead to very different experiments.

**Static autoregulation** compares flow once the system has had time to settle at different pressures. **Dynamic autoregulation** asks how flow responds while pressure is changing and during recovery. You can miss an impressive transient loss of flow by measuring only after it has recovered. You can also mistake the first second of an entirely reasonable response for failure. [@9,15,17]

In 1989, Rune Aaslid and colleagues inflated thigh cuffs above systolic pressure in ten healthy volunteers. After two minutes they released the cuffs, producing a pressure drop of roughly 20 mm Hg. They followed middle cerebral artery (MCA) blood velocity with transcranial Doppler and repeated the experiment under different CO₂ conditions. [@15]

{{rate}}

The drop in pressure was similar. The vascular starting point was different. With higher CO₂ and more baseline dilation, the measured response was slower. Under hypocapnic conditions they observed recovery as early as 4.1 seconds. It would be a considerable leap from there to recommending hyperventilation. A brisk response relative to a lower starting flow says nothing reassuring about the amount of oxygen getting to injured tissue. [@9,15]

<div id="vent-case" class="bridge bed" markdown="1">
<div class="btag">Back to bed 6</div>

His arterial CO₂ and ICP both fell after a ventilator adjustment. **Did perfusion improve?** At a fixed MAP, lower ICP raises calculated CPP. But lower CO₂ can constrict vessels and increase CVR. If resistance rises proportionally more than CPP, [flow falls](#flow-case). Check the blood gas and timing before crediting the pressor. [@9,28,41]

<a class="continueCase" href="#doppler">Bed 6 · Could Doppler tell us which way flow went? →</a>

</div>

### The machine is measuring velocity {#doppler}

**Continuity · Q = v̄ × A.** Volume flow is the mean velocity across the lumen times its area (πr² for a circle). Transcranial Doppler measures velocity. To use a velocity trend as a flow trend, you’re counting on a stable vessel caliber and velocity profile. That assumption gets a workout when you change CO₂. [@9,41]

Verbree and colleagues put volunteers in a 7-tesla magnet. At an end-tidal CO₂ increase of 15 mm Hg above baseline they observed an average MCA diameter increase of 6.8%. That sounds small until you square 1.068. It corresponds to roughly **14% more cross-sectional area** for a circular lumen. Even at unchanged mean velocity, flow could be higher. The smaller CO₂ challenge did not show the same clear caliber change. [@16]

<div id="velocity-case" class="bridge bed" markdown="1">
<div class="btag">Bed 6 · Same speed, same flow?</div>

If his MCA velocity were unchanged after that ventilator adjustment, I’d still want the paired PaCO₂ values. The vessel’s area could have changed. We can’t use the volunteers’ percentage to correct his reading. [@9,16]

<a class="continueCase" href="#monitor-case">Bed 6 · What about the monitor’s “optimal” CPP? →</a>

</div>

<details class="dig" markdown="1">
<summary>For the person who ordered the transfer function analysis</summary>

Take simultaneous pressure and velocity recordings. Look at the oscillations they share at a given frequency. **Gain** describes how large the output oscillation is relative to the input. **Phase** describes their timing relationship. With pressure as input, an apparent velocity phase lead at low frequencies can emerge from a system that buffers slow changes. The brain has acquired no useful ability to predict tomorrow’s blood pressure. [@17]

**Coherence** describes the strength of the linear relationship at that frequency. Low coherence can reflect weak input power, measurement noise, nonlinearity or another influence such as CO₂. It does not certify excellent autoregulation. Check the recording, frequency bands, number of windows, statistical confidence and whether gain was normalized before comparing two reports. [@17]

</details>

## How far does the curve shift? {#hypertension}

Suppose his family tells you he usually runs high. “The curve shifts to the right” usually ends this discussion on rounds. I’d like to know how far, which part, and whether it moved back after somebody finally got the patient’s prescriptions filled.

Strandgaard’s 1976 study is unusually helpful because it reports **two** pressures. One estimates where flow regulation begins to fail. The other is the lowest tolerated pressure where mild cerebral hypoperfusion symptoms appeared. The investigators used the cerebral arterial–venous oxygen difference to track changes in flow during pressure reduction, relying on sufficiently stable oxygen consumption. [@18]

{{strand}}

<div class="bridge trap" markdown="1">
<div class="btag">Where people get into trouble</div>

**“He’s talking to me. He’s tolerating it.”** In the untreated or poorly controlled group, the estimated lower limit averaged 113 mm Hg. Mild symptoms appeared at an average of 65. That’s a 48 mm Hg gap between two different endpoints. Those are historical group means. Neither tells you where to set an individual patient’s alarm. [@18]

</div>

Chronically elevated pressure can alter vascular structure and tone. A thicker wall relative to the lumen helps withstand high pressure and can limit the caliber available at lower pressures. That makes the shift physiologically plausible. Its size in an individual remains unknown. The three groups in this study were small. In the four people studied again after 8–12 months of treatment, the mean lower limit did not change. The follow-up group could have shared a cab. [@9,18]

### A reasonable concern can make a lousy lifelong plan

It’s a long way from “abrupt hypotension in someone with severe hypertension can compromise flow” to “lowering this person’s blood pressure over the next few months will starve the brain.”

PRESERVE randomized 70 people with hypertension, symptomatic lacunar infarction and extensive white matter changes. Investigators compared standard and intensive pressure management and measured global cerebral perfusion with arterial spin labeling MRI. After three months the mean changes were −0.5 and +0.7 mL/100 g/min, respectively. They detected no significant difference between groups. [@19]

That study tested a time course, population and endpoint. It did not establish that all regional flow remained normal or that abrupt pressure reductions are safe in acute stroke. Conversely, the tilt experiment from 1954 makes a poor argument for leaving hypertension untreated for the next twenty years.

## Same pressure drop. Same flow? {#experiment}

Imagine two regions in bed 6. One can still dilate. The other has lost that response. Leave the slider at −20% and switch from **Healthy adult** to **Severe TBI example**. Watch what happens to flow when the radius can’t change.

<div class="bridge trap" markdown="1">
<div class="btag">What this model leaves out</div>

**A diagnosis doesn’t pick a curve.** The labels describe possible responses. They can coexist in one brain and change over hours. The slider changes a local pressure gradient. It cannot tell you a patient’s MAP or CPP target. [@9,20,26,28]

</div>

{{experiment}}

For the patient in bed 6, we know the pressures. We have no direct measurement of the radius or the remaining reserve. So what about that other number the ICU monitor keeps offering us?

## What exactly is the monitor calling optimal? {#intensive}

Suppose slow arterial pressure waves rise and fall. If the resistance vessels constrict as pressure rises, cerebral arterial blood volume may fall. In a skull with limited compensatory space, that can lower ICP. If arteries distend passively, volume and ICP may rise with pressure instead. [@20,26]

That chain includes several assumptions. Pay attention to the middle one. We were talking about **flow** a minute ago. Now we’re looking at **volume** through its effect on pressure.

### PRx, without the sales pitch

The pressure reactivity index (PRx) is a moving correlation between slow changes in arterial pressure and ICP. In the 1998 report by Czosnyka and colleagues, the calculation used 40 consecutive pairs of five-second averages. Implementations vary. A positive correlation suggests that the pressures are moving together. A negative correlation is compatible with a compensating vascular response. Near zero may mean very little is happening or that the relationship is hard to measure. [@20,26]

{{prx}}

Try the third trace. The algorithm will give you a number with two decimal places. It is very accommodating that way.

Before interpreting it, ask whether there was enough spontaneous variation to study. Check the arterial line and ICP signal, drainage status, ventilation, changes in sedation and recent interventions. An open drain, a decompressed skull or a change in intracranial compliance can alter the link between vascular volume and recorded ICP. A global signal can also miss a threatened region. [@9,26]

### How does PRx become CPPopt?

Group recent observations by CPP. Calculate typical PRx in each pressure bin. If reactivity appears worse at both extremes, a fitted curve may have a minimum. The pressure near that minimum is the estimated **CPPopt** for that window.

<details class="dig" markdown="1">
<summary>How often can we identify CPPopt, and can we target it?</summary>

Before asking if you should target it, ask whether the patient ever spent enough time on both sides of it to establish a minimum. In the 2012 retrospective study by Aries and colleagues, a moving four-hour method could identify an estimate during about **55%** of recorded time, on average. The rest of the recording did not obligingly produce a usable answer. [@21]

COGiTATE then randomized 60 patients with traumatic brain injury. In the individualized arm, CPP was within 5 mm Hg of the assigned target for a median of 46.5% of monitored time. The study asked whether teams could deliver this strategy. Demonstrating improved neurological recovery would require a trial designed to answer that question. [@22]

</details>

<div id="monitor-case" class="bridge bed" markdown="1">
<div class="btag">Back to bed 6</div>

His monitor suggests an “optimal” CPP from arterial pressure and ICP. Did its calculation span the transducer move or the ventilator change? Check the raw traces, reference levels and pressure range sampled. The display still hasn’t measured his CBF. A fitted minimum alone can’t justify changing his order. [@20,21,22,26]

<a class="continueCase" href="#callback">Bed 6 · What do we tell the nurse? →</a>

</div>

## The artery is open. How much pressure does the tissue need? {#stroke}

The next call is about a different patient with a large-vessel occlusion. In bed 6 we worried about a pressure difference between the heart and the head. Here we can lose pressure **inside** the head, along the collateral routes supplying tissue beyond the clot. The local resistance vessels may already be quite dilated. The arm cuff has no idea which side of the circle of Willis you are worried about. [@9,30]

After recanalization, different regions can have residual obstruction, microvascular dysfunction, barrier injury and very different reserves.

<details class="dig" markdown="1">
<summary>Can an early autoregulation measurement predict recovery?</summary>

A 2024 individual-patient analysis pooled 384 people from seven centers. Higher early very-low-frequency phase in the affected hemisphere was associated with better functional outcome. That is a prognostic observation. Nobody randomized a patient to a phase angle. [@23]

</details>

### Two apparently incompatible trials

Look at what was actually assigned in these studies before looking at which bar is longer. They tested different interventions after reperfusion. Neither trial used an individual measurement of autoregulation to assign treatment. The modified Thrombolysis in Cerebral Infarction (mTICI) grade describes how much territory reperfused. Here, 2b denotes partial reperfusion, 2c near-complete and 3 complete. [@24,25]

{{trials}}

**OPTIMAL-BP** compared one intensive systolic goal with a conventional range for 24 hours after successful reperfusion. Functional independence was less frequent in the intensive arm. The trial stopped early for safety concerns. [@24]

**HOPE** used the angiographic reperfusion grade to choose between two ranges over 72 hours. The protocol could support or lower pressure as needed. At 90 days more people in the intervention group were functionally independent. Symptomatic hemorrhage and mortality did not differ significantly. The trial ended early. Most participants had near-complete or complete reperfusion. The overall result tells us considerably less about the smaller group with a 2b result, where the two arms achieved little separation in pressure. [@25]

You can’t isolate the contribution of a single pressure number by comparing these two trials. They differ in selection, comparators, exposure duration and what clinicians could do when the pressure fell. And a reperfusion grade is still an angiographic observation. It doesn’t tell you what happens to regional flow when you change MAP.

<div class="bridge care" markdown="1">
<div class="btag">What I’d do on call</div>

For a successfully reperfused anterior-circulation large-vessel occlusion (mTICI 2b–3) without another indication for BP control, the 2026 AHA/ASA guideline advises against targeting systolic BP below 140 mm Hg during the first 72 hours. This warning concerns active lowering. A spontaneous reading below 140 alone does not mandate a pressor. [@32]

HOPE came later. It tested a package of care by reperfusion grade, including support for low pressures. The result hasn’t established a universal new target. Check the angiogram, the patient’s course and the treating team’s order. [@25,32]

[Open the stroke BP pathways](../stroke/index.md#blood-pressure-the-rules-change-by-pathway)

</div>

## Six calls where the distinction matters {#bedside}

Take the question from bed 6 to the next call. **What did we measure, and what are we assuming about flow?** Each case links to its bedside guide.

{{uses}}

## What I’d tell the nurse {#callback}

Back in bed 6, here’s the answer to the [original call](#call).

{{answer}}

**Why act on the 55 if we can’t prove his flow fell?** Both transducers are at the tragus, and his repeat CPP is below the ordered minimum. The optimal lower threshold may depend on autoregulation. [Would 65 mean the same thing at another hospital?](#dogma) [@28,29]

### What would change my answer?

Once CPP is sustained in his ordered range, review the trend, the neurologic exam and pupils, ICP, oxygenation, CO₂, sedation and why he needs the pressor. If the patient is stable, there’s no other indication for that support and the order allows it, reassess a cautious wean with the team. Watch the response and escalate a recurrent fall or new deterioration promptly. [@28,29]

{{handoff}}

### Did his flow improve? {#recheck}

The first change, **70 to 55**, corrected the transducer level. The second, **55 to 65**, came after treatment with both references at the tragus. That’s an **18% rise in CPP**. Go back to [CBF ≈ CPP / CVR](#flow-case). If resistance stayed fixed, flow rose about 18%. If resistance also rose 18%, flow stayed steady. [@9,41]

**We met his pressure goal.** To say which way his flow went, we’d need more than the two pressures.

## How the equations fit together in bed 6 {#rounds}

{{takeaways}}

### Three questions before rounds

{{questions}}

Next time somebody draws the curve, leave it on the board. Put a dot on it. Ask whose brain it represents, where the pressure was measured, how quickly it changed and what the person who drew the dot actually measured.

That ought to take care of the rest of rounds.

## A few terms worth keeping straight {#glossary}

**MAP · Mean arterial pressure.** Average arterial pressure over the cardiac cycle. Ask where the transducer was leveled. [@13,14]

**ICP · Intracranial pressure.** Pressure within the skull. Check how it was measured and, for a ventricular drain, whether it was draining at the time. [@26,29]

**CPP · Cerebral perfusion pressure.** The estimated driving pressure for brain perfusion. In bed 6, subtract ICP from MAP with both transducers leveled at the tragus. [@28,34,35]

**CBF · Cerebral blood flow.** Volume of blood passing through brain tissue per unit time, commonly expressed in mL/100 g/min. [@9]

**CVR · Cerebrovascular resistance.** Estimated as CPP divided by CBF in this model. At a [fixed CPP](#flow-case), higher resistance means lower flow. Reserve is how much further the vessels can adjust. [@9,41]

**PaCO₂ · Arterial carbon dioxide tension.** The CO₂ value on the arterial blood gas. A fall can narrow cerebral vessels and reduce flow. [@9,15]

**PRx · Pressure reactivity index.** A moving correlation of slow arterial and intracranial pressure changes. It provides indirect evidence of vascular reactivity. [@20,26]

**CPPopt · Estimated optimal CPP.** The CPP near the minimum of a fitted PRx curve, when one can be identified. Its value as a treatment target is still under study. [@21,22]

**mTICI · Modified Thrombolysis in Cerebral Infarction.** An angiographic reperfusion grade. In the studies discussed here, 2b means partial, 2c near-complete and 3 complete. [@24,25]

## Follow the argument back to the paper {#sources}

The numbered links open an annotated source note. Entries identify the experiment or review and the claim it supports. Some records link to indexed abstracts. The 1954 tables were checked against the article scan, and the 1959 coordinates against a reproduction of the original page. This educational chapter is pending clinician review. Use your local protocol for patient care. Bed 6 and the handoff are fictional teaching examples. The six pressure scenarios use assumed vessel responses, with all parameters listed below the graph.

{{refs}}
