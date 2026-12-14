# Graph Report - src  (2026-12-14)

## Corpus Check
- 1 files · ~16,702 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 92 nodes · 150 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `527d17ae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- Yx
- eb
- xb
- ab
- hb
- wS
- NS
- Sb

## God Nodes (most connected - your core abstractions)
1. `Yx` - 20 edges
2. `xb()` - 13 edges
3. `eb` - 10 edges
4. `NS()` - 7 edges
5. `wS()` - 6 edges
6. `Vx()` - 5 edges
7. `zx()` - 4 edges
8. `Bx()` - 4 edges
9. `aS()` - 4 edges
10. `yS()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `xb()` --indirect_call--> `kS()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 7 → community 3_
- `xb()` --calls--> `Yx`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 1 → community 3_
- `iS()` --calls--> `NS()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 6 → community 7_
- `hb()` --calls--> `NS()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 7 → community 5_
- `cb()` --calls--> `ab()`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/app.js  _Bridges community 4 → community 5_

## Import Cycles
- None detected.

## Communities (9 total, 1 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.09
Nodes (20): cS, db, gb, gS, hS, jx, mb, mS (+12 more)

### Community 1 - "Yx"
Cohesion: 0.19
Nodes (4): Bx(), Vx(), Yx, zx()

### Community 2 - "eb"
Cohesion: 0.14
Nodes (5): eb, Gx(), Hx(), nb(), Wx()

### Community 3 - "xb"
Cohesion: 0.20
Nodes (7): _b(), bb(), Kx(), OS(), RxSiteHost(), vb(), xb()

### Community 4 - "ab"
Cohesion: 0.67
Nodes (4): ab(), ib(), qS(), rb()

### Community 5 - "hb"
Cohesion: 0.67
Nodes (3): cb(), hb(), lb()

### Community 6 - "wS"
Cohesion: 0.33
Nodes (7): aS(), bS(), eS(), iS(), lS(), rS(), wS()

### Community 7 - "NS"
Cohesion: 0.22
Nodes (9): dS(), fb(), fS(), kS(), NS(), uS(), vS(), yS() (+1 more)

## Knowledge Gaps
- **20 isolated node(s):** `jx`, `Xx`, `qx`, `tS`, `sS` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 36 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Yx` connect `Yx` to `app.js`, `eb`, `xb`?**
  _High betweenness centrality (0.266) - this node is a cross-community bridge._
- **Why does `eb` connect `eb` to `app.js`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Why does `Sb` connect `Sb` to `app.js`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `xb()` (e.g. with `bb()` and `_b()`) actually correct?**
  _`xb()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `jx`, `Xx`, `qx` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `eb` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._