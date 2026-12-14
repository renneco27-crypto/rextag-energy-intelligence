# Graph Report - src  (2026-12-14)

## Corpus Check
- 4 files · ~19,853 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 219 nodes · 271 edges · 36 communities (15 shown, 21 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `99fcf2a0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- Yx
- eb
- UI: end end
- Kx (ReactComponent | Flagship Solutions, Gas Siting for Data Centers, High-capacity gas tie-ins, substations &  | <header>, <div>, <a>, <span>, useState)
- UI: number
- $x (ReactComponent | 0 0 32 32, aria-hidden, circle, 1.7 | <svg>, <rect>, <circle>, <path>)
- vb (ReactComponent | Upstream Oil and Gas, 5M+ oil & gas wells, permits, completions, production & basin acreag | <section#s8>, <div>, <button>, <span>, useState)
- xb
- ASSETS_MANIFEST.md
- oil-well-opt.GLB_INSPECT.md
- SYMBOL_GRAPH.md
- bb (ReactComponent | requestAnimationFrame, cancelAnimationFrame | useEffect)
- PS (Function | target, container)
- Wx (ReactComponent | canvas, pipelines | <canvas>)
- $S (Function)
- ab (Function)
- BS (Function)
- Bx (Function)
- CS (Function)
- ES (Function)
- GS (Function)
- Gx (MathOrGeometryHelper)
- Hx (MathOrGeometryHelper)
- JS (Function)
- nb (Function)
- RS (Function)
- tb (Function)
- TS (Function)
- Vx (Function)
- XS (Function)
- YS (Function)
- zx (MathOrGeometryHelper)
- 3D Model GLB: oil-well-opt.glb
- Site Payload: rx-site-payload.js (4,607 lines)
- UI: resize

## God Nodes (most connected - your core abstractions)
1. `Yx` - 25 edges
2. `eb` - 13 edges
3. `xb()` - 13 edges
4. `NS()` - 7 edges
5. `Sb` - 7 edges
6. `UI: number` - 7 edges
7. `wS()` - 6 edges
8. `UI: end end` - 6 edges
9. `UI: start start` - 6 edges
10. `3D Model GLB: oil-well-opt.glb` - 6 edges

## Surprising Connections (you probably didn't know these)
- `NS (Function | function, object)` --displays_ui--> `UI: function`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/SYMBOL_GRAPH.md
- `IS (ReactComponent | start start, end end, 35,000, change | <section#s2>, <div>, <p>, <h2#rx-orbit-asset>, useState)` --displays_ui--> `UI: getBBox`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/SYMBOL_GRAPH.md
- `Yx` --loads_3d_model--> `3D Model GLB: oil-well-opt.glb`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/oil-well-opt.GLB_INSPECT.md
- `Yx` --displays_ui--> `UI: high-performance`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/SYMBOL_GRAPH.md
- `Yx` --displays_ui--> `UI: /textures/starfield.jpg`  [EXTRACTED]
  rextag-modular/src/app.js → rextag-modular/src/SYMBOL_GRAPH.md

## Import Cycles
- None detected.

## Communities (36 total, 21 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.07
Nodes (43): ab(), aS(), bS(), cb(), cS, db, dS(), eS() (+35 more)

### Community 1 - "Yx"
Cohesion: 0.17
Nodes (7): Bx(), Vx(), Yx, zx(), UI: high-performance, UI: /textures/starfield.jpg, UI: (prefers-reduced-motion: reduce)

### Community 2 - "eb"
Cohesion: 0.11
Nodes (10): eb, Gx(), Hx(), nb(), Wx(), NS (Function | function, object), VS (Function | object), UI: getBBox (+2 more)

### Community 3 - "UI: end end"
Cohesion: 0.18
Nodes (17): fb (ReactComponent | start start, end end, testid:scene-07-stage-card-invert, section | <section#s7>, <div>, <p>, <h2>, useState), hb (ReactComponent | start start, end end, -40% 0px -40% 0px, testid:scene-06-layer-peel | <section#s6>, <div>, <p>, <h2>, useState), IS (ReactComponent | start start, end end, 35,000, change | <section#s2>, <div>, <p>, <h2#rx-orbit-asset>, useState), KS (Function), US (ReactComponent | start start, end end, testid:scene-03-wind-farm, section | <section#s3>, <h2>, <span>, <br>), ZS (Function), UI: testid:scene-06-layer-peel, UI: section (+9 more)

### Community 4 - "Kx (ReactComponent | Flagship Solutions, Gas Siting for Data Centers, High-capacity gas tie-ins, substations &  | <header>, <div>, <a>, <span>, useState)"
Cohesion: 0.22
Nodes (9): Kx (ReactComponent | Flagship Solutions, Gas Siting for Data Centers, High-capacity gas tie-ins, substations &  | <header>, <div>, <a>, <span>, useState), OS (ReactComponent | Solar Siting, Solar Farm Siting, Data Centers, Gas Siting for Data Centers | <div>, <p>, <button>, <span>, useState), UI: Solar Siting, UI: substations & fiber, UI: Solar Farm Siting, UI: High-capacity gas tie-ins, UI: Flagship Solutions, UI: Gas Siting for Data Centers (+1 more)

### Community 5 - "UI: number"
Cohesion: 0.17
Nodes (16): AS (Function | function), DS (Function), fS (Function | number, string), HS (Function | string), ib (Function | number, string, No valid elements provided., function), lb (ReactComponent | function, number | useState, useEffect), QS (Function | number), rb (MathOrGeometryHelper | string, keyframes, easeOut, function) (+8 more)

### Community 6 - "$x (ReactComponent | 0 0 32 32, aria-hidden, circle, 1.7 | <svg>, <rect>, <circle>, <path>)"
Cohesion: 0.40
Nodes (5): $x (ReactComponent | 0 0 32 32, aria-hidden, circle, 1.7 | <svg>, <rect>, <circle>, <path>), UI: circle, UI: 0 0 32 32, UI: 1.7, UI: aria-hidden

### Community 7 - "vb (ReactComponent | Upstream Oil and Gas, 5M+ oil & gas wells, permits, completions, production & basin acreag | <section#s8>, <div>, <button>, <span>, useState)"
Cohesion: 0.40
Nodes (5): vb (ReactComponent | Upstream Oil and Gas, 5M+ oil & gas wells, permits, completions, production & basin acreag | <section#s8>, <div>, <button>, <span>, useState), UI: 5M+ oil & gas wells, UI: permits, UI: Upstream Oil and Gas, UI: completions

### Community 8 - "xb"
Cohesion: 0.12
Nodes (11): _b(), bb(), Kx(), OS(), RxSiteHost(), Sb, vb(), xb() (+3 more)

### Community 12 - "bb (ReactComponent | requestAnimationFrame, cancelAnimationFrame | useEffect)"
Cohesion: 0.67
Nodes (3): bb (ReactComponent | requestAnimationFrame, cancelAnimationFrame | useEffect), UI: cancelAnimationFrame, UI: requestAnimationFrame

### Community 13 - "PS (Function | target, container)"
Cohesion: 0.67
Nodes (3): PS (Function | target, container), UI: target, UI: container

### Community 14 - "Wx (ReactComponent | canvas, pipelines | <canvas>)"
Cohesion: 0.67
Nodes (3): Wx (ReactComponent | canvas, pipelines | <canvas>), UI: pipelines, UI: canvas

### Community 33 - "3D Model GLB: oil-well-opt.glb"
Cohesion: 0.33
Nodes (6): 3D Model GLB: oil-well-opt.glb, 3D Mesh: CrankArm_L_Mesh (5,048 verts, oil-well-opt.glb), 3D Mesh: Cube.067 (23,044 verts, oil-well-opt.glb), 3D Mesh: Cylinder.100 (1,464 verts, oil-well-opt.glb), 3D Mesh: Cylinder.106 (936 verts, oil-well-opt.glb), 3D Mesh: HH_InnerWeb_Mesh (20,666 verts, oil-well-opt.glb)

### Community 96 - "Site Payload: rx-site-payload.js (4,607 lines)"
Cohesion: 0.50
Nodes (4): Site Payload: rx-site-payload.js (4,607 lines), Payload Section: rx-site-payload.js -> css, Payload Section: rx-site-payload.js -> html, Payload Section: rx-site-payload.js -> js

### Community 98 - "UI: resize"
Cohesion: 0.10
Nodes (21): _b (ReactComponent | undefined, testid:nav-scene-telemetry-strip, data-testid, nav-scene-telemetry-strip | <nav>, <button>, <span>), cb (ReactComponent | data-testid, font-display font-semibold tabular leading-none text-[clamp(2.6rem,6vw,5.5rem | <div>, <p>, useState, useRef, useEffect), Jx (ReactComponent | testid:rextag-scene-01, section, data-testid, rextag-scene-01 | <section#s1>, <div>, <span>, <h1>), LS (ReactComponent | change | useContext, useState, useEffect), RxSiteHost (ReactComponent | RxSiteHost JS:, resize, data-site-active, testid:rextag-full-website | <style>, <div>, <section#s5>, useRef, useEffect), xb (ReactComponent | partLabel, resize, testid:rextag-scrollytelling-root, data-testid | <main>, <canvas>, <div#s7>, <div>, useRef, useState, useEffe), UI: testid:nav-scene-telemetry-strip, UI: testid:rextag-scene-01 (+13 more)

## Knowledge Gaps
- **101 isolated node(s):** `jx`, `Xx`, `qx`, `tS`, `sS` (+96 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 119 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Yx` connect `Yx` to `app.js`, `3D Model GLB: oil-well-opt.glb`, `eb`, `UI: resize`, `xb`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **Why does `UI: resize` connect `UI: resize` to `Yx`, `UI: number`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Why does `eb` connect `eb` to `app.js`, `UI: number`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `xb()` (e.g. with `bb()` and `_b()`) actually correct?**
  _`xb()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `jx`, `Xx`, `qx` to the rest of the system?**
  _101 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06859903381642513 - nodes in this community are weakly interconnected._
- **Should `eb` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._