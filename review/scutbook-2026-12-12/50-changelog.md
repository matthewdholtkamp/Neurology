# Neuro Scutbook • 12 December 2026

**Status — Local editorial proposal, awaiting clinician review.** Based on [GitHub main at 8858cce](https://github.com/matthewdholtkamp/Neurology/commit/8858cceb5855d9e90cdb5c67bb74ce84725e7dc1). The source branch has 75 Markdown pages. The site checker classifies 67 as clinical, four as policy or benefits, and four as navigation or editorial. The deployed-care guide counts as clinical.

This pass checked selected decisions against public sources, including labels, guideline text, research abstracts and dated policy. It also checked presentation, cross-page consistency and internal links. A source beside a finding applies to that specific finding. It cannot establish that all text, dose ranges, trial numbers, payer rules or field protocols are correct. Original owner review dates are unchanged.

**For downstream use** keep the page path, section, version, source and full qualifiers together. Do not infer that a dose is approved from an order-set heading or a trial exposure. Record clinician disposition at the claim level before using the text to generate patient-specific orders. No item in this record grants that approval.


## Changes requiring first review

- **[Acute ischemic stroke](../../docs/stroke/index.md)** — Separated disability from NIHSS, urgent exclusions from individualized cases and BP targets by pathway. Rebuilt the trial table from source reports. Added the label dosing bands, drug-specific cautions and repeat-imaging rules. The stroke quality table now distinguishes puncture from device time.
- **[Seizure & status epilepticus](../../docs/seizure/index.md)** — Moved the actionable sequence to the top of the emergency link. Distinguished single IM dosing from repeatable IV regimens, counted prior doses, restored the IV load ceiling and clarified ESETT’s composite endpoint. Replaced automatic loading for unresponsiveness alone with assessment for ongoing seizures and an urgent EEG pathway.
- **[Intracerebral hemorrhage (ICH)](../../docs/stroke/intracerebral-hemorrhage.md)** — Corrected three INR-specific label ceilings, limited INR interpretation to the correct setting and aligned BP and ventricular drainage instructions.
- **[IVIG / PLEX / Rituximab order sets](../../docs/immunotherapy-order-sets.md)** — Added the adult infusion anaphylaxis response. Removed the automatic low-IgA rechallenge and blanket steroid premedication. Clarified when PLEX belongs early.
- **[Aneurysmal subarachnoid hemorrhage (SAH)](../../docs/stroke/subarachnoid-hemorrhage.md)** — Aligned early CT limitations, LP after a negative CT in the later or deficit pathway and BP management before securing the aneurysm.
- **[Headache — overview & triage](../../docs/headache/index.md)** — A negative CT needs timing, exam and image-quality context. Linked the emergency pathway directly and corrected antibiotic sequencing when imaging delays LP.
- **[Neuromyelitis optica spectrum disorder (NMOSD)](../../docs/ms/nmosd.md)** — Replaced universal combination therapy with prompt IV steroids, early exchange for poor response and consideration of upfront exchange in severe attacks. Qualified IVIG evidence.
- **[TBI comorbidity — Post-traumatic seizures](../../docs/tbi/seizures.md)** — Added an emergency route. Separated optional short prophylaxis from treatment, penetrating injury and diagnosis after one unprovoked seizure.
- **[Cluster headache & the trigeminal autonomic cephalalgias](../../docs/headache/cluster-tac.md)** — Separated oxygen and eligible triptan choices. Added repeat limits and removed routine 10 mg intranasal zolmitriptan. The US nasal label is for migraine. SUNCT/SUNA now has a distinct referral pathway.
- **[Lambert-Eaton myasthenic syndrome (LEMS)](../../docs/nmj/lems.md)** — The adult Firdapse ceilings differ. The US daily maximum is 100 mg and EU maximum 60 mg. Removed the fixed target and clarified ECG scope.
- **[Post-traumatic headache](../../docs/headache/post-traumatic.md)** — Corrected the acute interval and study regimen. The 160-person trial used 20 mg IV metoclopramide plus 25 mg IV diphenhydramine in 81 patients, with more adverse events than placebo.
- **[Altered mental status (AMS) — workup & management](../../docs/neurocritical-care/ams-workup.md)** — Clarified that IV haloperidol is off-label and needs monitoring. Removed a general IM ceiling from delirium treatment and flagged Lewy body and Parkinson risks.

## Other edits

- **[Acute myelopathy](../../docs/acute-myelopathy.md)** — Reconciled level-directed MRI and whole-spine imaging for suspected malignant compression. Contrast selection now follows the suspected cause.
- **[CIDP & IVIG Order Set](../../docs/cidp.md)** — Checked the product-specific 2 g/kg divided induction and linked the emergency reaction row to immediate IM epinephrine.
- **[Adding or updating a topic](../../docs/contributing.md)** — Added a test for whether a shortcut remains safe in isolation and separated trial evidence from prescribing.
- **[Evidence and update policy](../../docs/evidence-review.md)** — Added an explicit scope statement for this pass and a boundary between trial data and orders.
- **[Trigeminal neuralgia](../../docs/headache/trigeminal-neuralgia.md)** — Checked first-line carbamazepine or oxcarbazepine. Qualified off-label gabapentinoid starts for normal renal function and replaced the generic epilepsy-table referral.
- **[Neuro Scutbook](../../docs/index.md)** — Prioritized emergency actions on phones, retained access to presentation and military guides and corrected the scope of the military summary.
- **[Multiple sclerosis](../../docs/ms/index.md)** — Clarified the adult PPMS infusion sequence and separated BTK trial news from prescribing. Replaced an obsolete no-results claim with a dated sponsor report.
- **[Brain Death (Death by Neurologic Criteria)](../../docs/neurocritical-care/brain-death.md)** — Matched adult apnea-test pH, PaCO₂ and rise from baseline. Distinguished duty administration from death determination.
- **[Coma — approach, workup & management](../../docs/neurocritical-care/coma-workup.md)** — Aligned the IM midazolam branch with the seizure page and checked the warning against routine flumazenil.
- **[Nerve agent & organophosphate poisoning](../../docs/nmj/nerve-agent.md)** — Reviewed emergency referral and added the official follow-up formulary link. No review of toxin-specific procedures.
- **[By presentation](../../docs/presentation/index.md)** — The symptom route for thunderclap headache now reaches the same immediate CT pathway as the homepage.
- **[Antiseizure medications (ASMs)](../../docs/seizure/asm.md)** — Bounded valproate avoidance, distinguished US and EU precautions and corrected the claim that any broad-spectrum drug suits every seizure type.
- **[Cerebral amyloid angiopathy (CAA)](../../docs/stroke/cerebral-amyloid-angiopathy.md)** — Added age, qualifying presentations, deep hemorrhage exclusions and the cerebellar rule to the MRI criteria.
- **[Stroke prevention — primary & secondary](../../docs/stroke/prevention.md)** — Restricted the longer DAPT pathway to eligible severe symptomatic stenosis and qualified valve-related DOAC exclusions and PFO selection.
- **[Transient ischemic attack (TIA)](../../docs/stroke/tia.md)** — Qualified 21-day dual therapy, the delayed atherosclerosis window, valve disease and US LDL targets.
- **[TBI comorbidity — Autonomic](../../docs/tbi/autonomic.md)** — Replaced a universal axonal injury explanation with a qualified mechanism. Distinguished adolescent exercise evidence from severe TBI.
- **[TBI comorbidity — Cognitive](../../docs/tbi/cognitive.md)** — Added emergency deterioration criteria and tied cognitive rehabilitation to persistent deficits after contributors are addressed.
- **[TBI comorbidity — Headache](../../docs/tbi/headache.md)** — Added emergency red flags and a first-visit sequence. Corrected trial enrollment, study dose and the acute headache interval.
- **[Traumatic brain injury (TBI)](../../docs/tbi/index.md)** — Aligned the labeled reversal bands and removed an unqualified fixed-dose instruction. Distinguished optional blunt injury seizure prevention from seizure treatment.
- **[TBI comorbidity — Mood & PTSD](../../docs/tbi/mood-ptsd.md)** — Linked the first-line trauma-focused psychotherapy choices to the evidence and added practical accommodations.
- **[TBI comorbidity — Neuroendocrine (hypopituitarism)](../../docs/tbi/neuroendocrine.md)** — Checked adult adrenal-crisis dosing and emphasized immediate treatment without waiting for results.
- **[TBI comorbidity — Pain & substance use](../../docs/tbi/pain-substance.md)** — Distinguished the recommendation against initiating opioids for chronic noncancer pain from management of established use.
- **[TBI comorbidity — Sleep](../../docs/tbi/sleep.md)** — Confirmed CBT-I as first-line care for chronic insomnia and made the referral step explicit.
- **[TBI comorbidity — Vestibular / dizziness](../../docs/tbi/vestibular.md)** — Linked canalith repositioning to confirmed posterior canal BPPV and added a cervical safety reminder.
- **[TBI comorbidity — Vision / oculomotor](../../docs/tbi/vision.md)** — Restricted the interpretation of the therapy trial to symptomatic convergence insufficiency at ages 11–25 and 4–24 weeks after injury.

## Validation and limits

The [full page record](40-ledger.md) covers 75 pages. The clinical and editorial edits touch 37. A strict build and all 75 structural checks passed without the warning baseline. The rendered preview resolved all 8,891 internal link instances, including fragment targets. Some external sites restrict automatic retrieval. No blanket external-link or full-text certification is implied.

The independent review queue still includes anesthetic infusions, contraindications, special populations, time-sensitive product labels, payer terms and duty-specific decisions. Compare affected content with the local stroke, seizure, trauma, infusion and ICU protocols before release.
