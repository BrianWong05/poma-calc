// From damage-calculator: node scripts/evaluate-gear-browser.cjs english|chinese [results.json]
// Needs Node 22+ and Chrome (set CHROME to its binary if it is not in the
// default macOS location). No packages.
// Builds the offline scanner, opens it in headless Chrome and gives the
// folder's screenshots to the page's own file input, so the browser decodes
// and reads them exactly as it does for a user. Compares each field with
// ../gear-samples/<folder>/scan.json and exits 1 if any field is filled wrongly.
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  { spawn, execFileSync } = require("node:child_process");
const [folder, output] = process.argv.slice(2);
assert(["chinese", "english"].includes(folder));
const samples = path.resolve("../gear-samples", folder);
const rows = require(path.join(samples, "scan.json")).rows;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "gear-browser-"));
const page = path.join(temp, "gear-scan-offline.html");
fs.writeFileSync(
  page,
  execFileSync(process.execPath, ["scripts/build-gear-scan.cjs"], {
    maxBuffer: 64e6,
  }),
);
const chrome = spawn(
  process.env.CHROME ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--remote-debugging-port=0",
    "--user-data-dir=" + path.join(temp, "profile"),
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async () => {
  const address = await new Promise((resolve, reject) => {
    let log = "";
    chrome.stderr.on("data", (chunk) => {
      log += chunk;
      const found = log.match(/DevTools listening on (ws:\S+)/);
      if (found) resolve(found[1]);
    });
    chrome.on("exit", () => reject(Error("Chrome did not start\n" + log)));
  });
  const socket = new WebSocket(address);
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map();
  let serial = 0,
    sessionId;
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Runtime.exceptionThrown")
      console.error("page error", message.params.exceptionDetails.text);
    if (!waiting.has(message.id)) return;
    const [resolve, reject] = waiting.get(message.id);
    waiting.delete(message.id);
    message.error ? reject(Error(message.error.message)) : resolve(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      waiting.set(++serial, [resolve, reject]);
      socket.send(JSON.stringify({ id: serial, method, params, sessionId }));
    });
  // Top-level const and let of the page's scripts are visible here.
  const run = async (expression) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
    });
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description);
    return result.value;
  };
  const { targetId } = await send("Target.createTarget", {
    url: "file://" + page,
  });
  ({ sessionId } = await send("Target.attachToTarget", {
    targetId,
    flatten: true,
  }));
  await send("Runtime.enable");
  for (let i = 0; !(await run("document.readyState==='complete'&&!document.getElementById('choose').disabled").catch(() => false)); i++) {
    assert(i < 300, "scanner did not load");
    await sleep(200);
  }
  const { root } = await send("DOM.getDocument");
  const { nodeId } = await send("DOM.querySelector", {
    nodeId: root.nodeId,
    selector: "#files",
  });
  await send("DOM.setFileInputFiles", {
    nodeId,
    files: rows.map((r) => path.join(samples, r.file)),
  });
  const started = Date.now();
  for (;;) {
    await sleep(1000);
    const [busy, done] = await run("[busy,document.querySelectorAll('#results>article').length]");
    process.stderr.write("\r" + done + " / " + rows.length + " screenshots");
    if (!busy && done >= rows.length) break;
    assert(Date.now() - started < 20 * 60e3, "scan timed out");
  }
  process.stderr.write(" in " + Math.round((Date.now() - started) / 1000) + " s\n");
  const results = JSON.parse(
    await run(`JSON.stringify(entries.map(({file,lang,cards})=>({file,lang,cards:cards.map(c=>({
      slot:c.slot,tags:c.tags,stats:c.stats,skills:c.skills.map(s=>s&&{id:s.id,source:s.source,ocr:s.ocr})}))})))`),
  );
  if (output) fs.writeFileSync(output, JSON.stringify(results));
  const count = {};
  let failed = false;
  const add = (file, card, field, want, got) => {
    const result = got === want ? "ok" : got ? "wrong" : "pending";
    ((count[field.split(" ")[0]] ??= { ok: 0, wrong: 0, pending: 0 })[result]++);
    if (result === "wrong") {
      failed = true;
      console.log("WRONG", file, card, field, "expected", want, "got", got);
    }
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
  console.log(await run("navigator.userAgent"));
  console.log(JSON.stringify(count));
  process.exitCode = failed ? 1 : 0;
})()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    chrome.kill();
    // Chrome can still be writing its profile for a moment after the signal,
    // and a helper process can keep the pipe open, so leave explicitly.
    setTimeout(() => {
      fs.rmSync(temp, { recursive: true, force: true });
      process.exit();
    }, 500);
  });
