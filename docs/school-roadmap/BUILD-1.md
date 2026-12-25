# Build 1 | What was reviewed, what was built, what is next

Revision 1.1 · 23 December 2026 · working tree on `main` at `d7799b9`, uncommitted · not released

Read this after the [vision](README.md) and before the [calendar](DELIVERY.md). It records the first implementation work against plan 1.0. Everything here was built and checked by one contributor. No independent teacher, scholar, accessibility specialist or child has reviewed it, so no work item is marked accepted.

## Is the plan right? What the review changed

| Finding | What was done |
|---|---|
| The breadth is already there (1,980 lessons). What was weak was looking: most lessons were illustrated with glossy icons, and none asked a child to study a real thing | 38 real photographs and historic pictures, each with a short lesson in looking |
| "What it builds on" was mostly the previous lesson in the list, so a child stuck in chemistry was never sent to ratio | A concept map written by hand: 857 lessons joined by 1,119 links across subjects, no loops, nothing resting on a later stage |
| A locked lesson only shook when touched | It now says what comes first and offers three ways through |
| The parent page named a "likely cause" even with no evidence | It names a cause only when there are answers behind it, and says so when there are none |
| Fractions written inside a sentence or on the number pad were drawn on top of themselves, in every lesson that used them | Fixed in `01-foundation.css` |
| The plan assumed two engineers, two authors, an editor and QA for 13 weeks | A one-person order of work is added below. The team calendar stays for when there is a team |

## What was built

### Look closely
Notice something, touch the numbered parts, find them again without the names, then think about one good question. A magnifier works at any point. Each picture ends with something to try near home. Nothing is marked.

- 38 pictures in six groups, attached to 107 lessons and held together in the **cabinet** (from the rooms page, and from the home page for ages 2 to 4).
- Each lesson shows one picture the learner has not met, after the idea is introduced and before practice. The saved place remembers which picture, so an interrupted lesson reopens at the same step.
- All are public domain or CC0. Maker, licence and source are in Settings, Credits and licences, and never in a lesson.
- Three candidates were rejected at the last look because the label could not be verified or the picture did not teach: melting ice, printing type, leaf cells.

### The connected tutor
Fixed rules on the device's own record. No network, no generated text, the same answer from the same record.

- **Ideas** beside the day's path, at most three, each with its reason, each refusable for today. They change nothing until chosen.
- **My way** in every lesson from age 5: another way to see it, show I know it, find what is missing, put it away for three days, report a problem to a grown-up.
- **Find what is missing**: up to eight single questions, going down through the map after a miss and stopping at the deepest gap.
- **Show what you know**: four of four with no help gives the key. Anything less loses nothing.
- **My sky**: every lesson a star, lit by memory. Touch one to light everything it rests on, across subjects.
- **For the grown-up**: where to help, with the count of answers behind it; what is secure; problems reported by the child; and three ways to choose the days (the plan only, with ideas, a managed week they can edit).

## Decisions

| ID | Decision | Reopen when |
|---|---|---|
| D07 | Ideas are on by default from age 5, because they are invitations and alter no plan, record or key. The managed week is off until a parent turns it on | A family finds them distracting, or they crowd one subject |
| D08 | Pictures bundled with the app are public domain or CC0 only, so no lesson ever needs a credit line | A needed subject exists only under an attribution licence |
| D09 | An unchecked idea is described as a question to ask, never as a gap | Never, without evidence of harm from saying too little |

## Evidence

| Check | Result |
|---|---|
| `tools/test.js` | 7,756 passed |
| `tools/smoke.js` | 2,786 passed. One old expectation was changed on purpose: see D09 |
| `tools/sync-regression.js` | Passed, with a new test for joining the tutor's record from two devices. It found and fixed a managed week returning after a parent had turned it off |
| `tools/teach-check.js` | 279 lessons, 1,739,230 passed |
| `tools/tutor-check.js` | 3,487 passed: the map, the rules, and that reading never writes |
| `tools/tutor-view-check.js` | 200 passed: the real pages at ages 6, 10, 13 and 16, English and Arabic |
| `tools/look-check.js` | 2,810 passed: files, licences, both languages, points inside the picture, the saved place |
| Casework, craft and studio checks in a browser | Passed. The studio age check had a timing fault of its own, now fixed |
| Looked at by eye | Phone, 320 px, tablet and desktop widths, light and dark, English and Arabic, on selected screens |

**Not done.** No Android or Windows build was made or installed. No screen reader or low-end phone was used. No child has used it. The Arabic was written by the same contributor and needs a native editor. The science captions need a subject reader. No claim is made that it improves learning.

## One-person order of work

The gates in [QUALITY.md](QUALITY.md) stay. The volume changes. Do one row, finish it, then take the next.

1. **Put it on real devices.** Build Android and Windows, measure start time and memory with the 5 MB of pictures, try it with a screen reader. (W01.4)
2. **A family week.** Two or three real children, a week each, watched and not coached. Write down where they stop. (W01.3, W10.5)
3. **A second reader** for the Arabic and the science captions.
4. **Exemplar units, one at a time**, in this order: fractions (Years 4 to 6), particles and state, the living plant, map and scale, a first Arabic root. Each needs a taught idea, a real picture, something to handle, unaided practice and a question a week later. (W02.4, W06)
5. **Fill the picture gaps.** Religious practice objects, food and the body, coins and measures, weather, home and trades. Most first-stage lessons still have no real picture.
6. **One exam subject**, once the family names the board and the year. (W02.5, W09)

## Adding a picture

1. Find a public-domain or CC0 picture with no people in it. Read its page. Add it to `art-brief/look/register.json`.
2. `python tools/look_prep.py fetch`, then look at it at full size. Reject it if you cannot verify what a label would say.
3. `python tools/look_prep.py` makes the packaged picture and its record.
4. Add its words to `web/js/data/look.js` in both languages. Points are percentages from the left and top of the finished picture.
5. `node tools/look-check.js`.

To undo all of this for one family, choose **The plan only** in the Plan tab. To take the feature out, remove its script lines from `web/index.html` along with the calls to `Look` and `Tutor`. Learner records keep an unused `tut` entry and are otherwise unchanged.
