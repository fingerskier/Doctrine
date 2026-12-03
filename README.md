# Doctrine

Philosophical formulation hypergraph system — a graph-native formal language for conceptual reasoning.

Doctrine investigates how meaning can be intentionally constructed from typed primitives, compositional structures and explicit interpretations, and how arguments built from them can be mechanically checked.

## Design commitments

- Formal composition contributes to meaning; shape alone is not meaning.
- Propositions, assertions, evidence and proofs are distinct.
- Logical validity does not establish the truth of premises.
- Competing definitions and worldviews coexist without silently merging assumptions.
- AI may propose formalizations but cannot certify them by assertion.
- Incomplete concepts are first-class drafts, not valid proofs.

Doctrine is independent of storage. [Mobius](https://github.com/WyrdDB/Mobius) is a candidate backend, not a required dependency.

## Research documents

- [Primitives and structural semantics](docs/primitives.md)
- [Reasoning and epistemic contexts](docs/reasoning.md)

- [Atomic calculus and mini-proofs](docs/atomic-calculus.md)
- [Semantic periodic table and intentional topology](docs/semantic-topology.md)
- [Bibliography and prior art](docs/bibliography.md)

- [Essence and structural categories](docs/essence-and-category.md)

## Initial milestone

Specify a small typed graph calculus and its interpretation, then implement a deterministic validator and proof checker. Test classical syllogisms, ambiguous definitions, competing accounts of consciousness and counterexamples.

Status: research/design draft v0.1; no implementation or universal ontology claimed.
