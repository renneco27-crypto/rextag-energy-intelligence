# Graph Report - extracted_src  (2026-12-14)

## Corpus Check
- 1 files · ~31,481 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2049 nodes · 6107 edges · 86 communities (56 shown, 30 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 511 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `798ed973`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4
- ws
- main.js
- rp
- s
- up
- qp
- i
- mm
- Tp
- jc
- .dot
- Pm
- .forEach
- n
- Tf
- ap
- .setAttribute
- bm
- Zf
- If
- lp
- _l
- fo
- Im
- jv
- .buildWorld
- .render
- Om
- Nc
- constructor
- yu
- cf
- yx
- .constructor
- .multiplyScalar
- tv
- scrollTo
- e
- iu
- .copy
- .constructor
- mv
- my
- .add
- lv
- a
- Tx
- ki
- Kn
- eg
- rl
- bind
- oy
- onFocus
- vm
- qg
- Pl
- xu
- .toJSON
- updateClassName
- xp
- se
- defaultQueryOptions
- .readValue
- va
- La
- u
- hp
- ro
- .dispatchEvent
- yp
- xb
- .trim
- rn
- .fromArray
- kp
- .shift
- Fc
- find
- .reset
- Br
- x
- Zg
- Xs
- p

## God Nodes (most connected - your core abstractions)
1. `4()` - 339 edges
2. `n()` - 102 edges
3. `s()` - 95 edges
4. `qp` - 90 edges
5. `rp()` - 81 edges
6. `t()` - 80 edges
7. `i()` - 79 edges
8. `r()` - 70 edges
9. `Tp` - 69 edges
10. `e()` - 62 edges

## Surprising Connections (you probably didn't know these)
- `4()` --indirect_call--> `as()`  [INFERRED]
  extracted_src/main.js → extracted_src/main.js  _Bridges community 0 → community 38_
- `4()` --indirect_call--> `ca()`  [INFERRED]
  extracted_src/main.js → extracted_src/main.js  _Bridges community 0 → community 66_
- `4()` --indirect_call--> `es()`  [INFERRED]
  extracted_src/main.js → extracted_src/main.js  _Bridges community 0 → community 52_
- `4()` --indirect_call--> `is()`  [INFERRED]
  extracted_src/main.js → extracted_src/main.js  _Bridges community 0 → community 14_
- `4()` --indirect_call--> `Aa()`  [INFERRED]
  extracted_src/main.js → extracted_src/main.js  _Bridges community 0 → community 73_

## Import Cycles
- None detected.

## Communities (86 total, 30 thin omitted)

### Community 0 - "4"
Cohesion: 0.03
Nodes (52): 4(), Ai(), bs(), bu(), $c(), cd(), dd(), fa() (+44 more)

### Community 1 - "ws"
Cohesion: 0.06
Nodes (23): ao(), ka(), Oa(), so(), uo(), As, co(), Da() (+15 more)

### Community 2 - "main.js"
Cohesion: 0.04
Nodes (21): ai(), cn(), fromTo(), getObserversCount(), hl(), invalidate(), invalidateQueries(), isActive() (+13 more)

### Community 4 - "s"
Cohesion: 0.09
Nodes (47): dl(), fl(), iu(), ld(), ls(), Pc(), Uh(), z() (+39 more)

### Community 5 - "up"
Cohesion: 0.09
Nodes (44): 288(), C(), M(), P(), 672(), 818(), 896(), L() (+36 more)

### Community 7 - "i"
Cohesion: 0.08
Nodes (37): al(), bi(), bo(), gr(), ja(), _r(), xr(), d() (+29 more)

### Community 8 - "mm"
Cohesion: 0.08
Nodes (5): Ep(), gm, mm, Mp(), wp()

### Community 10 - "jc"
Cohesion: 0.07
Nodes (40): Ae(), ar(), Bc(), bl(), cr(), Dc(), De(), er() (+32 more)

### Community 11 - ".dot"
Cohesion: 0.09
Nodes (3): gx(), Kf, tg()

### Community 12 - "Pm"
Cohesion: 0.08
Nodes (7): Dg, Ig, p(), ng, v(), Pm, ym

### Community 13 - ".forEach"
Cohesion: 0.08
Nodes (33): L(), hl(), oi(), ps(), BS(), build(), cancel(), cancelQueries() (+25 more)

### Community 14 - "n"
Cohesion: 0.08
Nodes (39): 391(), 43(), Aa(), co(), El(), is(), La(), lo() (+31 more)

### Community 17 - ".setAttribute"
Cohesion: 0.12
Nodes (33): Cu(), dt(), et(), gt(), ht(), It(), ju(), qo() (+25 more)

### Community 18 - "bm"
Cohesion: 0.09
Nodes (3): bm, vg, yg()

### Community 20 - "If"
Cohesion: 0.09
Nodes (5): Df(), fx(), If, i(), Sp()

### Community 21 - "lp"
Cohesion: 0.08
Nodes (3): dp(), lp(), Sy()

### Community 22 - "_l"
Cohesion: 0.11
Nodes (29): ch(), Dr(), ee(), eo(), Hu(), J(), kl(), _l() (+21 more)

### Community 23 - "fo"
Cohesion: 0.12
Nodes (25): da(), fo(), ha(), ho(), ir(), js(), Mo(), nr() (+17 more)

### Community 26 - ".buildWorld"
Cohesion: 0.10
Nodes (5): Ag, av, cg, Mg, Wx()

### Community 27 - ".render"
Cohesion: 0.14
Nodes (3): dv(), vx(), wv

### Community 28 - "Om"
Cohesion: 0.10
Nodes (6): g(), Gg, Hg, hm(), Om, Wg

### Community 29 - "Nc"
Cohesion: 0.11
Nodes (23): Ci(), fd(), Fu(), Hh(), jh(), lu(), mu(), Na() (+15 more)

### Community 30 - "constructor"
Cohesion: 0.17
Nodes (17): ko(), Nn(), v(), y(), E(), c(), constructor(), d() (+9 more)

### Community 31 - "yu"
Cohesion: 0.14
Nodes (3): qi, yu, Zi()

### Community 33 - "yx"
Cohesion: 0.13
Nodes (3): qv, x(), yx()

### Community 34 - ".constructor"
Cohesion: 0.12
Nodes (7): U(), Af, cx(), Fv, Pg, I(), Rg

### Community 36 - "tv"
Cohesion: 0.14
Nodes (7): cv, ip(), jg(), rv, sv, tv, uv

### Community 37 - "scrollTo"
Cohesion: 0.11
Nodes (19): advance(), An(), checkOverflow(), emit(), internalReset(), internalStart(), internalStop(), kx (+11 more)

### Community 38 - "e"
Cohesion: 0.15
Nodes (20): A(), as(), I(), rs(), Ta(), ts(), ua(), ya() (+12 more)

### Community 39 - "iu"
Cohesion: 0.15
Nodes (18): ah(), cl(), Go(), Il(), jo(), ll(), md(), Nl() (+10 more)

### Community 41 - ".constructor"
Cohesion: 0.21
Nodes (12): B(), Fh(), kh(), y(), Fe(), Ge(), He(), je() (+4 more)

### Community 42 - "mv"
Cohesion: 0.15
Nodes (5): Fa(), Ha(), mv, vv, yv

### Community 43 - "my"
Cohesion: 0.23
Nodes (4): gy(), my, vy(), yy()

### Community 44 - ".add"
Cohesion: 0.16
Nodes (4): lx(), ox, sx, uf

### Community 46 - "a"
Cohesion: 0.18
Nodes (14): au(), Hn(), Wn(), Bc(), ec(), Fs(), Gn(), a() (+6 more)

### Community 47 - "Tx"
Cohesion: 0.17
Nodes (13): ds(), hs(), pr(), us(), G(), H(), Tx(), H() (+5 more)

### Community 48 - "ki"
Cohesion: 0.17
Nodes (5): add(), ki(), o(), remove(), Xl()

### Community 51 - "rl"
Cohesion: 0.19
Nodes (17): bh(), dh(), Eh(), gh(), _h(), mh(), rl(), vh() (+9 more)

### Community 52 - "bind"
Cohesion: 0.15
Nodes (16): Du(), Ea(), es(), Ia(), ma(), ns(), Pu(), qa() (+8 more)

### Community 53 - "oy"
Cohesion: 0.15
Nodes (8): Bg, dy, ma(), Og(), oy(), p(), Sb, Ug()

### Community 54 - "onFocus"
Cohesion: 0.15
Nodes (15): Ic(), createPanHandlers(), hasListeners(), isFocused(), onFocus(), onPointerDown(), onSubscribe(), onUnsubscribe() (+7 more)

### Community 56 - "qg"
Cohesion: 0.17
Nodes (3): kg(), ov, qg

### Community 58 - "xu"
Cohesion: 0.15
Nodes (10): cu(), lu(), nb(), nl(), nu(), ou(), tb(), tu() (+2 more)

### Community 60 - "updateClassName"
Cohesion: 0.15
Nodes (13): addObserver(), cleanUpClassName(), clearGcTimeout(), destroy(), isLocked(), isScrolling(), isStopped(), lock() (+5 more)

### Community 62 - "se"
Cohesion: 0.23
Nodes (12): E(), Lc(), ae(), be(), ge(), Ce(), me(), oe() (+4 more)

### Community 63 - "defaultQueryOptions"
Cohesion: 0.23
Nodes (12): defaultQueryOptions(), ensureInfiniteQueryData(), ensureQueryData(), fetchInfiniteQuery(), fetchQuery(), getQueryData(), getQueryState(), isStaleByTime() (+4 more)

### Community 66 - "La"
Cohesion: 0.24
Nodes (3): ca(), La, ra()

### Community 68 - "hp"
Cohesion: 0.20
Nodes (6): Do(), ws(), cp(), Gp(), hp(), Ie()

### Community 69 - "ro"
Cohesion: 0.27
Nodes (9): oo(), ro(), Wc(), ao(), Gi(), io(), no(), ro() (+1 more)

### Community 72 - "xb"
Cohesion: 0.22
Nodes (6): cb(), fb(), hb(), Jx(), vb(), xb()

### Community 73 - ".trim"
Cohesion: 0.36
Nodes (5): ba(), mt(), N(), Aa(), z()

### Community 74 - "rn"
Cohesion: 0.25
Nodes (8): qt(), t(), en(), ie(), jt(), nn(), rn(), tn()

### Community 78 - "Fc"
Cohesion: 0.40
Nodes (6): ot(), du(), Fc(), Ft(), hu(), It()

### Community 79 - "find"
Cohesion: 0.40
Nodes (6): canRun(), continue(), execute(), find(), resumePausedMutations(), runNext()

### Community 80 - ".reset"
Cohesion: 0.40
Nodes (4): gl(), gl(), ml(), unmount()

### Community 81 - "Br"
Cohesion: 0.50
Nodes (4): Br(), Gr(), jr(), Wr()

## Knowledge Gaps
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `4()` connect `4` to `ws`, `main.js`, `s`, `up`, `i`, `jc`, `.forEach`, `n`, `.setAttribute`, `_l`, `fo`, `Nc`, `constructor`, `.constructor`, `scrollTo`, `e`, `iu`, `.constructor`, `a`, `Tx`, `rl`, `bind`, `onFocus`, `xu`, `se`, `.readValue`, `La`, `hp`, `ro`, `.dispatchEvent`, `.trim`, `rn`, `Fc`, `.reset`, `Br`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Why does `Tp` connect `Tp` to `yx`, `main.js`, `.constructor`, `s`, `up`, `.multiplyScalar`, `yp`, `mm`, `.fromArray`, `Pm`, `.dot`, `bm`, `Im`, `.render`, `Om`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `qp` connect `qp` to `main.js`, `rp`, `s`, `up`, `mm`, `.dot`, `Tf`, `lp`, `Im`, `.buildWorld`, `.render`, `cf`, `yx`, `.constructor`, `.multiplyScalar`, `.copy`, `.constructor`, `Tx`, `oy`, `yp`, `.fromArray`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `4()` (e.g. with `as()` and `ca()`) actually correct?**
  _`4()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **Are the 55 inferred relationships involving `n()` (e.g. with `M()` and `ch()`) actually correct?**
  _`n()` has 55 INFERRED edges - model-reasoned connections that need verification._
- **Are the 22 inferred relationships involving `s()` (e.g. with `s()` and `wl()`) actually correct?**
  _`s()` has 22 INFERRED edges - model-reasoned connections that need verification._
- **Should `4` be split into smaller, more focused modules?**
  _Cohesion score 0.030339225991399904 - nodes in this community are weakly interconnected._