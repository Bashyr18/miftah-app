# Miftāḥ · Second-pass audit of interactive learning

20 December 2026 · Local v2.10.0 working tree based on d7799b9, including the uncommitted Craft and casework changes. This is a design and evidence review. The proposed Studios are still plans.

**Decision — approve a limited build after fixing what counts as evidence.** Keep the rooms, illustrated world, keys, Arabic typography and five age experiences. Fund one outstanding new spatial lesson, one upgrade to a current lab and one language workbench together. Make all three pass the same test. Can a learner do something new with the idea after the aid disappears?

[Build brief](BUILD-BRIEF.md) · [1,980 skill records](skills.csv) · [44 existing simulations](labs.csv) · [Probe results](probes.txt)

## What the first plan overlooked

The existing Lab already has a prediction, an experiment checked against state, an explanation and free exploration. See [guide.js lines 603–651](../../web/sims/guide.js#L603). Its 44 models have 104 guided investigations. I found all 98 curriculum links in the composed lessons. The separate Workshop resolves 72 skills, ten overlapping with the Lab, for **160 distinct skills** across those two mechanisms. Other lessons have other instruments, guided teaching, readers and diagrams. Counting that 160 as the entire interactive curriculum would badly understate what already works.

The curriculum inventory reports zero priority flags because its predicate requires **no make step**. Adding a mission can clear the flag without changing a single solo question. See [inventory lines 18–27](../../tools/learning-inventory.js#L18). This is a valid measure of missing follow-up. It cannot establish production or transfer.

### What we sampled

I created five synthetic profiles, placed them with the app's defaults, and composed 1,980 registered skills with seeds 15, 71 and 911 in each language. Across 11,880 compositions, the paired languages matched on the sequence of phases and instrument kinds. This does not check the bilingual accuracy of the text or the actual answers. Nursery and the separate Qurʾān pathway need their own checks.

| Room | All skills | Lab links | Workshop matches | Bands 2–4 | Short | One choice | Choice screen | Self-check writing |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Living Islam | 257 | 1 | 1 | 181 | 76 | 58 | 135 | 8 |
| English | 203 | 0 | 6 | 134 | 37 | 0 | 96 | 33 |
| Science | 356 | 36 | 5 | 331 | 23 | 0 | 91 | 4 |
| Arabic | 156 | 2 | 2 | 108 | 11 | 4 | 84 | 8 |
| Our World | 122 | 0 | 4 | 108 | 35 | 0 | 76 | 7 |
| Computing | 107 | 8 | 6 | 104 | 19 | 0 | 40 | 2 |
| Mathematics | 643 | 44 | 46 | 557 | 0 | 0 | 37 | 0 |
| Life and Future | 43 | 0 | 1 | 43 | 19 | 16 | 28 | 3 |
| Engineering | 74 | 7 | 1 | 70 | 19 | 0 | 27 | 2 |
| Thinking | 19 | 0 | 0 | 11 | 0 | 0 | 7 | 0 |
| **Total** | **1,980** | **98** | **72** | **1,647** | **239** | **78** | **621** | **67** |

The last four columns cover Bands 2–4 only and overlap. Short means fewer than three solo steps at seed 15. Choice screen selects skills whose sampled solo instruments were all choices and whose make step was absent or a mission. One choice is the subset with exactly one such solo step on every draw. The screen does not measure whether an oral task is excellent, whether an adult observed it, or whether an option requires careful thought. A numeric field can also test memorisation. Use these flags for editorial triage.

**The actionable breakdown** of 239 older short lessons is 191 with missions and 48 with self-checked writing. Of the 191, 187 meet the choice screen. Of the 621, **434 fall outside the old short list**. They include how plants make food, plant transport, photosynthesis and grading hadith. The other 133 short lessons are in Band 1. Review these for adult observation, accessibility and brevity. The 357 older lessons with no explicit try phase need inspection for examples elsewhere before proposing changes.

## Standards

### P1 · A self-check can change a failing result into a pass

In a synthetic resume of ar10.r1 with two of three correct, I entered placeholder words, opened comparison, deleted the answer and ticked the rubric. The player saved zero characters and reported 3/4 passed. [Writing lines 168–182](../../web/js/views/v-teen.js#L168) only checks minimum length on opening the comparison. [Player lines 297–322](../../web/js/lesson/player.js#L297) counts the success. The [teen result](../../web/js/views/v-child.js#L334) can then describe it as independent. There are 67 skills with this instrument. The exact pass transition was tested on one.

Revalidate the final text, invalidate ticks after edits and keep self-assessment in the portfolio. Only separately evaluated work should change the independent score. Add tests for empty, repeated filler, changes after comparison, partial ticks, reveal, save and resume, and parent evaluation exactly once. Preserve meaningful reflection even where no adult is available.

### P1 · Guided participation can pass with zero independent answers

Fourteen Band 1 adab lessons have guided situations and missions with no solo step. On d.a.salam I completed the guided situation, advanced past the body prompt and chose Later. The player returned zero correct, zero assessed, passed true. [Mission lines 343–350](../../web/js/instruments/inst-core.js#L343) correctly avoids awarding a mark for Later. [Player line 373](../../web/js/lesson/player.js#L373) treats zero as passed. [The normal finish handler lines 326–331](../../web/js/views/v-child.js#L326) forges on pass. The probe captured the result before the reward screen.

Preserve progression for guided activities. Show “Practised together” or “Ready to show” and a separate, optional record of observed behaviour. A child must never be scored on sincerity. Test Later, We did it, parent observation, no parent available and unlocking the next lesson. Avoid a global change that strands young children.

### P1 · The record can say more than the evidence supports

A direct replay of recognition and forge on day 1, then correct recognition on days 2 and 17, produced both proven and deep. Recall, production and observed counts all stayed zero. Compare [engine lines 14–39](../../web/js/core/engine.js#L14) with [the written rule](../../docs/ENGINE.md#L46) and [the existing regression expectation](../../tools/smoke.js#L631). This is an inherited contract conflict. It cannot be resolved by adding a new activity type.

Keep historical status and the schedule. Display which evidence exists alongside it. Require an unaided answer in a new situation for a new transfer claim. A separate delayed task can show retention. A single delayed recognition establishes only delayed recognition. Test ledger replay, sync both ways, old backups and old clients before introducing new semantics. Never silently downgrade existing learners.

### P1 before integration · Preserve bookmarks, package assets and isolate scoring

[Player lines 153–157 and 190–195](../../web/js/lesson/player.js#L153) and [runSkill lines 362–385](../../web/js/views/v-child.js#L362) retain a position, seed and special compatibility flags. Inserting an extra lesson step can move an existing learner onto the wrong question. Open the first pilot as an optional overlay with independent random state. For later embedded steps save lesson revision, stable step and variant IDs, attempt and assistance state. Reconstruct old sequences or resume at the last compatible step with no credit.

[Bundling lines 29–46](../../tools/bundle.py#L29) explicitly copies sims and selected assets. A new sibling directory needs packaging. [The sandbox and completion listener](../../web/js/views/v-control.js#L8) are suitable for an investigation tick. They do not evaluate a prediction. Keep imported family HTML isolated. The trusted app should validate the active learner, frame, activity, challenge, attempt and response, and compute its own result. A late, duplicate or mismatched event must have no effect.

## Spec

### P1 · A prediction can advance an experiment with no change to the model

I mounted all 44 first investigations in each language, chose a wrong prediction, left every control untouched and ran the normal polling callback once. **Ten first investigations immediately enabled Next** in both languages. They were area, numberline, bayes, girih, projectile, density, atom, punnett, gears and shadow. This did not award mastery. Wrong predictions are useful. The defect is that the requested experiment can be skipped.

In [gears](../../web/sims/index.html#L314) the initial values are 12, 36 and 60. [The first task](../../web/sims/guide.js#L499) asks for exactly those values. The output can already be visible when predicting. [The case lesson](../../web/js/curriculum/cur-cases.js#L427) also uses 12 and 36. A correct answer tomorrow might just be familiar.

For each of the 104 investigations, label the task as observation, change, comparison or construction. Allow an explicit observation at baseline. For change require a relevant post-prediction transition. For comparison require two valid trials differing only in the chosen variable. A slider wiggle back to the initial state does not qualify. Hide target readings only during independent prediction. A wrong prediction followed by a sound experiment earns investigation credit and useful feedback.

### P1 · The mentor cannot infer an exact misconception from a generic miss

[Casework lines 37–44 and 62–80](../../web/js/lesson/casework.js#L37) and [the ledger lines 45–56](../../web/js/core/engine.js#L45) do not preserve which gear ratio a learner predicted. A rule can describe an observed relationship. It cannot read intent. Offer a short discriminating probe before suggesting a likely misconception. Describe uncertainty to parents and include the actual observed response. Do not call authored rules generative AI.

### P2 · Several proposed delivery guarantees are untested

- The advertised zero startup cost conflicts with a new eager loader. The existing [entry page](../../web/index.html#L205) also loads the guide at startup. The 350 KB cap and 60 FPS are hypotheses. [The existing CDP harness](../../tools/cdp.js#L14) disables GPU acceleration. It cannot certify hardware performance.
- M.review does not exist. Extend [M.due](../../web/js/core/engine.js#L85), the skill's review generator, [Casework.review](../../web/js/lesson/casework.js#L56) and [runReview](../../web/js/views/v-child.js#L493). The teacher guide already offers [rehearsal and a next-day task](../../web/js/lesson/workshop.js#L385). Preserve these.
- The current sync path [merges lab timestamps, retains local resume and caps events](../../web/js/core/sync.js#L140). Logging every gesture would consume history. A new experiment record needs its own merge, backup, deletion and downgrade tests.
- Fifteen scene titles bundle unrelated models. Waves and orbital motion need different equations and controls. A truss, gear pair, engine and wing are four separate engineering projects. Track each independently by objective and tested behaviour.

## Reproduce and interpret

Run from the project root with the existing Node dependencies. Both scripts only use synthetic local state.

~~~sh
node docs/studio-audit/reproduce.cjs
node docs/studio-audit/labs.cjs
npm test
~~~

[Composition and scoring probe](reproduce.cjs) writes two CSVs under build/second-pass. [Lab probe](labs.cjs) uses jsdom, reduced motion, stub graphics and the first polling callback. Neither checks rendered geometry. The snapshot CSVs and [console results](probes.txt) accompany this report. The full suite is separate. These probes report current behaviour, so turn each reproduced failure into an assertion of the corrected contract before development.

**Standards** — three observed evidence issues plus one integration gate. The blank answer can change a pass. **Spec** — two high-priority gaps and one group of unsupported commitments. Ten first investigations accept untouched defaults.
