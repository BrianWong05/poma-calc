// Run from damage-calculator with pngjs and a PNG mirror of the web collection.
const fs = require("node:fs"),
  path = require("node:path"),
  { PNG } = require("pngjs");
const scan = require("../src/gear/gear-scan"),
  ocr = require("../src/gear/gear-ocr");
const names = require("../data/skill-gear-names.json");
const split = require("../../gear-samples/web-split.json");
const samples = require("../../gear-samples/web/manifest.json");
const normalize = (t) => t.normalize("NFKC").replace(/\s/g, "");
// --check-scale evaluates the frozen library without rewriting it.
const checkScale = process.argv.includes("--check-scale");
const results = [0.65, 0.8, 1.25].map((scale) => ({
  scale,
  correct: 0,
  wrong: 0,
  pending: 0,
}));
const missing = { tested: 0, wrong: 0 };
function check(image, box, lang, id) {
  const hash = ocr.caption(image, box);
  const others = { ...bank.captions[lang] };
  delete others[id];
  missing.tested++;
  const candidate = ocr.lookupCaption(hash, others);
  if (candidate) missing.wrong++;

  for (const row of results) {
    const width = Math.round(image.width * row.scale),
      height = Math.round(image.height * row.scale);
    const region = { violet: box.violet };
    for (const k of ["x", "y", "w", "h"])
      region[k] = Math.round(box[k] * row.scale);
    const data = new Uint8ClampedArray(region.w * region.h * 4);
    for (let y = 0; y < region.h; y++)
      for (let x = 0; x < region.w; x++) {
        const src =
          4 *
          (Math.floor(((region.y + y) * image.height) / height) * image.width +
            Math.floor(((region.x + x) * image.width) / width));
        const dest = 4 * (y * region.w + x);
        for (let c = 0; c < 4; c++) data[dest + c] = image.data[src + c];
      }
    const hash = ocr.caption(
      { data, width: region.w, height: region.h },
      { ...region, x: 0, y: 0 },
    );
    const hit = ocr.lookupCaption(hash, bank.captions[lang]);
    row[!hit ? "pending" : hit.id === id ? "correct" : "wrong"]++;
  }
}
const captions = {},
  seen = new Map();
// The previously verified English team is separate from the web holdout.
// Only use exact matches to existing labeled field templates.
const bank = require("../data/gear-patterns.json");
const english = PNG.sync.read(
  fs.readFileSync(
    path.join(__dirname, "../../gear-samples/reference/english-team.png"),
  ),
);
const reference = scan.read(english, bank, names, "en");
for (const card of reference.cards)
  card.skills.forEach((skill, i) => {
    if (
      !skill?.id ||
      !bank.languages.en.skills[skill.id].includes(
        card.keys.skills[i]?.split(":")[2],
      )
    )
      return;
    const hash = ocr.caption(english, ocr.rowBox(english, card.top, i));
    if (hash) ((captions.en ??= {})[skill.id] ??= []).push(hash);
  });
for (const e of samples) {
  if (!split.train.includes(e.file)) continue;
  if (split.test.includes(e.file)) throw Error("Split overlap: " + e.file);
  const im = PNG.sync.read(
    fs.readFileSync(
      path.join(process.argv[2], e.file.replace(/\.\w+$/, ".png")),
    ),
  );
  const expected = e.transcription.filter((g) => g.skills.length);
  const groups = [];
  for (const p of scan.panels(im)) {
    if (p.clipped) continue;
    const lines = ocr.lines(p),
      scale = p.width / 923;
    if (expected.length > 1) {
      for (const top of scan.locate(p))
        groups.push([
          p,
          [0, 1, 2].map(
            (i) =>
              lines.find(
                (b) =>
                  Math.abs(b.y + b.h / 2 - top - (84 + i * 48) * scale) <
                  20 * scale,
              ) || ocr.rowBox(p, top, i),
          ),
        ]);
    } else if (lines.length <= 3) groups.push([p, lines]);
  }
  if (groups.length !== expected.length) continue;
  groups.forEach(([p, boxes], i) =>
    expected[i].skills.forEach((sk, j) => {
      if (sk.truncated || sk.uncertain || !boxes[j]) return;
      const id = Object.keys(names.skills).find(
        (k) => normalize(names.skills[k][e.lang]) === normalize(sk.text),
      );
      const hash = ocr.caption(p, boxes[j]);
      if (
        !hash ||
        !id ||
        (hash[0] !== "v" && names.skills[id].isBest !== (hash[0] === "o"))
      )
        return;
      if (checkScale) check(p, boxes[j], e.lang, id);
      if (seen.has(hash) && seen.get(hash) !== id)
        throw Error("Conflicting labels: " + e.file);
      seen.set(hash, id);
      const list = ((captions[e.lang] ??= {})[id] ??= []);
      if (!list.includes(hash)) list.push(hash);
    }),
  );
}
for (const [lang, ref] of Object.entries(captions))
  console.error(
    lang,
    Object.keys(ref).length,
    Object.values(ref).flat().length,
  );
if (checkScale) {
  console.log(JSON.stringify({ results, missing }));
  process.exit(0);
}
bank.captions = captions;
fs.writeFileSync(
  path.join(__dirname, "../data/gear-patterns.json"),
  JSON.stringify(bank) + "\n",
);
