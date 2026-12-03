# Primitives and structural semantics (draft 0.1)

## Three layers

1. Structural: vertices, typed directed incidences, hyperedges, named subgraphs and boundaries.
2. Formal: a grammar assigning sorts, arities, binding and composition rules to structures.
3. Interpretive: a mapping from symbols to a domain, relations and truth conditions. Natural-language glosses aid humans but do not determine formal validity.

A semantic shape is a typed, role-labelled graph with an interface. Its meaning is compositional relative to an interpretation, not inferred from unlabelled geometry.

## Candidate kernel

| Node sort | Meaning | Required structure |
|---|---|---|
| Sort | Domain of admissible terms | Symbol or explicit definition |
| Constant | Named term | Declared sort |
| Variable | Scoped term placeholder | Sort and binder or free-variable declaration |
| Predicate | Relation signature | Ordered argument sorts, result Prop |
| Function | Term constructor | Ordered argument sorts, result sort |
| Application | Predicate/function applied to terms | Callee and ordered arguments matching signature |
| Operator | Logical constructor | Operator-specific operand roles |
| Binder | Quantified expression | Bound variable and body |
| Hole | Unresolved expression | Expected sort; cannot be certified |

Prop is the sort of propositions. Terms and propositions are distinct. A concept may be a sort, predicate, term or named composite; these readings must not be silently conflated.

A definition is a declaration relating a symbol to a well-typed expression, not necessarily a new logical primitive. A primitive is explicitly declared without a defining expression. Avoid requiring all symbols to be defined recursively.

## Incidence roles

| Role | Source → target | Constraint |
|---|---|---|
| hasSort | term → sort | exactly one |
| callee | application → signature | exactly one |
| arg[i] | application → expression | ordered, exactly one per signature slot |
| operand | negation → proposition | exactly one |
| antecedent / consequent | implication → proposition | one each |
| left / right | binary operator → expression | one each, sorts checked |
| binds | binder → variable | one in v0.1 |
| body | binder → proposition | one |
| defines | declaration → expression | one; sort checked |
| member | context → declaration/assertion | explicit scope |

Use role labels, not screen coordinates, to establish direction and argument order. Incidences may be reified when they need identity or provenance. An n-ary relation is an application with role-labelled ports, not a collection of independent binary facts.

## Canonical motifs

| Shape | Formal meaning |
|---|---|
| Unary application | P(a) |
| Ordered binary application | R(a,b) |
| Negation with operand port | not P |
| Binary conjunction | P and Q |
| Binary disjunction | P or Q |
| Implication with asymmetric ports | P implies Q |
| Binder + variable + body | forall x.P(x) or exists x.P(x) |
| Equality with same-sort operands | a = b |
| Named open subgraph with typed ports | reusable expression template |
| Closed proposition graph | proposition without free variables |
| Inference hyperedge with input premises, output and rule witness | candidate proof step, subject to checking |

A triangle is not intrinsically conjunction, causation or inference. A simplex may represent joint participation only under a declared schema. In particular a hyperedge does not entail all pairwise relations among its members. Larger motifs acquire semantics through a versioned grammar and interpretation.

## Composition

Subgraphs expose typed ports. Composition connects compatible ports and checks scope; substitutions must avoid variable capture. Shared subgraphs may represent repeated expressions, but sharing must not change binding. Draft graphs may contain typed holes; certified expressions may not.

Example: every human is mortal.

    forall x:Entity
      implies
        antecedent: Human(x)
        consequent: Mortal(x)

The relation signatures Human: Entity -> Prop and Mortal: Entity -> Prop are declared separately. The universal binder owns the variable; both applications refer to it. No assertion that humans exist follows merely from this formula.

## Identity and equivalence

Keep persistent identity separate from structural fingerprints. Distinguish untyped topology, typed role-preserving isomorphism, alpha-equivalence, definitional equality and logical equivalence. Do not equate concepts on graph similarity or embeddings alone. Logical equivalence depends on context and is not generally decidable for unrestricted first-order logic.

Normalize binder names and preserve ordered roles for canonical expression fingerprints. Treat commutativity as a declared law or checked normalization, not an arbitrary graph permutation.

## Extensions (not kernel commitments)

Events, processes, agency, time, causality, modality, obligation, belief, testimony, evidence and analogy are candidate domain modules. Each requires explicit signatures and interpretation. A relation named causes is not a causal inference rule.

## Open design questions

- Can port graphs express all required binding without a separate scope tree?
- Which primitives can be reduced without sacrificing clarity?
- Should structural length, orientation or dimension carry formal semantics? Only under a declared metric/algebra; layout is otherwise presentation.
- How can alternative definitions share a lexical label without sharing semantic identity?
- What graph motifs permit tractable matching and normalization?
