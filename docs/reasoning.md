# Reasoning and epistemic contexts (draft 0.1)

## Distinct objects

A proposition is a well-formed expression of sort Prop. An assertion is a contextual commitment to a proposition (by an agent, source or theory). A premise is an assertion or local assumption used in a derivation, not a different kind of proposition. Evidence is a sourced observation or argument offered in support of an assertion. A proof is a checked derivation under a named calculus and context.

Represent assertion provenance, justification, confidence and challenge status independently. Never treat confidence as proof or missing evidence as falsity.

## Contexts

A context contains versioned vocabulary, definitions, assumptions and a calculus identifier. Import is explicit and checked for conflicting declarations; identical spelling does not imply identical concepts. Proof judgments have the form Gamma |- P. A proof valid in Gamma cannot be reused unconditionally in another context. Assumption discharge and variable scope must be explicit.

Keep contradictory contexts separate; classical explosion is not a useful default for merging beliefs. Paraconsistent and defeasible logics may be independent future profiles, not silent modifications of the kernel.

## Proof graph

Each inference is an identifiable hyperedge or reified node with:
- ordered or named premise ports referencing judgments;
- conclusion judgment;
- rule identifier and version;
- substitution and any discharged assumptions;
- certificate or sufficient witness for deterministic checking.

A proof is a finite acyclic dependency graph of checked steps in v0.1. Reuse of a proven lemma is explicit. Store source assertions separately from derived judgments. Revisions invalidate dependent certificates, not historical records.

Example:

    context: Human(s), forall x (Human(x) -> Mortal(x))
    step 1: universal elimination at s -> Human(s) -> Mortal(s)
    step 2: implication elimination using Human(s), step 1 -> Mortal(s)

Graph matching proposes applicable rules. A small checker must verify types, scope, substitutions and side conditions. Rewrites must preserve the claimed judgment; matching a visually similar shape is insufficient.

## Interpretation and formulation

A model assigns domains to sorts, elements to constants, functions to function symbols and relations to predicates. Truth is evaluated relative to that model. A checked deduction establishes entailment under a sound calculus, not whether its assumptions describe reality.

Preserve natural-language source spans and alternative formalizations. Example: consciousness is the capacity to experience one's environment. Candidate form: Conscious(x) iff CapacityForExperience(x, EnvironmentOf(x)). This requires a domain, signatures and a choice about what capacity and experience mean. It is a candidate definition, not an established fact. Rival interpretations remain distinguishable.

Semantic debt comprises unresolved holes, ambiguous referents, ungrounded empirical claims and unexplained primitives. Declared primitives are legitimate; their interpretive commitments should remain visible. Structural completeness is necessary for certification, not sufficient for philosophical adequacy.

## Verification ladder

1. Graph integrity: valid endpoints and roles.
2. Well-formedness: grammar, arity, sorts, binding.
3. Definition integrity: declared references and non-circular expansion in initial profile.
4. Deductive validity: checked proof under explicit assumptions.
5. Model analysis: countermodels or consistency checks where supported; unknown is a valid result.
6. Epistemic review: evidence, adequacy of definitions, objections and competing interpretations. Not certified merely by the proof kernel.

## MVP

Implement a small many-sorted first-order natural deduction profile, initially implication, conjunction and universal quantification; expand to other operators only with checked rules. Use finite proof certificates and deterministic validation. No commitment to complete automated theorem search.

Acceptance fixtures:
- valid syllogism;
- reject affirming the consequent;
- reject unbound variables and ill-sorted application;
- reject variable capture during substitution;
- reject circular proof dependencies;
- demonstrate same shape with different predicates;
- preserve two distinct definitions of experience;
- show invalidation after assumption revision;
- exhibit a finite countermodel to an invalid inference.

Start with an in-memory graph and portable serialization; defer storage adapter, UI, AI formalization and automated search. Compare with Peirce existential graphs, Sowa conceptual graphs, typed term graphs, natural deduction and argumentation frameworks as research precedents. Evaluate Lean interoperability as an optional independent verification route.

Open questions: choice of classical vs intuitionistic extensions; meaning of identity across contexts; treatment of empirical and normative reasoning; handling recursive definitions and proof objects as first-class terms.
