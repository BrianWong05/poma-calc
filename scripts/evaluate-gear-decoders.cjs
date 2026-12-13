// From damage-calculator:
//   node scripts/evaluate-gear-decoders.cjs english|chinese <PNG directory> [<PNG directory> ...]
// Uses pngjs, tesseract.js and @tesseract.js-data/{eng,jpn,chi_tra} locally.
// Each directory holds the folder's screenshots converted to PNG by a different
// image decoder, e.g. `magick a.jpg png32:a.png` and `sips -s format png a.jpg`.
// Browsers decode JPEG differently too, so every field must read the same in
// each directory. Scans with the UI's own flow, compares each field with
// ../gear-samples/<folder>/scan.json and exits 1 if any field is filled wrongly.
const root = process.cwd() + "/",
  s = require(root + "gear-scan.js"),
  d = require(root + "data/skill-gear-names.json"),
  b = require(root + "data/gear-patterns.json"),
  fs = require("fs"),
  { PNG } = require("pngjs"),
  assert = require("node:assert/strict");
const T = require("tesseract.js"),
  GearOCR = require(root + "gear-ocr"),
  GearScan = s,
  bank = b,
  names = d,
  $ = () => ({ value: "auto" });
let worker, code;
async function recognize(p, l) {
  if (l !== code) {
    await worker?.terminate();
    code = l;
    worker = await T.createWorker(GearOCR.codes[l], 1, {
      langPath:
        require("path").dirname(
          require.resolve(
            "@tesseract.js-data/" + GearOCR.codes[l] + "/package.json",
          ),
        ) + "/4.0.0_best_int",
      cacheMethod: "none",
    });
    await worker.setParameters({ tessedit_pageseg_mode: "7" });
  }
  return (
    await worker.recognize(PNG.sync.write({ ...p, data: Buffer.from(p.data) }))
  ).data.text.trim();
}
const src = fs.readFileSync("gear-scan-ui.js", "utf8");
eval(
  src.slice(
    src.indexOf("async function supplement"),
    src.indexOf("async function scan("),
  ),
);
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
  await worker?.terminate();
  const differ = [...seen].filter(([, got]) => new Set(got).size > 1);
  console.log(differ.length, "of", seen.size, "fields differ between directories");
  for (const [key, got] of differ) console.log(" ", key, JSON.stringify(got));
  process.exitCode = failed ? 1 : 0;
})();
