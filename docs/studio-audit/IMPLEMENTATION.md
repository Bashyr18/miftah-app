# Miftāḥ · Age-specific learning studios

Local implementation record, 21 December 2026. The [second-pass audit](README.md) describes the baseline. The [build brief](BUILD-BRIEF.md) describes the wider programme. This record separates delivered behaviour from open work.

## Where to look

Open the Lab with a synthetic learner or follow a studio invitation in the first eligible teaching step. In a parent's guide, use the same invitation for rehearsal. Learner data is never required for QA. Both app shells load the same local JavaScript, art, text and fonts. These are in-app web components. The 3D views use perspective projection and depth sorting on canvas. The artwork is a separate view. Gears are procedural SVG. No service, remote embed or third-party account is required.

| Age | Try this | What to observe |
| --- | --- | --- |
| 2–4 | Open the Little Steps leaf walk, plant, sky, floating boat, melting ice, moon, water, lemon or rain activity | The adult prepares, the child taps one large illustration to hear a cue, and the adult records an observation. No test or automatic mark. |
| 5–7 | Open What plants need and trace roots, trunk and leaves | Spoken cues accompany each selection. A broken order can be retried by returning to the roots. Finish by finding a real plant. |
| 8–11 | Open How plants make food | Change one variable and compare two trials. Four chapters introduce the whole plant, stem, pores and limiting factors. Younger gear learners compare relative speeds. |
| 12–14 | Open Plant transport or Limiting factors | Ten plant chapters include water potential, stem, leaf, stomata, water uptake, chloroplast, limiting factors, sugar transport and a greenhouse comparison. Choose a tissue on the illustration or use the chapter picker. |
| 15–18 | Open Gears and torque | Swap the driving wheel and give an equivalent fraction or rounded decimal. Find two allowed pairs with the same speed ratio. Check the ideal torque assumption. Additional design prompts cover circuits, vectors, Arabic roots and plant measurements. |

The eleven studios cover the living tree, gear trains, word families, Arabic sentence roles, circuits, vectors, budgets, logical ordering, sources and claims, threshold classification and hadith references. Coverage is 52 distinct skill links, checked in each of six compositions per skill. Gallery availability varies by age. Direct lesson links follow the selected curriculum. A link is an optional teaching opportunity. Neither opening a studio nor recording a trial confers a key.

## Evidence and limits

- The lesson player identifies the subject and phase. Illustrated invitations are confined to linked teaching steps. Existing prompts, key progression, assessment screens and the Arabic font stack remain in the app.
- The six local WebP files total 2,516,104 bytes. The generated natural-history and picture-book illustrations are teaching aids. The leaf and simplified 3D models require science review before use as authoritative diagrams. The classroom indices are illustrative. They are unsuitable for predicting a real plant's growth.
- The mentor responds to controls and selected mistakes with authored bilingual explanations. There is no generative chat. The classification activity models a threshold rule. It does not train a neural network.
- Studio records are capped at 120 per profile. Two trials are kept together while changing chapters in an open session. The notebook shows recent recorded work. A teacher rehearsal does not record new work. Full written predictions, revisions, unrestricted history and longitudinal outcome analysis remain open.
- All 78 older one-choice cases have a separate bilingual follow-up and adult rubric. This adds a later opportunity to demonstrate learning. It does not add independent questions to the first lesson sequence. The existing inventory still identifies 239 short sequences above the early band and 133 early sequences. These categories describe structure and require editorial decisions. The 78 are a subset of the 239.
- A guided exposure can support progression without being presented as a forged key. A written self-check cannot confer independent evidence. Historic achievements are preserved. A real-device upgrade and cross-version sync test with saved profiles remains necessary.

## Repeatable checks

From the repository root run the existing npm test script and the two Node probes [reproduce.cjs](reproduce.cjs) and [labs.cjs](labs.cjs). For browser QA, use the existing [CDP runner](../../tools/cdp.js) against the packaged web output served on loopback, one script per clean profile. Never point the fixtures at a family's session.

| Browser fixture | Scope |
| --- | --- |
| [Age checks](../../tools/studio-age-check.js) | Five age profiles, 15 nursery or lesson examples per configuration, eight sizes, two languages, two themes. Selected runs also open the actual lesson invitation, trace the tree and submit numerical answers. |
| [Gallery](../../tools/studio-gallery-check.js) | Filters, image decoding, chapter picker and keyboard activation at four widths. |
| [Studios](../../tools/studio-check.js) | 20 full-catalogue activity views per configuration across nine sizes, both themes and languages. Checks controls, trials, notebook interactions, hints, answers, chapter retention, rotation controls and playback. |
| [Casework](../../tools/case-check.js) and [Islamic teaching](../../tools/craft-check.js) | Existing lesson and religious-content regression checks. |

Phone, tablet and desktop sizes in these tests are emulated in Edge. A separate debug-signed Android QA package was installed and launched on the Android 16 MiftahTablet emulator. The device hub subsequently failed to provide a usable screenshot or accessibility snapshot. Visual QA on native Android, assistive technology, low-end device performance, fold and rotation transitions, Windows installation and learner trials remain open.

## Before wider rollout

Prioritise subject review and age calibration of the remaining short lessons. Expand coverage with distinct tasks in each subject, especially mathematics, chemistry and historical reasoning. Complete the recording replacement and specialist Arabic, Islamic and science review. Confirm signed upgrades, backup restoration, interrupted sync and store configuration on the intended channels. No publication or release signing is part of this work.
