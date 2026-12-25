# The optional school engine | Decision specification

## 1. Contract with the learner

Choose per learner. **Existing plan** stays default and must work with all new features disabled. **Suggestions** offers three reasons and alternatives, changing nothing until accepted. **Managed week** generates a draft within adult-set days, subjects, protected commitments and minutes. Let the learner swap, defer, shorten, challenge, seek an adult, work offline or turn recommendations off. A week is editable. The adult can restore a previous draft. Keep assessment integrity, age-sensitive material, parental media permissions and private family records independent of these switches.

Offer a compact explanation such as “You solved this with help on Monday. Try one without the picture, or start with the bridge.” Give a separate adult explanation with dates, counts, alternatives, uncertainty and next observation. Never infer fixed ability, motivation, faith, a disability, personality or a permanent learning style. Ask about the immediate obstacle. Support changing reading load, language, modality, pace or input today.

## 2. Architecture and boundaries

Follow the [existing shared web core](../ARCHITECTURE.md). Native means packaged in the Android and Windows application, first-party offline behaviour, no paid AI dependency. Keep the planner independent of UI, OS, network and wall clock. Names below specify proposed responsibilities. Inspect actual interfaces before introducing modules.

| Layer | Current anchor | New responsibility | Must not do |
|---|---|---|---|
| Curriculum registry | web/js/curriculum, C.skill | Stable objective, edition, graph, item family, skill and evidence metadata | Mutate a learner record while loading content |
| Evidence adapter | web/js/core/engine.js, lesson/player.js | Map original attempts, guided exposure and adult confirmation into typed observations | Rewrite original ledger or retrofit guesses as verified mastery |
| State projection | M.apply, M.rebuild | Deterministic versioned summaries by objective and context | Treat absence as failure or double-count sync |
| Curriculum planner | web/js/core/flow.js and Plan | Preserve Flow.PROFILE, dayKind, pace, weekly balance, off days and family settings. Rank candidates in a pure function | Build a second calendar or edit a saved assignment in place |
| Teaching | lesson/workshop.js, studios.js, lesson-aids.js, instruments | Select reviewed responses, grounded in task state, language and misconception | Generate religious text, diagnoses or authoritative marks from unrestricted prose |
| Assessment | existing exam, written work and review paths | Enforce permitted aids, hidden parallel forms and marking status | Reuse visible solution data as independent testing |
| Views | v-child, v-teen, v-parent, insights, v-dash | Explain, override, compare, flag and export within privacy rules | Show private teen drafts to another role |
| Local persistence | core/sync.js, native bridges | Add versioned optional projections, quotas, migrations and conflict rules | Sync derived probabilities as new observations, or expand bridge privileges without review |
| Build | web/index.html, tools/bundle.py, Android and Windows builds | Small startup index plus optional local packs with text fallback | Require online fetch on the critical path |

## 3. Records to ratify before building

- **Objective** — stable ID, version, room, strand, level, language dependencies, observable verb, success criterion, prerequisite edges with evidence and substitution rules, representation IDs, item families, misconception IDs, review recipes, standards links, review state, successor IDs. Split multi-skill outcomes. A correct calculation and an explanation may need separate evidence.
- **Attempt** — event ID, pseudonymous profile partition, session ID, local study date, UTC instant and clock confidence, objective version, item family and variant, presentation language, task mode, first-response state, raw earned and possible marks, help before response, correction after feedback, observed-by role, allowed accommodation, evidence kind, resource or model version, verification status. Keep private writing and audio in their existing protected stores. Do not duplicate them in analytics.
- **Decision** — input digest, policy and content versions, effective day and budget, eligible alternatives, chosen action, exclusion reasons, evidence IDs, student-facing explanation ID, expected minutes, tie-break seed, expiry and override reason. Reproduce from the same snapshot without contacting a server.
- **Observation correction** — reference prior ID and supersede with actor, timestamp and reason. Respect deletion tombstones. Do not make a permanent undeletable child archive. Preserve deletion and retention policies across export and restore.
- **Estimate** — independent attempts, unique families, contexts, support used, delayed opportunities and successes, error hypotheses, demonstrated production, last valid evidence, uncertainty tier, provisional next check. Derived and disposable. Historical keys stay visible with their original provenance.
- **Recommendation** — target, purpose, reason, prerequisite, duration, alternative, resource ID, expiry and follow-up. A dismissed suggestion stays dismissed for that session. Do not keep re-presenting an inaccessible activity.

## 4. State and evidence rules

1. Validate profile ownership, schema, time, content version, answer status and allowed inputs. Quarantine malformed or future-dated events. A clock correction may change scheduling eligibility. Keep the original answer.
2. Deduplicate by event ID. Link retries to their original task. A practice correction, reveal, copied example or interrupted submission does not produce a second independent success. Multiple identical actions on one model count as exploration.
3. Maintain separate evidence for encounter, supported work, independent recognition, unaided retrieval, construction, observed performance, transfer and retention. Count first valid attempts per item family per session in the research estimate. Preserve full instructional history separately.
4. Use alternative input fairly. A screen reader on a reasoning task is access. Reading aloud may change what a decoding test measures. Define accommodations per construct and mark uncertain cases for moderation.
5. Propose “ready to try” after one relevant success or an explicit learner request. Propose “demonstrated” only after at least three unaided successes across two families and two sessions, including one productive or verified performance and one later retrieval after at least 24 hours. “Retained” requires a separate successful unseen check at least 14 days later. These are pilot display proposals, independent of existing key semantics. Use suitable oral or observed evidence where writing would mismeasure. Never apply numeric mastery labels to nursery, devotional sincerity or automatically judged recitation.
6. One lapse creates a small review invitation. Two independent errors of the same structure across distinct examples trigger a contrast and a diagnostic. Three conflicting observations, persistent distress or any disputed marking trigger human review. Do not erase previously demonstrated work on one miss.
7. When prerequisites change edition, retain prior evidence against the old objective. Map equivalent outcomes with an approved crosswalk. A split outcome inherits context, never unconditional proof of every new part.

## 5. A research programme with a working baseline

Start with deterministic counts and the existing spacing model. Treat the following as candidate estimators until validated. Do not display decimals as a child's ability.

**Simple comparator.** For comparable binary first attempts with no hints and a reviewed scoring rule, let s be successes and f failures. Use a Beta(1+s,1+f) summary to smooth sparse counts. Example, three successes in four opportunities give 4/6, not certainty. Show the underlying count to adults. Do not put rubric components, repeated guesses and supported practice into this pool. Fewer than five independent opportunities or fewer than three distinct families means insufficient evidence for a personal probability. Even above that threshold, suppress numerical forecasts until calibration passes. Independence is an approximation. Cluster analysis by child and family.

**Memory.** Compare current retention estimates with empirical success in 1–3, 4–10, 11–21 and 22+ day intervals. Keep initial review opportunities at roughly 1, 3, 7, 14 and 30 days when appropriate, moving to school days and respecting breaks. Never add a second competing due queue. A missed day is unobserved. For an advanced candidate compare time-decay estimates against interval counts on future attempts. Do not multiply two signals derived from the same delay.

**Misconceptions.** Author a small list per concept. Each hypothesis needs an observable response pattern, at least one alternative explanation, a discriminator, a different representation, a counterexample and a fresh question. Never diagnose from a single distractor. Distinguish a language barrier, a slip, faulty equipment and a misconception. Record “unresolved” when evidence disagrees.

**Personalisation.** Ask whether the child wants to see, listen, build, write or discuss where appropriate. Randomise between equally suitable reviewed representations only inside a consented study. Measure later independent performance and effort. A recent preference can break a tie but must not trap the child in one medium. Provide an evidence reset and a return to the original sequence.

## 6. Daily selection algorithm

1. Receive immutable snapshot, day, locale, seed, policy, exam targets, accommodations and signed-off content availability. If optional mode is off, call the existing path unchanged. If data is invalid, preserve the last valid plan and offer the ordinary planner.
2. Respect family off days, active commitments, unfinished bookmarks, available adults, daily time and privacy. Preserve the option of voluntary free study. At zero scheduled minutes return no imposed tasks.
3. Build candidates from due retrieval, curricular next steps, high-value gaps, contextual transfer, exam objectives, chosen interests, cross-room projects and a stretch task. Retrieve only relevant graph neighbours. Avoid scanning every asset.
4. Classify barriers. Hard boundaries cover protected media, safety, unavailable adult for supervised work, confidential assessment and explicitly restricted material. A missing academic prerequisite defaults to advisory. Provide a short bridge or a diagnostic. Always offer another safe activity.
5. Start with a published rule-based ranking. Each feature lies in [0,1]. Pilot score = 25 × due urgency + 20 × evidenced need + 15 × neglected room + 15 × target relevance + 10 × learner interest + 10 × transfer opportunity + 5 × uncertainty value. If a weekly allocation is zero, use zero neglect. If no candidate has a positive target weight, use zero relevance. Define due as min(1, days since due / 7 + 0.5) for due items, zero otherwise. Need is 1 for a confirmed repeated error, 0.5 for a single unresolved error, zero for an untested skill. Neglect is the fraction of planned weekly room minutes still missing, clipped to one. Relevance is the fraction of active blueprint marks covered by the objective normalised against the highest candidate, zero without a target. Interest is explicit selection. Transfer requires a fresh context. Uncertainty is one for a low-burden diagnostic that resolves a decision. Publish these as hypotheses and test weight sensitivity. No automatic live tuning.
6. Use constraints before score. Start with the existing age budgets of 10, 20, 40, 75 and 120 minutes, subject to family settings. Keep required catch-up within one third of available time. Provide a choice or stretch opportunity whenever another task fits. Avoid more than two consecutive high-demand activities. Include appropriate movement breaks. Do not squeeze a 25-minute experiment into five minutes. Offer a smaller valid alternative.
7. Sort by score, then oldest genuine opportunity, then stable ID. Reserve time for fixed activities, select the best fitting remaining task, update room and demand constraints and repeat. Refuse duplicate item families. Run a final check for unrepresented priority rooms across the week. Replan only unstarted work after a meaningful change.
8. Offer “Why this?”, “Choose another”, “Show me a bridge”, “I already know this”, “Make it shorter” and “Ask someone” in age-appropriate form. An override records preference, never incorrectness. Skipping a check leaves evidence unknown. A successful stretch attempt can update readiness while still scheduling delayed confirmation.
9. Save the plan atomically. The same inputs must reproduce the same output. If computation exceeds its measured budget, fall back once, retain the learner's selection, and emit a local diagnostic without raw personal material.

**Worked day** — A 40-minute Seeker chooses gears. Reserve eight minutes for a delayed fractions check and twelve for the gear investigation. Add a two-minute movement break, eight minutes of Arabic root construction and ten minutes of free reading. If fractions stall, use four of the eight minutes for equal groups and a new example. Let the child continue to the gears with a counting aid. Record the supported numerical reasoning separately from successful direction prediction. Tomorrow ask about a new pair without the aid. A parent sees two specific findings and one practical action.

## 7. Feedback, reporting and resource routing

| Trigger | Immediate response | Follow-up and record |
|---|---|---|
| Correct unaided | Ask for the reason or offer a harder example | Schedule a new context, retire redundant drills |
| Correct with help | Name the successful strategy, fade one aid | Independent parallel task on another day |
| Wrong once | Ask what was expected, offer one cue | Preserve the first response, probe a different case |
| Repeated inverted gear ratio | Identify the driver, count passing teeth, swap live gears | Compare magnitude and direction separately |
| Accurate oral reasoning but weak written answer | Offer oral explanation, then a short writing frame | Split disciplinary knowledge from expression |
| Repeated reading difficulty | Shorter passage, accessible audio if valid, adult reading | Ask which words were difficult. No diagnosis |
| Parent disagrees | Flag item, show evidence and rubric, suppress contested automation | Resolve with reviewer, issue correction linked to item version |
| No approved matching local resource | Offer a physical activity or approved adult preview | Exact purpose, section, cost, time, language and return task. Never count a click as success |

Student close-out shows one thing done alone, one question and the next choice. Adult weekly report includes actual versus planned coverage, evidence ages, observed versus inferred results, strongest example, persistent gap with sample size, a five-minute teaching script, a suggested resource and a date to recheck. Teacher view groups by misconception only for authorised learners, with an explicit unknown group. Monthly review includes missing subjects, exam coverage and confidence, workload, learner overrides and rejected suggestions. Never rank siblings. Hide private material by role even in print and exports.

Every surfaced issue has owner, date opened, reason, action, due date, recheck and closure evidence. Separate “content mistake”, “too easy”, “too hard”, “cannot access”, “unfair mark”, “uncomfortable” and “need an adult”. Store locally. No background transmission. An adult can export a reviewed redacted issue. Immediately hide suspect content locally when appropriate and give an equivalent route.

## 8. Safety, synchronisation and operational tests

Version local schemas separately from item and policy versions. Load old data without promoting guesses. Snapshot, dry-run, compare counts and bookmarks, write a shadow copy, verify and switch pointers. Preserve rollback and avoid deleting unsupported fields. Merge accepted observations by ID, resolve corrections deterministically, retain deletion intent and rebuild projections. Test out-of-order confirmations, duplicated sync, profile switching while a model is loading, incorrect clocks, daylight changes, failed writes, full disk, bad assets, stale plans and restored backups. Deleting a learner must remove their projections and drafts as well as primary records. No raw notes in error telemetry.

Ship in sequence — replay only, shadow in disposable profiles, consenting pilot suggestions, managed week by explicit opt-in. Independent disable switches for planning, new assessment labels, optional packs and reports. Revert on one privacy breach, silent data loss, false certification, budget violation, unstoppable loop or required action without a safe alternative. A failed prediction model reverts to the simple scheduler. A failed content pack reverts to existing lessons.
