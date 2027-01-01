// Runs the scripts of gear.html and gear-scan.html as they are, without a browser, and compares what
// they do with what ScannedGear.tla says they do.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import vm from 'node:vm';

const repo = join(import.meta.dirname, '../..');
const GEAR = 'gym5-gear-v1', SCAN = 'gym5-gear-scan-v1';

// Replaces each piece of code that must be there exactly once
export function change(text, edits, file) {
  for (const [from, to] of edits) {
    if (text.split(from).length !== 2) throw Error(`BROKEN in check.mjs has to find this once in ${file}, and does not. Break the new code in the same way:\n${from}`);
    text = text.replace(from, () => to);
  }
  return text;
}

// ── A page without a browser ──
// Stands in for the DOM: it takes every call and answers with itself
const anything = new Proxy(function () {}, { get: (_, key) => (key === Symbol.toPrimitive ? () => '' : anything), apply: () => anything });

// local, session: what storage holds. page.writes: what the page wrote since. page.refused: the writes that fail,
// with the names that Save in ScannedGear.tla gives them. page.texts: what it showed since
function openPage(file, { local = {}, session = {}, refused = [], edits = [] } = {}) {
  const page = { listeners: {}, timers: [], location: { href: file } };
  const text = (store, key) => page[store].get(key) ?? null;
  const storage = store => ({
    getItem: key => text(store, key),
    removeItem: key => { page[store].delete(key); page.writes.push([store, key, null]); },
    setItem: (key, item) => {
      const value = String(item);
      const moved = page.writes.some(([store, key]) => store === 'local' && key === SCAN);
      const old = text(store, key) ?? '', grows = store === 'session' ? value !== old : value.length > old.length;   // see Fails in ScannedGear.tla
      const name = key === GEAR ? (moved ? 'saveAgain' : 'save') : grows && (store === 'session' ? 'backUp' : 'putBack');
      if (page.refused.includes(name)) throw new DOMException('full', 'QuotaExceededError');
      page[store].set(key, value); page.writes.push([store, key, value]);
    },
  });
  page.start = (local, session, refused = []) => {
    const items = o => new Map(Object.entries(o).filter(([, value]) => value != null));
    Object.assign(page, { local: items(local), session: items(session), refused, writes: [], texts: [] });
  };
  page.start(local, session, refused);
  page.run = code => vm.runInContext(code, world);
  page.fire = (type, event) => { page.listeners[type].forEach(listener => listener(event)); page.run(''); };   // run() ends with the promises
  // What the page writes in a task that it has put off. The model has no such task
  page.later = () => { page.writes = []; page.timers.splice(0).forEach(timer => timer()); page.run(''); return page.writes.length ? { later: page.writes } : {}; };
  const elements = {}, element = id => (html.includes(`id="${id}"`) ? elements[id] ||= new Proxy({}, { get: (own, key) => own[key] ?? anything }) : null);
  const listen = (type, listener) => (page.listeners[type] ||= []).push(listener);
  // A browser feature that is missing here fails inside save(), which swallows the error: then only a saveFailed that nobody can explain shows
  const world = vm.createContext({
    localStorage: storage('local'), sessionStorage: storage('session'), location: page.location,
    document: new Proxy({ getElementById: element, addEventListener: listen, createTextNode: text => { page.texts.push(text); return anything; } }, { get: (own, key) => own[key] ?? anything }),
    addEventListener: listen,
    setTimeout: timer => { page.timers.push(timer); }, matchMedia: anything, CSS: anything,
  }, { microtaskMode: 'afterEvaluate' });   // promises end in the same task, as in a browser
  world.window = world.self = world;
  const html = change(readFileSync(join(repo, file), 'utf8'), edits, file);
  for (const [, src, code] of html.matchAll(/<script(?: src="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
    try { vm.runInContext(src ? readFileSync(join(repo, src), 'utf8') : code, world); } catch (e) { throw Error(`${src || file} does not run in pages.mjs: ${e.message}`); }
  }
  return page;
}

// ── Batches a and b, sent by the real button of gear-scan.html ──
// Each has a screenshot with a piece for every slot, and one with a second bracelet and a piece that the user leaves out.
// As on the real page, the cards have empty places
const VALUE = { a: 71, b: 72 }, BATCHES = Object.keys(VALUE), TAG = '20010001', SKILL = '30010105';
function pressSend(batch, waiting, refused) {
  const page = openPage('gear-scan.html'), v = VALUE[batch];
  const shots = [[['手繩', 'a', v], ['領巾', 's', v], ['胸針', 's', v]], [['手繩', 'a', v + 10], ['手繩', 'a', 99, true]]];
  page.start({ [SCAN]: waiting }, {}, refused);
  page.run(`{
    for (const shot of ${JSON.stringify(shots)}) {
      const cards = shot.map(([slot, type, value, checked]) => {
        const card = { slot, tags: ['${TAG}', null], skills: [{ id: '${SKILL}' }, null], stats: [{ type, value }, null] };
        duplicates.set(card, { check: { checked }, label: {}, text: {} });
        return card;
      });
      entries.push({ file: 'a.png', lang: 'zh-TW', cards });
    }
    $('send').onclick();
  }`);
  const told = page.run(`String($('status').textContent)`).includes('未能送到');
  return { scan: page.local.get(SCAN), entries: page.run('entries.length'), told, href: page.location.href, ...page.later() };
}
const rows = {}, rowsOf = b => (rows[b] ??= pressSend(b).scan.slice(1, -1));
const idOf = b => JSON.parse(`[${rowsOf(b)}]`)[0].id;
const textOf = batches => (batches.length ? `[${batches.map(rowsOf)}]` : null);
function batchesOf(text) {
  if (text == null) return [];
  const names = BATCHES.reduce((list, b) => list.replaceAll(rowsOf(b), b), text).slice(1, -1).split(',');
  return names.every(name => BATCHES.includes(name)) ? names : ['something else'];
}

// The same batches as gear.html keeps them, next to a piece made by hand. counts: how often each batch is in the gear
function gearOf(counts) {
  const gear = { bracelet: [{ id: 'own', name: 'A', atk: 40, spa: 0, move: 0, sync: 0 }], bandana: [], pin: [] };
  for (const b of BATCHES) for (let i = 0; i < counts[b]; i++) {
    const add = (slot, atk, spa) => gear[slot].push({ id: slot + atk + spa + i, name: 'A', atk, spa, move: 0, sync: 0, tags: [TAG], skills: [SKILL] });
    add('bracelet', VALUE[b], 0); add('bandana', 0, VALUE[b]); add('pin', 0, VALUE[b]); add('bracelet', VALUE[b] + 10, 0);
  }
  return gear;
}
function countsOf(gear) {
  const kept = Object.fromEntries(Object.entries(gear).map(([slot, list]) => [slot, list.filter(piece => piece.id != null)]));   // as in loadGear
  const plain = gear => Object.entries(gear).flatMap(([slot, list]) => list.map(({ id, name, ...piece }) => slot + JSON.stringify(piece))).sort().join();
  const counts = Object.fromEntries(BATCHES.map(b => [b, kept.bracelet.filter(piece => piece.atk === VALUE[b]).length]));
  if (plain(kept) !== plain(gearOf(counts))) return 'something else than whole batches and the piece made by hand';
  return Object.fromEntries(BATCHES.map(b => [b, Math.min(counts[b], 2)]));   // the model counts to 2
}

// What gym5-gear-v1 holds, from the form of the model and back. more: a field that no batch depended on until now
const savedOf = ({ gear, taken }) => ({ gear: gearOf(gear), taken: taken.map(idOf) });
const modelOf = ({ gear, taken, src, slot, move, over, conds, field, boosts, mode, duel, ...more }) => ({ gear: countsOf(gear),
  taken: Array.from(taken, id => BATCHES.find(b => idOf(b) === id) ?? 'an id of no batch').sort(), ...(Object.keys(more).length && { more: Object.keys(more) }) });

// ── gear.html, drawn without the part below its header and warning ──
function openGear(options) {
  const page = openPage('gear.html', options);
  try { page.run('[D, unsaved, saveFailed, loadGear, edit, typed, render, drawPage]'); } catch (e) { throw Error(`pages.mjs uses a name that gear.html no longer has: ${e.message}`); }
  const inside = page.run(`(draw => {
    drawPage = (nav, title, lost) => draw(nav, title, lost, () => []);
    return {
      set(saved, left, failed) { D = { ...loadGear(), ...saved }; unsaved = left; saveFailed = failed; },
      get: () => ({ D, unsaved, saveFailed }),
    };
  })(drawPage)`);
  page.set = inside.set;
  page.did = () => {
    const { D, unsaved, saveFailed } = inside.get();
    const warning = page.texts.find(text => text.includes('尚未存好')) ?? '', kept = saveFailed && unsaved;
    const right = !!warning === saveFailed && warning.includes('請勿關閉') === !!kept?.backup && warning.includes('還留著') === !!(kept && !kept.backup);
    const task = {
      D: modelOf(D),
      unsaved: { raw: batchesOf(unsaved?.raw), backup: batchesOf(unsaved?.backup), rows: batchesOf(unsaved && JSON.stringify(unsaved.rows)) },
      saveFailed,
      writes: page.writes.map(([store, key, text]) => {
        const name = { [`local ${GEAR}`]: 'gear', [`local ${SCAN}`]: 'scan', [`session ${SCAN}`]: 'backup' }[`${store} ${key}`];
        return name === 'gear' ? { key: name, val: modelOf(JSON.parse(text)) } : name ? { key: name, val: batchesOf(text) } : `${key} in ${store}Storage`;
      }),
    };
    return { ...task, ...(!right && { warning }), ...page.later() };
  };
  return page;
}

// Puts gear.html in every situation that Situations.tla prints, and returns those where it does something else
export function compareGear(situations, edits = []) {
  const page = openGear({ edits }), different = [];
  function check(what, at, model, act) {
    let real;
    try { real = act(); } catch (e) { real = `an error: ${e.message}`; }
    if (!isDeepStrictEqual(structuredClone(real), model)) different.push({ what, at, model, real });   // a clone, because the page makes its arrays in a world of its own
  }
  const storage = at => [{ [GEAR]: at.stored && JSON.stringify(savedOf(at.stored)), [SCAN]: textOf(at.waiting) }, { [SCAN]: textOf(at.kept ?? at.unsaved.backup) }];
  const task = { edit: 'edit()', reload: 'a storage event for ' + GEAR };
  const act = {
    [task.edit]: () => page.run('edit()'),
    'typed()': () => page.run('typed(); render()'),   // it redraws once the press ends
    [task.reload]: () => page.fire('storage', { key: GEAR }),
    'a storage event for a cleared storage': () => page.fire('storage', { key: null }),
    'the Back button': () => page.fire('pageshow', { persisted: true }),
  };
  const run = (what, at, model) => check(what, at, model, () => {
    page.start(...storage(at), at.refused);
    // The page has to replace what differs from the model's answer: a wrong saveFailed, and for reload() old gear
    if (at.unsaved) page.set(savedOf(at.D), at.unsaved.rows.length ? { raw: textOf(at.unsaved.raw), backup: textOf(at.unsaved.backup), rows: JSON.parse(textOf(at.unsaved.rows)) } : null, !model.saveFailed);
    else page.set(savedOf({ gear: { a: 2, b: 2 }, taken: ['a', 'b'] }), { raw: 'old', backup: 'old', rows: [] }, true);
    act[what]();
    return page.did();
  });
  for (const [kind, at, model] of situations) run(task[kind], at, model);

  // The other ways into the same code, in one situation each
  const one = (kind, wanted) => situations.find(([k, at]) => k === kind && isDeepStrictEqual({ ...at, ...wanted }, at)).slice(1);
  const edit = one('edit', { unsaved: { raw: ['a'], backup: ['b'], rows: ['b', 'a'] }, waiting: ['a'], refused: [] });
  const load = one('reload', { stored: { gear: { a: 0, b: 0 }, taken: [] }, waiting: ['a'], kept: ['b'], refused: [] });
  run('typed()', ...edit);
  run('a storage event for a cleared storage', ...load);
  run('the Back button', ...load);
  const [local, session] = storage(load[0]);
  check('gear.html opens', ...load, () => openGear({ edits, local, session }).did());
  page.start(local, session);
  check('a storage event for ' + SCAN, load[0], { ...load[1], writes: [] }, () => { page.fire('storage', { key: SCAN }); return page.did(); });   // after the Back button
  // Another tab or the browser starts these. They do not wait for Quiet as a person does, so Edit does not describe a save in them
  const others = Object.keys(page.listeners).filter(type => type !== 'storage' && type !== 'pageshow').map(type => [type, { target: anything }]);
  for (const [type, event] of [['storage', { key: 'gym5-calc-v1' }], ['storage', { key: 'gym5-calc-teams-v1' }], ...others]) {
    check(`the event ${type} ${event.key ?? ''}`, load[0], { ...load[1], writes: [] }, () => { page.fire(type, event); return page.did(); });
  }

  // What `off` in Edit says: ✕ on every piece of a batch, or undo(), takes it off the list, and its id stays in `taken`, so that no load brings it back
  const off = { gear: { a: 0, b: 0 }, taken: ['a'] }, press = {
    'undo()': () => [() => page.run('undo()')],
    '✕ on every piece': () => page.run(`(real => { const found = [];
      h = (tag, attrs, ...kids) => { if (/:del$/.test(attrs?.['data-fk'])) found.push(attrs.onclick); return real(tag, attrs, ...kids); };
      for (const s of GM.SLOTS) for (const g of D.gear[s.key]) if (g.skills) gearRow(null, s, g);
      h = real; return found; })(h)`),
  };
  for (const [what, buttons] of Object.entries(press)) for (const refused of [[], ['save', 'saveAgain']]) {
    const at = { stored: { gear: { a: 0, b: 0 }, taken: [] }, waiting: ['a'], kept: [], refused };
    check(what, at, { D: off, stored: off, waiting: [], kept: [], saveFailed: false }, () => {
      page.start(...storage(at), refused);
      page.fire('storage', { key: GEAR });   // the batch arrives, and is saved or refused
      page.refused = [];
      for (const button of buttons()) button();
      const { D, saveFailed } = page.did();
      return { D, stored: modelOf(JSON.parse(page.local.get(GEAR))), waiting: batchesOf(page.local.get(SCAN)), kept: batchesOf(page.session.get(SCAN)), saveFailed };
    });
  }
  return different;
}

// These answers, and the one for the warning in did(), are written by hand. Whoever changes one also changes Send or Close in ScannedGear.tla.
// The send button adds its batch behind the ones that wait and opens gear.html. When the browser refuses, it
// says so and keeps the batch on the page. "putBack" is the name for every write that adds to the waiting batches.
export function compareSend() {
  const different = [];
  function check(at, model) {
    let real;
    try {
      let { scan, ...rest } = pressSend(at.batch, textOf(at.waiting), at.refused);
      const id = scan && JSON.parse(scan).at(-1).id;
      if (id && !BATCHES.map(idOf).includes(id)) scan = scan.replaceAll(id, idOf(at.batch));   // every press makes a new id
      real = { waiting: batchesOf(scan), ...rest };
    } catch (e) { real = `an error: ${e.message}`; }
    if (!isDeepStrictEqual(real, model)) different.push({ what: '$("send").onclick()', at, model, real });
  }
  check({ batch: 'a', waiting: [], refused: [] }, { waiting: ['a'], entries: 0, told: false, href: 'gear.html' });
  if (different.length) return different;   // the next ones need a batch that waits
  check({ batch: 'b', waiting: ['a'], refused: [] }, { waiting: ['a', 'b'], entries: 0, told: false, href: 'gear.html' });
  check({ batch: 'b', waiting: ['a'], refused: ['putBack'] }, { waiting: ['a'], entries: 2, told: true, href: 'gear-scan.html' });
  return different;
}
