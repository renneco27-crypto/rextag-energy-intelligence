# AI Project Map — `Rextag___Energy_Infrastructure_Inte (2).html`

Unpacked from `Rextag___Energy_Infrastructure_Inte (2).html` (14.98 MB) for safe AI editing without context bloat.

## Files AI SHOULD Read & Edit
- `index.html` (2.6 KB) — HTML entry point
- `styles.css` (173.0 KB) — Stylesheet
- `helpers/helper-01.js` (0.7 KB) — Small inline helper script
- `helpers/helper-02.js` (1.1 KB) — Small inline helper script
- `helpers/helper-03.js` (7.3 KB) — Small inline helper script
- `helpers/helper-04.js` (1.1 KB) — Small inline helper script
- `src/app.js` (185.3 KB) — Editable app code (webcrack + Prettier (5,666 lines, 66 JSDoc symbols), split: after_threejs_webglrenderer)

## Files AI Should IGNORE (Heavy Data / Vendor / Auto-Built)
- `data-payload.js` (13.64 MB) — Base64 offline asset cache
- `vendor/vendor-prefix.js` (940.1 KB) — Minified vendor libraries
- `vendor/vendor-suffix.js` (0.1 KB) — Closing IIFE wrapper (do not edit)
- `app.bundle.js` (1.10 MB) — Auto-built bundle (run --rebuild after editing src/app.js)
- `payloads/rx-site-payload.js` (154.2 KB) — Static inline payload data

## Knowledge Graph & Behavioral Symbol Map (Auto-Updated)
- Behavioral Symbol Map: `src/SYMBOL_GRAPH.md` (maps every minified symbol to UI text, rendered tags, hooks, APIs & line numbers)
- Graphify Report: `src/graphify-out/GRAPH_REPORT.md`
- Graphify JSON: `src/graphify-out/graph.json` (indexes ONLY `src/` editable app code)
- Query example: `graphify query "How does navigation work?" --graph "rextag-modular/src/graphify-out/graph.json"`

## Commands
```powershell
# After editing src/app.js, rebuild app.bundle.js + syntax-check + refresh Graphify:
python scripts/emergent_unpack.py --rebuild "rextag-modular"

# Run syntax & link checks only:
python scripts/emergent_unpack.py --check "rextag-modular"

# Repack back into a single standalone .html file:
python scripts/emergent_unpack.py --pack "rextag-modular" -o "Rextag___Energy_Infrastructure_Inte (2)_rebuilt.html"
```
