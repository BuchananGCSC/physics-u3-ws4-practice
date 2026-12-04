# Physics U3 WS4: Interpreting Graphs of Accelerated Motion (online practice)

Online practice for Unit 3 (Uniformly Accelerated Particle Model), Worksheet 4, for high school physics students. 36 questions across four objects (A to D): read position-time and velocity-time graphs, match motion maps, and sketch graphs. Adapted from Modeling Instruction (AMTA 2013), U3 worksheet 4 v3.1.

- **Students:** https://buchanangcsc.github.io/physics-u3-ws4-practice/student/
- **Teacher answer key:** https://buchanangcsc.github.io/physics-u3-ws4-practice/teacher/

## How students turn in their work

Students enter a first name, last initial and class period, and answer the questions with unlimited tries (a correct answer on try 1–2 earns full credit, 3–4 half credit, later no points), then open **Results & submit** and press Submit, which sends the score to the teacher's Google Sheet (see below). The results code is a backup. Progress is saved in that browser only (localStorage). On a shared computer, "Not you?" clears it.

## Limits

- Grading runs in the browser, so the answers are in the page's JavaScript. Scores are self-reported, not tamper-proof.
- Names are typed by students, so the Sheet trusts whatever name and period they enter.

## Files

- `src/ws4_source.html`: the page source (HTML fragment, Version 2, 36 questions). Edit this, not `docs/`.
- `build.mjs`: run `node build.mjs` to rebuild `docs/student/index.html` (the fragment wrapped in a full document) and `docs/teacher/index.html` (answer key generated from the source's `ATOMS` and `keyText()`).
- `docs/`: what GitHub Pages serves.

## Score reporting (Google Sheet)

When a student presses **Submit my score**, the page posts the score to a Google Apps Script web app (`apps-script/Code.js`, deployed from the teacher's Google account). It writes to the Sheet "WS4 Graph Practice Results" in the teacher's Drive:

- **Results:** one row per period + student name, with the latest score.
- **Log:** every submission, including per-question points, tries and last answer.

The web app accepts submissions from anyone with its URL, and names are typed by students, so both names and scores are self-reported. If sending fails, the page tells the student to paste the results code instead.

To change the script: edit `apps-script/Code.js`, then from `apps-script/` run `clasp push` and `clasp update-deployment <deployment id>` so the URL in `src/ws4_source.html` (`REPORT_URL`) stays the same.
