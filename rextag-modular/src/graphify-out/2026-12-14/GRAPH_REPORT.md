# Graph Report - src  (2026-12-14)

## Corpus Check
- 4 files · ~20,576 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 98 nodes · 154 edges · 12 communities (8 shown, 4 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e19a9f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- Yx
- eb
- xb
- hb
- NS
- wS
- yS
- Sb
- ASSETS_MANIFEST.md
- oil-well-opt.GLB_INSPECT.md
- SYMBOL_GRAPH.md

## God Nodes (most connected - your core abstractions)
1. `Yx` - 20 edges
2. `xb()` - 14 edges
3. `eb` - 10 edges
4. `NS()` - 7 edges
5. `wS()` - 6 edges
6. `Vx()` - 5 edges
7. `hb()` - 5 edges
8. `zx()` - 4 edges
9. `Bx()` - 4 edges
10. `aS()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `aS()` --indirect_call--> `rS()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 5 → community 6_
- `xb()` --indirect_call--> `kS()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 5 → community 3_
- `xb()` --indirect_call--> `hb()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 4 → community 3_
- `xb()` --calls--> `Yx`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 1 → community 3_
- `uS()` --calls--> `NS()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 7 → community 5_

## Import Cycles
- None detected.

## Communities (12 total, 4 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.09
Nodes (20): cS, db, gb, gS, hS, jx, mb, mS (+12 more)

### Community 1 - "Yx"
Cohesion: 0.21
Nodes (4): Bx(), Vx(), Yx, zx()

### Community 2 - "eb"
Cohesion: 0.14
Nodes (5): eb, Gx(), Hx(), nb(), Wx()

### Community 3 - "xb"
Cohesion: 0.18
Nodes (7): _b(), bb(), Kx(), OS(), RxSiteHost(), vb(), xb()

### Community 4 - "hb"
Cohesion: 0.33
Nodes (7): ab(), cb(), hb(), ib(), lb(), qS(), rb()

### Community 5 - "NS"
Cohesion: 0.33
Nodes (6): fb(), iS(), kS(), NS(), rS(), zS()

### Community 6 - "wS"
Cohesion: 0.50
Nodes (5): aS(), bS(), eS(), lS(), wS()

### Community 7 - "yS"
Cohesion: 0.40
Nodes (5): dS(), fS(), uS(), vS(), yS()

## Knowledge Gaps
- **23 isolated node(s):** `jx`, `Xx`, `qx`, `tS`, `sS` (+18 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 42 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Yx` connect `Yx` to `app.js`, `eb`, `xb`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **Why does `eb` connect `eb` to `app.js`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `Sb` connect `Sb` to `app.js`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `xb()` (e.g. with `bb()` and `_b()`) actually correct?**
  _`xb()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `jx`, `Xx`, `qx` to the rest of the system?**
  _23 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `eb` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._