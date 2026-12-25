# Miftāḥ · Revised interactive curriculum build brief

Decision proposal · 20 December 2026 · [Evidence and reproducible findings](README.md)

## Product direction

A child who finishes a beautiful lesson should be able to close the model, predict what would happen in a different example, and show why. A parent should know what the child managed independently and what to try next. Use that as the acceptance criterion for a new topic.

Keep the existing courtyard, rooms, typography, art, themes, learner stages and daily plan. Put one contextual action inside the teaching step. “Look inside the leaf”, “Build the gear pair” and “Find the root” are better invitations than a new menu of rendering technologies. Return to the same step and focus target. The existing Lab offers free exploration, the lesson gives a purpose, and the teacher guide opens a rehearsal. All three should share the same model.

### What to borrow from the references

| Reference checked | Useful design decision | Miftāḥ extension |
|---|---|---|
| [Techartist plant lesson](https://iamtechartist.com/plant-transport-and-photosynthesis/) | Its published description connects nine lessons and a test through one oak, including measuring uptake, observing pondweed and interrupting sugar transport. | Keep a learner's prediction and trial visible through changes of scale. Require a new investigation after the model is closed. |
| [Ciechanowski on gears](https://ciechanow.ski/gears/) | Motion, pause and a sequence of increasingly precise explanations. | Stop at the contact point. Count teeth crossing it. Reverse the driver and ask for a numerical result before play. |
| [Red Blob Games](https://www.redblobgames.com/pathfinding/a-star/introduction.html) | A changeable map makes the differences between search methods visible. | Keep the same weighted map across algorithms. Ask the student to construct a counterexample where fewest steps loses to lowest cost. |
| [TensorFlow Playground](https://playground.tensorflow.org/) | Immediate visual feedback, layer controls and a way to restrict controls for a particular lesson. | Begin with Miftāḥ's current neuron. Hide test points, make a prediction, then compare training and held-out results before adding layers. |

These are observations from public page content. I did not operate or benchmark their live 3D players. The broader list in the brief remains inspiration. Vendor catalogue sizes, AI quality and licensing are unverified. Build original models and artwork. No remote embeds or third-party accounts are needed.

## The first release candidate for internal testing

Build three contrasting experiences to expose problems early. Start the engineering proof with the existing gears lab, start the visual work with the tree, and make Arabic the test of whether the system works outside STEM. Keep the first three behind independent switches. Keep a simultaneous editorial track on the highest-priority existing lessons.

### 1 · Plant transport and photosynthesis — Where did the tree get its mass?

**Opening scene.** A sapling catches the morning light. A small soil window reveals the roots. One leaf can be turned over. Ask the learner to trace where the carbon in new growth came from. After a prediction, the scene separates water, carbon dioxide and light using shape, labels and direction as well as colour. A ray is energy, never an ingredient particle. Each view has an orientation marker, scale label and a return to the same branch. Camera travel between scales is optional. Make discontinuities in scale explicit.

| Chapter | What the learner controls | What they have to show |
|---|---|---|
| 1. A year of growth | Compare dry mass in a simplified before/after dataset, then inspect air, soil and water. | Distinguish carbon source, mineral supply, water and energy. Avoid the claim that every gram comes from air. |
| 2. From soil to root | Compare two labelled water potentials, then reverse the gradient. | Mark net movement across a partially permeable membrane and explain a zero net case. |
| 3. Up the stem | Tilt the camera and peel away bark. Trace a continuous water route. | Reconstruct the route without labels, then distinguish a water pathway from a sugar pathway. |
| 4. Inside a leaf | Slide a cut plane and pin the same vein on the exterior and section. | Rebuild the sequence using a differently oriented leaf. Link a tissue to a function. |
| 5. The water trade-off | Change humidity, then compare a water-stressed case with a well-watered case. | Explain why limiting water loss may also limit carbon dioxide entry. |
| 6. The measuring instrument | Time a simulated potometer bubble, repeat and compare with a control. | Calculate water uptake, explain what it estimates and identify why a trial is inconclusive. |
| 7. Inside a chloroplast | Switch between a simplified overview and thylakoid and stroma views. | Trace the carbon in a sugar precursor and distinguish where released oxygen comes from. |
| 8. Which change helps? | Compare a light response curve at two carbon dioxide levels. Choose a single next test. | Distinguish a plateau from proof of its cause. Read the axes. Reject a confounded comparison. |
| 9. Feeding a growing shoot | Change the active sink. In a diagram only, interrupt one transport path. | Predict accumulation and route changes. Explain why phloem transport is described by source and sink. |
| 10. An unfamiliar greenhouse | Inspect a new dataset, with one missing observation. No glowing answers. | State what follows, what remains uncertain, and which additional measurement would resolve it. |

**A concrete challenge.** In a deliberately simplified dataset at fixed temperature and adequate water, low and high light give rates of 3 and 4 relative units at the first carbon dioxide level, and 3 and 8 at the second. Reveal the first three cells. Ask for a directional prediction and a reason, then reveal the fourth. Never require an exact guess of eight. Ask which pair isolates the carbon dioxide effect under high light. Accept that a single row alone cannot identify the limiting factor. Tomorrow transpose the axes, change the values and ask the learner to design the missing comparison.

**Bilingual teaching example**

> Both leaves received the same light. Which two readings tell you whether the extra carbon dioxide helped?  
> تلقّت الورقتان القدر نفسه من الضوء. أيّ قراءتين تقارن لتعرف هل أفادت زيادة ثاني أكسيد الكربون؟

After a learner picks trials where both factors changed, show the two differences side by side. A first hint asks “What else changed?” A second locks one factor. After revealing a comparison, log supported practice and offer a fresh pair later. An adult sees the selected comparison and one follow-up question.

**Depth by objective.** Use the app's [five age experiences](../AGE-UX.md). Do not rename 8–11-year-olds Explorers or assign difficulty solely by birthday.

- Little Steps, 2–4. Parent points to a real leaf. No independent measurement or assessment.
- Explorers, 5–7. Link s.plant, s2.plants and s2.parts to a simple root-to-leaf trace and a spoken observation.
- Seekers, 8–11. Use s6.photo for light, air and water. One comparison at a time.
- Builders, 12–14. Link b8.diff, b8.plants, x8s.photo, sci10.photo2 and the relevant further lessons. Use units, tissue structure, controls and graph interpretation.
- Scholars, 15–18. Offer evidence limits, water potential, source–sink reasoning and model critique as extension material until explicitly mapped to outcomes. Let any learner revisit the simpler explanation without changing their placement.

**Science review.** A potometer measures uptake. Show units and report it as a proxy for transpiration. For volume per time use capillary area × displacement ÷ elapsed time, with consistent units. Bubble counts alone do not establish equal gas volumes. Distinguish a summary photosynthesis equation from the biochemical steps producing G3P. Use pressure-driven bulk flow between source and sink, with loading and unloading distinguished from transport along the tube. Remove the proposed universal 45 °C threshold. Label species, conditions and assumptions before showing quantitative temperature responses. Explicitly label illustrative datasets. See [Practical Biology on potometers](https://practicalbiology.org/exchange-of-materials/transpiration-in-plants/measuring-rate-of-water-uptake-by-a-plant-shoot-using-a-potometer.html), [OpenStax on plant transport](https://openstax.org/books/biology/pages/30-chapter-summary), [OpenStax on photosynthesis](https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis) and [AQA's specific graph and practical objectives](https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/specification/subject-content/bioenergetics). These are bounded references. They establish no whole-course accreditation.

### 2 · Gears — Fit the machine to its job

Extend en6.gears, y11eng.gear and a13e.gear. Start with the existing two gears. Let the learner pause, mark a tooth and advance one tooth at a time. Display a side view when counting and a rotatable assembly only when examining the axle or adding an idler. Distinguish torque from force and label the ideal lossless assumption.

**Test fixture.** An 18-tooth driver at 80 rpm turns a 30-tooth output at 48 rpm in the opposite direction. Adding a simple idler reverses the final direction without changing its speed magnitude. Swap driver and output with input speed held at 80 rpm for a new result of 133⅓ rpm. Preserve exact values internally. Accept equivalent fractions and locale-appropriate decimals within a displayed tolerance. On a later day give 16 and 40 teeth at 75 rpm. Require 30 rpm and the correct direction. Ask an older learner to build two different pairs meeting one ratio under a space constraint.

If a student predicts 133⅓ in the first case, first check whether they misidentified the driver. If they know the driver and repeatedly invert the ratio, show equal numbers of teeth crossing the contact point. If magnitude is right and direction wrong, use a marked tooth. This is more useful than a generic wrong-answer message.

### 3 · Arabic — Read the structure, then use it

Build on [existing language instruments](../../web/js/instruments/inst-lang.js#L42). Connect a4.root, x9a.root, a10.dict, a11.iraab and y13a.roots. Begin with a reviewed family such as كَتَبَ، كَاتِب، مَكْتُوب. Tap a whole word, identify the radicals, slot them into a reviewed pattern, and locate a related entry without highlights. Preserve joined script and combining marks. Provide buttons as well as drag. Hide the scaffold, give a fresh family and ask for an explanation in context.

Use a curated lexicon with valid forms and exceptions. Do not produce arbitrary root-pattern combinations. For parsing, alter the role of a noun in two full sentences and ask for the changed ending and its reason. Accept reviewed alternatives and direct genuinely ambiguous readings to a teacher. The next-day task uses a different sentence. Require Arabic specialist review before the first content pack is enabled.

## Extend to every room

| Room and starting skills | Best interaction | Evidence after support disappears |
|---|---|---|
| Maths · m8.prob, fm13.vector | Compare expected and observed frequencies. For vectors link projections to a rotatable basis. | Predict a distribution change or reconstruct a vector from two views. |
| Science · p9.ohm, c8.atom, b8.plants | A live circuit with linked readings, a labelled simplified atom model and the plant investigation. | Design a controlled comparison, account for charge, or interpret unseen readings. |
| Engineering · en6.gears, en9.bridge2 | Assemble parts against a performance constraint. Show loads and assumptions. | Repair a changed design and defend a trade-off. |
| Computing · k10.graph, ai11.class, ai12.nn | Weighted maps, step tracing and small local synthetic datasets. | Construct a counterexample and explain a train/test discrepancy. |
| Arabic · a10.dict, a11.iraab | Root, context and grammatical roles. | Parse an unseen reviewed sentence and justify the reading. |
| English · e8.pee, e10.compare | Pin exact evidence to a claim, revise one sentence, compare drafts. | Defend a new claim with a relevant passage and explain the connection. |
| Our World · w11.source, y13w.sources | Compare dated accounts, provenance, agreement and omissions. | Write the strongest supported conclusion and one limit. |
| Life and Future · l8.study, l10.budget | Plan a week or allocate a fictional budget, then introduce a constraint. | Rebalance without violating fixed commitments and explain the sacrifice. |
| Thinking · t.order, t.two | Move named tokens on a line. Toggle constraints and display contradictions. | Construct a second solution or identify the extra clue needed for uniqueness. |
| Living Islam · d.h1, d9.grades | Keep generated evidence, translation, citation and teacher explanation distinct. | Apply a lesson to a new situation or locate the stated grade and its source. No invented chains or automated rulings. |
| Qurʾān · separate pathway | Exact generated text, teacher-led listening, quiet rehearsal and correction. | Teacher-confirmed recall and a later review. No automatic recitation scores or rewards. |

The 15 proposed scene groups remain a backlog. Prioritise geometry when rotation, occlusion, assembly or sectioning changes understanding. Use a graph when comparing quantities, a text desk for evidence and a physical demonstration when the real action is the objective. Keep waveform and orbit, titration and electrolysis, truss and engine as independent specifications. Defer medical anatomy, complex chemical models and advanced biological visualisations until subject experts can validate their scope and accuracy. Use verified text only in religious contexts. Keep astronomy demonstrations separate from religious rulings.

## How it should feel

A single question sits above a generous working surface. The current action sits below it. The illustration, type and brass accents belong to Miftāḥ. The background stays quiet. Labels sit beside their targets and collapse into a numbered list when they collide. Motion explains a relationship and stops when it has done its job.

- **Phone** — one visible variable at first. A persistent narrow strip holds the previous reading and current reading. A bottom sheet holds the notebook, with an obvious close and a return to the active control. Never make a child scroll away from a model to change its slider.
- **Tablet and Windows** — one shared stage with a slim experiment panel. Dock two trials at the same scale, synchronise the camera, and let the student toggle just the difference. Preserve the current reading if they resize.
- **Arabic and access** — mirror the interface while preserving axis direction, equations and physical rotation. Use selectable HTML labels, Arabic input normalization and explicit units. Name each control. Support keyboard, touch, step buttons, screen reader summaries, reduced motion and colour-independent indicators. A table and labelled section must support the same challenge with graphics disabled.
- **Notebook** — retain the student's prediction, two purposeful observations, revised explanation and one unanswered question. Let the teacher see the evidence without replaying a session. Keep scratch exploration disposable and drafts local by default.

## Implementation contract

1. **Shared core.** Implement in the existing embedded web app for Android WebView and Windows WebView2. This is an offline in-app experience. Platform-specific native renderers would be a separate project. Keep the startup registry tiny. Load assets only when requested. Do not widen the native bridge or use third-party frames.
2. **Separate model from drawing.** A pure function takes typed inputs, units, a seed and model version. It produces inspectable state and readings. Both 3D and accessible views consume that state. Keep lesson random draws independent. Never parse translated labels or rounded canvas output to grade work.
3. **Renderer decision.** Compare a small custom renderer with a locally bundled, licensed modular renderer on the same cutaway. Measure build size, frame cost, maintainability, visual fidelity and context recovery. Use authored meshes where anatomy or organic shapes demand them. Choose after measuring. Do not build a general rendering engine before the first topic.
4. **Activity manifest.** Require stable skill, objective, scene, content revision and variant IDs, prerequisite, age defaults, bilingual copy, source, units, admissible ranges, misconception probes, alternate representation, scoring rule, adult rubric and delayed variant. Separate teaching, assessment and delayed pools by problem structure. Lint missing links, missing translations, unreachable variants, duplicated answers and broken files at build time.
5. **Evidence.** Rehearsal writes nothing. Exploration can update the existing investigated tick. An independent check submits a committed answer to the host with a unique attempt ID, challenge version, support state and compact error category. The host evaluates once. Do not add arbitrary event kinds to M.apply. Keep enriched evidence versioned and bounded with explicit merge rules. Save neither gesture trails nor personal data for analytics. Test duplicate submissions and an interrupted save.
6. **Mentor.** Supply local questions such as “Why did it change?”, “What stayed the same?” and “Show another way”. Answer from reviewed model state. Describe what happened, ask one diagnostic question, then offer a contrasting experiment. Silence coaching during an independent check. A requested hint marks that attempt assisted. Keep unsupported questions for an adult. A free-form generative tutor is a separate decision requiring evaluation of privacy, reliability, device resources and content boundaries.
7. **Recovery.** Validate the installed manifest. Reject missing, late or unregistered modules and allow retry. Cancel pending work on exit. Release animation loops, observers, audio and GPU resources. On graphics loss preserve the trial and switch to the equivalent diagram. Avoid persistence of camera frame and slider events. Keep the old route working even if the new pack fails.

## Delivery order and acceptance

| Gate | Deliverable | What blocks expansion |
|---|---|---|
| 0 · Evidence contract | Resolve the three scoring cases, protect legacy keys, fix or label the ten default experiments, inspect remaining investigation steps. | Any unsupported mastery claim, blocked young learner, lost attempt, duplicate mark or corrupted old bookmark. |
| 1 · Three pilots | Gears end to end, the tree from whole plant to one measured experiment, Arabic from joined text to a new root. Complete the remaining plant chapters after those slices work. | Any pilot depends on network, cannot finish without a GPU, reveals a target answer, loses Arabic shaping or fails a delayed variant. |
| 2 · Editorial repair | Start the 78 one-choice lessons at Gate 0. Review all 67 writing tasks and 14 guided cases. Then review the rest of the 239 and the 434 additional choice-screen lessons. Deduplicate by ID. | A lesson marked complete solely because its task count rose. Require a reviewed response, contrasting example, adult rubric and delayed probe, or a documented guided-only objective. |
| 3 · Expand | Add one tested example in every remaining room. Expand shared models only where the objective fits. Extend the review to all remaining skills, early years and separate Qurʾān pathways. | Missing subject sign-off, unsupported content, a fragile model or sustained regression in accessibility or performance. |
| 4 · Release candidate | Re-run content, sync, honesty, bilingual, layout, native packaging, backup, upgrade and device tests. | Unsigned or unverified distribution, missing human reviews, device failures, unreviewed media or unsupported claims. |

**Pilot comparison.** Use matched but unseen questions before instruction, immediately after, and at the next scheduled review and around day seven. Alternate which equivalent problem set comes first. Compare the current lesson with the new lesson at similar study time. Record first unaided success, reason quality, help needed, abandonment and time. Score explanations against a brief rubric covering claim, evidence and connection. Separate age, prior knowledge, language and input method. Review small samples descriptively and report the denominator. An increase in taps or minutes alone is not a learning gain. The teacher's role is to model a strategy, fade support and check independence, consistent with [EEF guidance](https://educationendowmentfoundation.org.uk/16-19/developing-independent-learners/metacognition-and-self-regulation).

**Proposed engineering gates.** Test Android budget and mid-range devices, tablet and Windows keyboard/touch with graphics enabled and forced off. Measure the same device and build conditions against baseline. Track cold launch, first interaction, frame time, memory after ten opens and closes, battery and package delta. Investigate a median cold-start increase over 5% across ten paired launches. Target a 33 ms frame budget on the budget device and 16.7 ms on the reference device during orbit. Record p95 and dropped frames. Require zero active render loops when hidden. These are proposed thresholds, not measured performance. Run 320, 360, 768 and 1280 px plus rotation, both themes, both languages, large text, reduced motion, TalkBack and Narrator. Test missing assets, background and resume, rapid switching, process death, sibling change, interrupted pairing, offline backup restore and upgrading a populated v2.10.0 install.

**Unclosed release work.** Preserve the existing Craft review's open items including the matching human recording, scholarly and Arabic review, external media checks, account-level store declarations, Windows signing, physical installations and real learner validation. Version naming, signing and publication are outside this audit.
