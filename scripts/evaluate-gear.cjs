// From damage-calculator: node scripts/evaluate-gear.cjs <PNG directory mirroring web/> train|test
// Uses pngjs, tesseract.js and @tesseract.js-data/{eng,jpn,chi_tra} locally.
// Evaluate the UI's supplement function with Node PNG input in place of a canvas.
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
assert(["train", "test"].includes(process.argv[3]));
const m = require(root + "../gear-samples/web/manifest.json").filter((e) =>
  require(root + "../gear-samples/web-split.json")[process.argv[3]].includes(
    e.file,
  ),
);
(async () => {
  const rows = [];
  for (const e of m) {
    if (e.file === "zh-TW/baha-12.jpg") e.transcription.shift();
    const im = PNG.sync.read(
      fs.readFileSync(process.argv[2] + "/" + e.file.replace(/\.\w+$/, ".png")),
    );
    const r = await scanPanels(im);
    const row = {
      file: e.file,
      lang: e.lang,
      screen: e.screen,
      expected: e.transcription.length,
      found: r?.cards.length || 0,
      detected: r?.lang,
      captions: 0,
      ok: 0,
      wrong: 0,
      pending: 0,
      uncertain: 0,
      errors: [],
    };
    e.transcription.forEach((g, i) =>
      g.skills.forEach((x, j) => {
        if (x.uncertain || x.truncated) {
          row.uncertain++;
          return;
        }
        const id =
          r?.cards.length === e.transcription.length
            ? r.cards[i]?.skills[j]?.id
            : null;
        if (id && r.cards[i].skills[j].source === 'caption') row.captions++;
        if (!id) row.pending++;
        else if (
          names.skills[id][e.lang].normalize("NFKC").replace(/\s/g, "") ===
          x.text.normalize("NFKC").replace(/\s/g, "")
        )
          row.ok++;
        else {
          row.wrong++;
          row.errors.push([x.text, names.skills[id][e.lang]]);
        }
      }),
    );
    console.error(
      e.file,
      row.expected,
      row.found,
      row.detected,
      row.ok,
      row.wrong,
      row.pending,
    );
    rows.push(row);
  }
  await worker?.terminate();
  console.log(JSON.stringify(rows, null, 2));
})();
