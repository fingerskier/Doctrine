# Atomic calculus — experiment 001

Status: research draft. Alpha-0 has an executable certificate checker and bounded Boolean tests. Beta-0 remains a proposal. Neither completeness nor minimality is claimed.

## Structural hypothesis

Point: independently identifiable occurrence. Connection: incidence between endpoints, potentially with ordered roles. Boundary: region with containment and an explicit interface. Root region is implicit. Containment is a forest in this experiment; links may cross regions only under profile-specific scope rules. IDs, labels, incidence roles, containment and grammar are required metadata: bare unlabelled topology is insufficient.

Treat these as native structural capabilities, not a proven mathematically irreducible alphabet. Connections and containment could both be encoded as ordinary typed edges; encoding cost and native operations matter. Distinguish occurrence identity, symbol identity and denotation.

## Profile Alpha-0

Inherited from Peirce Alpha [SEP-EG, PEI1903]; see [bibliography](bibliography.md).

Text notation: A B denotes juxtaposition; [G] is a negative boundary; epsilon denotes an empty region. Each A is an occurrence of an elementary proposition symbol. No connections required in this profile. Root region holds premises; nested boundaries are cuts, not assertion contexts.

Evaluation under valuation v:
- v(epsilon)=true.
- v(A)=assigned Boolean value.
- v(G H)=v(G) AND v(H).
- v([G])=NOT v(G).

Motifs: truth=epsilon; false=[]; not A=[A]; A and B=A B; A or B=[[A] [B]]; A implies B=[A [B]]. Classical interpretation only.

Rules (restricted Alpha operations sufficient for examples):
- E: erase a complete subgraph from an even-depth region.
- I: insert a complete subgraph into an odd-depth region.
- IT: copy a complete expression into the same or a descendant region not within the expression being copied.
- DE: remove a redundant occurrence when the same expression occurs in an ancestor or same region outside that occurrence.
- DC: add or remove two nested cuts around an expression, with no other contents in the intervening region.
All rule applications require valid region paths, occurrence identity, matching symbols and well-formed output. Rules for scoped identity links are not supplied by Alpha-0.

## Experiments

### A1. Conjunction elimination
A B -> A (E at depth 0). Valid.

### A2. Double negation
[[A]] -> A (DC). Valid under classical profile.

### A3. Modus ponens
A [A [B]] -> A [[B]] (DE inner A) -> A B (DC) -> B (E). Valid.

### A4. Modus tollens
[A [B]] [B] -> [A] [B] (DE inner [B], matched to root [B]) -> [A] (E). Valid.

### A5. Affirming consequent — negative test
B [A [B]] does not entail A. Countervaluation A=false, B=true. Removing inner B yields B [A []], whose second expression is always true; it cannot justify A. The countervaluation proves non-entailment, not merely failure to find a rewrite.

### A6. Law of noncontradiction from empty root
epsilon -> [[]] (DC around empty region) -> [A []] (I into depth 1) -> [A [A]] (IT copies A from depth 1 into depth 2). The target is NOT(A AND NOT A), a tautology. Valid.

## Profile Beta-0 candidate (not a verified rewrite calculus)

Entity point x with declaration in region r introduces an existentially bound variable in r. Predicate occurrence point with ordered argument connections denotes application. A point bound in ancestor region may be referenced in descendant; a local point may not escape its scope. Interpret each region as existential closure of local entity points over the conjunction of its predicate occurrences and negated child regions. Use nonempty domain, declared predicate signatures, no unique-name assumption. This is a Doctrine candidate encoding motivated by Beta identity lines, not an exact transcription of Peirce Beta [SEP-EG].

B1: root declares x; Human(x), Mortal(x) share x. Meaning exists x (Human(x) AND Mortal(x)). Existential projection entails exists x Human(x).

B2: separate x,y with Human(x), Mortal(y) means exists x,y (Human(x) AND Mortal(y)). Does not entail B1: domain {h,m}, Human={h}, Mortal={m}. Merging points is not a generally valid inference. Different point IDs need not denote different entities.

B3: outer cut declares x with Human(x) and nested cut Mortal(x). Meaning NOT exists x (Human(x) AND NOT Mortal(x)), classically equivalent to forall x (Human(x) -> Mortal(x)). Add root Human(s) with declared constant s; universal instantiation and implication elimination yield Mortal(s). This is a reference first-order proof, not a certified Beta-0 graph rewrite sequence.

B4: root has negated child declaring x and Human(x): NOT exists x Human(x). Compare root declaring x with negated child Human(x): exists x NOT Human(x). Domain {h,m}, Human={h} distinguishes them. Scope is semantic, not layout.

## Findings

Alpha requires only points and boundaries plus juxtaposition and valuation. Connections express explicit shared arguments and relations in Beta-0; their strict necessity is unproved. Identity merging, scope movement and arbitrary edge insertion are unsafe. An inferred proposition must retain its context and proof certificate outside its expression graph.

### Executable follow-up: inference direction and occurrence identity

The transformations are inherited from Peircean Alpha [PEI1903, SEP-EG], not proposed as new logical primitives. Doctrine's pre-step paths, insertion gaps and contiguous double-cut selections are certificate conventions (see [CLI guide](cli.md)). Copying a cut creates a distinct occurrence, not a shared mutable region. This changes neither the three-atom hypothesis nor the semantics of connections in other profiles.

Erasure weakens a conjunction; insertion strengthens one. Each enclosing cut reverses the implication direction, which is why erasure needs even depth and insertion odd depth. Double cuts cancel under Boolean negation. For iteration, consider the region containing the source conjunct: when the source is false, the conjunction is false before and after; when true, inserting that conjunct elsewhere inside the region adds a true conjunct. This reasoning requires that the source itself survive unchanged. Deiteration reverses that copy. Thus the last two rule families are tested for equivalence; erasure and insertion require only forward entailment.

`experiments/noncontradiction.yaml` replays A6 from the empty sheet and checks the endpoint by valuation. Conversely, `experiments/outward-copy.yaml` tests the tempting extension that copies an item *out of* its region. With A=false, `[A]` is true and `[A] A` is false. This is evidence against the extended rule, not just a rejected certificate. The affirming-consequent countermodel is retained separately.

Run `npm test -- tests/soundness.test.ts` for the bounded one-step experiment. Over A and B, with at most three atom/cut occurrences per input forest, the run enumerated 73 premises and 72 nonempty insertion payloads. It checked 10,011 legal certificates against their expected targets and all four Boolean valuations (40,044 checks), and rejected 1,603 invalid certificates. The bound applies to inputs, not to the expanded result of a rewrite.

A green run is evidence about this implementation on the enumerated domain, not a proof for arbitrary graph sizes, an argument for atom minimality, or an assessment of philosophical adequacy. Mutation tests and scoped Beta-0 soundness obligations remain open.
