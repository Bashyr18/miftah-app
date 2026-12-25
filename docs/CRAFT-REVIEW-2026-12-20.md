# Miftāḥ | Islamic App Craft review

20 December 2026 · local changes based on d7799b9 · no publication

## Decision

Suitable for an adult-supervised trial after normal device checks. Keep claims of complete schooling and unrestricted release on hold. A passing software check cannot show that a child can transfer a skill tomorrow, that every religious explanation has scholarly approval, or that a school syllabus is fully covered.

## Learning changes

The original 72 priority IDs are pinned in the smoke suite. They cover Living Islam (32), Arabic (13), science (13), world (7), engineering (3), life (3) and maths (1). Previously the three sampled lesson sequences each had fewer than three solo steps, all multiple choice, without a practical task. A generated judgement could repeat a question.

Each now has a bilingual model with three relationships, hide and reveal, a shuffled three-part matching activity, a new situation with an explanation, and a demonstration. The three matches earn one recognition mark together. A correction or reopening the model counts as assistance. A partial set restarts on resuming that step, retaining misses and assistance. Legacy bookmarks use the previous step sequence. Self-reported practical claims no longer add to the pass score. Adult observations retain their separate evidence type. No existing progress was rewritten.

Another 58 lessons gained short practical work. The three-seed inventory of 1,980 skills found zero priority flags. At seed 15, 372 still have fewer than three solo steps and all have an application step. Keep them in the editorial queue. The matching task measures recognition. Check production separately.

For example, after the gear calculation, exchange the driving and driven gears. Have the learner predict the direction and draw the contact point. Tomorrow use a different tooth count. For an early learner, write three numbers and cover one. Ask for the missing quantity in dots. For prayer, have a trusted adult observe preparation and ask which detail changes at a new location. If the learner needs a prompt, model one step and revisit with a different example.

## Sources and presentation

- Preserved Miftāḥ’s rooms, Quicksand, Amiri, Amiri Quran, Plex Arabic, artwork, calm colour themes and age-specific controls. Local fonts now swap in. The numbered opening of al-Fātiḥah occupies its own line in multi-verse evidence. Existing reader and memorisation rules remain in place.
- The generator links 13 daily supplications and 13 prayer or remembrance records to primary sources. The 29 existing hadith records retain their source grades. The prayer walkthrough, text lessons, nursery audio, printed cards and library now carry references. Source fields are checked automatically. Independent scholarly and language review remains outstanding.
- The specific home-entry formula in [Abū Dāwūd 5096](https://sunnah.com/abudawud:5096) is graded weak by al-Albānī. The lesson now teaches remembrance on entering from [Muslim 2018a](https://sunnah.com/muslim:2018a). The nursery uses a family greeting. The toilet prayer uses the main wording of [Bukhārī 142](https://sunnah.com/bukhari:142), excluding the separately bracketed addition in [Ḥiṣn 10](https://sunnah.com/hisn:10). Both old clips are excluded from the web bundle. A matching recording for the shortened prayer is still needed.
- The opening takbīr uses [Bukhārī 789](https://sunnah.com/bukhari:789). [Muslim 597a](https://sunnah.com/muslim:597a) concerns remembrance after prayer. The post-ablution variant uses [Muslim 234b](https://sunnah.com/muslim:234b). The garment wording is the supplication in [Abū Dāwūd 4023](https://sunnah.com/abudawud:4023), without the extra forgiveness claim excluded by the grader.
- Editorial corrections included [Badr](https://quran.com/ali-imran/123), [the surrender of Jerusalem](https://sourcebooks.fordham.edu/source/1187saladin.asp), [the attribution of the Qarawiyyīn mosque](https://next.archnet.org/sites/1730), [cell structures](https://openstax.org/books/concepts-biology/pages/3-3-eukaryotic-cells) and [immune recognition](https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination).
- Replaced a Spanish history suggestion with [Minnesota Historical Society’s primary and secondary sources lesson](https://www.youtube.com/watch?v=TgU1BcDStK0). Metadata checked. Existing family media remain unchanged. Adult preview is essential. The 28 catalogue suggestions do not provide a bespoke video for every topic. External advertising, music, caption quality and playback in each region have not been certified. Privacy text now describes external previews.

## Engineering and checks

- The previous Play build reused the direct-download dex after removing a permission. The Play build now compiles separate sources with the marked APK-only sections and signature helper excluded. The original direct build retains the updater. The Play build fails on changed region counts or selected installer references in the dex, manifest and packaged assets. This checks known markers and does not certify Play acceptance.
- Both Android variants compiled with JDK 17 and Android SDK 36. An unsigned QA AAB passed the marker check and bundletool validation. Rust tests passed (18) and Clippy passed with warnings denied. No signing, release or store action.
- npm test passed 7,744 integrity checks, 2,783 smoke checks, 9 sync cases and 1,739,230 generated checks across 279 lessons. All 388 interface strings passed coverage and the native bridge check passed. No separate JS type-check target exists.
- Edge checked all 130 practical activities and 72 sets of matching, recall controls and feedback in both languages at 320, 360, 800 and 1280 px. The dedicated faith check measured 51 text, story and posture steps across those eight configurations. The library check passed ten widths. One seed of the A4 check measured 158 sheets with zero reported problems. The wider 1,200 route combinations passed before the last citation and nursery edits. An earlier maths and science screen check reported zero problems in 39,156 steps. Some runs reported temporary Edge profile cleanup warnings. The initial parallel library startup timed out and the rerun passed.
- Bundled JS and CSS grew from 4,322,391 to 4,425,492 bytes. Omitting two unmatched recordings saved 141,863 bytes. No additional runtime library was added. Startup latency and sustained battery use on a budget handset remain unmeasured. The app still loads a large core. Route splitting requires a separate compatibility pass across offline entry and saved lesson restoration.
- Reproduce with npm test and python tools/bundle.py web build/caseqa/web. Use the local CDP runner with the case-check, craft-check, learning-inventory, library-check, experience-check and sheet-check scripts in tools. The fixtures require disposable profiles. Inspect a built store bundle with python tools/play_build.py followed by its path.

## Open release gates

Exercise clean installs and upgrades on Android and Windows, restoration, paired sync interruption, offline audio, recording retention, scaled text and assistive technology. Check publisher signing, the actual signed store artefact, policy declarations and the child-directed configuration for external videos. Review the Arabic, fiqh, source excerpts and teacher guidance with qualified educators. Observe learners over time before making attainment claims. The prayer-time calculator, wearables and other platforms in the reference skill are outside this educational product’s current scope.
