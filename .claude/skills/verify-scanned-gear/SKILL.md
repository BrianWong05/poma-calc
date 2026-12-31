---
name: verify-scanned-gear
description: >-
  Check that every batch of gear sent from the screenshot scanner (gear-scan.html) is saved by the gear
  comparison page (gear.html) exactly once: not lost when browser storage is full, not doubled when several
  tabs are open. Use when you change, review or debug how gear.html loads, adds, saves or restores gear
  (loadGear, saveGear, save, typed, takeScan, reload, restore, the save warning), the send button in
  gear-scan-ui.js, edit, drawPage, watchSaves, change or undo in team-editor.js, putItem in theme.js, readJSON
  in page-controls.js, fromScan in gear-model.js, or any other code that touches the storage keys gym5-gear-v1
  or gym5-gear-scan-v1.
---

# Verify scanned gear

**The promise:** every batch of gear that the user sends with 加到裝備比較 ends up in the saved gear exactly once, even when browser storage is full or several tabs are open.

**The harm:** gear that took minutes to scan and confirm is gone, or every piece is in the list twice and has to be deleted by hand.

Three rules make up the promise:

| Rule | In plain words |
| --- | --- |
| `NeverLost` | Until a batch is saved, a copy of it waits where the next load of `gear.html` looks. |
| `NeverTwice` | A batch is never in the saved gear twice. |
| `Arrives` | With one tab open: when `gear.html` shows no warning, everything that was sent is saved. |

`NeverTwice` rests on ids. The send button gives every batch an id. `gear.html` saves the ids of the batches that it has added in `taken`, together with the gear, and `takeScan` skips a batch whose id is there. Before the ids, Chrome saved every batch twice when `gear.html` was open in a second tab: it shows that tab the saved gear first, and only then that the batch no longer waits. Two ideas without ids were tried in the model, and neither is enough. If the batch leaves `localStorage` before the save, `NeverLost` breaks between the two writes: a tab that dies there loses the batch. If every save goes through the tab's own copy, three tabs can still save it twice.

`ScannedGear.tla` is a model of the pages and the browser, written in the language TLA+. The model checker TLC tries every order of its steps. A step is one task (one run of an event handler or of a page's scripts), something the user does with a tab, or `Write`: other tabs see what a task wrote, in Chrome and Safari one write at a time. You do not need to know TLA+ to run the check or to act on the answer.

## 1. Does your change touch it?

| Code | In the model | Compared by |
| --- | --- | --- |
| `gear.html`: `loadGear`, `takeScan`, `reload` | `Reloaded`, used by `Load`, `LoadAtOnce` and `HearSave` | the check |
| `gear.html`: `saveGear`, `save`, `typed` | `Save`, used by `Reloaded` and `Edit` | the check |
| `gear.html`: the warning in `render`. `team-editor.js`: `drawPage` | `saveFailed`, and `warned` in `Close` | the check |
| `gear-scan-ui.js`: `exported`, `$('send').onclick`, `$('clear').onclick` | `Send` | the check |
| `team-editor.js`: `edit`, `change`, `watchSaves` | `Edit`, `HearSave` | the check |
| `theme.js`: `putItem`. `page-controls.js`: `readJSON`. `gear-model.js`: `fromScan` | part of the above | the check |
| `team-editor.js`: `undo`, and `U.done` that `change` keeps for it. `gear.html`: `snapshot`, `restore`, the ✕ button in `gearRow` | `off` in `Edit`: the batches that a change takes off the list | you |
| A new button or event that leads to `save` or `reload` | `Load`, `Edit`, `HearSave`, or an action that is still missing | you |

"The check" means that the check runs the real page scripts and compares what they do with the model. For the warning and the send button, it compares them with answers that stand in `pages.mjs` (`did` and `compareSend`). If you change an answer there, change the model too. "You" means that the check does not see this, so compare it with the model yourself.

**Sync commit:** `3a0f0f11e587d379b008c4be6b99f15f0ccff278`. The model was last confirmed to describe the code at this commit. If a later commit changed the pages and `ScannedGear.tla` together, the model already describes that one too: a commit cannot contain its own hash, so the hash moves later. This shows what changed since:

```sh
git diff 3a0f0f11e587d379b008c4be6b99f15f0ccff278 -- gear.html gear-scan.html gear-scan-ui.js team-editor.js theme.js page-controls.js gear-model.js redraw-later.js
```

## 2. Run it

From the root of the repository:

```sh
node .claude/skills/verify-scanned-gear/check.mjs
```

It takes less than half a minute and changes nothing in the repository. GitHub Actions runs it on every push, as the job `scanned-gear` in `.github/workflows/test.yml`. It needs Node 20.11 or later and Java 8 or later. The first run downloads TLC 1.7.4 from GitHub to `~/.cache/tla2tools-1.7.4.jar` and checks its SHA-256. To use a copy of 1.7.4 that you already have, set `TLA2TOOLS_JAR` to its path.

It answers three questions:

1. **Does the model describe the code?** It puts the real `gear.html` in each of 18,032 situations (what is saved, whose ids are in `taken`, what waits, what the tab holds, which writes the browser refuses), lets it save or reload, and compares every write and the warning with the model. It tries the other ways into this code, and the real send button of `gear-scan.html`, in one to three situations each.
2. **Do the rules hold?** It checks them in five scenarios:
   - `one-tab.cfg`: one tab, in any browser.
   - `two-tabs.cfg` and `three-tabs.cfg`: Chrome or Safari.
   - `two-tabs-firefox.cfg`: Firefox.
   - `restart.cfg`: Chrome or Safari reopens or reloads two tabs at once.
3. **Can the rules fail?** It puts one bug per rule into a copy of `gear.html` and of the model. The two must still agree, and the rule must break.

## 3. Read the answer

| Exit code | What it means | What to do |
| --- | --- | --- |
| 0 | Every rule holds, or only [open findings](#open-findings) break one. Then the check says "Nothing new" and names them. | You are done, unless you changed something that section 1 marks with "you". |
| 1 | The check could not run, so there is no answer. | Fix what the message says. A mere rename can cause this, because `pages.mjs` uses names of `gear.html`. |
| 2, "No" | A page does something that the model does not say, or another file uses the storage keys. The rules say nothing about your change yet. | See below. |
| 2, "CANNOT TELL" | A bug of question 3 no longer fits the code, or no longer breaks its rule. | [Section 5](#5-update-the-check-after-an-intended-change), step 4. |
| 3, "BREAKS (NEW)" | The model describes the code, and a rule breaks that held before. The check stops there and prints the steps. | [Bug or modeling error?](#4-bug-or-modeling-error) |
| 3, "now holds" | A finding is gone. | If you fixed it, go to [section 5](#5-update-the-check-after-an-intended-change), step 5. |

After "No", the check prints the simplest situation in which a page does something else, with the `task`, what was there `before`, and what the `model` and the `page` do:

| Word | Meaning |
| --- | --- |
| `a`, `b` | Batches. A number says how often a batch is in the gear. |
| `gear`, `taken` | The two parts of the saved gear and of `D` that count here: how often each batch is in the gear, and the batches whose ids are in `taken`. |
| `stored`, `waiting`, `kept` | What storage held before: the saved gear, the batches in `gym5-gear-scan-v1`, and the tab's own copy of them in `sessionStorage`. |
| `D`, `unsaved`, `saveFailed` | The variables of `gear.html`. In `unsaved`, `raw` came from `localStorage`, `backup` from the tab's copy, and `rows` is both, without the batches whose ids were in `taken`. |
| `refused` | The writes that the browser refuses: `save` (the gear), `backUp` (the tab's copy, unless it holds the same text already), `saveAgain` (the gear, once the waiting batches are out of the way), `putBack` (the waiting batches). |
| `writes` | What the page writes, first write first. `gear` is `gym5-gear-v1`, `scan` is `gym5-gear-scan-v1`, `backup` is the tab's copy. An empty `val` removes the key. |
| `warning`, `later` | Only there if something is wrong: the warning that the page shows instead of the right one (`""` is none), and what a timer writes after the task. |
| `entries`, `told`, `href`, `waiting` | After the send button: how many screenshots are still on the page, whether it says that nothing was sent, which page is open, and which batches wait now. |

Other situations may differ for another reason, so run the check again after each repair.

- If you did not mean to change this, your change has a bug. Fix the code.
- If you did mean it, [update the check](#5-update-the-check-after-an-intended-change), and let the rules judge the new code.
- If you only review the change, put what the page does now into the model in a copy of the repository, whether it was meant or not, and run the check there. If it does harm, a rule breaks. For the send button and the warning, change the answer in `pages.mjs` there as well.
- `pages.mjs` also contains names from the pages, words of their messages, and the fields of a piece of gear. If only one of these changed, bring `pages.mjs` up to date, not the model.
- An error, a `saveFailed` or a `warning` that you cannot explain may come from a browser feature that `pages.mjs` does not stand in for. Add it to `world` there.

Read every result of question 2 with the pstack `/statechart` skill. Give it `ScannedGear.tla` and the `.cfg` file of the scenario. It shows each broken rule as its shortest path, in plain words once you give it a view with labels. When all rules hold, it draws a chart of how the pages move between states (`one-tab.cfg` is small enough for that). If it asks for a copy of TLC, give it the one that this check downloaded. If it leaves a rule unchecked, the answer of this check counts. If it is not in your list of skills, open its `SKILL.md` in the pstack plugin and follow it. Without the plugin, read the steps that the check prints: [section 4](#4-bug-or-modeling-error), step 1, says how.

## 4. Bug or modeling error?

1. Take the shortest path to the broken rule from `/statechart`, or from the output of the check. The comments at the top of `ScannedGear.tla` explain its names, such as `todo` and `heard`. The tab that acts is the one (`t1`, `t2`) whose values change. The path does not say which writes the browser refused. `Save` in `ScannedGear.tla` does: find the list of writes that the step put into `todo` there, and read the conditions in front of it.
2. Every step is an action in `ScannedGear.tla`, and the comment above the action names the code behind it. Question 1 has already compared what each task does. What is left to doubt is the order: ask of each step whether it can really happen at that moment. The model picks the refused writes anew for every task, so on the shortest path they may not fit together, as when two tabs save the same text and only one is refused. Then look for a longer path to the same end before you call the model wrong. [Assumptions](#assumptions) says what the model takes for granted about browsers and users.
3. Replay the path on the real pages, one step at a time, with as many tabs as it uses. Let only those writes fail that fail on the path. In `scripts/test-saving.cjs`, `limit` shows how to make `save` and `saveAgain` fail, and the case `scan recovery after consecutive failures` how to make `backUp` and `putBack` fail. To let two tabs load at once in Chrome or WebKit, hold one of them in its task with a synchronous request in a patched `getItem`.
4. If every step can happen, it is a bug. Report the steps in the words of the code, and the harm. Do not change a rule or the model to make it pass. In `one-tab.cfg` a path counts even if it needs a refused `"putBack"`: no browser has been seen to do that, but `saveGear` promises to survive it.
5. If a step cannot happen, the model is wrong. Correct the model, and say in your report what was wrong.

## 5. Update the check after an intended change

1. Change `ScannedGear.tla` to say what the new code does. Write it from the code, not from the output of the check. For example, if `saveGear` lost its block `if (now === unsaved.raw) { … }`, `Save` would lose the branch `ELSE IF now = u.raw /\ "save" \notin refused`. If your change splits a task in two (a timer, a lock, an `await` that waits for the browser), split the action too, because other tabs can act in between. A timer, unlike a person, does not wait until they are done (`Quiet` in the model). And if open tabs react to the send button itself, `gear.html` loads while they save: `LoadAtOnce` in `restart.cfg` allows that, `Load` in the other scenarios does not.
2. If the pages now keep something new that the promise depends on, as they do with the ids in `taken`, add it to `ScannedGear.tla`, to `Situations.tla` and to `pages.mjs`, so that question 1 compares it. Give both batches values of the same length there, because the model counts batches where the browser counts letters. A new list that can grow belongs in `Short` in `ScannedGear.tla`, or TLC may not come to an end. If another file now uses one of the two storage keys, add its steps to the model, and then its name to `USERS` in `check.mjs`.
3. Run the check. Now the rules judge the new code.
4. `BROKEN` in `check.mjs` holds the bugs of question 3, one per rule. If your change only renamed or moved something, bring the quoted line up to date. If a bug no longer fits the new code, write another one that breaks the same rule. Question 3 runs them with `one-tab.cfg`, or with the `scenario` that they name.
5. If a bug stays open for now, describe it under [Open findings](#open-findings) and add it to `FINDINGS` in `check.mjs`. From then on the check cannot see another bug that breaks the same rule in the same scenario. If your change fixed a finding, delete it in both places.
6. Change a rule only when the promise itself changed on purpose. Name the evidence for that in your report.
7. Bring the table in section 1 up to date, and search this folder for names that your change replaced. Move the sync commit (twice in section 1) only after you have confirmed that the model describes the code at the new commit: question 1 answers yes, and you have compared the parts marked with "you". A commit cannot contain its own hash, so move it in a later commit than the one that changed the code.

For changes that did not go through this skill, use the pstack `/maintain-formal-verification-skill`.

## Open findings

None.

## Scope

**Bounds:** one or two tabs with two batches, and three tabs with one batch. Any number of loads, edits, tab changes and refused writes, in any order (no edits in `restart.cfg`). When the ids were added, larger ones were tried once, and all rules held: two tabs with three batches, and three tabs with two batches, `restart.cfg` included. For the comparison with the real pages, a batch is two screenshots with four pieces, and the user also has a piece made by hand.

### Assumptions

The first four were measured in Chrome 159, Firefox 162 and WebKit 27.2, at least 60 times in each. For the second, one tab wrote one key and removed another in one task, and the other tab looked at the second key in the `storage` event of the first. (A WebKit page gets such events only after it has read `localStorage`.)

- **A task sees one state of the storage**, never a write that another tab makes while the task runs.
- **Chrome and Safari show the writes of one task to other tabs one at a time, Firefox shows them together.** This is `OneByOne` in the model. Chrome did so every time, WebKit in fewer than 1 of 10 runs: mostly the other tab saw both writes. So repeat a replay in WebKit many times before you say that a step cannot happen.
- **A full storage refuses a write only if it needs more room than the text it replaces.** So a task can always put back what it just took out. The scenarios with several tabs in Chrome or Safari rely on this: if a browser did refuse it, two tabs could lose a batch or save it twice.
- **Writing back the text that is already there counts as a write.** In Chrome it is one, and can bring back a batch that another tab has just taken out. Safari and Firefox skip it, so replay a path that needs it in Chrome.
- **A person does not act in the few milliseconds in which another tab saves.** This is `Quiet` in the model: an edit or a click waits until all tabs are done. So does the end of a page load, except in `restart.cfg`. What the browser does in answer can happen in any order.

### Not covered

- A batch without an id, or a tab that still runs scripts from before the ids. For a short time after that update, a batch could still be saved twice.
- An edit or a second press of 加到裝備比較 in one tab at the moment in which another tab saves or sends: within 1 or 2 ms in Chrome, up to about 70 ms in WebKit. The pages read and then write without a lock, so one tab can overwrite what the other just wrote, and a batch can be lost.
- Firefox with three tabs, or with several tabs reopened at once. No scenario has that. Tried once, all rules held there.
- Gear that comes back with 復原 after ✕. If storage is full then, the page only warns that manual changes may get lost, no copy waits, and the next load does not have that gear.
- A tab that dies in the middle of a save (the batch can then wait in the tab's copy and in `localStorage`, and the ids do not stop `takeScan` from adding both), a tab that is duplicated while it holds the only copy of a batch, and a user who clears the site data.
- Tabs that keep waking each other. No rule says that the pages come to rest.
- Storage that the browser blocks altogether, for reading too. No batch can be sent then.
- Changes made by hand, such as names and values.
- Whether the scanner reads a screenshot correctly. `test/gear-scan.test.js` and `test/gear-ocr.test.js` are about that.
