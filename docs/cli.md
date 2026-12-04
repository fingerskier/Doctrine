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

Proof certificates use zero-based region paths and item indices, relative to the current graph. Root is []. Only three rewrite rules implemented. Truth-table checking is independent and limited to 16 symbols. Matcher is restricted to flat simple undirected graphs, at most 20 points and 8 pattern points with a search budget; witness counts distinguish embeddings from unique vertex sets (not unique edge sets). Partial graphs return unknown for absent motifs and exact matches. No automatic theorem search, quantifier proof checking, graph mutation, rendering or TUI yet. See AGENTS.md for next milestones. No license chosen yet.
