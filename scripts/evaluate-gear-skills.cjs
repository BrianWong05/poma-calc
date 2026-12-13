// From damage-calculator: node scripts/evaluate-gear-skills.cjs chinese|english [0|1]
// Uses pngjs and onnxruntime-web locally (NODE_PATH).
// Evaluate the UI's supplement function with Node PNG input in place of a canvas.
const root = process.cwd() + "/",
  s = require(root + "gear-scan.js"),
  d = require(root + "data/skill-gear-names.json"),
  b = require(root + "data/gear-patterns.json"),
  fs = require("fs"),
  { PNG } = require("pngjs"),
  assert = require("node:assert/strict");
const GearOCR = require(root + "gear-ocr"),
  GearRec = require(root + "gear-rec"),
  read = require("./gear-reader.cjs"),
  GearScan = s,
  bank = b,
  names = d,
  $ = () => ({ value: process.argv[2] === "english" ? "en" : "zh-TW" });
const src = fs.readFileSync("gear-scan-ui.js", "utf8");
eval(
  src.slice(
    src.indexOf("async function supplement"),
    src.indexOf("async function scan("),
  ),
);
// Isolate OCR from every stored caption, correction and skill template.
bank.captions = {};
for (const ref of Object.values(bank.languages)) {
  ref.skills = {};
  ref.fragments = {};
  delete ref.verified;
}
const path = require("node:path"),
  { execFileSync } = require("node:child_process");
async function run() {
  const folder = process.argv[2];
  assert(["chinese", "english"].includes(folder));
  const dir = path.resolve("../gear-samples", folder);
  for (const r of require(path.join(dir, "scan.json")).rows) {
    if (process.argv[3] && r.i % 2 !== Number(process.argv[3])) continue;
    const im = PNG.sync.read(
      execFileSync("magick", [path.join(dir, r.file), "png32:-"], {
        maxBuffer: 16000000,
      }),
    );
    const panel = s.panels(im)[0];
    const cards = r.cards.map((c) => ({
      top: c.top,
      stats: [],
      tags: [],
      skills: c.skills.map((t) => (t ? { id: "", orange: t.orange } : null)),
    }));
    const result = await supplement(panel, { cards, lang: r.lang });
    for (const [i, c] of r.cards.entries())
      for (const [j, t] of c.skills.entries()) {
        if (!t) continue;
        const got = result.cards[i]?.skills[j];
        console.log(
          JSON.stringify({
            file: r.file,
            i: r.i,
            slot: c.slot,
            j,
            expected: t.id,
            actual: got?.id || "",
            lang: r.lang,
            orange: t.orange,
          }),
        );
      }
  }
}
run();
