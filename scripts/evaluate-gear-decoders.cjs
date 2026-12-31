// From damage-calculator:
//   node scripts/evaluate-gear-decoders.cjs english|chinese <PNG directory> [<PNG directory> ...]
// Uses pngjs and onnxruntime-web locally (NODE_PATH).
// Each directory holds the folder's screenshots converted to PNG by a different
// image decoder, e.g. `magick a.jpg png32:a.png` and `sips -s format png a.jpg`.
// Browsers decode JPEG differently too, so every field must read the same in
// each directory. Scans with the UI's own flow, compares each field with
// ../gear-samples/<folder>/scan.json and exits 1 if any field is filled wrongly.
const root = process.cwd() + "/",
  s = require(root + "src/gear/gear-scan.js"),
  d = require(root + "data/skill-gear-names.json"),
  b = require(root + "data/gear-patterns.json"),
  fs = require("fs"),
  { PNG } = require("pngjs"),
  assert = require("node:assert/strict");
const GearOCR = require(root + "src/gear/gear-ocr"),
  GearRec = require(root + "src/gear/gear-rec"),
  GearDraw = require(root + "src/gear/gear-draw"),
  read = require("./gear-reader.cjs"),
  GearScan = s,
  bank = b,
  names = d;
const {supplement,scanPanels}=require('../src/gear/gear-pipeline')({
  GearScan,GearOCR,GearRec,GearDraw,names,bank,read,getMode:()=>"auto"
});
const [folder, ...dirs] = process.argv.slice(2);
assert(["chinese", "english"].includes(folder) && dirs.length);
const rows = require(root + "../gear-samples/" + folder + "/scan.json").rows;
(async () => {
  let failed = false;
  const seen = new Map();
  for (const dir of dirs) {
    const count = {};
    const add = (file, card, field, want, got) => {
      const key = [file, card, field].join(" ");
      const result = got === want ? "ok" : got ? "wrong" : "pending";
      ((count[field.split(" ")[0]] ??= { ok: 0, wrong: 0, pending: 0 })[result]++);
      if (result === "wrong") {
        failed = true;
        console.log("WRONG", dir, key, "expected", want, "got", got);
      }
      seen.set(key, [...(seen.get(key) || []), got]);
    };
    for (const r of rows) {
      const image = PNG.sync.read(
        fs.readFileSync(dir + "/" + r.file.replace(/\.\w+$/, ".png")),
      );
      const cards = (await scanPanels(image))?.cards || [];
      assert.equal(cards.length, r.cards.length, r.file);
      r.cards.forEach((want, i) => {
        const got = cards[i];
        add(r.file, i, "slot", want.slot, got.slot);
        want.tags.forEach((t, j) => t && add(r.file, i, "tag " + j, t, got.tags[j]));
        want.stats.forEach((t, j) => {
          if (!t) return;
          add(r.file, i, "type " + j, t.type, got.stats[j]?.type);
          add(r.file, i, "value " + j, String(t.value), String(got.stats[j]?.value || ""));
        });
        // A skill the record leaves pending has no answer to compare with.
        want.skills.forEach((t, j) => t?.id && add(r.file, i, "skill " + j, t.id, got.skills[j]?.id));
      });
    }
    console.log(dir, JSON.stringify(count));
  }
  const differ = [...seen].filter(([, got]) => new Set(got).size > 1);
  console.log(differ.length, "of", seen.size, "fields differ between directories");
  for (const [key, got] of differ) console.log(" ", key, JSON.stringify(got));
  process.exitCode = failed ? 1 : 0;
})();
