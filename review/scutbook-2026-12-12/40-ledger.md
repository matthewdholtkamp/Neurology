# Neuro Scutbook • 12 December 2026

**Status — Local editorial proposal, awaiting clinician review.** Based on [GitHub main at 8858cce](https://github.com/matthewdholtkamp/Neurology/commit/8858cceb5855d9e90cdb5c67bb74ce84725e7dc1). The source branch has 75 Markdown pages. The site checker classifies 67 as clinical, four as policy or benefits, and four as navigation or editorial. The deployed-care guide counts as clinical.

This pass checked selected decisions against public sources, including labels, guideline text, research abstracts and dated policy. It also checked presentation, cross-page consistency and internal links. A source beside a finding applies to that specific finding. It cannot establish that all text, dose ranges, trial numbers, payer rules or field protocols are correct. Original owner review dates are unchanged.

**For downstream use** keep the page path, section, version, source and full qualifiers together. Do not infer that a dose is approved from an order-set heading or a trial exposure. Record clinician disposition at the claim level before using the text to generate patient-specific orders. No item in this record grants that approval.


## Page-level findings and open questions

### Acute ischemic stroke

[docs/stroke/index.md](../../docs/stroke/index.md) · Edited · Clinical

Separated disability from NIHSS, urgent exclusions from individualized cases and BP targets by pathway. Rebuilt the trial table from source reports. Added the label dosing bands, drug-specific cautions and repeat-imaging rules. The stroke quality table now distinguishes puncture from device time.

AHA/ASA, drug labels and trial reports  [Source 1](https://www.ahajournals.org/doi/10.1161/STR.0000000000000513) · [Source 2](https://www.ahajournals.org/doi/pdf/10.1161/STR.0000000000000513#page=50) · [Source 3](https://eguideline.guidelinecentral.com/i/1542862-aha-asa-early-management-of-acute-ischemic-stroke-2026/32) · [Source 4](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e647640d-c395-4b4b-a0be-1162f9c21d84) · [Source 5](https://eguideline.guidelinecentral.com/i/1542862-aha-asa-early-management-of-acute-ischemic-stroke-2026/42) · [Source 6](https://labeling.bayerhealthcare.com/html/products/pi/Sunharbo_PI.pdf#page=2) · [Source 7](https://cpr.heart.org/-/media/Data-Import/downloadables/5/2/3/NIH-Stroke-Scale-UCM_490144.pdf#page=2) · [Source 8](https://pmc.ncbi.nlm.nih.gov/articles/PMC12240022/) · [Source 9](https://www.heart.org/-/media/files/professional/quality-improvement/target-stroke/target-stroke-phase-iii/9-17-update/ds14860-time-interval-one-pager_v2.pdf?la=en#page=1) · [Source 10](https://pubmed.ncbi.nlm.nih.gov/40570866/) · [Source 11](https://pubmed.ncbi.nlm.nih.gov/35779553/) · [Source 12](https://pubmed.ncbi.nlm.nih.gov/42107392/) · [Source 13](https://pubmed.ncbi.nlm.nih.gov/38884324/) · [Source 14](https://pubmed.ncbi.nlm.nih.gov/41642827/) · [Source 15](https://pubmed.ncbi.nlm.nih.gov/42099212/) · [Source 16](https://pubmed.ncbi.nlm.nih.gov/39908430/) · [Source 17](https://pubmed.ncbi.nlm.nih.gov/39908448/) · [Source 18](https://pubmed.ncbi.nlm.nih.gov/42127389/) · [Source 19](https://pubmed.ncbi.nlm.nih.gov/37668619/) · [Source 20](https://pubmed.ncbi.nlm.nih.gov/25106063/)

**Next review** — Reconcile the full exclusion list and drug-specific labeling with the local stroke protocol. Check secondary trial endpoints and newer therapies before release.

### Seizure & status epilepticus

[docs/seizure/index.md](../../docs/seizure/index.md) · Edited · Clinical

Moved the actionable sequence to the top of the emergency link. Distinguished single IM dosing from repeatable IV regimens, counted prior doses, restored the IV load ceiling and clarified ESETT’s composite endpoint. Replaced automatic loading for unresponsiveness alone with assessment for ongoing seizures and an urgent EEG pathway.

AES, ESETT and ACNS  [Source 1](https://aesnet.org/docs/default-source/pdfs-clinical/42981132_aes_summary_of_antiseizure_medications_available_in_the_united_states_4th_edition_april_2024.pdf#page=25) · [Source 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7241415/) · [Source 3](https://www.ilae.org/guidelines/definition-and-classification/the-2014-definition-of-epilepsy-a-perspective-for-patients-and-caregivers) · [Source 4](https://www.acep.org/siteassets/uploads/uploaded-files/acep/clinical-and-practice-management/clinical-policies/aesconvulsivestatusepilepticus.pdf#page=11) · [Source 5](https://pubmed.ncbi.nlm.nih.gov/31774955/) · [Source 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC4435533/)

**Next review** — Urgently reconcile anesthetic infusion ranges, continuous EEG targets, toxicologic exceptions and local protocols.

### Intracerebral hemorrhage (ICH)

[docs/stroke/intracerebral-hemorrhage.md](../../docs/stroke/intracerebral-hemorrhage.md) · Edited · Clinical

Corrected three INR-specific label ceilings, limited INR interpretation to the correct setting and aligned BP and ventricular drainage instructions.

AHA/ASA and Kcentra label  [Source 1](https://www.heart.org/-/media/Files/Professional/Quality-Improvement/Hemorrhagic--Stroke/2022-Guideline-for-the-Management-of-Patients-With-Spontaneous-ICH-Clinical-Update-Slides.pdf#page=12) · [Source 2](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42) · [Source 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC12240022/) · [Source 4](https://www.heart.org/-/media/Files/Professional/Quality-Improvement/Hemorrhagic--Stroke/2022-Guideline-for-the-Management-of-Patients-With-Spontaneous-ICH-Clinical-Update-Slides.pdf#page=21)

**Next review** — Recheck factor Xa inhibitor reversal, prophylaxis timing and surgical criteria in local practice.

### IVIG / PLEX / Rituximab order sets

[docs/immunotherapy-order-sets.md](../../docs/immunotherapy-order-sets.md) · Edited · Clinical

Added the adult infusion anaphylaxis response. Removed the automatic low-IgA rechallenge and blanket steroid premedication. Clarified when PLEX belongs early.

CDC, labels and NEMOS  [Source 1](https://www.cdc.gov/vaccines/hcp/imz-best-practices/preventing-managing-adverse-reactions.html) · [Source 2](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e5649da-75be-4a42-8eeb-4aeba562c401) · [Source 3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b172773b-3905-4a1c-ad95-bab4b6126563) · [Source 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC10770020/)

**Next review** — Confirm local resuscitation procedures, product rates, washout and HBV management.

### Aneurysmal subarachnoid hemorrhage (SAH)

[docs/stroke/subarachnoid-hemorrhage.md](../../docs/stroke/subarachnoid-hemorrhage.md) · Edited · Clinical

Aligned early CT limitations, LP after a negative CT in the later or deficit pathway and BP management before securing the aneurysm.

AHA/ASA 2023  [Source 1](https://www.ahajournals.org/doi/10.1161/STR.0000000000000436)

**Next review** — Check nimodipine interruption, delayed ischemia and seizure treatment protocols.

### Headache — overview & triage

[docs/headache/index.md](../../docs/headache/index.md) · Edited · Clinical

A negative CT needs timing, exam and image-quality context. Linked the emergency pathway directly and corrected antibiotic sequencing when imaging delays LP.

AHA/ASA and NICE NG240  [Source 1](https://www.ahajournals.org/doi/10.1161/STR.0000000000000436) · [Source 2](https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029#page=27)

**Next review** — Revisit uncommon secondary causes and epidemiologic estimates.

### Neuromyelitis optica spectrum disorder (NMOSD)

[docs/ms/nmosd.md](../../docs/ms/nmosd.md) · Edited · Clinical

Replaced universal combination therapy with prompt IV steroids, early exchange for poor response and consideration of upfront exchange in severe attacks. Qualified IVIG evidence.

NEMOS  [Source 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10770020/) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/41591715/)

**Next review** — Review steroid taper and individual maintenance switches with neuroimmunology.

### TBI comorbidity — Post-traumatic seizures

[docs/tbi/seizures.md](../../docs/tbi/seizures.md) · Edited · Clinical

Added an emergency route. Separated optional short prophylaxis from treatment, penetrating injury and diagnosis after one unprovoked seizure.

NCS, ILAE and AES  [Source 1](https://pubmed.ncbi.nlm.nih.gov/38316735/) · [Source 2](https://www.ilae.org/guidelines/definition-and-classification/the-2014-definition-of-epilepsy-a-perspective-for-patients-and-caregivers) · [Source 3](https://aesnet.org/docs/default-source/pdfs-clinical/42981132_aes_summary_of_antiseizure_medications_available_in_the_united_states_4th_edition_april_2024.pdf#page=25)

**Next review** — Check penetrating-trauma recommendations, state driving restrictions and seizure-risk estimates.

### Cluster headache & the trigeminal autonomic cephalalgias

[docs/headache/cluster-tac.md](../../docs/headache/cluster-tac.md) · Edited · Clinical

Separated oxygen and eligible triptan choices. Added repeat limits and removed routine 10 mg intranasal zolmitriptan. The US nasal label is for migraine. SUNCT/SUNA now has a distinct referral pathway.

EAN, US labels and open-label evidence  [Source 1](https://pubmed.ncbi.nlm.nih.gov/37515405/) · [Source 2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4996682c-cd85-6e39-e063-6294a90a90ae) · [Source 3](https://www.dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=05a40502-149d-41bd-966e-771e937a955b&type=pdf#page=3) · [Source 4](https://pubmed.ncbi.nlm.nih.gov/33361408/)

**Next review** — Check verapamil titration, ECG intervals and bridge duration.

### Lambert-Eaton myasthenic syndrome (LEMS)

[docs/nmj/lems.md](../../docs/nmj/lems.md) · Edited · Clinical

The adult Firdapse ceilings differ. The US daily maximum is 100 mg and EU maximum 60 mg. Removed the fixed target and clarified ECG scope.

US and EMA product labels  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f015fe60-3128-4a43-8c31-19fc6b5def3f) · [Source 2](https://www.ema.europa.eu/en/documents/product-information/firdapse-epar-product-information_en.pdf#page=2)

**Next review** — Review pediatric weights, reduced clearance and cancer surveillance intervals.

### Post-traumatic headache

[docs/headache/post-traumatic.md](../../docs/headache/post-traumatic.md) · Edited · Clinical

Corrected the acute interval and study regimen. The 160-person trial used 20 mg IV metoclopramide plus 25 mg IV diphenhydramine in 81 patients, with more adverse events than placebo.

ICHD-3 and Friedman trial  [Source 1](https://ichd-3.org/5-headache-attributed-to-trauma-or-injury-to-the-head-andor-neck/5-1-acute-headache-attributed-to-traumatic-injury-to-the-head/) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/33762421/)

**Next review** — Evaluate extrapolated migraine therapy and block response claims against primary data.

### Altered mental status (AMS) — workup & management

[docs/neurocritical-care/ams-workup.md](../../docs/neurocritical-care/ams-workup.md) · Edited · Clinical

Clarified that IV haloperidol is off-label and needs monitoring. Removed a general IM ceiling from delirium treatment and flagged Lewy body and Parkinson risks.

DailyMed and MHRA  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8397a841-f240-4767-9dcd-781e6d3f7c7f) · [Source 2](https://www.gov.uk/drug-safety-update/haloperidol-haldol-reminder-of-risks-when-used-in-elderly-patients-for-the-acute-treatment-of-delirium)

**Next review** — Recheck every metabolic rescue regimen and frailty-specific dosing protocol.

### Acute myelopathy

[docs/acute-myelopathy.md](../../docs/acute-myelopathy.md) · Edited · Clinical

Reconciled level-directed MRI and whole-spine imaging for suspected malignant compression. Contrast selection now follows the suspected cause.

ACR and NICE  [Source 1](https://acsearch.acr.org/docs/69484/Narrative/) · [Source 2](https://www.nice.org.uk/guidance/ng234/resources/metastatic-spinal-cord-compression-initial-assessment-and-management-pdf-13134700768#page=1)

**Next review** — Check specialty protocols for vascular mimics, empiric steroids and apheresis timing.

### CIDP & IVIG Order Set

[docs/cidp.md](../../docs/cidp.md) · Edited · Clinical

Checked the product-specific 2 g/kg divided induction and linked the emergency reaction row to immediate IM epinephrine.

Privigen label and CDC  [Source 1](https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?name=PRIVIGEN&setid=7e5649da-75be-4a42-8eeb-4aeba562c401#page=1) · [Source 2](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7e5649da-75be-4a42-8eeb-4aeba562c401) · [Source 3](https://www.cdc.gov/vaccines/hcp/imz-best-practices/preventing-managing-adverse-reactions.html)

**Next review** — Review every product’s rate, renal limits and retreatment criteria separately.

### Adding or updating a topic

[docs/contributing.md](../../docs/contributing.md) · Edited · Editorial

Added a test for whether a shortcut remains safe in isolation and separated trial evidence from prescribing.

**Next review** — Use this check again after any change to a drug or threshold.

### Evidence and update policy

[docs/evidence-review.md](../../docs/evidence-review.md) · Edited · Editorial

Added an explicit scope statement for this pass and a boundary between trial data and orders.

**Next review** — Retain prior history and record the clinician’s disposition separately.

### Trigeminal neuralgia

[docs/headache/trigeminal-neuralgia.md](../../docs/headache/trigeminal-neuralgia.md) · Edited · Clinical

Checked first-line carbamazepine or oxcarbazepine. Qualified off-label gabapentinoid starts for normal renal function and replaced the generic epilepsy-table referral.

EAN and practical guide  [Source 1](https://pubmed.ncbi.nlm.nih.gov/30860637/) · [Source 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8461413/)

**Next review** — Check ancestry-dependent testing, titration and surgical referral thresholds.

### Neuro Scutbook

[docs/index.md](../../docs/index.md) · Edited · Editorial

Prioritized emergency actions on phones, retained access to presentation and military guides and corrected the scope of the military summary.

**Next review** — Recheck the landing links whenever section headings change.

### Multiple sclerosis

[docs/ms/index.md](../../docs/ms/index.md) · Edited · Clinical

Clarified the adult PPMS infusion sequence and separated BTK trial news from prescribing. Replaced an obsolete no-results claim with a dated sponsor report.

Ocrevus label, Novartis and FDA correspondence  [Source 1](https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?name=9da42362-3bb5-4b83-b4bb-b59fd4e55f0d&setid=9da42362-3bb5-4b83-b4bb-b59fd4e55f0d#page=5) · [Source 2](https://www.novartis.com/news/media-releases/novartis-remibrutinib-delivered-comprehensive-disease-control-phase-iii-rms-trials-proven-robust-safety-profile) · [Source 3](https://download.open.fda.gov/crl/CRL_NDA219624_20251223.pdf#page=1) · [Source 4](https://www.roche.com/media/releases/med-cor-2026-09-30)

**Next review** — Refresh all FDA and EMA status decisions, verify the conference-level numbers and review monitoring schedules.

### Brain Death (Death by Neurologic Criteria)

[docs/neurocritical-care/brain-death.md](../../docs/neurocritical-care/brain-death.md) · Edited · Clinical

Matched adult apnea-test pH, PaCO₂ and rise from baseline. Distinguished duty administration from death determination.

2023 multisociety consensus  [Source 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10791061/)

**Next review** — Use the corrected consensus and current authorized local protocol for the full determination, including confounders and chronic hypercarbia.

### Coma — approach, workup & management

[docs/neurocritical-care/coma-workup.md](../../docs/neurocritical-care/coma-workup.md) · Edited · Clinical

Aligned the IM midazolam branch with the seizure page and checked the warning against routine flumazenil.

AES and toxicology meta-analysis  [Source 1](https://aesnet.org/docs/default-source/pdfs-clinical/42981132_aes_summary_of_antiseizure_medications_available_in_the_united_states_4th_edition_april_2024.pdf#page=25) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/26096314/)

**Next review** — Review sedative clearance, antidote-specific regimens and persistent coma workup.

### Nerve agent & organophosphate poisoning

[docs/nmj/nerve-agent.md](../../docs/nmj/nerve-agent.md) · Edited · Clinical

Reviewed emergency referral and added the official follow-up formulary link. No review of toxin-specific procedures.

TRICARE and CDC  [Source 1](https://tricare.mil/FAQs/Pharmacy/PharmProg_TF) · [Source 2](https://www.cdc.gov/chemical-emergencies/response/)

**Next review** — Specialist review of clinical toxicology, dosing and local emergency protocols remains open.

### By presentation

[docs/presentation/index.md](../../docs/presentation/index.md) · Edited · Editorial

The symptom route for thunderclap headache now reaches the same immediate CT pathway as the homepage.

**Next review** — Recheck all symptom destinations after new guide releases.

### Antiseizure medications (ASMs)

[docs/seizure/asm.md](../../docs/seizure/asm.md) · Edited · Clinical

Bounded valproate avoidance, distinguished US and EU precautions and corrected the claim that any broad-spectrum drug suits every seizure type.

Pregnancy guideline, NICE and regulators  [Source 1](https://pubmed.ncbi.nlm.nih.gov/40083742/) · [Source 2](https://www.nice.org.uk/guidance/ng217/chapter/5-Treating-epileptic-seizures-in-children-young-people-and-adults) · [Source 3](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db53c5aa-d7a5-49ba-8227-c2d67ced23e2) · [Source 4](https://www.ema.europa.eu/en/news/new-measures-avoid-valproate-exposure-pregnancy-endorsed)

**Next review** — Recheck renal adjustments, formulation conversions, interactions and titration schedules.

### Cerebral amyloid angiopathy (CAA)

[docs/stroke/cerebral-amyloid-angiopathy.md](../../docs/stroke/cerebral-amyloid-angiopathy.md) · Edited · Clinical

Added age, qualifying presentations, deep hemorrhage exclusions and the cerebellar rule to the MRI criteria.

Boston criteria v2.0  [Source 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9389452/)

**Next review** — Review hemorrhage risk estimates and antithrombotic resumption evidence.

### Stroke prevention — primary & secondary

[docs/stroke/prevention.md](../../docs/stroke/prevention.md) · Edited · Clinical

Restricted the longer DAPT pathway to eligible severe symptomatic stenosis and qualified valve-related DOAC exclusions and PFO selection.

AAN and cardiovascular guidelines  [Source 1](https://pubmed.ncbi.nlm.nih.gov/35314513/) · [Source 2](https://eguideline.guidelinecentral.com/i/1542862-aha-asa-early-management-of-acute-ischemic-stroke-2026/42) · [Source 3](https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/11/27/19/46/2023-acc-guideline-for-af-gl-af) · [Source 4](https://professional.heart.org/en/science-news/2026-guideline-on-the-management-of-dyslipidemia/top-things-to-know) · [Source 5](https://www.ahajournals.org/doi/pdf/10.1161/STR.0000000000000375?download=true#page=48)

**Next review** — Review less common prevention drugs, interactions and absolute benefit claims.

### Transient ischemic attack (TIA)

[docs/stroke/tia.md](../../docs/stroke/tia.md) · Edited · Clinical

Qualified 21-day dual therapy, the delayed atherosclerosis window, valve disease and US LDL targets.

AHA/ASA, ACC and lipid guidance  [Source 1](https://eguideline.guidelinecentral.com/i/1542862-aha-asa-early-management-of-acute-ischemic-stroke-2026/42) · [Source 2](https://professional.heart.org/en/science-news/2026-guideline-on-the-management-of-dyslipidemia/top-things-to-know) · [Source 3](https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2023/11/27/19/46/2023-acc-guideline-for-af-gl-af)

**Next review** — Review carotid coordination, rhythm monitoring and rapid-access clinic logistics.

### TBI comorbidity — Autonomic

[docs/tbi/autonomic.md](../../docs/tbi/autonomic.md) · Edited · Clinical

Replaced a universal axonal injury explanation with a qualified mechanism. Distinguished adolescent exercise evidence from severe TBI.

Exercise trial and CDC  [Source 1](https://pubmed.ncbi.nlm.nih.gov/30715132/) · [Source 2](https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html)

**Next review** — Check adult exercise trial data, orthostatic criteria and ICU drug regimens.

### TBI comorbidity — Cognitive

[docs/tbi/cognitive.md](../../docs/tbi/cognitive.md) · Edited · Clinical

Added emergency deterioration criteria and tied cognitive rehabilitation to persistent deficits after contributors are addressed.

VA/DoD and CDC  [Source 1](https://www.healthquality.va.gov/guidelines/Rehab/mtbi/VADoDmTBICPGFinal508.pdf#page=67) · [Source 2](https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html)

**Next review** — Review stimulant selection, neuropsychological test timing and observational estimates.

### TBI comorbidity — Headache

[docs/tbi/headache.md](../../docs/tbi/headache.md) · Edited · Clinical

Added emergency red flags and a first-visit sequence. Corrected trial enrollment, study dose and the acute headache interval.

ICHD-3, ED trial and CDC  [Source 1](https://ichd-3.org/5-headache-attributed-to-trauma-or-injury-to-the-head-andor-neck/5-1-acute-headache-attributed-to-traumatic-injury-to-the-head/) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/33762421/) · [Source 3](https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html)

**Next review** — Review drug-specific risk, frequency thresholds and treatment failure criteria.

### Traumatic brain injury (TBI)

[docs/tbi/index.md](../../docs/tbi/index.md) · Edited · Clinical

Aligned the labeled reversal bands and removed an unqualified fixed-dose instruction. Distinguished optional blunt injury seizure prevention from seizure treatment.

Kcentra label and NCS  [Source 1](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=eee1afb8-324c-42e4-8bf0-f0c9da5e6d42) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/38316735/)

**Next review** — Audit TXA, VTE prophylaxis, imaging decision rules and military return-to-duty details.

### TBI comorbidity — Mood & PTSD

[docs/tbi/mood-ptsd.md](../../docs/tbi/mood-ptsd.md) · Edited · Clinical

Linked the first-line trauma-focused psychotherapy choices to the evidence and added practical accommodations.

VA/DoD PTSD guidance  [Source 1](https://www.ptsd.va.gov/professional/articles/article-pdf/id1631252.pdf#page=3)

**Next review** — Check antidepressant escalation, adverse effects and emergency mental health pathways.

### TBI comorbidity — Neuroendocrine (hypopituitarism)

[docs/tbi/neuroendocrine.md](../../docs/tbi/neuroendocrine.md) · Edited · Clinical

Checked adult adrenal-crisis dosing and emphasized immediate treatment without waiting for results.

Society for Endocrinology  [Source 1](https://www.endocrinology.org/clinical-practice/clinical-guidance/adrenal-crisis/)

**Next review** — Review pituitary screening intervals, stable outpatient thresholds and sodium disorders.

### TBI comorbidity — Pain & substance use

[docs/tbi/pain-substance.md](../../docs/tbi/pain-substance.md) · Edited · Clinical

Distinguished the recommendation against initiating opioids for chronic noncancer pain from management of established use.

VA/DoD opioid guidance  [Source 1](https://www.healthquality.va.gov/guidelines/Pain/cot/VADoDOpioidsCPG.pdf#page=125)

**Next review** — Review withdrawal, interaction and substance-use treatment pathways.

### TBI comorbidity — Sleep

[docs/tbi/sleep.md](../../docs/tbi/sleep.md) · Edited · Clinical

Confirmed CBT-I as first-line care for chronic insomnia and made the referral step explicit.

VA/DoD sleep guidance  [Source 1](https://healthquality.va.gov/guidelines/CD/insomnia/I-OSA-CPG_2025-Guideline_final_20250915.pdf#page=128)

**Next review** — Check sleep apnea pathways and medication-specific safety after injury.

### TBI comorbidity — Vestibular / dizziness

[docs/tbi/vestibular.md](../../docs/tbi/vestibular.md) · Edited · Clinical

Linked canalith repositioning to confirmed posterior canal BPPV and added a cervical safety reminder.

AAO-HNS guideline  [Source 1](https://pubmed.ncbi.nlm.nih.gov/28248609/)

**Next review** — Recheck persistent dizziness, atypical nystagmus and referral thresholds.

### TBI comorbidity — Vision / oculomotor

[docs/tbi/vision.md](../../docs/tbi/vision.md) · Edited · Clinical

Restricted the interpretation of the therapy trial to symptomatic convergence insufficiency at ages 11–25 and 4–24 weeks after injury.

CONCUSS trial  [Source 1](https://pubmed.ncbi.nlm.nih.gov/41033748/)

**Next review** — Review the evidence for other ages, prisms, tinted lenses and urgent examination criteria.

### Alzheimer's disease

[docs/dementia/alzheimers.md](../../docs/dementia/alzheimers.md) · No edit · Clinical

The newer lecanemab label supports baseline MRI and surveillance after months 1, 2, 3 and 6. Retained the newer schedule.

DailyMed, July 2026  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9d1ff786-e577-410a-a273-c4d7d0e4e975)

**Next review** — Review device-specific initiation versus maintenance and each ARIA hold/restart rule.

### Frontotemporal dementia

[docs/dementia/frontotemporal.md](../../docs/dementia/frontotemporal.md) · No edit · Clinical

Avoiding cholinesterase inhibitors in FTD matches the guidance. Memantine is also discouraged.

NICE NG97  [Source 1](https://www.nice.org.uk/guidance/ng97/chapter/Recommendations)

**Next review** — Check phenotype-specific behavioral therapy, mixed pathology and genetic counseling.

### Approach to cognitive impairment

[docs/dementia/index.md](../../docs/dementia/index.md) · No edit · Clinical

Thyroid dysfunction and B12 deficiency belong in the evaluation for contributing causes of cognitive impairment.

Diagnostic review  [Source 1](https://pubmed.ncbi.nlm.nih.gov/41533411/)

**Next review** — Reassess the entire lab panel, test cutoffs and estimates of reversibility.

### Dementia with Lewy bodies and Parkinson's disease dementia

[docs/dementia/lewy-body.md](../../docs/dementia/lewy-body.md) · No edit · Clinical

The warning about severe antipsychotic sensitivity is justified. The haloperidol injection label lists Lewy body dementia as a contraindication.

NICE NG97 and US label  [Source 1](https://www.nice.org.uk/guidance/ng97/chapter/Recommendations) · [Source 2](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8397a841-f240-4767-9dcd-781e6d3f7c7f)

**Next review** — Review the evidence and monitoring for each psychosis alternative.

### Rapidly progressive dementia

[docs/dementia/rapidly-progressive.md](../../docs/dementia/rapidly-progressive.md) · No edit · Clinical

Positive CSF RT-QuIC contributes to a probable sporadic CJD diagnosis in a compatible neuropsychiatric illness.

CDC  [Source 1](https://www.cdc.gov/creutzfeldt-jakob/hcp/clinical-overview/index.html)

**Next review** — Verify assay performance by subtype and the infection-control pathway.

### Vascular cognitive impairment

[docs/dementia/vascular.md](../../docs/dementia/vascular.md) · No edit · Clinical

NICE restricts consideration of cognitive drugs to suspected mixed pathology, consistent with the page’s caution.

NICE NG97  [Source 1](https://www.nice.org.uk/guidance/ng97/chapter/recommendations)

**Next review** — Check vascular prevention targets and evidence for each mixed syndrome.

### Medication overuse headache

[docs/headache/medication-overuse.md](../../docs/headache/medication-overuse.md) · No edit · Clinical

The headache frequency and duration of overuse match ICHD-3. The medication threshold varies by class.

ICHD-3 §8.2  [Source 1](https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=122)

**Next review** — Check mixed-class use and withdrawal safety for opioids and barbiturates.

### Migraine

[docs/headache/migraine.md](../../docs/headache/migraine.md) · No edit · Clinical

Checked adult attack count, untreated duration and associated features for migraine without aura.

ICHD-3 §1.1  [Source 1](https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=19)

**Next review** — Recheck the ED combinations, pregnancy exclusions and actual authorization forms.

### New daily persistent headache

[docs/headache/new-daily-persistent.md](../../docs/headache/new-daily-persistent.md) · No edit · Clinical

The remembered onset, uninterrupted pain within 24 hours and duration beyond three months fit NDPH.

ICHD-3 §4.10  [Source 1](https://ichd-3.org/wp-content/uploads/2018/01/The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf#page=55)

**Next review** — Audit secondary-cause exclusions and the evidence behind treatment escalation.

### Hypercoagulable workup

[docs/hypercoag-workup.md](../../docs/hypercoag-workup.md) · No edit · Clinical

Confirmed the 12-week interval between persistent positive antibody tests for APS classification.

2023 ACR/EULAR  [Source 1](https://ard.bmj.com/content/82/10/1258)

**Next review** — Check assay interference, timing during anticoagulation and classification versus diagnosis.

### Military medicine — profiles, retention & deployability

[docs/military/deployability.md](../../docs/military/deployability.md) · No edit · Policy

Verified 5.26.k for epilepsy, including initiation of appropriate medical and personnel action on diagnosis.

DoDI 6130.03 V2, Change 2  [Source 1](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/613003_vol2.PDF?ver=3DmArbzMLm1_XeQYuHgd6w%3D%3D#page=35)

**Next review** — Check current Service implementation, profile authorities and exceptions. This check confers no disposition.

### Deployed neurology and evacuation

[docs/military/deployed-neurology.md](../../docs/military/deployed-neurology.md) · No edit · Clinical

Matched the deployed teleconsultation source and the stroke pathway’s need to exclude hemorrhage before IVT.

JTS guidance and AHA/ASA  [Source 1](https://jts.health.mil/assets/docs/cpgs/Telemedicine_Deployed_Setting_19_Sep_2023_ID94_v1.2.pdf) · [Source 2](https://www.ahajournals.org/doi/10.1161/STR.0000000000000513)

**Next review** — Reconfirm local communications and receiving capacity at time of use.

### Deployment — check the disease AND the medication

[docs/military/deployment-medications.md](../../docs/military/deployment-medications.md) · No edit · Policy

Verified the preceding-year seizure exclusion in this dated theater standard.

CENTCOM MOD 18 Tab A  [Source 1](https://www.centcom.mil/Portals/6/MEDICAL/MOD18TabAFINAL.pdf#page=4)

**Next review** — Recheck the current destination and amendment before applying any eligibility rule.

### Aeromedical, Guard, and Reserve pathways

[docs/military/special-duty-reserve.md](../../docs/military/special-duty-reserve.md) · No edit · Policy

Confirmed that Reserve Component line-of-duty review covers specified medical treatment and pay matters.

DoDI 1241.01  [Source 1](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/124101p.pdf#page=1)

**Next review** — Recheck current aviation letters, component routing and individual waiver authority.

### TRICARE — getting the treatment to the patient

[docs/military/tricare.md](../../docs/military/tricare.md) · No edit · Policy

Confirmed the product-level Formulary Search workflow and distinction between formulary status and extra requirements.

TRICARE and Express Scripts  [Source 1](https://tricare.mil/FAQs/Pharmacy/PharmProg_TF) · [Source 2](https://militaryrx.express-scripts.com/faq/how-do-i-find-out-if-medication-i-need-has-any-restrictions-uniformed-services-formulary-or)

**Next review** — Refresh specialty PA forms, beneficiary-specific benefits and medical versus pharmacy coverage.

### Motor Neuron Disease

[docs/motor-neuron-disease/index.md](../../docs/motor-neuron-disease/index.md) · No edit · Clinical

Matched the adult oral riluzole dose and separation from meals.

Riluzole label  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ccead445-970c-46a1-9532-2848cc2aa3b6)

**Next review** — Check hepatic monitoring, formulation changes, genetic therapies and respiratory thresholds.

### Movement Disorders

[docs/movement-disorder/index.md](../../docs/movement-disorder/index.md) · No edit · Clinical

Abrupt interruption or malabsorption of Parkinson therapy can precipitate a serious akinetic or hyperpyrexic syndrome.

NICE NG71  [Source 1](https://www.nice.org.uk/guidance/ng71/chapter/recommendations)

**Next review** — Check rescue options when swallowing is unsafe and specialist conversion tables.

### MOG antibody-associated disease (MOGAD)

[docs/ms/mogad.md](../../docs/ms/mogad.md) · No edit · Clinical

The compatible phenotype and MOG-IgG cell-based assay belong together. Untargeted testing can mislead.

International MOGAD Panel  [Source 1](https://pubmed.ncbi.nlm.nih.gov/36706773/)

**Next review** — Check low-positive criteria, relapse management and pediatric exceptions.

### Myopathy

[docs/myopathy/index.md](../../docs/myopathy/index.md) · No edit · Clinical

Persistent proximal weakness and CK elevation after statin withdrawal warrant evaluation for immune-mediated necrotizing myopathy.

US statin labeling  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=09cb8375-075c-47e8-a4eb-8ac667ed849e)

**Next review** — Review rhabdomyolysis thresholds and immunotherapy by subtype.

### Neuro-oncology emergencies

[docs/neuro-oncology.md](../../docs/neuro-oncology.md) · No edit · Clinical

Checked urgent dexamethasone and imaging for metastatic spinal cord compression with neurological symptoms or signs.

NICE NG234  [Source 1](https://www.nice.org.uk/guidance/ng234/resources/metastatic-spinal-cord-compression-initial-assessment-and-management-pdf-13134700768#page=1)

**Next review** — Review biopsy-sensitive diagnoses, brain metastasis dosing and tapering.

### Increased intracranial pressure (ICP)

[docs/neurocritical-care/increased-icp.md](../../docs/neurocritical-care/increased-icp.md) · No edit · Clinical

The >22 mm Hg treatment threshold is supported for severe TBI. It cannot be assumed universal across etiologies.

Brain Trauma Foundation  [Source 1](https://braintrauma.org/coma/guidelines/severe-tbi)

**Next review** — Verify hyperosmolar concentrations, infusion safety, perfusion targets and local brain-code sequence.

### Post–cardiac arrest care and neuroprognostication

[docs/neurocritical-care/post-cardiac-arrest.md](../../docs/neurocritical-care/post-cardiac-arrest.md) · No edit · Clinical

Checked the adult temperature-control population, range and at least 36 hours of protocolized control.

AHA 2025  [Source 1](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/post-cardiac-arrest-care)

**Next review** — Recheck prognostic timing, medication confounders, EEG and multimodal testing.

### Neuroinfections

[docs/neuroinfections/index.md](../../docs/neuroinfections/index.md) · No edit · Clinical

Confirmed that blood sampling or delayed imaging and LP must not delay bacterial meningitis therapy.

NICE NG240  [Source 1](https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029#page=27)

**Next review** — Audit age, immune status, allergy, renal adjustment and local pathogen coverage.

### Botulism

[docs/nmj/botulism.md](../../docs/nmj/botulism.md) · No edit · Clinical

Suspected botulism warrants immediate public health consultation without waiting for lab confirmation.

CDC  [Source 1](https://www.cdc.gov/botulism/hcp/clinical-overview/)

**Next review** — Confirm local contact routes and separate infant versus adult guidance.

### Myasthenia gravis

[docs/nmj/index.md](../../docs/nmj/index.md) · No edit · Clinical

Matched the weight-based IV efgartigimod weekly four-dose cycle for adult generalized MG.

Vyvgart IV label  [Source 1](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8aefc8e3-26d6-4ff6-aab9-a7542927e084)

**Next review** — Check current antibody indications, SC products, vaccines, crisis choices and newer agents.

### Acute weakness and Guillain–Barré syndrome

[docs/presentation/acute-weakness.md](../../docs/presentation/acute-weakness.md) · No edit · Clinical

Matched IVIG dose, duration, walking limitation and treatment window for Guillain–Barré syndrome.

EAN/PNS GBS guideline  [Source 1](https://pubmed.ncbi.nlm.nih.gov/37814552/)

**Next review** — Check electrodiagnostic timing, respiratory failure thresholds and atypical presentations.

### Acute dizziness and vertigo

[docs/presentation/dizziness.md](../../docs/presentation/dizziness.md) · No edit · Clinical

Confirmed trained HINTS use in the appropriate continuous syndrome with nystagmus, and gait assessment without nystagmus.

GRACE-3  [Source 1](https://www.saem.org/publications/grace/grace-3)

**Next review** — Audit stroke imaging exceptions, hearing loss and disposition criteria.

### Focused neuro exam and localization

[docs/presentation/neuro-exam.md](../../docs/presentation/neuro-exam.md) · No edit · Clinical

Confirmed urgent stroke routing for sudden focal dysfunction before extended localization.

Stroke evaluation and AHA/ASA  [Source 1](https://pubmed.ncbi.nlm.nih.gov/27995263/) · [Source 2](https://www.ahajournals.org/doi/10.1161/STR.0000000000000513)

**Next review** — Check localization tables, exam limitations and posterior circulation mimics.

### Vision loss, double vision, and facial palsy

[docs/presentation/neuro-ophthalmology.md](../../docs/presentation/neuro-ophthalmology.md) · No edit · Clinical

Confirmed emergency triage for sudden monocular visual loss suspicious for retinal ischemia.

AHA retinal ischemia statement  [Source 1](https://professional.heart.org/en/science-news/Management-of-Central-Retinal-Artery-Occlusion/-/media/58569a935a9c4ae285fe4bf4e1875dd1.ashx#page=55)

**Next review** — Audit giant cell arteritis treatment and pupil or diplopia emergencies.

### Pediatric neurology essentials

[docs/presentation/pediatric-neurology.md](../../docs/presentation/pediatric-neurology.md) · No edit · Clinical

Checked the 6–60 month simple febrile seizure population and the limited role of routine testing in uncomplicated cases.

AAP and supporting review  [Source 1](https://publications.aap.org/pediatrics/article/127/2/389/65189/) · [Source 2](https://pubmed.ncbi.nlm.nih.gov/22335215/)

**Next review** — Check weight-based treatment ceilings and local pediatric status protocols.

### Peripheral neuropathy and entrapment

[docs/presentation/peripheral-neuropathy.md](../../docs/presentation/peripheral-neuropathy.md) · No edit · Clinical

Glucose, B12 with metabolites as indicated and serum immunofixation are high-yield tests in distal symmetric polyneuropathy.

AAN practice parameter  [Source 1](https://pubmed.ncbi.nlm.nih.gov/19627867/)

**Next review** — Review analgesic dosing, entrapment referral and electrodiagnostic thresholds.

### Neurology in pregnancy and postpartum

[docs/presentation/pregnancy-postpartum.md](../../docs/presentation/pregnancy-postpartum.md) · No edit · Clinical

Confirmed at least 0.4 mg folic acid daily before conception and during pregnancy for patients taking ASMs.

AAN/AES/SMFM  [Source 1](https://pubmed.ncbi.nlm.nih.gov/40083742/)

**Next review** — Review obstetric emergency treatment, toxicity monitoring and postpartum adjustments.

### Spells, syncope, and functional neurologic disorder

[docs/presentation/spells.md](../../docs/presentation/spells.md) · No edit · Clinical

Confirmed the 12-lead ECG step for transient loss of consciousness in the guideline population.

NICE CG109  [Source 1](https://www.nice.org.uk/guidance/cg109/chapter/Recommendations)

**Next review** — Review cardiac red flags, monitoring selection and driving restrictions.

### Radiculopathy & Plexopathy

[docs/radiculopathy-plexopathy.md](../../docs/radiculopathy-plexopathy.md) · No edit · Clinical

Checked immediate referral for suspected cauda equina with new perineal or sphincter symptoms.

NICE NG127  [Source 1](https://www.nice.org.uk/guidance/ng127/resources/suspected-neurological-conditions-recognition-and-referral-pdf-66141663923653#page=18)

**Next review** — Check imaging level, surgical timing and injection evidence.

### Epilepsy syndromes

[docs/seizure/epilepsy-syndromes.md](../../docs/seizure/epilepsy-syndromes.md) · No edit · Clinical

Ethosuximide is a first-line option for absence-only seizures. Coexisting types change the choice.

NICE NG217  [Source 1](https://www.nice.org.uk/guidance/ng217/chapter/treating-epileptic-seizures-in-children-young-people-and-adults)

**Next review** — Review genetic syndromes and age-specific contraindications.

### Carotid artery disease

[docs/stroke/carotid-disease.md](../../docs/stroke/carotid-disease.md) · No edit · Clinical

Checked early endarterectomy timing for eligible symptomatic stenosis and the distinction between stenosis strata.

ESO guideline  [Source 1](https://pubmed.ncbi.nlm.nih.gov/34414303/)

**Next review** — Review near occlusion, disabling stroke, perioperative risk and newer asymptomatic evidence.

### Cerebral venous sinus thrombosis (CVST)

[docs/stroke/cerebral-venous-thrombosis.md](../../docs/stroke/cerebral-venous-thrombosis.md) · No edit · Clinical

Intracranial blood associated with CVT is not by itself a reason to withhold indicated anticoagulation.

Canadian Stroke Best Practices  [Source 1](https://www.strokebestpractices.ca/recommendations/cerebral-venous-thrombosis/2-acute-treatment-of-symptomatic-cerebral-venous-thrombosis)

**Next review** — Check expanding hemorrhage, operative planning, pregnancy and APS exceptions.

### Cervical artery dissection

[docs/stroke/cervical-artery-dissection.md](../../docs/stroke/cervical-artery-dissection.md) · No edit · Clinical

Matched individualized antithrombotic choice and the 3–6 month treatment framework.

AHA statement  [Source 1](https://pubmed.ncbi.nlm.nih.gov/38299330/)

**Next review** — Audit follow-up imaging and unusual intracranial or recurrent cases.
