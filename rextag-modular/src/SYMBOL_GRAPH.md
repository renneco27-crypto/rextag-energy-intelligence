# Behavioral Symbol Graph (`src/app.js`)

Auto-generated via Babel AST behavioral fingerprinting so AI agents and Graphify can search minified symbols by UI text, rendered DOM tags, React hooks, WebGL/DOM APIs, and call relationships.

| Symbol | Role | Line | Renders / Hooks | Key UI Strings / Signals | Calls | Called By |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `zx` | MathOrGeometryHelper | L3 | — | — | — | Vx, Yx |
| `Bx` | Function | L8 | — | — | — | Vx, Yx |
| `Vx` | Function | L13 | — | — | Bx, zx | Yx |
| `Hx` | MathOrGeometryHelper | L19 | — | — | — | Yx |
| `Gx` | MathOrGeometryHelper | L28 | — | — | — | Yx |
| `Wx` | ReactComponent | L46 | <canvas> | `canvas`, `pipelines` | — | Yx |
| `Yx` | ThreeJSWorld | L178 | <canvas> | `(prefers-reduced-motion: reduce)`, `high-performance`, `resize`, `/textures/starfield.jpg` | Hx, Gx, Wx, zx, Bx | xb |
| `$x` | ReactComponent | L1591 | <svg>, <rect>, <circle>, <path> | `0 0 32 32`, `aria-hidden`, `circle`, `1.7` | — | — |
| `Kx` | ReactComponent | L1634 | <header>, <div>, <a>, <span>, useState | `Flagship Solutions`, `Gas Siting for Data Centers`, `High-capacity gas tie-ins, substations & fiber`, `Solar Farm Siting` | — | xb |
| `Jx` | ReactComponent | L2039 | <section#s1>, <div>, <span>, <h1> | `testid:rextag-scene-01`, `section`, `data-testid`, `rextag-scene-01` | — | xb |
| `eS` | Function | L2275 | — | — | — | AS |
| `iS` | Function | L2294 | — | `getBBox` | — | — |
| `rS` | Function | L2329 | — | — | — | — |
| `aS` | Function | L2335 | — | `undefined` | — | wS |
| `lS` | DOMOrEventHelper | L2372 | — | `resize` | — | wS |
| `uS` | Function | L2412 | — | — | — | yS |
| `dS` | Function | L2435 | — | `string`, `number` | — | fS |
| `fS` | Function | L2465 | — | `number`, `string` | dS | vS |
| `vS` | Function | L2506 | — | `height`, `getBBox` | fS | yS |
| `yS` | Function | L2596 | — | — | uS, vS | wS |
| `bS` | Function | L2636 | — | — | — | wS |
| `wS` | DOMOrEventHelper | L2641 | — | `resize`, `function`, `scroll` | yS, bS, lS, aS | ES, AS |
| `ES` | Function | L2743 | — | — | wS | AS |
| `TS` | Function | L2788 | — | — | — | AS |
| `AS` | Function | L2795 | — | `function` | TS, wS, eS, ES | PS |
| `RS` | Function | L2846 | — | — | — | PS |
| `CS` | Function | L2856 | — | — | — | — |
| `PS` | Function | L2865 | — | `target`, `container` | RS, AS | IS, US, kS, zS, hb |
| `LS` | ReactComponent | L2893 | useContext, useState, useEffect | `change` | — | NS, DS |
| `NS` | Function | L2921 | — | `function`, `object` | LS, DS | IS, US, kS, zS, hb |
| `DS` | Function | L2967 | — | — | LS | NS |
| `IS` | ReactComponent | L2983 | <section#s2>, <div>, <p>, <h2#rx-orbit-asset>, useState | `start start`, `end end`, `35,000`, `change` | PS, NS | xb |
| `US` | ReactComponent | L3137 | <section#s3>, <h2>, <span>, <br> | `start start`, `end end`, `testid:scene-03-wind-farm`, `section` | PS, NS | xb |
| `OS` | ReactComponent | L3230 | <div>, <p>, <button>, <span>, useState | `Solar Siting`, `Solar Farm Siting`, `Data Centers`, `Gas Siting for Data Centers` | — | xb |
| `kS` | ReactComponent | L3352 | <section#s4>, <div>, <p>, <h2> | `start start`, `end end`, `testid:scene-04-zoom-through`, `section` | PS, NS | xb |
| `zS` | ReactComponent | L3480 | <section#s5>, <div>, <p>, <h2> | `start start`, `end end`, `testid:scene-05-dissection`, `section` | PS, NS | — |
| `BS` | Function | L3607 | — | — | — | jS, rb |
| `VS` | Function | L3623 | — | `object` | — | HS, ib |
| `HS` | Function | L3631 | — | `string` | VS | ib, rb |
| `GS` | Function | L3648 | — | — | — | rb |
| `WS` | MathOrGeometryHelper | L3655 | — | `number` | — | rb |
| `jS` | Function | L3671 | — | — | BS | rb |
| `XS` | Function | L3694 | — | — | — | rb |
| `qS` | Function | L3703 | — | — | — | — |
| `YS` | Function | L3719 | — | — | — | rb |
| `$S` | Function | L3729 | — | — | — | rb |
| `KS` | Function | L3737 | — | — | — | rb |
| `ZS` | Function | L3748 | — | — | — | rb |
| `QS` | Function | L3764 | — | `number` | — | — |
| `JS` | Function | L3769 | — | — | — | rb |
| `eb` | Class | L3774 | — | `object`, `string`, `number` | — | nb |
| `tb` | Function | L3823 | — | — | — | — |
| `nb` | Function | L3845 | — | — | eb | — |
| `ib` | Function | L3863 | — | `number`, `string`, `No valid elements provided.`, `function` | VS, HS | rb, ab |
| `rb` | MathOrGeometryHelper | L3908 | — | `string`, `keyframes`, `easeOut`, `function` | WS, KS, JS, GS, BS | ab |
| `ab` | Function | L4070 | — | — | rb, ib | cb |
| `lb` | ReactComponent | L4091 | useState, useEffect | `function`, `number` | — | hb |
| `cb` | ReactComponent | L4153 | <div>, <p>, useState, useRef, useEffect | `data-testid`, `font-display font-semibold tabular leading-none text-[clamp(2.6rem,6vw,5.5rem)] text-bone`, `en-US`, `mt-2 font-mono text-[10px] sm:text-xs tracking-[0.24em] text-mute uppercase` | ab | hb |
| `hb` | ReactComponent | L4193 | <section#s6>, <div>, <p>, <h2>, useState | `start start`, `end end`, `-40% 0px -40% 0px`, `testid:scene-06-layer-peel` | PS, NS, lb, cb | xb |
| `fb` | ReactComponent | L4419 | <section#s7>, <div>, <p>, <h2>, useState | `start start`, `end end`, `testid:scene-07-stage-card-invert`, `section` | PS, NS | — |
| `vb` | ReactComponent | L4672 | <section#s8>, <div>, <button>, <span>, useState | `Upstream Oil and Gas`, `5M+ oil & gas wells, permits, completions, production & basin acreages.`, `Natural Gas Infrastructure`, `Pipelines, meter & pricing points, compressors, processing, storage & LNG.` | — | xb |
| `_b` | ReactComponent | L4986 | <nav>, <button>, <span> | `undefined`, `testid:nav-scene-telemetry-strip`, `data-testid`, `nav-scene-telemetry-strip` | — | xb |
| `RxSiteHost` | ReactComponent | L5043 | <style>, <div>, <section#s5>, useRef, useEffect | `RxSiteHost JS:`, `resize`, `data-site-active`, `testid:rextag-full-website` | — | xb |
| `xb` | ReactComponent | L5100 | <main>, <canvas>, <div#s7>, <div>, useRef, useState, useEffect | `partLabel`, `resize`, `testid:rextag-scrollytelling-root`, `data-testid` | Yx, Kx, _b, Jx, IS | bb |
| `Sb` | ReactComponent | L5277 | <div>, <p> | `min-h-screen flex items-center justify-center bg-void text-bone`, `font-mono text-xs tracking-[0.2em] uppercase`, `Something broke mid-scroll — reload to restart the descent` | — | bb |
| `bb` | ReactComponent | L5309 | useEffect | requestAnimationFrame, cancelAnimationFrame | Sb, xb | — |
