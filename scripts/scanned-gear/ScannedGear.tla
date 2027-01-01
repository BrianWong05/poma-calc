---------------------------- MODULE ScannedGear ----------------------------
\* How scanned gear gets from gear-scan.html into the saved gear of gear.html, with one or more
\* tabs of the same browser open. Names are the ones the pages use. check.mjs runs this model and
\* compares Save and Reloaded with the real pages.
\*
\* What it assumes. The first four were measured in Chrome 159, Firefox 162 and WebKit 27.2, at least
\* 60 times in each:
\* - A task sees one state of the storage, never a write that another tab makes meanwhile.
\* - Chrome and Safari show other tabs the writes of one task one at a time, Firefox shows them
\*   together (OneByOne). WebKit did so in fewer than 1 of 10 runs, so repeat a replay there many times
\*   before you say that a step cannot happen. (A WebKit page gets storage events only after it has read
\*   localStorage.)
\* - A full storage refuses a write only if it needs more room than the text it replaces, so a task can
\*   always put back what it took out ("putBack" in Save). If a browser refused that, several tabs could
\*   lose a batch or save it twice.
\* - Writing back the text that is already there counts as a write, and can bring back a batch that
\*   another tab just took out. Only Chrome does so. Replay such a path there.
\* - A person does not act in the few milliseconds in which another tab saves (Quiet).
\*
\* What it leaves out:
\* - An edit or a second press of 加到裝備比較 while another tab saves or sends (1 to 2 ms in Chrome, up
\*   to about 70 ms in WebKit). The pages have no lock, so one tab can overwrite the other, and a batch
\*   can be lost.
\* - A tab that dies in the middle of a save: the batch can wait in both copies, and takeScan adds both.
\*   A tab that is duplicated while it holds the only copy of a batch.
\* - Gear that comes back with 復原 after ✕ while storage is full: no copy waits, and the next load does
\*   not have it.
\* - Batches without an id, and tabs that still run the scripts from before 2026-12-31.
\* - Firefox with three tabs or a restart, tabs that keep waking each other, site data that the user
\*   clears, storage that is blocked for reading too, changes made by hand, and whether the scanner reads
\*   a screenshot right.
EXTENDS Naturals, Sequences, FiniteSets

CONSTANTS
  Tabs,       \* the browser tabs
  Batches,    \* a batch is the gear that one press of 加到裝備比較 sends
  Refusable,  \* the writes that the browser may refuse because storage is full, see Save. Every task picks
              \* them anew. If they do not fit together in a path that breaks a rule, look for a longer
              \* path to the same end before you call the model wrong
  OneByOne    \* how other tabs see the writes of one task: one at a time (TRUE: Chrome and Safari)
              \* or all together (FALSE: Firefox)

VARIABLES
  gear,       \* localStorage gym5-gear-v1. gear.gear: how often each batch is in the saved gear (2 = twice
              \* or more). gear.taken: the ids of the batches that were ever added
  scan,       \* localStorage gym5-gear-scan-v1: the batches that wait for gear.html, oldest first
  backup,     \* sessionStorage gym5-gear-scan-v1: the copy that a tab keeps while storage is full
  page,       \* what a tab shows: "gear" (gear.html), "loading" (gear.html is on its way) or "other"
  D, unsaved, saveFailed,  \* the variables of gear.html in each tab; D counts batches as gear does
  todo,       \* what a tab has written and the other tabs do not see yet, oldest first
  heard,      \* the tabs that still have to handle a storage event for gym5-gear-v1
  sent,       \* the batches that the user has sent
  gone        \* the batches that the user took off again, or lost by closing a tab that said 請勿關閉
vars == <<gear, scan, backup, page, D, unsaved, saveFailed, todo, heard, sent, gone>>

Range(s) == {s[i] : i \in DOMAIN s}
Copies(b, s) == Cardinality({i \in DOMAIN s : s[i] = b})
StartsWith(s, start) == Len(s) >= Len(start) /\ SubSeq(s, 1, Len(start)) = start
Put(key, val) == [key |-> key, val |-> val]
NoGear == [gear |-> [b \in Batches |-> 0], taken |-> {}]
Nothing == [raw |-> <<>>, backup |-> <<>>, rows |-> <<>>]  \* unsaved = null

-----------------------------------------------------------------------------
\* What the pages do. JavaScript runs a task to its end, so a task is one step here. Other tabs see
\* its writes later, in Write.

\* save() and saveGear() in gear.html. list: the new D. u: unsaved. now: the waiting batches.
\* refused: the writes that fail in this task, any of
\*   "save"       the gear, while the waiting batches still take up their room
\*   "backUp"     the copy of the waiting batches in sessionStorage
\*   "saveAgain"  the gear, after the waiting batches have left localStorage
\*   "putBack"    the waiting batches, on their way back into localStorage
\* A browser refuses a write only if the new text needs more room than the old one. The copy may hold
\* other batches than the old one, so it can need more room even if it holds as many.
Save(list, u, now, refused) ==
  LET Fails(write, new, old) == write \in refused /\ (Len(new) > Len(old) \/ (write = "backUp" /\ new # old))
      rest == SubSeq(now, Len(u.raw) + 1, Len(now))  \* sent by another tab after this tab looked
      moveOut == <<Put("scan", now), Put("backup", u.rows), Put("scan", rest)>>
      inTab == [raw |-> <<>>, backup |-> u.rows, rows |-> u.rows]
      Saved(writes, v) ==
        [D |-> list, unsaved |-> Nothing, saveFailed |-> FALSE,
         writes |-> IF v.backup = <<>> THEN writes ELSE Append(writes, Put("backup", <<>>))]
      Failed(writes, v) == [D |-> list, unsaved |-> v, saveFailed |-> TRUE, writes |-> writes]
  IN IF u.raw = <<>> \/ ~StartsWith(now, u.raw) THEN
       IF "save" \in refused THEN Failed(<<>>, u) ELSE Saved(<<Put("gear", list)>>, u)
     ELSE IF now = u.raw /\ "save" \notin refused THEN
       Saved(<<Put("gear", list), Put("scan", <<>>)>>, u)
     ELSE IF Fails("backUp", u.rows, u.backup) THEN
       Failed(<<Put("scan", now)>>, u)
     ELSE IF "saveAgain" \notin refused THEN
       Saved(Append(moveOut, Put("gear", list)), inTab)
     ELSE IF Fails("putBack", u.rows \o rest, rest) THEN
       Failed(moveOut, inTab)
     ELSE
       Failed(moveOut \o <<Put("scan", u.rows \o rest), Put("backup", <<>>)>>,
              [raw |-> u.rows, backup |-> <<>>, rows |-> u.rows])

\* reload() and takeScan() in gear.html: read the saved gear, add the batches that wait in this tab
\* (kept) and in localStorage (waiting) and whose ids are not in taken yet, and save if there are any.
Reloaded(stored, waiting, kept, refused) ==
  LET New(b) == b \notin stored.taken
      rows == SelectSeq(kept \o waiting, New)
      AtMostTwo(n) == IF n > 2 THEN 2 ELSE n
      list == [gear |-> [b \in Batches |-> AtMostTwo(stored.gear[b] + Copies(b, rows))],
               taken |-> stored.taken \cup Range(rows)]
  IN IF rows = <<>>
     THEN [D |-> stored, unsaved |-> Nothing, saveFailed |-> FALSE, writes |-> <<>>]
     ELSE Save(list, [raw |-> waiting, backup |-> kept, rows |-> rows], waiting, refused)

\* A task of gear.html in tab t ends with result r.
Ends(t, r) ==
  /\ D' = [D EXCEPT ![t] = r.D]
  /\ unsaved' = [unsaved EXCEPT ![t] = r.unsaved]
  /\ saveFailed' = [saveFailed EXCEPT ![t] = r.saveFailed]
  /\ todo' = [todo EXCEPT ![t] = r.writes]

\* Tab t shows another page: the variables of gear.html are gone, its sessionStorage stays.
Goes(t, to) ==
  /\ page' = [page EXCEPT ![t] = to]
  /\ Ends(t, [D |-> NoGear, unsaved |-> Nothing, saveFailed |-> FALSE, writes |-> <<>>])

-----------------------------------------------------------------------------
\* What the user and the network start. This takes seconds and a task takes milliseconds, so it
\* starts only when no tab is in the middle of something. "What it leaves out" has the rest.
\* A task that becomes two (a timer, a lock, an await) is two actions, because other tabs can act in
\* between, and a timer does not wait for Quiet.
Quiet == heard = {} /\ \A t \in Tabs : todo[t] = <<>>

\* $('send').onclick in gear-scan-ui.js. When the browser refuses this write, nothing is sent.
\* Batches differ only in name, so sending them in one fixed order covers every order.
Send(t) ==
  /\ Quiet /\ page[t] = "other" /\ sent # Batches
  /\ LET b == CHOOSE b \in Batches \ sent : TRUE IN scan' = Append(scan, b) /\ sent' = sent \cup {b}
  /\ Goes(t, "loading")
  /\ UNCHANGED <<gear, backup, heard, gone>>

\* gear.html is opened or reloaded, or the Back button shows it again (pageshow in watchSaves).
Open(t) ==
  /\ Quiet /\ page[t] # "loading"
  /\ Goes(t, "loading")
  /\ UNCHANGED <<gear, scan, backup, heard, sent, gone>>

\* gear.html has loaded, and calls reload(). When the browser reopens or reloads its tabs all at once,
\* other tabs may be in the middle of something. If open tabs react to the send button itself, every
\* .cfg file needs this. To replay it in Chrome or WebKit, hold one tab in its task with a synchronous
\* request in a patched getItem.
LoadAtOnce(t) ==
  /\ page[t] = "loading"
  /\ page' = [page EXCEPT ![t] = "gear"]
  /\ \E refused \in SUBSET Refusable : Ends(t, Reloaded(gear, scan, backup[t], refused))
  /\ UNCHANGED <<gear, scan, backup, heard, sent, gone>>
Load(t) == Quiet /\ LoadAtOnce(t)

\* The user changes something on gear.html: edit() or typed() calls save(). off: the batches that
\* the change takes off the list (✕, or 復原 after they were added). It is empty for other changes.
\* 復原 after ✕ puts gear back on the list. That is not in the model, see "What it leaves out".
Edit(t) ==
  /\ Quiet /\ page[t] = "gear"
  /\ \E off \in SUBSET {b \in Batches : D[t].gear[b] > 0}, refused \in SUBSET Refusable :
       /\ Ends(t, Save([D[t] EXCEPT !.gear = [b \in Batches |-> IF b \in off THEN 0 ELSE @[b]]], unsaved[t], scan, refused))
       /\ gone' = gone \cup off
  /\ UNCHANGED <<gear, scan, backup, page, heard, sent>>

\* The tab goes to another page.
Leave(t) ==
  /\ Quiet /\ page[t] # "other"
  /\ Goes(t, "other")
  /\ UNCHANGED <<gear, scan, backup, heard, sent, gone>>

\* The tab is closed, and its sessionStorage with it. That is the user's choice if gear.html said
\* 請勿關閉, as render() does while the tab holds the only copy. A tab that no longer shows gear.html
\* has said so before.
Close(t) ==
  /\ Quiet
  /\ Goes(t, "other")
  /\ backup' = [backup EXCEPT ![t] = <<>>]
  /\ LET warned == page[t] # "gear" \/ (saveFailed[t] /\ unsaved[t].backup # <<>>)
     IN gone' = IF warned THEN gone \cup Range(backup[t]) ELSE gone
  /\ UNCHANGED <<gear, scan, heard, sent>>

-----------------------------------------------------------------------------
\* What the browser does in answer, in any order.

\* The other tabs see what tab t wrote. A new gym5-gear-v1 also sends them a storage event.
Write(t) ==
  /\ todo[t] # <<>>
  /\ LET now == IF OneByOne THEN SubSeq(todo[t], 1, 1) ELSE todo[t]
         At(key) == {i \in DOMAIN now : now[i].key = key}
         Latest(key, old) ==
           IF At(key) = {} THEN old ELSE now[CHOOSE i \in At(key) : \A j \in At(key) : j <= i].val
     IN /\ gear' = Latest("gear", gear)
        /\ scan' = Latest("scan", scan)
        /\ backup' = [backup EXCEPT ![t] = Latest("backup", backup[t])]
        /\ todo' = [todo EXCEPT ![t] = SubSeq(todo[t], Len(now) + 1, Len(todo[t]))]
        /\ heard' = IF At("gear") = {} THEN heard
                    ELSE heard \cup {u \in Tabs \ {t} : page[u] = "gear"}
  /\ UNCHANGED <<page, D, unsaved, saveFailed, sent, gone>>

\* watchSaves() in team-editor.js: the storage event calls reload().
HearSave(t) ==
  /\ t \in heard /\ todo[t] = <<>>
  /\ heard' = heard \ {t}
  /\ \E refused \in SUBSET Refusable :
       Ends(t, Reloaded(gear, scan, backup[t], refused))
  /\ UNCHANGED <<gear, scan, backup, page, sent, gone>>

-----------------------------------------------------------------------------
Init ==
  /\ gear = NoGear /\ scan = <<>> /\ heard = {} /\ sent = {} /\ gone = {}
  /\ backup = [t \in Tabs |-> <<>>] /\ todo = [t \in Tabs |-> <<>>]
  /\ page = [t \in Tabs |-> "other"] /\ D = [t \in Tabs |-> NoGear]
  /\ unsaved = [t \in Tabs |-> Nothing] /\ saveFailed = [t \in Tabs |-> FALSE]

Next == \E t \in Tabs :
  \/ Send(t) \/ Open(t) \/ Load(t) \/ Edit(t) \/ Leave(t) \/ Close(t)
  \/ Write(t) \/ HearSave(t)

Spec == Init /\ [][Next]_vars

\* For restart.cfg: several pages load at once, and nobody edits meanwhile.
NextAtOnce == \E t \in Tabs :
  \/ Send(t) \/ Open(t) \/ LoadAtOnce(t) \/ Leave(t) \/ Close(t)
  \/ Write(t) \/ HearSave(t)

SpecAtOnce == Init /\ [][NextAtOnce]_vars

\* For every .cfg file: a bug can make these lists grow without end, and then TLC would never finish.
\* With the code as it is, they never get longer than 2.
Short == Len(scan) <= 3 /\ \A t \in Tabs : Len(backup[t]) <= 3

-----------------------------------------------------------------------------
\* The rules. Change one only when the promise itself changed on purpose, and name the evidence for that.

\* A batch is never in the saved gear twice.
NeverTwice == \A b \in Batches : gear.gear[b] < 2

\* Until a batch is in the saved gear, a copy of it waits where the next load of gear.html looks.
NeverLost == \A b \in sent \ gone :
  gear.gear[b] > 0 \/ b \in Range(scan) \/ \E t \in Tabs : b \in Range(backup[t])

\* For one tab: when gear.html is open and shows no warning, every batch is in the saved gear.
Arrives == \A t \in Tabs :
  page[t] = "gear" /\ todo[t] = <<>> /\ ~saveFailed[t] => \A b \in sent \ gone : gear.gear[b] > 0
=============================================================================
