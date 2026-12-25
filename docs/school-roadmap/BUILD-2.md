# Build 2 | The workbook, the real door, and one design

Working tree on `main` at `d7799b9`, December 2026. Uncommitted and unreleased. Read after [Build 1](BUILD-1.md). No independent teacher, scholar, examiner, Arabic editor or child has reviewed any of it, so no work item is marked accepted.

## What a family sees

- **A real door.** One pair of carved doors from Cairo, about 1325, stands on the first screen, on the home page and on the way into a lesson. The door that is tapped is the one that opens. The light behind it follows the hour: first light, day, the low sun, a lamp at night. No music and no bell. A device without a graphics card shows two plain pictures turning; calm motion shows none.
- **Rooms with real things in them.** Each subject has one photograph of an object or a place, used on the Rooms page, at the top of the room and in the day's path.
- **A workbook in every lesson.** Paper made for the subject, written on with a finger, a pen or a mouse, saved on the device, shared between the family's devices without losing either version. A grown-up can read it, mark it in red and reply in one line. A teaching board opens the same paper large.
- **A workbook press.** Choose lessons, pages, names, a cover and answer pages, look at it, then print it as a book.

## Where it lives

| Part | Files |
|---|---|
| Door | `web/js/core/door.js`, `web/img/door/`, `tools/door_prep.py` |
| Home, Rooms, first screen | `web/js/views/v-child.js`, `web/css/18-house.css`, `web/img/rooms/`, `tools/room_prep.py` |
| Workbook | `web/js/lesson/book.js`, `book-pages.js`, `book-own*.js`, `web/js/core/pen.js`, `web/js/views/v-book.js`, `web/css/17-workbook.css` |
| Lessons in full | `web/js/lesson/full.js`, `scene.js`, `scenes-*.js`, `web/js/curriculum/cur-full-*.js` |
| Every check that needs no browser | `node tools/checks.js` (add names to run only some) |
| Checks that need a browser, and the wording rules | [NEXT.md](NEXT.md) |

Pictures are public domain or CC0. Their sources are in `web/js/data/room-src.js` and `look-src.js`, and in the parent's credits. The first drawn doors and doorways stay in `web/img/art` but `tools/bundle.py` leaves them out of the app.

## Rules for whoever continues

1. The saved place in a lesson remembers which steps it had (`applied, casework, look, full, book`). A new kind of step needs a new flag, or old places reopen on the wrong step.
2. Older style files are overridden from the later ones, in the order of `web/index.html`.
3. Religious text comes from `gen.js` only. The Qurʾān is never scored.
