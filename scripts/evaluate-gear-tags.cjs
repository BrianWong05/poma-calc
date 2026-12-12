// Run with pngjs and ImageMagick. The optional cache stores only extracted patches.
const fs = require("node:fs"),
  path = require("node:path"),
  { execFileSync } = require("node:child_process");
const scan = require("../gear-scan"),
  bank = require("../data/gear-patterns.json");
const cache = process.argv[2];
function patches(folder) {
  const dir = path.join(__dirname, "../../gear-samples", folder);
  return require(path.join(dir, "scan.json")).rows.flatMap((r) => {
    const im = require("pngjs").PNG.sync.read(
      execFileSync("magick", [path.join(dir, r.file), "png32:-"], {
        maxBuffer: 16000000,
      }),
    );
    const panel = scan.panels(im)[0];
    return r.cards.map((c) => {
      const card = scan.register(panel, c.top, bank);
      return {
        file: r.file,
        config: JSON.stringify([c.slot, c.tags, c.stats]),
        tags: c.tags
          .map((id, i) => (id ? { id, hash: card.tags[i].hash } : null))
          .filter(Boolean),
      };
    });
  });
}
const sets =
  cache && fs.existsSync(cache)
    ? JSON.parse(fs.readFileSync(cache))
    : { "zh-TW": patches("chinese"), en: patches("english") };
if (cache && !fs.existsSync(cache))
  fs.writeFileSync(cache, JSON.stringify(sets));
const report = {
  method:
    "逐張排除相同截圖，以及部位、標籤與能力值相同的裝備。只測試非空標籤的圖樣比對，使用已知位置及語言，不含文字 OCR。",
  limitations:
    "比對門檻使用這批資料調整。wrongWithoutLabel 為額外移除正確標籤後的誤判數。",
  results: {},
};
for (const [lang, rows] of Object.entries(sets)) {
  const hashes = new Set(rows.flatMap((c) => c.tags.map((t) => t.hash)));
  const base = Object.fromEntries(
    Object.entries(bank.languages[lang].tags)
      .map(([id, refs]) => [id, refs.filter((h) => !hashes.has(h))])
      .filter(([, refs]) => refs.length),
  );
  const before = { correct: 0, wrong: 0, pending: 0 };
  const scores = { correct: 0, wrong: 0, pending: 0, wrongWithoutLabel: 0 };
  for (const c of rows) {
    const exclude = new Set(
      rows.filter((t) => t.file === c.file).map((t) => t.config),
    );
    const omitted = new Set(
      rows
        .filter((t) => exclude.has(t.config))
        .flatMap((t) => t.tags.map((e) => e.hash)),
    );
    const tags = structuredClone(base);
    for (const other of rows)
      if (!exclude.has(other.config))
        for (const t of other.tags)
          if (!omitted.has(t.hash)) (tags[t.id] ??= []).push(t.hash);
    for (const { id, hash } of c.tags) {
      const { [id]: ignored, ...missing } = tags;
      if (scan.readTag({ hash, white: 500 }, missing, lang))
        scores.wrongWithoutLabel++;
      const original = scan.readTag({ hash, white: 500 }, tags);
      before[!original ? "pending" : original === id ? "correct" : "wrong"]++;
      const result = scan.readTag({ hash, white: 500 }, tags, lang);
      scores[!result ? "pending" : result === id ? "correct" : "wrong"]++;
      if (result && result !== id) console.error(c.file, id, result);
    }
  }
  report.results[lang] = { before, after: scores };
}
console.log(JSON.stringify(report, null, 2));
