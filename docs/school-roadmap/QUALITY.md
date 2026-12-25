# Evidence, research and release decisions

All numbers below are proposed operating targets unless explicitly marked as an inventory. No learner results have been collected under this plan. Freeze the criteria before seeing pilot outcomes. Report deviations and their reasons.

## 1 · Scorecard

Each Friday the lead records date, build and content versions, numerator, denominator, unknown count, change since the last checkpoint, supporting artefact, affected groups, decision and next owner. Keep raw identifiers out of the shared register. A zero denominator reads “no evidence”. Never average away a serious defect.

| Measure | Definition | Proposed decision |
|---|---|---|
| Inventory | Unique active IDs reconciled against the frozen list, plus additions and retirements by reason | Account for all 1,980 and all 83 pathway rows. Three routines are proposals. No orphan or duplicate ID. |
| Editorial triage | Active outcomes with an explicit keep, deepen, repair, merge, defer or retire decision and justification / all active outcomes | 100% desk triage by W12. Track manual verification separately. A flagged queue alone is insufficient. |
| Pilot acceptance | Unique selected IDs with both languages, independent and transfer task, fallback, rights, reviewer and working delivery / frozen 120 | Report actual out of 120 and out of 1,980. Require all applicable gates per accepted item. Report 9 nursery and 3 Qurʾān separately. |
| Model quality | Accepted substantial investigations with independent checks at normal, boundary and invalid inputs, explanation and nonvisual route / 24 | Zero known wrong outputs in supported range. Unsupported conditions clearly signalled. |
| Material quality | Cleared sets / 60, authentic sets / accepted sets, approved recommendations / 30 | At least 45 grounded sets at full scope. All distributed material has traceable rights and offline alternatives. |
| Agency | Eligible recommendation screens with accessible alternative and reason / all eligible screens | 100% in fixtures. Zero academic lockouts from a missed review, slow pace or declined suggestion. |
| Burden | Scheduled minutes over budget, overdue load, consecutive hard tasks, repeated declined tasks | Zero automated budget overruns. Review actual time separately and shorten if estimated time repeatedly misses by over 25%. |
| Comprehension of UI | Learners who start, change activity, retrieve help and return unaided / observed eligible learners, per task | Aim at least 90% per task, with counts. Adult-child pairs for nursery. Investigate every blocked route even in small samples. |
| Exam integrity | Selected component marks mapped and reviewed / required marks, separated by form | 100% before claiming that component. Zero leaked scored families or unresolved material scoring disputes. |
| Marker consistency | Exact independent rubric agreements / double-marked decisions before reconciliation | Initial investigation threshold 90%. Examine chance agreement, score spread and systematic disagreement. Recalibrate and remark if poor. |
| Plan validity | Plans meeting all hard rules / generated plans, identical snapshots reproducing exact order / replays | 100% over at least 10,000 reproducible synthetic profiles plus named edge cases. Any failure leaves the feature in shadow. |
| Pedagogical fit | Educator accepts top suggestion or a displayed alternative / independently reviewed cases | Target 90% of 100 balanced scenarios. Record first-choice acceptance separately. Adjudicate all unsafe recommendations. |
| Privacy and recovery | Forbidden disclosures, lost work, duplicate awards, unrequested network calls or failed restores | Zero in test matrix. Stop affected distribution on one confirmed incident. |
| Responsiveness | Cold usable screen, warm next interaction, plan compute, missed frame intervals, peak memory, installed and transient bytes | Proposed p95 on agreed minimum hardware ≤3 s cold, ≤200 ms basic action and ≤250 ms planning. Investigate >10% regression versus same-device baseline even within budget. |
| Stability | Repeated lesson open, interact, exit and profile switch over 50 cycles | No crash, runaway audio, stale child data or unbounded growth. Investigate settled memory >10% above post-warmup baseline. |

Publish disaggregated results where privacy permits for band, language, input mode, access needs, device class, subject, starting attainment and assistance. Suppress public cells below ten people and any re-identifiable combinations. Small cohorts still require confidential qualitative review. A widening gap or any inaccessible required task triggers investigation before expansion.

## 2 · What learning should improve

**Primary question** — does optional guidance improve independent work in a genuinely new context after 14 days compared with the current planner, under comparable available study time? Separate this from the effect of new teaching materials. Both planner groups receive the same reviewed materials. Evaluate materials separately with the existing planner held fixed. Avoid changing three variables at once.

1. Before recruitment, obtain required ethics, family permission, child assent and safeguarding approvals. Define a right to leave without penalty. Keep normal lessons available. No experiment on unsupervised live profiles.
2. Register eligibility, primary outcome, analysis unit, allocation, stopping rules, target effect, plausible variance, attrition, clustering, translations, access arrangements and data retention. A statistician calculates sample size with power assumptions before an efficacy trial. A small usability pilot cannot establish effectiveness.
3. Start with an accessibility walkthrough and short interviews covering each age. Ask learners to predict what happens when they skip, explain a recommendation and find an alternative. Observe without coaching, then provide help. Record points of friction rather than names or video by default.
4. Assign consenting households to stable versions if randomisation is approved. Block by baseline attainment and band where feasible. Use household grouping to minimise sibling contamination. Otherwise describe an observational comparison and limitations. No causal label.
5. Collect a brief baseline using unseen tasks. Record immediate independent performance, day 7 retrieval, day 14 transfer and day 28 retention. Predefine windows of ±1, ±2 and ±3 days respectively. Tag late results separately. Preserve missingness reasons. Do not turn absence into an incorrect response.
6. Use unseen item families and blind marking. Define independent as first submitted response without answer-revealing assistance. A valid accommodation can preserve independence. Report nursery observation and teacher-verified recitation separately. Do not collapse different constructs into one score.
7. For each learner compute successful transferable tasks / valid tasks attempted and show opportunity completion alongside. Compare arm means with baseline adjustment and household-aware uncertainty intervals. Include assigned participants in the analysis plan, document dropout and run sensitivity bounds for missing outcomes. Use learner-level weighting to avoid rewarding prolific clickers.
8. Proposed meaningful improvement is five percentage points in day-14 transfer. This is a hypothesis to ratify with educators. Report interval and effect even when inconclusive. Require a prespecified adequately powered analysis, evidence against harm, no undue increase in workload and independent review before making a superiority claim. A confidence interval crossing zero warrants uncertainty.
9. Record delayed outcomes after W13 where needed. Reopen decisions if a later check contradicts early progress. Never accelerate follow-ups to fit a reporting date.

### Testing the student model

Freeze a simple baseline and candidate. Predict the next eligible independent attempt **before** seeing the answer. Use chronological splits and hold out whole households and item families for generalisation tests. Exclude any feature derived from later marks. Compare the same observations with a naive historical base rate, the smoothed baseline and the candidate. Report eligible coverage and abstention frequency. A model that declines every difficult case cannot win on a favourable subset.

Brier score is the mean squared difference between predicted probability and binary result. Lower is better. Show reliability by probability interval with counts and observed success, uncertainty and worst supported group. Inspect false reassurance, especially high predictions followed by failures. Measure how much of the difference comes from item family, device, language or marker. Keep policy comparisons separate from predictive accuracy.

Provisional promotion requires replicated held-out improvement over the strongest baseline, a confidence interval for paired loss difference favouring the candidate, no supported subgroup with material deterioration, and educator review of adverse cases. Define material deterioration and minimum cell sizes before fitting. If evidence is weak, keep deterministic advice and descriptive counts. Never personalise religious authority, health judgements or intelligence labels.

## 3 · Reproducible engineering checks

At W01 record repository revision, dirty file manifest, tool versions, actual devices, fixture versions, language files and starting results. Use disposable offline profiles. Verify command assumptions against the current repository. Capture full output and actual exit codes, including upstream commands in pipelines.

- Core checks at repository root include `node tools/test.js`, `node tools/smoke.js`, `node --test tools/sync-regression.js`, `node tools/teach-check.js`, `node tools/strings.js` and `node tools/bridge-check.js`. Inspect [the current suite](../../tools/check.sh) for browser dependencies. Preserve existing checks and add targeted fixtures for each new behaviour.
- Re-run lesson, studio, age, gallery, craft, reader, sheet, library and route checks against the same candidate. Verify actual actions, marks, state after reopening and visual evidence. A layout bounding box alone cannot establish legibility.
- Exercise 320, 360, 390, 412, 600, 768, 800, 1024, 1280 and 1440 CSS pixel widths. Cross five bands, EN and AR, both themes and portrait/landscape where supported. Add short windows, keyboard open, split view, 200% text, reduced motion, high contrast, mixed input and print. Report impossible combinations explicitly.
- Physical matrix requires a low-memory Android phone, a current phone, a tablet and Windows with keyboard, mouse, touch where available, Narrator and multiple display scales. Add TalkBack, WebView version variation, battery saver, airplane mode, low storage and long sessions. Emulators and browser viewports supplement physical runs.
- Benchmark at least 30 cold starts and 100 warm interactions per reference device per candidate under matched conditions. Record thermal state and separate first installation, pack extraction and steady-state cost. Inspect slow traces and largest decoded images.
- Upgrade from supported old versions with non-empty fixtures. Compare marks, keys, recordings, approvals, bookmarks and deletion markers. Interrupt pairing and sync at every write boundary. Test two writers, stale clocks, duplicate packets, revoked access, full storage, failed restore and downgrade using preserved snapshots.
- Build channels independently. Inspect direct updater, Play manifest and bytecode exclusions, signing identity, Windows package and upgrade behaviour. Review store declarations, families configuration, third-party notices, recording provenance and unresolved scholarly decisions. Only authorised release operators sign or publish.

## 4 · Stop and recovery

**Critical** covers safeguarding, sacred-source corruption, privacy leakage, irreversible loss, incorrect certification or unsafe practical advice. Disable affected path immediately, preserve minimal redacted evidence, notify authorised owner, provide safe fallback and reproduce on fixtures. **Major** covers inaccessible required work, scoring errors, broken offline use and no route back. Hold affected scope. **Minor** requires owner, due date and documented residual impact.

For each incident identify affected versions and learners privately, freeze derived reports, correct source records, rebuild projections, verify old and new cases, rehearse restoration, issue a comprehensible correction and obtain independent approval. Do not erase an attempt to repair a reporting mistake.

W13 options are internal QA, bounded supervised pilot or release consideration. Each requires an explicit list of included and excluded capabilities, residual risks, owners, rollback switch and review date. No automatic channel promotion. Recheck at 24 hours, 7 days and 30 days after authorised deployment using consented evidence. A lack of reports from offline families does not establish reliability.
