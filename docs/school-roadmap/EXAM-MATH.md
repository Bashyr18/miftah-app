# Mathematics papers, ages about 14 to 16

One short check and two papers a student can sit at home, on the screen or on paper.
This is Miftah's own practice. The family has not named an exam board, so none is named here and nothing here is equal to a board's paper. **No outside examiner has checked the questions or the marks.** The marks are provisional and do not predict a grade.

## What there is

| Part | Size | Clock | Marked by |
|---|---|---|---|
| Quick check (D) | 12 questions, 2 on each topic | none | the app, all 12 |
| Form A | 10 questions, 23 parts, 40 marks | off, 45 min or longer | app 18, a person 22 |
| Form B | 10 questions, 23 parts, 40 marks | off, 45 min or longer | app 18, a person 22 |

Page: `#/mathexam`. Files: `web/js/curriculum/exam-math-data.js` (questions, mark schemes, marking rules, saved record), `web/js/views/v-exam-math.js` (pages and printing), `web/css/17-exam.css`, `tools/exam-math-check.js`.

## Blueprint, the same for A and B

| Topic | Routine | Use it | Reason about it | Marks |
|---|---|---|---|---|
| Number | 3 | 3 | 0 | 6 |
| Algebra | 4 | 4 | 2 | 10 |
| Ratio | 2 | 2 | 2 | 6 |
| Geometry | 3 | 3 | 2 | 8 |
| Graphs | 2 | 2 | 1 | 5 |
| Data | 2 | 2 | 1 | 5 |
| **All** | **16** | **16** | **8** | **40** |

| Question | Topic | Marks | Form A | Form B |
|---|---|---|---|---|
| 1 | Number | 3 | loaves from flour; write in standard form | part of a tank left; read standard form |
| 2 | Algebra | 4 | expand two brackets and collect; factorise a quadratic | multiply two brackets; common factor, then two squares |
| 3 | Ratio | 6 | share; price before a sale; is a fall and a rise of 20% fair? | map scale; two yearly losses; is a table inversely proportional? |
| 4 | Number | 3 | boxes sure to fit a shelf | rolls sure to go round a field |
| 5 | Geometry | 5 | parallel lines; prove the triangle sum | regular pentagon; prove two lines parallel |
| 6 | Algebra | 4 | two unknown weights | when two tanks are level |
| 7 | Graphs | 5 | water from a hose; meet a slope | a parabola; solve with a line; one meeting point |
| 8 | Geometry | 3 | height of a kite, with sine | area of a wall, with Pythagoras |
| 9 | Data | 5 | bar chart, two people chosen, one wrong value | box plots, two independent buses, spread |
| 10 | Algebra | 2 | four numbers in a row | difference of two squares in a row |

Questions 4 to 9 have a drawing in both forms, six in each. They are drawn in code and have no people in them.

"Parallel" means the same topics, marks and demand with different questions. It does **not** mean the two forms are proved to be equally hard. That would need many students to sit both.

## How marks are given

- **Method (M)** and **reason (R)** marks need a person. After handing in, the student or a grown-up presses *Earned* or *Not yet*. The app never guesses these from typed words.
- **Answer (A)** marks are given by the app from written rules.
- The two totals are always shown apart: "checked by the app" out of 18, and "marked by hand" out of 22, with who marked it. They are never joined into one score.

Rules in `ExamMath.judge`:

- A fraction, a mixed number or an exact decimal with the same value is right. Arabic or Western digits, `٫` or `.`, and different minus signs are all read.
- When a question says how to round, only the rounded value is right. A longer decimal of the same value is told "not rounded as asked".
- When the exact answer is a fraction that does not end as a decimal, a rounded decimal is told "not exact".
- Expressions are compared as algebra, so the order of terms and brackets is free. "Simplify" needs no brackets and no like terms left. "Factorise fully" needs every common factor out.
- Two answers may be given in either order. Both are needed.
- An answer the app cannot read is called unread, not wrong, and the student is told before handing in.
- A mark is kept after an earlier slip in three places: the small crate (A6), angle BAC (B5b) and the amount in the tanks (B6).
- A student may ask for a second look. The app's mark stays as it was and the request is counted beside it.

Every part also carries a worked solution, a common slip, how to put it right and a link to a lesson in the app.

## Sitting a paper

- Answers, working and flags save as the student types. Solutions and marks are not on the page before handing in.
- The clock counts only while the page is open. Breaks and extra minutes are written on the result.
- The result says timed or untimed, interrupted or not, and whether this form was seen or printed before.
- Printing the mark scheme, or marking as a grown-up, asks for a grown-up first.
- This is not a sealed exam. The solutions are inside the app's files, and the app cannot see how the paper was sat at home.
- Nothing here changes the student's lesson record, keys or plan.

Saved as `d.mexam = { runs, peek }` in each child's data. The latest 40 runs are kept. `ExamMath.merge(a, b)` joins two devices.

## Where the judgement comes from

- Topics and demand labels: our own reading of what is commonly taught at 14 to 16, and the lessons already in this app. No syllabus was copied and no past paper was used.
- Mark splits: one mark for a step a student could show, one for the answer.
- Length: about a mark a minute, plus five minutes. **This has not been timed with students.**
- The author solved both papers by hand and compared the Arabic with the English. The same author wrote the questions, so this is not a second opinion.

## Not reviewed yet

1. A mathematics teacher or examiner: questions, mark splits, difficulty, wording.
2. An Arabic mathematics teacher: terms, and the choice to keep formulas and points left to right with Latin letters.
3. Students: the 45 minutes, and whether A and B feel equally hard.
4. A screen reader with a real user, and a real phone keyboard. Paper has only been checked as an on-screen A4 page, not on a printer.

## Check

    node tools/exam-math-check.js          everything, about 20 seconds
    node tools/exam-math-check.js --data   questions and marking only, about a second

It solves every numerical answer again in its own way, checks that both forms match the blueprint, that both languages carry the same numbers, that lessons exist, that equal answers pass and near misses fail, that work survives a restart, and that no solution shows before handing in. It ends with an error if anything fails.

## Adding a form

1. In `exam-math-data.js`, copy the shape of form B to a new `C` and add it to `E.forms`. Keep the ten questions, their topics, marks and demand.
2. Write new contexts and new structures. Changing the numbers in A or B is not a new form.
3. Give each part: the question in both languages, its answer fields, marks by step, a worked solution, a slip with its repair, and a lesson id that exists. State any rounding in the question.
4. In Arabic, write a ratio in words ("نسبة الأحمر إلى الأصفر هي 3 إلى 5"). `3 : 5` can be read from either end.
5. Add your own way of solving each answer to `tools/exam-math-check.js`. Do not copy the answer from the data.
6. Add the form to the lists in the page (`v-exam-math.js`) and in the check, then run the check.
7. Look at it at 320 and 390 wide, in both languages, and at the printed pages.
8. If you change a question that students may already have sat, raise `ExamMath.VER`.
