# Essence and category — experiment 002

Research draft, not a metaphysical theorem or verified implementation. Uses point, connection, boundary; see atomic-calculus.md and bibliography.md.

## Category as shape predicate

A category C is a versioned predicate on a bounded graph G under an interpretation I. C(G) iff its required and forbidden patterns and constraints hold. A pattern is a graph with variables and typed ports. Match modes must be explicit: exact isomorphism, injective subgraph, induced subgraph, or other declared mapping. Preserve roles, types, scope and any declared metric. Node coordinates are irrelevant unless a metric is specified. Unlabelled shape can define structural categories, but does not establish domain semantics.

Initial grammar: match(P), not(C), and(C,D), or(C,D), count constraints; add reachability as an explicit operator for unbounded paths. Use finite closed graphs for the initial classifier. On partial knowledge, missing required or forbidden motifs may yield Unknown rather than false or true; local graph completeness must be declared. Nested graph conditions are established prior art [HAB2009]; class definitions and open-world semantics have precedent [OWL2012].

## Essence

Distinguish kind essence (constitutive definition of a category) from individual identity (persistence of a particular object). Define structural essence provisionally as a declared constitutive constraint system E_C such that C(G) iff G satisfies E_C. Its clauses should be independently motivated, and irredundancy can be checked by finding a model of all other clauses that violates the removed clause. Irredundant does not imply uniquely minimal or metaphysically correct.

Necessary consequence: C entails P. Constitutive clause: P is designated as part of the definition and justified as such. Necessity alone does not establish essence [FIN1994]. A triangle has three edges as a constitutive feature in a simple-graph definition; its chromatic number three is a derived consequence. Record definitional provenance separately from logical entailment.

An essential motif is a witness to a required pattern. Multiple witnesses may exist; loss of one witness does not necessarily destroy category membership. Negative, universal and alternative constraints mean essence need not be a single positive subgraph.

A transformation t preserves kind membership iff for every admissible G, C(G) implies C(t(G)) whenever t applies. Identity persistence requires a separate criterion. Do not define essence by membership-preserving transformations alone: this would be circular.

## Experiments (hand-derived)

E1: contains-triangle category, finite simple undirected graph. Match K3 injectively, extras allowed. Triangle with pendant edge passes. Delete pendant edge: still passes. Delete a triangle edge from that graph: fails. In K4, delete one edge: still passes because other triangle witnesses remain.
E2: exact triangle category: graph consists of three distinct vertices and all three edges, no extras. Triangle with pendant edge fails. Same pattern, different match mode.
E3: tree category: finite nonempty connected simple undirected graph with no cycles. Adding a fresh leaf preserves membership; joining existing nonadjacent vertices violates it. No fixed finite list of forbidden cycle motifs suffices for arbitrary graph size; use reachability or a quantified path condition.
E4: category C = contains triangle OR contains square cycle. A triangle and a chordless square each satisfy C; neither motif is individually necessary. Essence may be disjunctive.
E5: exact triangle entails contains triangle, which entails contains cycle. Reverse implications fail (pendant triangle, square). Category subsumption is implication of predicates, not mere label inheritance.
E6: three-node directed path can represent a causal chain or a succession of events depending on edge interpretation. Structural isomorphism alone cannot establish conceptual equivalence.
E7: model a parent as an entity with at least one interpreted parent-of relation. Removing one such link preserves category membership if another remains. A bare graph cannot determine biological, adoptive or legal parenthood without grounding and a declared definition. Unknown parent links in partial data do not prove non-parenthood.

## E1: witness-deletion result

Run `npm test -- tests/triangle-deletion.test.ts`. In the pendant fixture, deleting `ab` destroyed the only triangle; deleting `ad` preserved it. In K4, deleting an edge selected from a reported witness destroyed that witness, but two of the four distinct triangles survived. Different assignments to the same three vertices count as one triangle.

The matcher agreed with an independent vertex-triple oracle on all 76 labelled simple undirected graphs on zero through four vertices and all 205 single-edge deletions (vertices retained). The test compares both the membership verdict and the set of witnessed triangles. No disagreement was found in this bounded, closed-graph experiment; it does not test incomplete knowledge or establish a general account of essence.

## Hidden edges: absence versus ignorance

On a fixed, fully known vertex set, record each possible edge as present (`+`), absent (`-`), or unobserved (`?`), in vertex-pair order. Only unobserved edges vary between completions. These are experiment inputs, not new atoms. Run `npx --no-install tsx experiments/hidden-edge.ts` for JSON counts; add `--certificates` for one positive and one negative completion per ambiguous observation. Exit 0 means the survey completed with no unexpected mismatch; an unexpected mismatch raises an error and exits nonzero.

Across all 761 observations on zero through four vertices, the oracle examined 4,166 consistent observation/completion pairs. A triangle was forced in 94 observations, impossible in 273, and contingent in 394. The matcher, given only present edges and the global completeness flag, returned unknown in 221 impossible cases. It made no incorrect definite claim within the bound.

For example, on `abc` with pairs `ab, ac, bc`, `-??` rules out a triangle while `???` permits both outcomes. Both project to the same three points, no recorded edges, and `complete: false`. No decision rule on that projected input alone can distinguish them. This is an information limit of the projection, not evidence of unsound matching. See `tests/hidden-edge.test.ts` for the collision and checks on all ambiguous completions' certificates.

The survey now runs the production fixed-vertex classifier on each of the same observations and checks its verdict against the independent completion oracle, not just the aggregate totals. In the JSON report, `truth` counts oracle verdicts, `fixedVertices` counts classifier verdicts, and `conservativeUnknowns` still counts only the legacy projection's missed negatives. The fixed-vertex input recovered all 221 negatives without changing any of the 394 genuinely unknown verdicts.

## Next implementation

Implement exact and injective pattern matching on small finite graphs, Boolean constraints, witness certificates, explicit completeness and Unknown status, and mutation fixtures E1–E7. Then evaluate category subsumption via restricted constraint entailment; no general decision procedure is promised. Discover candidate definitions from examples, but require human review of counterexamples and constitutive commitments.
