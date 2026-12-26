# Chapter 09 · The five-minute rule · Editorial changelog

26 December 2026 · Local draft. No website publication or clinical verification.

Separated the onset, medication, movement and EEG clocks. Made the observed five-minute reassessment a case event and distinguished it from the ESETT entry window.

## Case review

Bed 11 weighs 80 kg. Convulsions begin at 01:12. After confirming no rescue dose, give 10 mg IM midazolam at 01:17 with emergency support. Ongoing at 01:22, start levetiracetam 4,500 mg over ten minutes. Visible movement ends at 01:26. Persistent unresponsiveness prompts urgent EEG. Follow the serial exam.

The case path follows the actual time of administration, not the order entry. The longer path gives the historical model, denominator of each endpoint, dose cap and the limits of the trial comparisons.

## Verification

Strict MkDocs build passed. All 93 pages passed the bedside linter, which skips the study narrative. The chapter checker found no structural issues in either the build or the local package. The rendered site had 7,089 internal link occurrences, no invalid targets and no duplicate IDs. Search returned identical leaders for 60 queries at both tested widths.

Browser walkthrough of the full text and 5 disclosures plus the separate case path.

**Patient path**  call → clock → iv → load → after → callback.

All 17 source dialogs and 2 zoomable images opened at phone and desktop sizes. Tested mouse, keyboard, emulated touch, dark mode, range limits and reset. Review of the underlying papers was separate from link and interface tests.

**Clinician review still needed.** Verify the adult seizure ladder, IM dosing, IV preparation, second-line timing and escalation with the responding clinician and pharmacist. Confirm local EEG coverage.
