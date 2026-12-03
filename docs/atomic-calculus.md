# Atomic calculus — experiment 001

Status: hand-derived research draft. No implementation, machine verification, completeness proof for Doctrine or minimality claim.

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
epsilon -> [[]] (DC around empty region) -> [[ ] A] (I into outer cut) is not the desired result; instead use iteration inside a cut with a matched occurrence:
epsilon -> [[]] (DC around empty region) -> [[A] A] (replace empty inner region with A via a permitted sequence only if independently justified).
Do not certify this proposed sequence. Use the following independently valid construction: epsilon -> [[]] (DC); insert A in depth 1 to obtain [A []]; insert A inside the depth-1 region of a separate derivation only under valid rules. The target [A [A]] is a tautology by truth evaluation; a rewrite certificate can be constructed from epsilon -> [[]] -> [A []] -> [A [A]] by IT of A into the empty inner cut. This last step copies A from depth 1 to depth 2. Final certificate: DC, I, IT. Earlier exploratory alternatives are not certificates.

## Profile Beta-0 candidate (not a verified rewrite calculus)

Entity point x with declaration in region r introduces an existentially bound variable in r. Predicate occurrence point with ordered argument connections denotes application. A point bound in ancestor region may be referenced in descendant; a local point may not escape its scope. Interpret each region as existential closure of local entity points over the conjunction of its predicate occurrences and negated child regions. Use nonempty domain, declared predicate signatures, no unique-name assumption. This is a Doctrine candidate encoding motivated by Beta identity lines, not an exact transcription of Peirce Beta [SEP-EG].

B1: root declares x; Human(x), Mortal(x) share x. Meaning exists x (Human(x) AND Mortal(x)). Existential projection entails exists x Human(x).

B2: separate x,y with Human(x), Mortal(y) means exists x,y (Human(x) AND Mortal(y)). Does not entail B1: domain {h,m}, Human={h}, Mortal={m}. Merging points is not a generally valid inference. Different point IDs need not denote different entities.

B3: outer cut declares x with Human(x) and nested cut Mortal(x). Meaning NOT exists x (Human(x) AND NOT Mortal(x)), classically equivalent to forall x (Human(x) -> Mortal(x)). Add root Human(s) with declared constant s; universal instantiation and implication elimination yield Mortal(s). This is a reference first-order proof, not a certified Beta-0 graph rewrite sequence.

B4: root has negated child declaring x and Human(x): NOT exists x Human(x). Compare root declaring x with negated child Human(x): exists x NOT Human(x). Domain {h,m}, Human={h} distinguishes them. Scope is semantic, not layout.

## Findings

Alpha requires only points and boundaries plus juxtaposition and valuation. Connections express explicit shared arguments and relations in Beta-0; their strict necessity is unproved. Identity merging, scope movement and arbitrary edge insertion are unsafe. An inferred proposition must retain its context and proof certificate outside its expression graph.

Next: deterministic Alpha-0 evaluator and local rewrite verifier, exhaustive small truth tables, mutation tests, scoped Beta-0 grammar and soundness obligations. Do not extend to causality, modality or knowledge before their interpretations are specified.
