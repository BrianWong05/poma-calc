// From damage-calculator:
//   node scripts/evaluate-gear-engines.cjs firefox|webkit english|chinese [results.json]
// Needs playwright on NODE_PATH and its browsers
// (`npx playwright install firefox webkit`).
// The check of evaluate-gear-browser.cjs in Playwright's headless Firefox and
// WebKit builds. WebKit decodes images with the system frameworks, as Safari
// does, and reads some JPEG pixels differently from Chrome. Builds the offline
// scanner, gives the folder's screenshots to the page's own file input,
// compares each field with ../gear-samples/<folder>/scan.json and exits 1 if
// any field is filled wrongly.
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process"),
  playwright = require("playwright");
const [engine, folder, output] = process.argv.slice(2);
assert(["firefox", "webkit"].includes(engine));
assert(["chinese", "english"].includes(folder));
const samples = path.resolve("../gear-samples", folder);
const rows = require(path.join(samples, "scan.json")).rows;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "gear-engine-"));
const file = path.join(temp, "gear-scan-offline.html");
fs.writeFileSync(
  file,
  execFileSync(process.execPath, ["scripts/build-gear-scan.cjs"], {
    maxBuffer: 64e6,
  }),
);
(async () => {
  const browser = await playwright[engine].launch();
  try {
    const page = await browser.newPage();
    page.on("pageerror", (error) => console.error("page error", String(error)));
    await page.goto("file://" + file);
    await page.waitForFunction(
      "document.readyState==='complete'&&!document.getElementById('choose').disabled",
      null,
      { timeout: 60e3 },
    );
    await page.setInputFiles(
      "#files",
      rows.map((r) => path.join(samples, r.file)),
    );
    const started = Date.now();
    // Top-level const and let of the page's scripts are visible here.
    await page.waitForFunction(
      "!busy&&document.querySelectorAll('#results>article').length>=" + rows.length,
      null,
      { timeout: 20 * 60e3, polling: 1000 },
    );
    console.error(rows.length + " screenshots in " + Math.round((Date.now() - started) / 1000) + " s");
    const results = JSON.parse(
      await page.evaluate(`JSON.stringify(entries.map(({file,lang,cards})=>({file,lang,cards:cards.map(c=>({
        slot:c.slot,tags:c.tags,stats:c.stats,skills:c.skills.map(s=>s&&{id:s.id,source:s.source})}))})))`),
    );
    if (output) fs.writeFileSync(output, JSON.stringify(results));
    const count = {};
    let failed = false;
    const add = (name, card, field, want, got) => {
      const result = got === want ? "ok" : got ? "wrong" : "pending";
      ((count[field.split(" ")[0]] ??= { ok: 0, wrong: 0, pending: 0 })[result]++);
      if (result === "wrong") failed = true;
      if (result !== "ok") console.log(result.toUpperCase(), name, card, field, "expected", want, "got", got);
    };
    for (const r of rows) {
      const cards = results.find((x) => x.file === r.file)?.cards || [];
      if (cards.length !== r.cards.length) {
        failed = true;
        console.log("WRONG", r.file, "expected", r.cards.length, "gear, got", cards.length);
        continue;
      }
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
    console.log(await page.evaluate("navigator.userAgent"));
    console.log(JSON.stringify(count));
    process.exitCode = failed ? 1 : 0;
  } finally {
    await browser.close();
    fs.rmSync(temp, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
