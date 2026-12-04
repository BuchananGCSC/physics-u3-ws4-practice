// Builds docs/student/index.html and docs/teacher/index.html from src/ws4_source.html.
// Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const src = readFileSync(new URL("./src/ws4_source.html", import.meta.url), "utf8");

/* ---------- student page: wrap the fragment unchanged ---------- */
const head =
  '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
  "<style>:root{color-scheme:light}body{margin:0;font-size:14px;font-family:system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>" +
  "</head><body>\n";
mkdirSync(new URL("./docs/student/", import.meta.url), { recursive: true });
writeFileSync(new URL("./docs/student/index.html", import.meta.url), head + src + "\n</body></html>\n");

/* ---------- teacher page: answer key from ATOMS + keyText() ---------- */
const script = src.match(/<script>([\s\S]*?)<\/script>/)[1];
// Run only the definitions (everything before the shell section), with a tiny DOM stub
// so the motion-map SVG builders do not fail.
const defs = script.split("/* ---------------- shell")[0];
const fakeEl = () => {
  const e = { nodeType: 1, setAttribute() {}, append() {}, addEventListener() {}, cloneNode: () => fakeEl(), style: {} };
  return e;
};
const sandbox = {
  document: { createElement: fakeEl, createElementNS: fakeEl, createTextNode: () => ({ nodeType: 3 }), querySelector: () => null },
  localStorage: { getItem: () => null, setItem() {} },
  window: {},
};
vm.createContext(sandbox);
const rows = vm.runInContext(
  defs +
    `;ATOMS.map(a=>({item:OBJ[a.obj]+" "+a.lab+(a.type==="mcq"&&/How do you know|Explain|Why/.test(a.q)?" (why)":""),q:a.q,key:keyText(a)}))`,
  sandbox
);
const note = (script.match(/text:"(Object A: the curve is straight[^"]*)"/) || [])[1];
if (!note) throw new Error("Answer key note not found in source");
if (rows.length !== 36) throw new Error(`Expected 36 questions, found ${rows.length}`);

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const teacher = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Teacher key: Accelerated Motion Graph Practice</title>
<style>
:root{--paper:#f4f6fb;--card:#fff;--ink:#14224a;--ink2:#4a5878;--line:#d3dbea;color-scheme:light}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.5 Verdana,system-ui,sans-serif;padding:0 16px 48px}
.wrap{max-width:1000px;margin:0 auto}
h1{font-size:1.4rem;margin:24px 0 4px}
.sub{color:var(--ink2);margin:0 0 16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin-bottom:14px}
table{width:100%;border-collapse:collapse;font-size:.92rem;font-variant-numeric:tabular-nums}
th,td{border-bottom:1px solid var(--line);padding:7px 8px;text-align:left;vertical-align:top}
th{font-size:.78rem;text-transform:uppercase;letter-spacing:.05em;color:var(--ink2)}
td.n{color:var(--ink2);width:2.5em}
td.i{white-space:nowrap}
td.q{color:var(--ink2);font-size:.85rem}
.small{font-size:.88rem;color:var(--ink2)}
.scroll{overflow-x:auto}
@media print{body{background:#fff}.card{border:0;padding:0}}
</style>
</head>
<body>
<div class="wrap">
<h1>Answer key: Interpreting Graphs of Accelerated Motion</h1>
<p class="sub">Uniformly Accelerated Particle Model · Worksheet 4 · online practice · ${rows.length} questions · <a href="../student/">student page</a></p>
<div class="card">
<p class="small">Students get unlimited tries. A correct answer on try 1 or 2 earns full credit, on try 3 or 4 half credit, and after that no points. Number answers accept the tolerance shown in parentheses (tolerance of 0.1 or less is not shown). This page holds no student data. Submitted scores go to the Google Sheet \"WS4 Graph Practice Results\" in the teacher's Drive.</p>
<div class="scroll"><table>
<thead><tr><th>#</th><th>Item</th><th>Question</th><th>Answer</th></tr></thead>
<tbody>
${rows.map((r, i) => `<tr><td class="n">${i + 1}</td><td class="i">${esc(r.item)}</td><td class="q">${esc(r.q)}</td><td>${esc(r.key)}</td></tr>`).join("\n")}
</tbody>
</table></div>
<p class="small">${esc(note)}</p>
</div>
<p class="small">Adapted from Modeling Instruction (AMTA 2013), U3 Uniform acceleration, worksheet 4 v3.1.</p>
</div>
</body>
</html>
`;
mkdirSync(new URL("./docs/teacher/", import.meta.url), { recursive: true });
writeFileSync(new URL("./docs/teacher/index.html", import.meta.url), teacher);
console.log(`Built student page and teacher key (${rows.length} rows).`);
