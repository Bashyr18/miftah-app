# What we planned, where it stands, what comes next

Started 25 December 2026. This is the working order for [Build 2](BUILD-2.md). It is complete enough for any person or agent to continue without the conversation that produced it. Update the status table when something is finished, never before it has been checked.

## The rule of the order

**Foundations, then pages, then lessons, then proof.** A page is not polished until the parts it is made of are settled, and lessons are not mass-produced until the lesson format is settled. Changing a foundation later means doing every page or lesson above it again, so a foundation is closed only when its own check passes, and after that it changes only by a written decision at the end of this file.

```
F1 design ─┬─> P1 child pages ──┐
F2 records ┼─> P2 lesson frame ─┤
F3 lessons ┼─> P3 teen pages ───┼─> V1 join ─> V2 every check ─> V3 real devices ─> V4 people ─> release
F4 paper ──┼─> P4 parent pages ─┤
F5 charts ─┘   P5 the Lab ──────┤
               C  lessons ──────┘
```

## Foundations

| | What it is | Where | Closed when | State |
|---|---|---|---|---|
| F1 | One design: wood, ivory, lamplight, real photographs | `web/css/18-house.css`, `door.js`, `web/img/rooms`, `web/img/look` | Home, Rooms, first screen right at every size | **Closed** |
| F2 | The learner's record, and joining two devices without losing work | `core/engine.js`, `core/sync.js`, `core/tutor.js`; `D.wb` workbook, `D.lab`, `D.labNotes`, `D.tut`, `D.mexam` | `sync`, `tutor`, `lab` checks pass with every kind of record | **Closed** (`LAB.merge` wired into `sync.js` and tested in `sync-regression.js`, 12/0) |
| F3 | The lesson format: a moving picture with a line per stop, then different questions, and a saved place that reopens correctly | `lesson/full.js`, `scene.js`, `player.js` | `full`, `smoke` pass | **Closed**. A new kind of step needs a new saved-place flag |
| F4 | Paper and pen: kinds of page, handwriting, marking, printing | `lesson/book*.js`, `core/pen.js`, `core/print.js` | `book-1..3` pass; printed pages looked at | **Closed** (A4 EN & Letter AR PDFs visually checked with zero cut pages; RTL SVG `text-anchor` fixed in `book-pages.js`) |
| F5 | One chart kit for all progress | `views/charts.js`, `css/23-charts.css`, `tools/chart-check.js` | `tools/chart-check.js` passes; no overflow from 320 to 1600 | **Closed** (`chart-check.js`: 621/0; wired across child, teen, parent, Qurʾān, books, and desktop rail) |
| F7 | What pictures are made of: light, shadow, grain, glass. A scene says only a colour, the kit does the rest | `lesson/scene.js` (`Scene.K`, `Scene.dress`), `lesson/scene-grain.js` (made by `tools/grain_build.py`) | Every scene draws, 60 frames a second, seen on screen and on paper | **Closed** (seen on screen and on paper) |
| F8 | What every press gets back: a tick once saved, one message with a mark for done, failed, needed or working, Undo | `core/feedback.js`, `css/27-feedback.css`, `A.toast` in `core.js` | `tools/feedback-check.js` finds no silent button; `review` passes | **Closed** 27 December ([FIXES.md](FIXES.md), R11) |
| F6 | One command for every check | `node tools/checks.js` | Runs all suites, fails if one fails | **Closed** (28 suites on 27 December, all passing) |

## Pages

| | Work | Files it owns | Finished means | State |
|---|---|---|---|---|
| P1 | First screen, home, Rooms | `views/v-child.js` (to `A.V.rooms`), `18-house.css` | Seen on phone, tablet, desktop, both languages, both themes | **Done** (`Chart.*` doorways wired + natural English sweep) |
| P2 | Inside a lesson: frame, questions, finish, rest, keys, sky, ages 2 to 4 | `player.js`, `v-child.js` from `A.V.rest`, `v-tutor.js`, `instruments/look.js`, `21-lesson.css` | Twelve whole lessons walked across all ages. Activity fills wide screens. Flat cartoon pictures improved or listed | **Done** (12 lessons / 94 steps walked across 320-1333 & landscape; natural English sweep) |
| P3 | Teen pages and Maths papers | `v-teen.js`, `v-teen2.js`, `v-exam-math.js`, `19-teen.css`, `17-exam.css` | Ages 12, 14, 17 with an empty and a full record. A paper sat inside the app | **Done** (`Chart.*` wired, empty Record wide-screen fixed, Paper A sat & reviewed, natural English sweep) |
| P4 | Parent dashboard, printed pages, map credit | `v-parent.js`, `v-dash.js`, `v-more.js`, `v-book.js`, `print.js`, `20-grown.css` | A tired parent has the answer in a minute. A4 and Letter PDFs looked at for ages 3, 6, 9, 13, 16. Natural Earth credited | **Done** (`Chart.*` wired, `.pp` print clash fixed, A4 & Letter PDFs checked, Natural Earth credited, natural English sweep) |
| P5 | The Lab: a real laboratory. Predict, change one thing, measure, repeat, explain; own graph; saved notebook; kitchen-table versions; truer simulations | `v-lab.js`, `22-lab.css`, `web/sims/`, `studios.js`, `cur-links.js`, `tools/lab-check.js` | All simulations and studios verified. Every number tested against its formula. Links to lessons, tutor, parent, workbook, print, both devices. `tools/lab-check.js` | **Done** (54 sims on `laws.js` core, inquiry bench + live graph + fair-test nudge + Pen notebook + A4 print + sync; `lab-check.js`: 655/0; visually checked EN/AR) |

## Lessons

All **387 of 387** thin lessons from 25 December ([thin-lessons.csv](thin-lessons.csv)) are now written in full (`full-check.js`: 40,078 passed, 0 failed), each with a moving picture, 3 to 5 varied questions with misconception reasons on every wrong answer, and dedicated workbook pages (`book-1..3`: 47,779 passed, 0 failed). No lesson has yet been reviewed by an independent scholar, Arabic editor, or subject teacher (V4).

| | Lessons | Files | State |
|---|---|---|---|
| C-lang | 104 / 104 English | `cur-full-lang.js`, `scenes-lang.js`, `book-own-lang.js` | **Done** (104 lessons + workbook pages) |
| C-deen | 147 / 147 Living Islam | `cur-full-deen.js`, `scenes-deen.js`, `book-own-deen.js` | **Done** (147 lessons, 91 scenes, 144 workbook pages; strictly existing verified sources; queued for V4 scholar review) |
| C-senior | 86 / 86 world, science, computing, engineering, life | `cur-full-senior.js`, `scenes-senior.js`, `book-own-senior.js` | **Done** (86 lessons, 82 scenes, 86 workbook pages; calculations verified in code) |
| C-core | 50 / 50 Arabic, maths, thinking + 94 workbook pages | `cur-full-core.js`, `scenes-core.js`, `book-own-core.js` | **Done** (50 lessons + 94 workbook pages spanning ages 5 to 18) |

How to draw, since the drawing kit changed: use `k.p, k.c, k.e, k.r` with a real colour and leave the outline out (it is worked out from the colour). Use `k.wood, k.soil, k.grass, k.stone, k.clay` for those things, because grain follows the colour. Draw jars, beakers and windows with `k.glass(outline)`, contents first. Keep `k.ink` for writing, wires and measuring lines, not for the edges of things. Prefer the true proportions of the real thing to a symbol of it. Never draw a person, an animal's portrait face, or anything of the unseen.

To count what is written: `grep -cE '^\s*F\(' web/js/curriculum/cur-full-*.js`.

## Proof

1. **V1 Join.** Done: all foundations, pages, lessons, sync hooks (`LAB.merge`), and natural English copy joined cleanly; `bundle.py` ignores temp/dot files in `web/sims/`.
2. **V2 Every check.** Done again at the end of 25 December, after the wording pass below: `node tools/checks.js` passes all 16 suites, and every browser check in the table below passes in English and Arabic. The bundled form of the app was made in a temporary folder and its reader, on-screen sheet, printing and workbook checks pass too.
   On 26 December the audit's findings were fixed as nine more builds, listed with their proof in [FIXES](FIXES.md), and all suites pass. On 27 December a last outside review found thirteen more faults, fixed as R10 in the same file.
3. **V3 Real devices.** Next: an Android test build and a Windows build, start time and memory measured, upgrade over a copy of old records, pen and touch tried. Not installed over the family's own copy.
4. **V4 People.** Next: a scholar for Living Islam, a native Arabic editor, a teacher per subject, and a family week with real children. Nothing is described as reviewed until this has happened.
5. **Release** only when the owner asks for it.

## The browser checks

Serve `web` on port 5191, then `node tools/cdp.js <script> <output folder> <port>`. Give every run its own port: two runs on one port share a browser and report false faults. Six at a time is comfortable.

| Script | What it proves | Settings |
|---|---|---|
| `tools/scene-fit.js` | Every label in all 1,939 lesson pictures fits and nothing overlaps | `LANG2=en` or `ar` |
| `tools/page-fit.js` | All 565 workbook pages fit their paper | `LANG2`, `PART=1/2` and `2/2` |
| `tools/print-fit.js` | Every printable, for the ages 3, 6, 9, 13 and 16, fits its sheet | `LANG2`, `KIDS=0,1`, `PDF=1` keeps the PDF |
| `tools/sheet-check.js` | 3,950 question sheets at true size | |
| `tools/desk-fit.js` | Every Windows page at six window sizes: edges, overflow, speed | `FIT=0` to `5`, `SPEED=0` |
| `tools/design-check.js` | Every page of the finished design-review file, opened from the disk | `AT="390,844,ar,dark"`, `PART=1/2`, `PANEL=1`, `SHOTS=1` |
| `tools/ink-test.js` | A sheet sent to the child, written on, handed in and marked | |
| `tools/teach-screens.js`, `e2e-honesty.js`, `reader-regression.js` | Every step of every taught lesson; no credit for guessing; the Qurʾān reader | |
| `tools/text-sweep.js` | No code names or technical words on any screen | `LANG_UI=ar` |
| `tools/craft-check.js`, `case-check.js`, `studio-check.js`, `studio-gallery-check.js`, `studio-age-check.js`, `library-check.js` | Layout of the older lesson parts, case studies, studios and library; every studio opens from its lessons | The last two take two minutes or more |

## The Windows app: one frame, and quick

**Layout.** `web/css/24-frame.css` is loaded last and is the only place that decides where a desktop page begins and ends. `--fx` is the space at each side; every header, tab strip and body starts and ends on it.
There are three heads (the door on the home page, a photograph inside a subject, a plain title) and one carved bar for grown-up pages. A new page uses one of `.wrap`, `.tw`, `.dk` or `.lab-wrap` and gets the frame for nothing. Do not give a page its own `max-width`.

**Speed.** What keeps it quick, and must stay:

1. `tools/css_fast.py` rewrites the release stylesheet so that a rule ending in a list, `.view :is(.a,.b)`, is not tried on every element. Write the short form in the source as before. A rule that ends in `*` or `:not(...)` alone is still tried on everything, so end a rule in a class.
2. `tools/bundle.py` puts the written lessons, their pictures and the workbook pages in `lessons.js`, read after the first page is on the screen. `render()` holds a page that needs them until they are there. New files called `cur-full-*`, `scenes-*` or `book-own*` join it by name, so they may only add to lists: nothing in the main file may read them while it loads.
3. The door is made ready in quiet moments. If it is not ready when tapped, the page simply opens.
4. Never read `scrollY`, `offsetWidth` or the like after changing `body` and before changing the page: the old page is laid out again for nothing.
5. Tiles in a list use `Look.small`; only a picture to be looked into uses `Look.src`.
6. On a computer a new page appears at once, with no cross-fade: a fade holds every click until it ends.

**The check.** `node tools/cdp.js tools/desk-fit.js <outdir> <port>` turns desktop mode on and walks 38 pages in six windows. The phone checks never did, which is how a broken desktop once passed them all. `FIT=0` to `5` picks one window so they can run side by side; `CDP_GPU=1` also times the door.

## Wording and formulas: the rules

1. **Write as a kind teacher speaks.** Short sentences, everyday words, one instruction at a time. Say what to do, then why. No invented statistics.
2. **The Arabic must ask for the same thing as the English**, with every number and detail the child needs.
3. **Do not reverse formulas by hand in Arabic.** `A.eq` in `core.js` keeps a formula reading left to right, and `A.eqWatch` applies it to every Arabic page. Paper uses `eq()` in `print.js`.
4. **Count with `A.count(n, 'step', 'steps', [one, two, few, many])`**, so nothing says "1 steps", and Arabic gets its own forms.
5. **A picture with an order runs the way the language reads.** Use `side()` and `go()` in `scenes-senior.js`.

## After this build, in order

1. Fix what V3 and V4 find.
2. Real pictures for first-stage lessons that still have none: food, coins and measures, weather, home, trades.
3. One exam subject taken all the way, once the family names the board and year ([EXAMS](EXAMS.md)).
4. The Lab's gaps in English, Arabic, world and life, once P5 has proved its format.
5. Deeper guidance from the tutor ([ENGINE](ENGINE.md)), only after there are weeks of real records to judge it by.

## If work stops

- The second build is committed on the branch `build-2-prep` (`47ef35d`), with the Windows layout and speed work, the ten builds in [FIXES](FIXES.md) and the design-review tools in the commit after it. Both are pushed to `build-2-prep` on GitHub. `main` is still the released v2.10.0: nothing is merged, released or installed until the owner asks.
- Give each worker the files in one row above and no others. Only the lead edits `web/index.html`.
- Do not build an app while a row in Pages or Lessons is half-written: run `node tools/checks.js` first.
- Before continuing a row, open the app at its pages and read its files; the state column is only as fresh as its last update.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 25 Dec | Charts are drawn only by the chart kit; pages supply the place and the data | Two people restyling the same bars would undo each other |
| 25 Dec | Teen and parent pages are closed after the chart kit | So they are looked at once, finished |
| 25 Dec | Light and material belong to the drawing kit, not to each scene | One change lifted all 199 pictures at once, and later ones match without effort |
| 25 Dec | The first drawn doors and doorways stay in the project and out of the app | They are replaced by photographs, and the app is 1.7 MB lighter |
| 25 Dec | Lab notebook entries live in `D.labNotes` and merge via `LAB.merge` in `sync.js` | Keeps `D.lab` completion timestamps backwards-compatible while syncing predictions, trials, conclusions, and Pen strokes losslessly |
| 25 Dec | A lesson that opens with a moving picture offers its studio under that picture | 16 rewritten lessons had lost their way into the studio (circuits, photosynthesis, budgets and others). `studio-age-check.js` guards it |
| 25 Dec | Paper has its own fixed colours in `Print.CSS` | A sheet printed from dark mode came out with black shapes and pale labels |
| 25 Dec | Each subject of the Lab names its own studios (`st` in `BENCHES`) | They were matched by room, so every science subject showed the same two |
| 25 Dec | `bundle.py` ignores dot-files and `*.tmp` inside `web/sims/` | Prevents temporary files from ever leaking into release builds |
| 25 Dec | `paperTwilight` in `print.js` runs inside `Print.send` only | Keeps night skies dark on screen while saving ~90% ink on the 18 dark workbook pages on paper |
| 25 Dec | `place-kaaba.webp` kept as-is | Owner approved keeping the existing CC BY-SA 4.0 aerial photograph of the Kaʿbah during Ḥajj |
