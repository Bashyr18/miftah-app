# Making the family's record safe, and finishing what the audit found

Work order for the [audit of 26 December](../AUDIT-2026-12-26.md). One build at a time. A build is closed only when its own new tests fail on the old code, pass on the new, and the whole of `node tools/checks.js` still passes. Nothing is released until every row says **Closed**.

| Build | What a family gets | Findings | State |
|---|---|---|---|
| R1 Loading and saving | A damaged record never replaces a good one, and the app only says "saved" when it is | H3, H4, M2 | Closed 26 Dec |
| R2 Joining two devices | Nothing typed is lost, what was removed stays removed, the newest plan wins everywhere | H5, M1, M4 | Closed 26 Dec |
| R3 Recordings, files, backups | Removed voices do not travel, every backup can be restored, missing files are named | H1, H2, H7 | Closed 26 Dec |
| R4 Lesson file and lessons | A lesson is whole or says it is not. Every program shown runs | H6, M3, L1 | Closed 26 Dec |
| R5 Recitation, age, workbook return | Recitation never stops by itself, a child's stage changes on their birthday, a corrected page can go back to the parent | M5, M6, M7 | Closed 26 Dec |
| R6 Access | Keyboard and screen-reader place kept, worksheets readable aloud, large text fits | M10, M11, two suspected | Closed 26 Dec |
| R7 Keys page | Opens as quickly as the other pages with years of work in it | M12 | Closed 26 Dec |
| R8 Wording and layout notes | Promises match what the app does. Family, workbook and lesson pages use their space | M8, M9, design notes | Closed 26 Dec |
| R10 Last outside review | A brother's or sister's essay is never touched, an empty file is not a new family, rubbed-out writing stays rubbed out | 13 of the final review | Closed 27 Dec |
| R11 A press that said nothing | Every button on every page answers, the update check works in every build | the family's own report | Closed 27 Dec |
| R9 Proof | Both shells built and tested, faults tested on the packaged app | all | Windows closed 26 Dec. Android built and all suites passed, still to be tried on a real phone |

## Rules for every build

1. The record is the family's. When in doubt keep both copies and say so.
2. One gate for every record that comes in: start, restore, daily copy, family file, Wi-Fi. No second path.
3. A success message is shown from the place that knows it succeeded, never beside it.
4. Older files and an older app on the other device must still work.
5. A fault is tested by causing it.

## R1 Loading and saving

- `web/js/core/record.js` is the one gate. It checks the shape of everything a page relies on, down to the entries in each list, and gives back: sound, repairable, or unreadable, with what was wrong. A record made by a newer app is refused, not guessed at.
- At start: the newest **sound** copy wins. If the newest is damaged, it is set aside whole (`damaged/` on both shells) before anything is written. If no copy is sound, what can be read is joined with the newest sound daily copy. If nothing can be read, the app opens a recovery page and does not save over anything.
- Android already kept thirty daily copies that nothing could read. Both shells now offer theirs to the page.
- "Saved" waits for the copy that survives a restart. On Windows that is the file, because the page's own copy is cleared at every start.
- An unsaved record stays visible as a bar with "Try again" and "Save a copy" until it is saved.
- The parent PIN's waiting time is kept across a restart, and can never be longer than four minutes.

## R2 Joining two devices

- A workbook page keeps the other device's writing as a complete version (pen, typed words, the page's own numbers), offered back to the child and parent.
- Removing something leaves a dated note, and the note travels. Adding it again later wins.
- Every shared choice (weekly goal, courses, limits, stage, name) carries the time it was made. The newest wins on both devices, whichever way round they join.
- Joining is tested in both directions, twice over, and through an older copy of the app.

## R3 Recordings, files, backups

- The page works out which recordings and files are in use and gives the shell that list. Family files and Wi-Fi send only those.
- Recordings no longer in use are put aside for thirty days, then erased. The parent page says so and can erase at once.
- One set of limits for both shells, checked before a file is made. A family that is over the limit gets the record alone, plus the files in parts.
- Each file sent over Wi-Fi is confirmed by the other side. What did not arrive is named and tried again.
- How it is built: `web/js/core/files.js` (what is in use), `FamilyFiles.java` and `files.rs` (the same rules and limits on each side), `Link.java` and `link.rs` (sealed a piece at a time, so a 1 GB video does not have to fit in memory). The records join first, then the files follow one by one.
- Tests: `tools/keep-check.js` (the page, in `checks.js`), `tools/files-check.js` (the phone's real Java talking to the computer's real Rust, with the released v2.10 phone and an older computer; needs cargo and java, about 20 seconds).

## R4 Lesson file and lessons

- The second file says which build it belongs to and how many lessons it holds. Anything else is a failure: the page says so, offers "Try again", and keeps the child's place.
- Every runnable program shown in a lesson is run by the check, and its printed answer compared.
- How it is built: `tools/bundle.py` gives both files one build number, runs them, and writes what they hold into the first. `A.packIn` in `core.js` refuses a file that is missing, cut short, from another build, stopped half way, incomplete or later than 20 seconds. It tries a missing file once more by itself. Pages that teach or test wait or say so; the Qurʾān, home and the family's record still open.
- Programs are laid out by `A.codeLines` and `A.codeHtml` in `eq-ar.js` everywhere: lesson, worked example, "check the work", workbook and print. Pseudocode says that it is pseudocode. The two class lessons now show whole programs.
- The shirt lesson (L1) asks what happened where, then what would test the claim "sewing is best there".
- Tests: `tools/pack-check.js` (a real bundle, eight kinds of file) and `tools/code-check.js` (runs every program in Python). Both are in `checks.js`.

## R5 Recitation, age, workbook return

- Recitation: every playing in `voice.js` owns its player and answers once, so the late failure of a verse that was cut short cannot end the next one. A phone's own voice now says which word it finished, and what is asked for while that voice is still starting waits for it.
- Age: the form asks for a month of birth and does not insist. With a month, age goes up in that month. Without one, it goes up a year after the age was given; for learners added before this, in the month they were added. `A.born` writes the three fields (`by`, `bm`, `bk`) and `track.js` dates them as one, so two devices never mix them.
- Stage: a new name leaves the stage alone. "By age" is now one of the choices. When age moves a child to the next stage, the parent is told on Today, with "That is fine" and "Stay in ..." beside it, for 45 days or until answered.
- Workbook: a page keeps which writing the parent saw (`pv`). Changed since then: "Show again". Writing alone tells nobody. The parent sees that it is a corrected page.
- Tests: `tools/people-check.js`, in `checks.js`. Looked at in 320, 390 and 1366, both languages, both themes.

## R6 Access

- Place: a new page starts at its heading. Going back returns to what was opened from there. A tab, a setting or a dialog's button keeps its place even when the page is drawn again. Nothing else moves the focus. `A.place`, `A.placed`, `A.toHeading` and `settleFocus` in `core.js`.
- Lesson: each step starts at its question, a spent choice hands over to the next one, and Next is waiting once a step is answered. A key held down does not run on. The end starts at its heading. `land` and `hold` in `player.js`.
- Worksheets: every page can be read and answered as words ("Read and type"). `book-text.js` says what is printed and where each answer goes. What is typed is part of the same page, so it prints, joins and is marked like handwriting. Printed and drawn parts are described for a screen reader.
- Found on the way: Arabic name boxes on "Name it" pages stood beside their words instead of on them.
- Larger text: the phone's setting (up to twice the size) used to enlarge everything inside the web view, so labels in diagrams and the words on a printed page outgrew their places. Now the app does it. `form.js` multiplies each size in the style sheets by `--tz`, `25-text-size.css` makes the room, and drawings and paper stay as they are. Headings and bar labels grow less.
- Rooms: the small copy of each photograph shows at once behind the large one.
- Not covered: the text inside the lab's own simulations (`web/sims`) does not follow the phone's setting.
- Tests: `tools/reach-check.js` (in `checks.js`) and more in `tools/book-check.js`. Looked at with text at 1.35 and 2, at 320, 360 and 640x360, both languages.
- Still needs a person: TalkBack and Narrator on real devices, and Android's own font setting on a real phone.

## R7 Keys page

- Only the newest nine keys of a subject are drawn with the page. The rest are drawn when someone opens them: the first 36 with the press itself, then a few rows at a time. A page drawn again, or come back to, opens the subjects that were open, at the key that was used. A fresh visit starts closed.
- Measured before and after on the same computer at 390 x 844, age 9 (middle of seven openings):

| Lessons learned | Before | After |
|---|---|---|
| 50 | 144 ms, 1,227 elements | 85 ms, 568 |
| 500 | 252 ms, 19,069 | 149 ms, 1,346 |
| 1,500 | 305 ms, 35,747 | 108 ms, 1,715 |
| Longest subject opened (1,500) | 215 ms | 26 ms to the first rows |

- The audit also asked for summaries to be kept until the record changes. Measured, everything on the page apart from the hidden keys costs under 5 ms at 1,500 lessons, so nothing is kept: there is nothing to go stale.
- With 1,500 learned the other pages were timed too: Today, Rooms, a room, My sky, workbook, lab and Family all open in 60 ms or less.
- Tests: `tools/keys-check.js` (in `checks.js`), `tools/keys-speed.js` (needs a browser).

## R8 Wording and layout notes

- Opening: "A guided Islamic homeschool for ages 2 to 18, a little each day. Lessons work without the internet." The narration's reference opens its text, grade and link.
- Three new pages for a parent, from Settings, all read from the app as it is (`web/js/views/v-plain.js`): **Without the internet** (what is on this device, and one button for the recitations the children need next), **What each year covers** (every lesson, how much help is needed, what the results do and do not mean) and **Privacy** (each time the app goes online, between devices, the phone's own backup, the microphone).
- Found on the way: the privacy text also left out that a simulation page a parent imports may load parts from public code libraries. It is now in the app, in `docs/privacy/index.html` and in the manifest's comment. **The published policy page changes only when this is pushed.**
- Found on the way: My keys said a deep key was "remembered for months". The engine gives it after two weeks. The page now says two weeks.
- Found on the way: on a computer the back button stood on top of the heading on every parent page without its own place in the sidebar.
- The guide's Arabic now says the same as its English.
- PIN: the setting says when it is worth having: once a child can add.
- Family: the first thing waiting is a button at the top. Profile, Settings and Updates share one quiet line. Day off and School break sit with today's preparation.
- Workbook: on a wide window the next page stands open. The tab in use is always fully in view, and arrows, Home and End move along every tab bar.
- Lessons: on a wide window the photograph can be put away, which makes the working paper about a third wider. The choice stays until it is changed.
- Colour: the main button was teal on some pages and gold on others. It is now teal everywhere on paper and ivory on wood. Gold is kept for what has been earned.
- Tests: `tools/plain-check.js` (in `checks.js`). Looked at in 390 and 1366, both languages, both themes.

### For a scholar and an Arabic editor (not changed, no ruling made)

- `web/js/curriculum/cur-depth-hum.js:33`: the reason given for an answer.
- `dy3.quranadab`: the scenarios on handling the muṣḥaf.
- The 147 rewritten Living Islam lessons listed in `NEXT.md`: source words, paraphrase and advice should be told apart.
- Finished sūrahs shown among the keys on My keys: is a plain, separate record better?
- The new Arabic on the three pages above.

## R9 Proof

- All 27 suites in `tools/checks.js` pass, and `cargo test` for the Windows shell.
- Every page of the design file was opened at 360, 390, 720, 800, 1024, 1366 and 1600 wide, in both languages, by day or by night. That found faults the empty sample family had hidden, all fixed in the app:
  - Progress, one child: folded subjects and Year exams still showed their lists, because one style forced every list open. The headings of This week and Year exams stood 16 px apart. Now the short parts always show and only the subjects fold.
  - Home for ages 12 to 18, in a window about 1,000 wide: a weekly goal pushed the side column 26 px off the screen.
  - The Lab in the same window: three narrow cards broke the word Photosynthesis. Now two.
  - School days in Arabic: day names broke in half on a phone and in a narrow window. Now four to a row.
  - Home for ages 8 to 11, on a computer: the lesson's name and button stood 24 px to the right of the child's name above them.
  - Playing together, ages 2 to 4, on a computer: the heading was at the far left while the steps were in the middle. One column now.
  - Looking closely, on a computer: the picture and the related lessons now stand on the page's own two lines.
  - Hadith numbers under a lesson's evidence are in Arabic digits when the app is in Arabic.
- `tools/plain-check.js` keeps the Progress page honest. `tools/smoke.js` checks the digits.

- The finished Windows app was run with its own data folder and the sample family. Seven pages opened with no fault, a change reached the disk, and first paint came in under a second once the computer was quiet.
- The same app was then given a record cut off part way. With a daily copy present it opened on the copy with all five children and kept the damaged file aside. With no copy it left the file alone and offered three choices: open a backup, save the damaged copy, start again.
- The Android package was built by `build.sh`, which ran all 27 suites first, and is signed with the app's own key. The design tooling is not inside it.
- Not done, because it needs people or devices: a real phone or tablet, a pen, two devices on one Wi-Fi, a printer, a screen reader, Android's own text size, and the installer run over an older copy.

## R10 Last outside review

A second reviewer (GPT 6.3 Astra) read the finished work and reported thirteen faults. Each was confirmed in the code before anything was changed, and all thirteen are fixed. `tools/review-check.js` (64 checks) acts most of them out: on the build made before the fixes it reports 20 failures, on the new one none.

| # | What could happen | What happens now |
|---|---|---|
| 1 | On a computer, Ctrl+1 to 9 while an essay was open could write it into another child's essay of the same title | An essay page holds on to its own writer and its own essay |
| 2 | An empty record file, or one holding only `null`, opened as a new family although a daily copy existed | Only a missing file is a new family. Anything else is damage, and the daily copy is used |
| 3 | A record with learners but no work in it was accepted | It is damaged, and joined with the daily copy |
| 4 | A parent's reply could share an essay again after the child made it private, and a replaced draft lost its plan | Writing, sharing and the reply each have their own time (`t`, `sharedAt`, `markAt`). A kept draft keeps its plan |
| 5 | Writing a child had rubbed out came back from the other device | Every stroke has a name (`i`), and what was rubbed out is remembered (`rub`). Joining keeps what both wrote, less what either rubbed out |
| 6 | One malformed course lesson could stop the app from opening | Lessons are checked with the rest of the record, and one that cannot be read is left out by itself |
| 7 | The computer would hand a paired phone any recording still on its disk, if the phone knew the name | It hands over only what is on the list it offers |
| 8 | A child put back, then removed again on a device whose clock was behind, could return | A removal is always dated after everything known about that child |
| 9 | A subject switched off on one device stayed in today's plan on the other | What is left of the day is made again. What is done stays done |
| 10 | "Saved" was said before the save had finished | It is said after. The last words typed are saved when the app is closed or hidden |
| 11 | A cancelled print stayed in the list as a sheet to mark | The app cannot see a cancelled print, so the sheet has a **Not used** button on Today, and the message after printing says so |
| 12 | A screen reader could not tell which answers were marked wrong | Each answer is a checkbox, ticked when right |
| 13 | A timed paper lasted longer when the tablet slept | It ends twenty minutes after it began |

One more was found on the way: bringing back an earlier version of an essay straight after typing could be undone by the draft still waiting to save.

An older version of the app does not know about rubbed-out strokes, so until both devices have this one, a sheet joined on the older device can still bring them back.

Number 7 has no test of its own: `tools/files-check.js` (41 checks) shows the exchange still works between the real phone code and the real computer code.

## The design-review file

One HTML file of the whole app for design agents: `build/design/Miftah-design-review.html` (33 MB, opened by a double click, no internet needed). Five invented children with six weeks of work, the first opening, both languages, day and night, four text sizes, ten devices at their true layout, and a page of the design system read from the live style sheets (`#/design`). A guide for a reader of the source stands at the top of the file, with the same facts as JSON in `#miftah-design`.

Made by `tools/design/`, never part of the app:

```bash
node "<any static server>" web 8791
CDP_ORIGIN=http://localhost:8791 node tools/cdp.js tools/design/state.js build/design 9461   # only when the sample family changes
python tools/bundle.py web build/www
python tools/design/build.py build/www build/design/state.json build/design/Miftah-design-review.html
AT="1366,768,en,light" PART=1/2 node tools/cdp.js tools/design-check.js <outdir> 9471          # and 2/2; PANEL=1 for the review panel
```

## R11 A press that said nothing

Reported by the family on 27 December, with a picture of the update card saying it could not reach GitHub.

**The update card.** The app had never contacted GitHub. Builds made on this computer lacked the public key that proves an update is genuine. The key is now `tools/update-public-key.txt` and every build carries it. The card gives the true reason, and a check made by hand ends with a message.

**Every other button.** `tools/feedback-check.js` presses every kind of button on every page, as five children and as a parent, and asks whether a person could see that it worked. Causes, and what was done:

| Cause | Now |
|---|---|
| Most choices saved without a word | A tick and "Saved" beside the finger, only once the lasting copy is written (`core/feedback.js`). Otherwise "Not saved" |
| A message was cleared when its own button opened another page | It stays until the next press that leaves |
| Good news, bad news and "still working" looked the same | Each has its own mark. Bad news stays longer |
| On a wide screen the message sat in a corner | It is in the middle of the page, above the tabs |
| A button that needed something first did nothing, or only shook | It says what is needed |
| Printing, PDF and downloads began in silence | They say they have started, and downloads say they have ended |
| A suggestion put away was gone | Undo |

Rules for new screens: save with `A.saveNow()` and the tick comes by itself; give a message with `A.toast(text, 'ok' | 'bad' | 'hint' | 'busy', [label, action])`; use `A.saveSay` when the words claim something was saved; use `A.need(field, text)` when something is missing. Lessons and exercises answer in their own way and are not ticked.

```bash
PART=1/12 CDP_ORIGIN=http://localhost:8791 node tools/cdp.js tools/feedback-check.js <outdir> 9601     # to 12/12, side by side; LANG2=ar AT=390,844 for a phone in Arabic
```
