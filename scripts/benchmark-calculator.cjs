// Run with Node. Pass a second checkout as an argument to check its results and timings too.
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

function workloads(root) {
  const load = file => require(path.join(root, file));
  // Older checkouts kept the modules at the repository root.
  const flat = !fs.existsSync(path.join(root, 'src/engine.js'));
  const loadSource = file => load(flat ? path.basename(file) : 'src/' + file);
  const E = loadSource('engine'), M = loadSource('calc/calc-model')(E), O = loadSource('calc/calc-optimizer'), G = loadSource('gear/gear-model')(E, M);
  const pairs = Object.fromEntries(['10330000000', '10250800000', '10012900000'].map(id => [id, load('data/pairs/' + id)]));
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const source = html.match(/const EXAMPLE = [\s\S]*?\n};/)[0];
  const example = structuredClone(vm.runInNewContext(source + '\nEXAMPLE', { PAIRS: pairs }));
  const team = example.team.map(loadSource('team/pair-slot')(pairs).readSlot);
  const ctx = { ...example, team, pairs, gym: load('data/gym5'), tickets: 3 };
  const current = M.run(ctx);
  const warnings = s => s.warn.filter(w => w !== s.lost).length;

  // Drive the panel's generator synchronously to exclude rendering and frame scheduling.
  function search(goal) {
    const pair = pairs[team[1].pairId], scores = O.gridScores?.(pair);
    const work = O.bestGrid(team[1], pair, 70, false, goal);
    let step = work.next();
    const ranks = [];
    while (!step.done) {
      const { grid, trials } = step.value;
      const score = scores?.(grid, trials);
      let entry = score?.found;
      if (!entry) {
        const plan = { ...ctx, ranking: true, reads: score?.reads, team: [team[0], { ...team[1], grid }, team[2]] };
        const result = M.run(plan);
        const m = O.measure(goal, result, opts => M.run({ ...plan, ...opts }), trials);
        const problems = result.steps.reduce((n, s, i) => n + (warnings(current.steps[i]) ? 0 : warnings(s)), 0);
        entry = score ? score.save(m, problems) : { rank: [-problems, ...m.rank] };
      }
      ranks.push(entry.rank);
      step = work.next(entry.rank);
    }
    return { grid: step.value, ranks };
  }

  let seed = 752;
  const random = n => (seed = seed * 16807 % 2147483647) % n;
  const gear = Object.fromEntries(G.SLOTS.map(({ key }) => {
    const stat = () => key === 'pin' ? 5 * random(5) : 40 + 5 * random(9);
    return [key, Array.from({ length: 20 }, (_, id) => ({ id, atk: stat(), spa: stat(), move: random(10), sync: random(10) }))];
  }));
  return {
    chance: () => search('chance'),
    dealt: () => search('dealt'),
    gear: () => {
      const { move, sync } = G.compare({ ...ctx, gear, slot: 1 });
      return { move, sync };
    },
    plan: () => M.run(ctx).total,
  };
}

const expected = {};
for (const root of [...process.argv.slice(2).map(dir => path.resolve(dir)), path.resolve(__dirname, '..')]) {
  console.log(root, process.version);
  for (const [name, run] of Object.entries(workloads(root))) {
    const times = [];
    for (let i = 0; i < 7; i++) {
      const start = performance.now(), result = run(), ms = performance.now() - start;
      expected[name] ??= result;
      assert.deepStrictEqual(result, expected[name]);
      if (i >= 2) times.push(ms);
    }
    console.log(name, 'median ms', times.sort((a, b) => a - b)[2].toFixed(2), 'samples', times.map(n => n.toFixed(2)));
  }
}
