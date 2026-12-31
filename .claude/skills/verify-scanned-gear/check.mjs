#!/usr/bin/env node
// Does every batch of scanned gear end up in the saved gear exactly once? SKILL.md says how to read the answer.
//   node .claude/skills/verify-scanned-gear/check.mjs
// Exit code 0: the answer is the one in SKILL.md. 1: the check could not run. 2: the model does not describe
// the code, or question 3 has no answer. 3: a rule gives another answer.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { change, compareGear, compareSend } from './pages.mjs';

const SCENARIOS = ['one-tab', 'two-tabs', 'two-tabs-firefox', 'three-tabs', 'restart'];   // the .cfg files

// The rules that the code breaks today, and the finding in SKILL.md that describes it, as in
// { 'two-tabs NeverTwice': 'finding 1' }. All others must hold.
const FINDINGS = {};

// The files in the root folder and in data/ that may use the two storage keys. calc-optimizer-panel.js only reads the saved gear.
const USERS = ['calc-optimizer-panel.js', 'gear-scan-ui.js', 'gear.html'];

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

const here = import.meta.dirname, repo = join(here, '../../..');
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
  await getTLC();
  const oneTab = read('one-tab.cfg');

  console.log('1. Does the model describe the code?');
  const users = ['', 'data/'].flatMap(dir => readdirSync(join(repo, dir)).map(file => dir + file)).filter(file => /\.(html|js)$/.test(file) && /gym5-gear(-scan)?-v1/.test(readFileSync(join(repo, file), 'utf8')));
  if (users.sort().join() !== USERS.sort().join()) {
    console.log(`   No. gym5-gear-v1 and gym5-gear-scan-v1 are now used in ${users.join(', ')}. The model knows ${USERS.join(', ')}.`);
    return 2;
  }
  const situations = situationsIn(runTLC('the situations', 'Situations', oneTab).out);
  const different = compareSend();
  if (!different.length) different.push(...compareGear(situations));   // uses the batches that the button sends
  if (different.length) {
    console.log(`   No. ${simplest(different)}`);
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
      console.log(`\n${rule} breaks in ${name}.cfg, and SKILL.md does not know this yet. Section 4 there says how to read it.`);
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
  for (const { name, rule, finding } of gone) {
    const left = answers.some(r => r.breaks && r.finding === finding);
    console.log(`${rule} now holds in ${name}.cfg, where ${finding} used to break it. Take '${name} ${rule}' out of FINDINGS in check.mjs. ${left ? `But ${finding} still breaks another scenario.` : `Take ${finding} out of SKILL.md, too.`}\n`);
  }
  if (gone.length) return 3;
  if (proven.includes(false)) { console.log('Question 3 has no answer for every rule. Repair BROKEN in check.mjs, see section 5 of SKILL.md.'); return 2; }
  const open = [...new Set(Object.values(FINDINGS))];
  console.log(open.length ? `Nothing new. Still open, see SKILL.md: ${open.join(', ')}.` : 'Every rule holds.');
  return 0;
}

main().then(code => { process.exitCode = code; }, error => { console.error('\n' + messageOf(error)); process.exitCode = 1; });
