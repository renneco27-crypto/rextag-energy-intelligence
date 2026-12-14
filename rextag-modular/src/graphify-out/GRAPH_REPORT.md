# Graph Report - src  (2026-12-14)

## Corpus Check
- 1 files · ~2,843 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 88 nodes · 147 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `69f9df4b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- NS
- wS
- yS
- app.js
- .loop
- eb
- Yx
- hb
- Sb

## God Nodes (most connected - your core abstractions)
1. `Yx` - 16 edges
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
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 0 → community 1_
- `xb()` --indirect_call--> `kS()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 0 → community 75_
- `xb()` --indirect_call--> `hb()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 85 → community 75_
- `uS()` --calls--> `NS()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 2 → community 0_
- `wS()` --calls--> `yS()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 2 → community 1_

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "NS"
Cohesion: 0.33
Nodes (6): fb(), iS(), kS(), NS(), rS(), zS()

### Community 1 - "wS"
Cohesion: 0.50
Nodes (5): aS(), bS(), eS(), lS(), wS()

### Community 2 - "yS"
Cohesion: 0.40
Nodes (5): dS(), fS(), uS(), vS(), yS()

### Community 11 - "app.js"
Cohesion: 0.09
Nodes (20): cS, db, gb, gS, hS, jx, mb, mS (+12 more)

### Community 57 - ".loop"
Cohesion: 0.43
Nodes (3): Bx(), Vx(), zx()

### Community 58 - "eb"
Cohesion: 0.14
Nodes (5): eb, Gx(), Hx(), nb(), Wx()

### Community 75 - "Yx"
Cohesion: 0.18
Nodes (8): _b(), bb(), Kx(), OS(), RxSiteHost(), vb(), xb(), Yx

### Community 85 - "hb"
Cohesion: 0.33
Nodes (7): ab(), cb(), hb(), ib(), lb(), qS(), rb()

## Knowledge Gaps
- **20 isolated node(s):** `jx`, `Xx`, `qx`, `tS`, `sS` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 32 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Yx` connect `Yx` to `.loop`, `eb`, `app.js`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Why does `eb` connect `eb` to `app.js`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Why does `Sb` connect `Sb` to `app.js`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `xb()` (e.g. with `bb()` and `_b()`) actually correct?**
  _`xb()` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `jx`, `Xx`, `qx` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `eb` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._