----------------------------- MODULE Situations -----------------------------
\* Prints what the model says gear.html does in every situation, one per line. check.mjs puts the real
\* page in the same situations and compares.
EXTENDS ScannedGear, TLC

Lists == UNION {[1..n -> Batches] : n \in 0..2}
OneOfEach == [gear |-> [b \in Batches |-> 1], taken |-> Batches]
Leftover(kept, raw) == [raw |-> raw, backup |-> kept, rows |-> kept \o raw]

ASSUME \A u \in {Leftover(kept, raw) : kept, raw \in Lists}, waiting \in Lists, refused \in SUBSET Refusable :
  PrintT(ToString(<<"edit", [D |-> OneOfEach, unsaved |-> u, waiting |-> waiting, refused |-> refused],
                    Save(OneOfEach, u, waiting, refused)>>))

ASSUME \A stored \in [gear : [Batches -> 0..1], taken : SUBSET Batches], kept, waiting \in Lists, refused \in SUBSET Refusable :
  PrintT(ToString(<<"reload", [stored |-> stored, kept |-> kept, waiting |-> waiting, refused |-> refused],
                    Reloaded(stored, waiting, kept, refused)>>))
=============================================================================
