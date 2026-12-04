# Physics U3 WS4: Interpreting Graphs of Accelerated Motion (online practice)

Online practice for Unit 3 (Uniformly Accelerated Particle Model), Worksheet 4, for high school physics students. 36 questions across four objects (A to D): read position-time and velocity-time graphs, match motion maps, and sketch graphs. Adapted from Modeling Instruction (AMTA 2013), U3 worksheet 4 v3.1.

- **Students:** https://buchanangcsc.github.io/physics-u3-ws4-practice/student/
- **Teacher answer key:** https://buchanangcsc.github.io/physics-u3-ws4-practice/teacher/

## How results reach the teacher

Students enter a first name, last initial and class period, and answer the questions with unlimited tries (a correct answer on try 1–2 earns full credit, 3–4 half credit, later no points), then open **Results & submit** and copy the results code into the Google Classroom assignment. Progress is saved in that browser only (localStorage). On a shared computer, "Not you?" clears it.

## Limits

- Grading runs in the browser, so the answers are in the page's JavaScript. Scores are self-reported, not tamper-proof.
- There is no live results table. The teacher collects results codes.

## Files

- `src/ws4_source.html`: the page source (HTML fragment, Version 2, 36 questions). Edit this, not `docs/`.
- `build.mjs`: run `node build.mjs` to rebuild `docs/student/index.html` (the fragment wrapped in a full document) and `docs/teacher/index.html` (answer key generated from the source's `ATOMS` and `keyText()`).
- `docs/`: what GitHub Pages serves.
