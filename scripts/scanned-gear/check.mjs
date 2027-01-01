#!/usr/bin/env node
// Does every batch of scanned gear end up in the saved gear exactly once?
//   node scripts/scanned-gear/check.mjs
// Exit code 0: every rule holds, or breaks only as FINDINGS says. 1: the check could not run. 2: the model does not
// describe the code, or question 3 has no answer. 3: a rule gives another answer.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { change, compareGear, compareSend } from './pages.mjs';

const SCENARIOS = ['one-tab', 'two-tabs', 'two-tabs-firefox', 'three-tabs', 'restart'];   // the .cfg files

// The rules that the code breaks today, and the bug, as in { 'two-tabs NeverTwice': 'both tabs save the batch' }.
// All others must hold. A second bug that breaks the same rule in the same scenario stays unseen.
const FINDINGS = {};

// The files in the root folder and in data/ that may use the two storage keys. calc-optimizer-panel.js only reads the saved gear.
const USERS = ['calc-optimizer-panel.js', 'gear-scan-ui.js', 'gear.html'];

// Question 1 runs these functions of gear.html and its scripts. This many other lines use one that loads or saves, or a storage key: the
// constant, watchSaves with its three lines, the first load, and the send button. One more is a new way in, and may need its own action in
// the model. The callers of edit and typed are not counted: there are many, and compareGear fires every event that no person starts.
const RUN = ['loadGear', 'saveGear', 'save', 'typed', 'takeScan', 'reload', 'edit'], WAYS_IN = 7;

// One wrong line in gear.html, and the same mistake in the model. Each must break its rule in one-tab.cfg,
// or in the scenario that it names: a rule that nobody has seen fail proves nothing.
const BROKEN = [
  { rule: 'NeverTwice', scenario: 'two-tabs', bug: 'the page adds a batch although its id is in the saved gear',
    page: [['.filter(r => !D.taken.includes(obj(r).id))', '']],
    model: [['New(b) == b \\notin stored.taken', 'New(b) == TRUE']] },
  { rule: 'NeverLost', bug: 'batches leave localStorage before the tab has a copy',
    page: [['  sessionStorage.setItem(SCAN_KEY, backup);\n', '']],
    model: [['Put("backup", u.rows), Put("scan", rest)', 'Put("scan", rest)'], ['Fails("backUp", u.rows, u.backup)', 'FALSE']] },
  { rule: 'Arrives', bug: 'the page does not say that a save failed',
    page: [['catch (e) { saveFailed = true; }', 'catch (e) { saveFailed = false; }']],
    model: [['saveFailed |-> TRUE', 'saveFailed |-> FALSE']] },
];

// The model was last confirmed to describe the code at this commit, or at a later one that changed both. Move it in the commit after such a change.
const SYNCED = '1d3f7b31d3c89d3d755e6d1c9def435c67b56ba3', FILES = 'gear.html gear-scan.html gear-scan-ui.js team-editor.js theme.js page-controls.js gear-model.js redraw-later.js';

const here = import.meta.dirname, repo = join(here, '../..');
const read = file => readFileSync(join(here, file), 'utf8');
const work = mkdtempSync(join(tmpdir(), 'scanned-gear-'));
process.on('exit', () => rmSync(work, { recursive: true }));

// ── TLC, the model checker ──
const URL_TLC = 'https://github.com/tlaplus/tlaplus/releases/download/v1.7.4/tla2tools.jar';
const SHA256 = '936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88';
const own = process.env.TLA2TOOLS_JAR, jar = resolve(own || join(homedir(), '.cache/tla2tools-1.7.4.jar'));
const java = process.env.JAVA_HOME ? join(process.env.JAVA_HOME, 'bin/java') : 'java';

async function getTLC() {
  const isTLC = bytes => createHash('sha256').update(bytes).digest('hex') === SHA256;
  if (existsSync(jar)) {
    if (isTLC(readFileSync(jar))) return;
    throw Error(`${jar} is not TLC 1.7.4. ${own ? 'Without TLA2TOOLS_JAR, this check downloads the right one.' : 'Delete it, and this check downloads it again.'}`);
  }
  if (own) throw Error(`TLA2TOOLS_JAR: there is no ${jar}. Without TLA2TOOLS_JAR, this check downloads the right one.`);
  console.log(`Downloading TLC 1.7.4 to ${jar}, only this once`);
  let bytes;
  try {
    const answer = await fetch(URL_TLC);
    if (!answer.ok) throw Error(`HTTP ${answer.status}`);
    bytes = Buffer.from(await answer.arrayBuffer());
  } catch (e) {
    throw Error(`${URL_TLC} cannot be downloaded: ${e.cause?.message || e.cause?.code || e.message}. Try again later, or get it in another way and set TLA2TOOLS_JAR to its path.`);
  }
  if (!isTLC(bytes)) throw Error(`${URL_TLC} no longer gives the file that this check was written for.`);
  mkdirSync(dirname(jar), { recursive: true });
  writeFileSync(`${jar}.${process.pid}`, bytes);
  renameSync(`${jar}.${process.pid}`, jar);   // in one step, so that no other run sees half a file
}

// Runs one model, with one worker, so that the answer is the same every time
function runTLC(name, module, cfg, edits = []) {
  writeFileSync(join(work, 'ScannedGear.tla'), change(read('ScannedGear.tla'), edits, 'ScannedGear.tla'));
  writeFileSync(join(work, 'Situations.tla'), read('Situations.tla'));
  writeFileSync(join(work, 'run.cfg'), cfg);
  const { status, error, stdout, stderr } = spawnSync(java, ['-XX:+UseSerialGC', '-Xmx1g', '-Djava.io.tmpdir=' + work, '-cp', jar, 'tlc2.TLC',
    '-workers', '1', '-fp', '0', '-difftrace', '-metadir', join(work, 'states'), '-config', 'run.cfg', module], { cwd: work, encoding: 'utf8', maxBuffer: 2 ** 28, timeout: 120_000 });
  if (error?.code === 'ENOENT') throw Error(`There is no ${java}, and TLC needs Java 8 or later.`);
  if (error?.code === 'ETIMEDOUT') throw Error(`TLC has not finished ${name} after 2 minutes. If the model has a new list that can grow without end, add it to Short in ScannedGear.tla.`);
  if (error) throw Error(`TLC could not run ${name}: ${error.message}`);
  if (status !== 0 && status !== 12) {   // 12: a rule is broken
    const text = stdout + stderr, start = Math.max(0, text.search(/\*\*\*Parse Error|^(Semantic errors|Error):/m));
    throw Error(`TLC could not run ${name}:\n${text.slice(start).trim().split('\n').slice(0, 20).join('\n')}`);
  }
  return { breaks: status === 12, out: stdout };
}

function waysIn() {
  const scripts = [...readFileSync(join(repo, 'gear.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(file => !file.startsWith('data/'));
  return ['gear.html', 'gear-scan-ui.js', ...scripts].flatMap(file => {
    let inside = '';
    return readFileSync(join(repo, file), 'utf8').split('\n').map((line, i) => {
      inside = line.match(/^(?:async )?function (\w+)/)?.[1] ?? inside;
      const found = !RUN.includes(inside) && /(?<![\w$.'"])(save|reload|saveGear|loadGear|takeScan|GEAR_KEY|SCAN_KEY)(?![\w$'"])|setItem\('gym5/.test(line.replace(/(^|\s)\/\/.*$/, ''));
      if (/^\}|^(async )?function .*\}\s*$/.test(line)) inside = '';
      return found && `${file}:${i + 1}  ${line.trim()}`;
    }).filter(Boolean);
  });
}
const messageOf = error => (error.constructor === Error ? error.message : error.stack);   // the check's own errors say all that is needed
const withRule = (cfg, rule) => cfg.replace(/^INVARIANT .*\n/gm, '') + `INVARIANT ${rule}\n`;

// What Situations.tla prints, one line for each situation: [kind, situation, what the model does]
const situationsIn = out => out.split('\n').filter(line => line.startsWith('"<<')).map(line => JSON.parse(JSON.parse(line)   // TLA+ to JSON
  .replace(/<<|\{/g, '(').replace(/>>|\}/g, ')').replace(/\[/g, '{').replace(/\]/g, '}').replace(/\(/g, '[').replace(/\)/g, ']')
  .replace(/(\w+) \|->/g, '"$1":').replace(/TRUE|FALSE/g, word => word.toLowerCase())));

function simplest(different) {
  const size = d => JSON.stringify(d.at).length, { what, at, model, real } = different.reduce((a, b) => (size(b) < size(a) ? b : a));
  return `Situations in which the pages do something else: ${different.length}. The simplest:\n   task    ${what}\n   before  ${JSON.stringify(at)}\n   model   ${JSON.stringify(model)}\n   page    ${JSON.stringify(real)}`;
}

// ── The answer ──
async function main() {
  const left = readdirSync(here).filter(file => file.endsWith('.cfg') && !SCENARIOS.includes(file.slice(0, -4)));
  if (left.length) throw Error(`SCENARIOS in check.mjs leaves out ${left.join(', ')}.`);
  await getTLC();
  const oneTab = read('one-tab.cfg');

  console.log('1. Does the model describe the code?');
  const users = ['', 'data/'].flatMap(dir => readdirSync(join(repo, dir)).map(file => dir + file)).filter(file => /\.(html|js)$/.test(file) && /gym5-gear(-scan)?-v1/.test(readFileSync(join(repo, file), 'utf8')));
  if (users.sort().join() !== USERS.sort().join()) {
    console.log(`   No. gym5-gear-v1 and gym5-gear-scan-v1 are now used in ${users.join(', ')}. The model knows ${USERS.join(', ')}.`);
    return 2;
  }
  const ways = waysIn();
  if (ways.length !== WAYS_IN) {
    console.log(`   No. Other lines that save or load the gear: ${ways.length}. The model knows ${WAYS_IN}. Does Send, Load, Edit or HearSave describe the new one? Then change WAYS_IN in check.mjs.\n   ${ways.join('\n   ')}`);
    return 2;
  }
  const situations = situationsIn(runTLC('the situations', 'Situations', oneTab).out);
  const different = compareSend();
  if (!different.length) different.push(...compareGear(situations));   // uses the batches that the button sends
  if (different.length) {
    console.log(`   No. ${simplest(different)}
   Did you mean to change this? If not, the page has a bug now: fix it. If you did, write what the page does now into ScannedGear.tla, from the
   code and not from this output, and the rules judge it. What the send button does and the words of the warning are also in pages.mjs.
   Everything that changed since the model was last confirmed:
   git diff ${SYNCED} -- ${FILES}`);
    return 2;
  }
  console.log(`   Yes. gear.html does what ScannedGear.tla says in all ${situations.length} situations. The send button of gear-scan.html does what pages.mjs says.`);

  console.log('\n2. Do the rules hold?');
  const answers = [];
  for (const name of SCENARIOS) {
    const cfg = read(name + '.cfg');
    if (/^INVARIANT(?! \w+$)/m.test(cfg)) throw Error(`${name}.cfg needs a line of its own for each rule, as in "INVARIANT NeverLost".`);
    const rules = cfg.match(/(?<=^INVARIANT )\w+/gm).map(rule => ({ name, rule, finding: FINDINGS[`${name} ${rule}`], ...runTLC(`${rule} in ${name}.cfg`, 'ScannedGear', withRule(cfg, rule)) }));
    console.log(`   ${name.padEnd(18)} ${rules.map(r => `${r.rule} ${r.breaks ? `BREAKS (${r.finding || 'NEW'})` : 'holds'}`).join(', ')}`);
    const news = rules.filter(r => r.breaks && !r.finding);
    for (const { rule, out } of news) {
      console.log(`\n${rule} breaks in ${name}.cfg, and that is new. What each task does was compared above, so ask only: can these steps happen in this order?
If they can, it is a bug in the pages: report the steps and the harm, and do not change a rule or the model to make it pass. If not, correct the model.
Which writes the browser refused: find the list that a step put into todo in Save, and read the conditions in front of it. To replay the steps on the
real pages with only these writes refused, see limit and "scan recovery after consecutive failures" in scripts/test-saving.cjs.`);
      console.log(`The shortest way there, with what changes in each step:\n${out.slice(out.indexOf('State 1:'), out.search(/\n\d+ states generated/))}`);
    }
    if (news.length) return 3;   // with such a bug, the scenarios with more tabs can take very long
    answers.push(...rules);
  }
  const unknown = Object.keys(FINDINGS).filter(key => !answers.some(r => key === `${r.name} ${r.rule}`));
  if (unknown.length) throw Error(`FINDINGS in check.mjs names ${unknown.join(', ')}, and no .cfg file has that rule.`);

  console.log('\n3. Can the rules fail? Each must break when gear.html has this bug:');
  const proven = BROKEN.map(({ rule, scenario = 'one-tab', bug, page, model }) => {
    let problem = '';
    try {
      const { breaks, out } = runTLC(`the bug for ${rule}`, 'Situations', withRule(read(scenario + '.cfg'), rule), model);
      const different = compareGear(situationsIn(out), page);
      if (!breaks) problem = 'The rule holds in spite of the bug.';
      else if (different.length) problem = `The bug in the model is not the one in gear.html. ${simplest(different)}`;
    } catch (e) { problem = messageOf(e); }
    console.log(`   ${rule.padEnd(10)} ${problem ? 'CANNOT TELL' : 'breaks'}: ${bug}${problem && `\n   ${problem}`}`);
    return !problem;
  });

  console.log();
  const gone = answers.filter(r => r.finding && !r.breaks);
  for (const { name, rule, finding } of gone) console.log(`${rule} now holds in ${name}.cfg, where ${finding} used to break it. Take '${name} ${rule}' out of FINDINGS in check.mjs.\n`);
  if (gone.length) return 3;
  if (proven.includes(false)) { console.log('Question 3 has no answer for every rule. Write a bug for the new code that breaks the same rule into BROKEN in check.mjs.'); return 2; }
  const open = [...new Set(Object.values(FINDINGS))];
  console.log(open.length ? `Nothing new. Still open: ${open.join(', ')}.` : 'Every rule holds.');
  return 0;
}

main().then(code => { process.exitCode = code; }, error => { console.error('\n' + messageOf(error)); process.exitCode = 1; });
