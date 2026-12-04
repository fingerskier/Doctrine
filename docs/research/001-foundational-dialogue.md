# Research dialogue 001 — Doctrine foundations

**Period:** December 2–3, 2026 (conversation context).
**Participants:** Project founder and ChatGPT.
**Record type:** Abridged research dialogue, not a verbatim transcript. User prompts are reproduced; assistant responses are summarized to preserve the conceptual progression. UI diagrams, tool interactions and repetitive implementation detail are omitted. The original chat remains the source for exact assistant wording.

This is historical research material, not a normative specification. See the current documents and AGENTS.md for implementation guidance. Bibliographic attributions are maintained in ../bibliography.md; citations from the original chat are not portable.

## 1. Philosophical theorem proving

**Founder:** What would be the philosophical equivalent of LEAN proving?

**Assistant (summary):** Formal logic, computational metaphysics, formal epistemology and argumentation theory are relevant. A philosophical proof assistant should expose definitions, assumptions, derivations, objections and contexts. Deductive validity does not establish the adequacy of premises. A typed argument hypergraph could support dependency analysis, contradictions, countermodels, worldview comparison and belief revision. The goal is mechanical accountability, not automatic philosophical truth.

## 2. Meaning through structure

**Founder:** Seems to me that the difficult part is the formulation of premises- the typing/content of each node.  I was thinking the same thing about Mobius;  building each proof as a graph is intriguing...especially if we can imbue meaning from the structure like in Mobius but intentionally.

**Assistant (summary):** Distinguish intrinsic and compositional semantics. A proposition can itself be a graph, with typed predicates, shared variables, quantification and binding. Inference rules can be graph transformations. Required relationship roles can reveal unresolved conceptual dependencies (semantic debt). Distinguish topological, typed, semantic and logical equivalence. Peirce's existential graphs and Sowa's conceptual graphs are relevant precedents. Mobius should remain semantically agnostic; a conceptual reasoning layer can sit above it.

## 3. Founding Doctrine

**Founder:** I think we should build this as a distinct project- what do you think?  I'd like to flesh out the primitives like node types/shapes and edges (and maybe larger structures' meanings.)  I setup a repo to capture the work: [https://github.com/fingerskier/Doctrine.git](https://github.com/fingerskier/Doctrine.git)

**Assistant (summary):** Doctrine should be separate from Mobius, with a storage-independent semantic grammar. Initial candidate sorts included constants, variables, predicates, operators, binders and holes. Edge roles carry ordering, direction, cardinality and scope. Larger motifs include dyads, joint relations, inference patterns and reusable composites. Verification progresses from structural integrity through typing, deductive validity, model analysis and epistemic review. The initial documents proposed many-sorted first-order reasoning as a candidate profile, not a universal foundation.

## 4. The minimum semantic alphabet

**Founder:** what do you propose for the minimum semantic alphabet

**Assistant (summary):** Candidate semantic capabilities: reference, distinction, relation, composition, binding and assertion. Underneath these, propose three structural atoms: point, connection, boundary. Boundary introduces containment and scope. With an explicit classical profile, juxtaposition and negative cuts can express propositional operators, as in Peirce's Alpha graphs. Quantified graphs require binding and shared reference. The three atoms are a hypothesis, not a demonstrated irreducible basis.

Propose a semantic periodic table (structural, semantic, logical, ontological, philosophical and systemic generations) and intentional topology (assigning declared compositional meanings to graph features). Shape alone is insufficient; grounding, interpretation and primitive commitments remain necessary. A cycle need not mean recursion and a branch need not mean disjunction.

## 5. Atomic experiments and prior art

**Founder:** yes, I think we explore those *atoms* of point, connection and boundary as the building blocks of all else.  I really like the semantic periodic table and the intentional topology is probably a useful toolbox.  shall we do a few experiments building from the atoms in mini-proofs?  also, need to make sure we track prior art in a bibliographic document and citations (if any.)

**Assistant (summary):** Establish Alpha-0: root juxtaposition is conjunction; a cut negates its contents. Empty region is true; empty cut false. A [B] inside a cut denotes implication when written [A [B]]. Modus ponens has the rewrite certificate A [A [B]] -> A [[B]] -> A B -> B (deiteration, double-cut elimination, erasure). Affirming the consequent fails under A=false, B=true. These logical operations inherit Peirce's work, rather than being Doctrine inventions.

A candidate Beta-0 profile adds explicit entity points and predicate argument connections. Two predicates sharing one referent differ from two independently quantified referents. Separate occurrence IDs do not imply different denotations. Universal propositions can be represented as negated existential counterexamples; native quantifier rewrites remain unresolved.

Create atomic-calculus.md, semantic-topology.md and bibliography.md. Track Peirce, Roberts, Shin, Sowa and Milner (bigraph place/link separation). Distinguish inherited methods, adaptations and conjectures. Next potential experiments: identity, essence, category and causation.

## 6. Essence and shape-defined categories

**Founder:** I like that- can we codify *essence* using our system?  I also like the notion of defining a category buy shape [arrangement of node and edges].

**Assistant (summary):** A category is a predicate over a bounded graph under an explicit interpretation, with required/forbidden motifs, constraints and alternatives. Distinguish exact, induced and subgraph matching. An essential motif is a witness to a required condition, but a particular witness may be replaceable. A graph containing multiple triangles can lose one triangle and retain membership. The essence may be a pattern rather than specific atoms.

Distinguish constitutive essence, structural invariance and individual identity persistence. Necessary consequences are not automatically constitutive (Kit Fine's essence/modality distinction). Negative and disjunctive constraints mean essence need not be a single positive subgraph. Category subsumption is entailment between membership predicates. Partial observations may yield unknown rather than false.

Propose match, extract, reduce, mutate, generalize, specialize, subsume and counterexample operations. Agency provides a possible philosophical test: alternative definitions differ in whether intention, action, effects and consciousness are required. Such formalization exposes disagreements but cannot settle them by shape alone.

Create essence-and-category.md and extend bibliography with Fine, Habel/Pennemann and OWL.

## 7. From theory to tooling

**Founder:** I'd like to move forward by, perhaps, building some tooling and running experiments from the CLI- thoughts?  Is the repo established enough for that?

**Assistant (summary):** Yes: build a deterministic CLI research laboratory rather than continue speculative design or build a full GUI. Proposed TypeScript/Node, Commander, YAML/JSON, Zod, Vitest and in-memory structures, with Graphviz later. Prioritize certificate verification over automated proof discovery. Treat experiments as first-class artifacts with hypotheses, inputs, operations, expected/observed results, counterexamples, conclusions and citations. Make the semantic periodic table machine-readable eventually.

Roadmap: atomic kernel; structural algebra; logical kernel; semantic composition; philosophical laboratory; AI-assisted formulation. Failed experiments should be preserved as evidence.

## 8. Implementation handoff

**Founder:** shall we update the repo with the structure and tools you outlined and I'll switch over to CLI

**Assistant (summary):** Bootstrapped a TypeScript starter on main with atomic schemas and validation, restricted flat undirected graph matching, Alpha-0 parser/evaluator, truth-table countermodels, three proof rewrite rules, CLI, two experiments, fixtures and ten tests. Added AGENTS.md and docs/cli.md. Build and tests had not been executed at handoff; license undecided. Next steps: build/test, complete Alpha operations, independently test soundness, add mutation and essence experiments, then scoped Beta-0. No claim of verified general calculus.

## 9. Preserving the research history

**Founder:** should we record this conversation transcript in the repo?

**Decision:** Preserve an abridged research dialogue separately from normative specifications, with clear provenance and limitations. A verbatim export may be added later if available and appropriate for publication. Maintain bibliography and design decisions alongside executable experiments.

## Outstanding hypotheses

- Are point, connection and boundary a useful or irreducible native structural alphabet?
- Which semantic motifs can be derived without additional interpretive primitives?
- Can constitutive category constraints be discovered or reduced through mutation and counterexamples?
- Which semantic features require external grounding?
- How far can structural rewrite certificates support philosophical reasoning beyond classical logic?

These remain open research questions, not established results.
