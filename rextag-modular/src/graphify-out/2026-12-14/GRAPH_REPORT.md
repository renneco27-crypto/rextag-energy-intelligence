# Graph Report - src  (2026-12-14)

## Corpus Check
- 2 files · ~32,666 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2065 nodes · 5867 edges · 117 communities (66 shown, 48 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 503 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `69f9df4b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 4
- vendor-prefix.js
- rp
- qp
- Pm
- Tf
- Tp
- s
- jc
- .get
- Zf
- app.js
- mm
- 288
- t
- lp
- .render
- n
- r
- Nc
- Im
- ws
- jv
- zo
- ap
- my
- .copy
- yu
- fo
- mount
- If
- .constructor
- a
- ki
- cf
- _l
- .multiplyScalar
- .constructor
- bm
- eg
- lv
- fl
- mv
- scrollTo
- Kf
- fetch
- Kn
- .setValues
- bind
- up
- Tx
- lt
- ly
- qg
- vm
- Pl
- Yx
- eb
- tu
- Bc
- As
- tv
- xp
- ro
- lg
- .toJSON
- u
- va
- qa
- kc
- rl
- .forEach
- .clone
- xb
- bl
- .then
- Bg
- yp
- ha
- su
- ti
- Om
- Su
- hb
- .reset
- hp
- uf
- .setHSL
- .shift
- kv
- Ie
- Fc
- kp
- Sb
- Br
- .trim
- cg
- Zg
- Ha
- kx
- Xs
- Zp
- Cl
- 799
- Ag
- cv
- dv
- Fv
- gm
- Fe
- ox
- p
- rv
- sv

## God Nodes (most connected - your core abstractions)
1. `4()` - 340 edges
2. `n()` - 96 edges
3. `qp` - 90 edges
4. `s()` - 90 edges
5. `rp()` - 81 edges
6. `t()` - 75 edges
7. `i()` - 72 edges
8. `Tp` - 68 edges
9. `r()` - 65 edges
10. `e()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `wb` --indirect_call--> `e()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/vendor-prefix.js
- `lS()` --indirect_call--> `e()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/vendor-prefix.js
- `bb()` --indirect_call--> `hn()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/vendor-prefix.js
- `bb()` --indirect_call--> `Pt()`  [INFERRED]
  rextag-modular/src/app.js → rextag-modular/src/vendor-prefix.js

## Import Cycles
- None detected.

## Communities (117 total, 48 thin omitted)

### Community 0 - "4"
Cohesion: 0.03
Nodes (39): 4(), bu(), $c(), ds(), dt(), Ea(), Eh(), fa() (+31 more)

### Community 1 - "vendor-prefix.js"
Cohesion: 0.04
Nodes (25): 391(), 43(), 579(), 853(), 950(), continue(), execute(), fromTo() (+17 more)

### Community 4 - "Pm"
Cohesion: 0.08
Nodes (6): p(), v(), Pm, qv, Ry(), ym

### Community 5 - "Tf"
Cohesion: 0.07
Nodes (3): n(), x(), Tf

### Community 7 - "s"
Cohesion: 0.08
Nodes (41): ah(), ch(), Cu(), Du(), It(), iu(), ju(), Nn() (+33 more)

### Community 8 - "jc"
Cohesion: 0.08
Nodes (43): Ae(), au(), Bc(), cr(), Dc(), De(), E(), Fc() (+35 more)

### Community 9 - ".get"
Cohesion: 0.10
Nodes (30): bo(), ls(), build(), by(), c(), l(), o(), canRun() (+22 more)

### Community 11 - "app.js"
Cohesion: 0.08
Nodes (36): aS(), bS(), cS, db, dS(), eS(), fb(), fS() (+28 more)

### Community 12 - "mm"
Cohesion: 0.08
Nodes (4): Ep(), mm, Mp(), wp()

### Community 13 - "288"
Cohesion: 0.10
Nodes (24): 288(), C(), L(), M(), P(), I(), 818(), A() (+16 more)

### Community 14 - "t"
Cohesion: 0.08
Nodes (31): al(), as(), Ih(), is(), La(), lo(), lt(), t() (+23 more)

### Community 15 - "lp"
Cohesion: 0.07
Nodes (6): dp(), Fg(), lp(), oy(), f(), p()

### Community 16 - ".render"
Cohesion: 0.12
Nodes (3): vx(), wv, Zv

### Community 17 - "n"
Cohesion: 0.13
Nodes (25): co(), eo(), pa(), qa(), rs(), tr(), ua(), us() (+17 more)

### Community 18 - "r"
Cohesion: 0.13
Nodes (23): gr(), mh(), _r(), ru(), Wi(), xr(), d(), f() (+15 more)

### Community 19 - "Nc"
Cohesion: 0.11
Nodes (26): Ai(), Ci(), gs(), Hh(), jh(), Kr(), ld(), Lr() (+18 more)

### Community 21 - "ws"
Cohesion: 0.14
Nodes (6): Ia(), di(), mi(), Oa, Ua(), ws

### Community 23 - "zo"
Cohesion: 0.24
Nodes (6): ao(), so(), er(), so(), xo(), zo

### Community 25 - "my"
Cohesion: 0.16
Nodes (5): bp(), gy(), my, vy(), yy()

### Community 26 - ".copy"
Cohesion: 0.13
Nodes (3): Ig, sg, v()

### Community 27 - "yu"
Cohesion: 0.14
Nodes (3): qi, yu, Zi()

### Community 28 - "fo"
Cohesion: 0.18
Nodes (19): bi(), fo(), js(), Mo(), qs(), To(), Xi(), xs() (+11 more)

### Community 29 - "mount"
Cohesion: 0.11
Nodes (23): Ic(), ai(), createPanHandlers(), hasListeners(), hc(), _i(), isFocused(), mount() (+15 more)

### Community 31 - ".constructor"
Cohesion: 0.16
Nodes (11): B(), Fh(), kh(), Le(), zh(), Ge(), He(), je() (+3 more)

### Community 32 - "a"
Cohesion: 0.20
Nodes (16): 672(), 896(), n(), r(), S(), S(), x(), y() (+8 more)

### Community 33 - "ki"
Cohesion: 0.15
Nodes (5): add(), ki(), o(), remove(), Xl()

### Community 35 - "_l"
Cohesion: 0.16
Nodes (20): Dr(), ee(), Hu(), J(), kl(), _l(), ne(), o() (+12 more)

### Community 37 - ".constructor"
Cohesion: 0.13
Nodes (6): U(), cx(), Dg, Pg, I(), Rg

### Community 39 - "eg"
Cohesion: 0.14
Nodes (3): eg, Mg, vg

### Community 41 - "fl"
Cohesion: 0.20
Nodes (17): cl(), dl(), fl(), Go(), jo(), ll(), Nl(), Vo() (+9 more)

### Community 42 - "mv"
Cohesion: 0.14
Nodes (4): vr(), mv, vv, yv

### Community 43 - "scrollTo"
Cohesion: 0.14
Nodes (18): advance(), An(), checkOverflow(), emit(), internalReset(), internalStart(), internalStop(), preventNextNativeScrollEvent() (+10 more)

### Community 46 - "fetch"
Cohesion: 0.12
Nodes (17): addObserver(), cleanUpClassName(), clearGcTimeout(), destroy(), fetch(), isLocked(), isScrolling(), isStopped() (+9 more)

### Community 47 - "Kn"
Cohesion: 0.21
Nodes (3): clear(), Kn, onOnline()

### Community 48 - ".setValues"
Cohesion: 0.12
Nodes (5): g(), Gg, Hg, hm(), Wg

### Community 49 - "bind"
Cohesion: 0.23
Nodes (5): ca(), bind(), getValue(), La, ma()

### Community 50 - "up"
Cohesion: 0.28
Nodes (15): L(), Ax(), b(), D(), F(), G(), I(), j() (+7 more)

### Community 51 - "Tx"
Cohesion: 0.18
Nodes (7): H(), Tx(), H(), j(), q(), V(), X()

### Community 52 - "lt"
Cohesion: 0.22
Nodes (15): et(), gt(), ht(), st(), tt(), vt(), wu(), xt() (+7 more)

### Community 53 - "ly"
Cohesion: 0.23
Nodes (10): ko(), y(), f(), ly(), d(), g(), h(), m() (+2 more)

### Community 54 - "qg"
Cohesion: 0.15
Nodes (3): kg(), ov, qg

### Community 57 - "Yx"
Cohesion: 0.27
Nodes (4): Bx(), Vx(), Yx, zx()

### Community 58 - "eb"
Cohesion: 0.14
Nodes (5): eb, Gx(), Hx(), nb(), Wx()

### Community 59 - "tu"
Cohesion: 0.15
Nodes (9): ba(), Wc(), cu(), lu(), nu(), ou(), tu(), uu() (+1 more)

### Community 60 - "Bc"
Cohesion: 0.21
Nodes (11): Hn(), Wn(), Bc(), ec(), Gn(), Mc(), sl(), Tc() (+3 more)

### Community 62 - "tv"
Cohesion: 0.26
Nodes (3): ip(), jg(), tv

### Community 64 - "ro"
Cohesion: 0.22
Nodes (13): ho(), oo(), ro(), r(), ao(), bo(), Gi(), io() (+5 more)

### Community 68 - "u"
Cohesion: 0.19
Nodes (3): os(), setValue(), u()

### Community 70 - "qa"
Cohesion: 0.17
Nodes (11): A(), Aa(), bs(), es(), ja(), ns(), Ra(), a() (+3 more)

### Community 71 - "kc"
Cohesion: 0.20
Nodes (12): ar(), er(), Ii(), kc(), ks(), nu(), pr(), Pu() (+4 more)

### Community 72 - "rl"
Cohesion: 0.32
Nodes (12): bh(), dh(), gh(), _h(), rl(), vh(), xh(), yh() (+4 more)

### Community 73 - ".forEach"
Cohesion: 0.20
Nodes (10): cd(), dd(), fd(), hd(), hl(), Il(), md(), ud() (+2 more)

### Community 74 - ".clone"
Cohesion: 0.20
Nodes (3): av, Og(), Ug()

### Community 75 - "xb"
Cohesion: 0.18
Nodes (8): _b(), bb(), Kx(), OS(), RxSiteHost(), vb(), xb(), Pt()

### Community 76 - "bl"
Cohesion: 0.31
Nodes (11): El(), ml(), Sl(), uo(), wl(), xl(), ac(), bl() (+3 more)

### Community 77 - ".then"
Cohesion: 0.35
Nodes (9): ka(), Oa(), cancel(), Is(), jn(), Us(), vs(), ys() (+1 more)

### Community 80 - "ha"
Cohesion: 0.24
Nodes (10): da(), ha(), ir(), nr(), oh(), po(), Qu(), ya() (+2 more)

### Community 81 - "su"
Cohesion: 0.22
Nodes (10): Fu(), Lc(), lu(), ou(), su(), Uu(), be(), kt() (+2 more)

### Community 82 - "ti"
Cohesion: 0.22
Nodes (7): no(), Pi(), qn(), ti(), Zn(), Zr(), Qn()

### Community 85 - "hb"
Cohesion: 0.33
Nodes (7): ab(), cb(), hb(), ib(), lb(), qS(), rb()

### Community 86 - ".reset"
Cohesion: 0.29
Nodes (6): bl(), gl(), gl(), ml(), unmount(), wl()

### Community 87 - "hp"
Cohesion: 0.29
Nodes (3): cp(), Gp(), hp()

### Community 93 - "Ie"
Cohesion: 0.40
Nodes (5): Do(), ws(), cn(), Ie(), ln()

### Community 94 - "Fc"
Cohesion: 0.50
Nodes (5): ot(), du(), Fc(), hu(), It()

### Community 97 - "Br"
Cohesion: 0.50
Nodes (4): Br(), Gr(), jr(), Wr()

### Community 98 - ".trim"
Cohesion: 0.50
Nodes (3): mt(), N(), z()

## Knowledge Gaps
- **19 isolated node(s):** `jx`, `Xx`, `qx`, `tS`, `sS` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 513 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `4()` connect `4` to `vendor-prefix.js`, `Tf`, `s`, `jc`, `.get`, `288`, `t`, `n`, `r`, `Nc`, `ws`, `zo`, `fo`, `mount`, `.constructor`, `a`, `_l`, `.constructor`, `fl`, `mv`, `scrollTo`, `bind`, `up`, `Tx`, `lt`, `ly`, `tu`, `Bc`, `ro`, `u`, `qa`, `kc`, `rl`, `.forEach`, `bl`, `.then`, `ha`, `su`, `ti`, `Su`, `.reset`, `Ie`, `Fc`, `Br`, `.trim`, `Cl`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **Why does `rp()` connect `rp` to `.constructor`, `vendor-prefix.js`, `.multiplyScalar`, `Pm`, `bm`, `.get`, `.dot`, `mm`, `lp`, `up`, `ap`, `my`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Why does `Tp` connect `Tp` to `a`, `vendor-prefix.js`, `Pm`, `.constructor`, `.multiplyScalar`, `bm`, `.dot`, `288`, `Bg`, `Kf`, `.setValues`, `mm`, `up`, `.render`, `yp`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Are the 17 inferred relationships involving `4()` (e.g. with `as()` and `ca()`) actually correct?**
  _`4()` has 17 INFERRED edges - model-reasoned connections that need verification._
- **Are the 52 inferred relationships involving `n()` (e.g. with `M()` and `ch()`) actually correct?**
  _`n()` has 52 INFERRED edges - model-reasoned connections that need verification._
- **Are the 20 inferred relationships involving `s()` (e.g. with `s()` and `wl()`) actually correct?**
  _`s()` has 20 INFERRED edges - model-reasoned connections that need verification._
- **What connects `jx`, `Xx`, `qx` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._