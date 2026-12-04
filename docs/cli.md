# CLI laboratory

Node 22+, npm install, npm run build, npm test. Run npm run cli -- --help or node dist/cli/index.js --help. Optional npm link exposes doctrine globally.

Examples:
    npm run cli -- validate fixtures/triangle.yaml
    npm run cli -- classify fixtures/triangle.yaml --category fixtures/triangle-category.yaml
    npm run cli -- experiment experiments/modus-ponens.yaml
    npm run cli -- experiment experiments/affirming-consequent.yaml
    npm run cli -- countermodel 'B [A [B]]' A
    npm run cli -- evaluate '[A [B]]' --valuation '{"A":true,"B":false}'

JSON or YAML inputs; JSON outputs. Exit 0 for successful command (including countermodel discovery or classification nonmembership); 1 for failed expected experiment or failed proof; 2 for caught validation/runtime errors. Commander handles argument errors separately.

Caught validation/runtime errors produce a JSON `error` string on stderr (exit 2). A legal sequence that ends at the wrong conclusion produces `valid: false` (exit 1 for `verify`); an illegal step is a validation error.

## Fixed-vertex observations

`classify` (and the `graph` input to a `category` experiment) also accepts `kind: fixed-vertices`. Supply `vertices` as the exhaustive list of point IDs and `present` and `absent` as lists of undirected endpoint pairs; use `[]` for no evidence. Every unlisted pair is unknown. Loops, unknown endpoints, repeated vertices or pairs, and conflicting evidence are errors (exit 2). The observation is not itself an atomic graph; `validate` and `inspect` still take graphs.

    npm run cli -- classify fixtures/triangle-observation.yaml --category fixtures/triangle-category.yaml

This returns `unsatisfied`: although `bc` is unknown, `ac` is absent and no other vertex exists. With `absent: []` it returns `unknown`. For positive subgraph patterns a match on present edges is guaranteed; failure even with every unobserved edge added rules out the pattern. Otherwise the answer is unknown. Only guaranteed matches yield witnesses. All three verdicts exit 0. Exact mode is rejected for this format; legacy graphs retain their existing behavior.

## Alpha-0 certificates

`premises` is an array of expression strings, juxtaposed at the root; `conclusion` is one expression string and `steps` is an ordered array. Every step has `rule`, `region` and `index`. Paths and indices are zero-based in the graph **before this step**, not in a canonical ordering. `[]` is the root path. An item index selects an existing sibling; a gap index can also equal the number of siblings (append). Indices and counts are nonnegative integers.

| Rule | Target and additional fields |
|---|---|
| `erase` | Remove one item at even depth. |
| `insert` | At odd depth, insert the nonempty parsed forest `expression` at a gap. |
| `iterate` | Insert a fresh copy of the item at `sourceRegion`, `sourceIndex` into a gap. The source region is the target region or its ancestor; the target cannot lie inside the source item. |
| `deiterate` | Remove one item with a matching, distinct source occurrence under the same scope restriction. Matching ignores sibling order, not multiplicity. |
| `double-cut-intro` | Wrap `count` consecutive siblings starting at `index` in two cuts. Zero wraps the empty selection at a gap. |
| `double-cut` | Remove an outer cut whose only child is another cut; splice the inner contents into the parent. |

`valid` compares the replayed endpoint with the conclusion modulo sibling order. `semanticCheck` independently tests entailment of the claimed conclusion from the original premises (at most 16 distinct symbols). It does not certify intermediate steps. See `experiments/noncontradiction.yaml` for a replay from empty premises.

`verify` and `proof` experiments limit the combined premises, each rewritten state, and the conclusion to 16,384 printed characters and 64 nested cuts (root depth 0). The whole trace has a separate budget of 262,144 units: each snapshot costs its printed length plus one, including the initial snapshot and empty sheets. Names, brackets and separating spaces all count. The verifier measures the proposed rewrite before cloning a copied item or printing its snapshot. Exceeding a limit is a resource error (exit 2, no partial trace), not a logical verdict. These are replay limits, not limits on reading or parsing input files.

The matcher is restricted to flat simple undirected graphs, at most 20 points and 8 pattern points with a search budget; witness counts distinguish embeddings from unique vertex sets (not unique edge sets). Partial graphs return unknown for absent motifs and exact matches. No automatic theorem search, quantifier proof checking, graph mutation, rendering or TUI yet.
