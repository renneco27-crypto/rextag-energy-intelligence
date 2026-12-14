# AI Handoff — Rextag Energy Infrastructure Intelligence

> **Repository:** `https://github.com/renneco27-crypto/rextag-energy-intelligence` (Private, branch `master`, latest pushed commit `bad0189`)
> **Workspace Root:** `c:\Users\yuze2\Documents\antigravity\keen-maxwell`
> **Primary Deliverable:** `Rextag___Energy_Infrastructure_Inte (2).html` (self-contained single-file React + Three.js scrollytelling experience, works offline & via `file://` using `var C` inlined asset cache)

---

## 1. Architecture & How the HTML Works

The main deliverable `Rextag___Energy_Infrastructure_Inte (2).html` is a **StylePeek-exported single-file bundle**:
1. **`var C = { ... }` (Line 3):** In-memory `fetch`, `XMLHttpRequest`, `HTMLImageElement.src`, and `Worker` interceptor cache. All textures, logos, and the 3D `.glb` model are base64-encoded here so the page runs 100% offline on `file://` despite `<base href="https://ppt-to-web-65--2dtgtxoe.preview.emergentagent.com/">`.
2. **Inline React + Three.js Bundle (Line 1529+):** Minified Webpack/React 19 + Framer Motion + Lenis + Three.js bundle.
   - `Yx` class: Three.js WebGL world (`buildWorld()`, `computeTargets()`, `setGlobal()`, `loop()`).
   - `Kx`: Fixed `68px` top navigation bar (`(281) 938-9721` phone link, `SOLUTIONS` / `GIS DATA` / `ENERGY DATALINK` / `RESOURCES` / `CONTACT`, and `BOOK A DEMO` CTA).
   - `Jx` (`#s1`): Hero section.
   - `IS` (`#s2`), `US`/`OS` (`#s3`), `kS` (`#s4`), `zS` (`#s5`), `hb` (`#s6`), `fb` (`#s7`), `vb` (`#s8`): Scrollytelling scenes 02–08.
   - **Important React/Minification Rule:** In minified components (`hb`, `fb`, `Kx`, `OS`, `vb`), `e` in outer scope is React! Never name a component's props parameter `e` if using `(0,e.useState)` inside it (use `_p` or `r`).
   - **Important CSS Rule:** The `<style>` tag only contains pre-generated Tailwind utility classes. Any new custom layout/colors/z-index/backdrop-blur not already in the original CSS should use explicit inline `style={{...}}` or a new CSS rule injected before `</style></head>`.

---

## 2. What Has Been Completed (Verified in Edge, `ERRORS: []`)

### Hero & Navigation (`s1`, `Kx`)
- **Hero Centerpiece:** Inline `<svg viewBox="0 0 400 90">` Rextag wordmark (extracted from `assets/logos/rextag-hero.svg`, explicit `clamp()` width & height so it never collapses to `0px`), synced to animate in together with `ENERGY COMPANY` (`delay: 0.42s`) and subline (`delay: 0.62s`).
- **Stratosphere Layering:** `ENERGY COMPANY` sits in a separate `0`-height `sticky z-[5]` layer behind the `z-10` WebGL canvas, with a vertical CSS `mask-image` gradient so the bottom of the letters fades softly into the blue stratosphere above the globe.
- **Navigation Bar (`Kx`):** `z-50`, `whitespace-nowrap`, clickable `(281) 938-9721` (`tel:2819389721`), animated one-at-a-time exclusive Framer Motion dropdowns (`rgba(7,9,14,0.96)` opaque glassmorphic cards with zero bleed-through), and `BOOK A DEMO` CTA.
- **Company Logos Marquee:** Borderless, crisp black-and-white (`grayscale(1) contrast(1.15)`) moving `react-fast-marquee` featuring Phillips 66, Marathon, Energy Transfer, Enbridge, and Enterprise Products Partners L.P. (`assets/logos/`).

### 3D Globe, Stars, Orbital Nodes & Oil Well (`Yx.buildWorld` & `loop`)
- **Nano Banana Textures (`assets/textures/`):**
  - `nanobanana-stars.png` (`2048×1024`, 3×2 UV tiled sky sphere) — hidden (`opacity: 0`, `starMesh.visible = false`) on `s1` hero, fades in on `s2+`, fades out on `s7` light stage.
  - `nanobanana-earth-lit.png` (`2048×1024`, warm ivory-gold city lights emissive map).
  - `nanobanana-earth-unlit.png` (`2048×1024`, dark obsidian oceans + subtle orbital cloud wisps).
- **Curved Dark-to-Lit Opening Reveal:** Custom GLSL `earthMat` + `rimMat` (`uReveal` `0 → 1` over `2.5s`) sweeps a curved orbital terminator across the dark globe on load, igniting the blue atmospheric rim and city lights.
- **3D Orbital Geodesic Node Constellation:** Replaced old orange/red surface lines with a subdivided icosahedron (`162` glowing cyan-white nodes + `480` additive edges at radius `2.24`), rotating gently around the globe.
- **3D Oil Well (`assets/models/oil-well-opt.glb`):** Decimated user's `60.43 MB` Meshy GLB (`oil-well.glb`, gitignored) via `gltf-transform` down to `3.84 MB` (`dequantize` → `simplify --ratio 0.03` → `resize 1024×1024`), embedded in `var C`, and parsed offline via a custom GLB binary loader (with `KHR_texture_transform` UVs) replacing the surface and hero windmills.

### Rextag Content & Progressive Disclosure (`rextag_research_and_panels.md`)
- Audited `https://rextag.com/pages/product-overview` and `https://rextag.com/sitemap.xml` (231 pages, 34 collections, 28 products).
- Added progressive-disclosure UI across Scenes `s2`, `s3`, `s5`, `s6`, `s7`, and `s8` (corridor tooltips, 3-tab Power/Data Center drawer, native `<details>` Linked Intelligence & Edge Benefit accordions, 8-dataset + auxiliary drawer, 4-tab Use-Case switcher, and interactive Scene 08 industry popovers).

---

## 3. Key Workspace Files

| Path | Purpose |
| :--- | :--- |
| `Rextag___Energy_Infrastructure_Inte (2).html` | Main single-file site (all live edits go here) |
| `rextag_research_and_panels.md` | Rextag sitemap/product research & panel-by-panel progressive disclosure spec |
| `scripts/build_rextag_globe_blender.py` | Blender `bpy` script for the Rextag globe + Nano Banana texture slots |
| `assets/textures/` | `nanobanana-stars.png`, `nanobanana-earth-lit.png`, `nanobanana-earth-unlit.png`, plus original `earth-dark.jpg` / `earth-night.jpg` |
| `assets/logos/` | `rextag-hero.svg`, `rextag-logo.svg`, `rextag-logo-light.svg`, `phillips.png`, `marathon.png`, `energy_1.png`, `embridge_1.png`, `enterprise.png` |
| `assets/models/oil-well-opt.glb` | Web-optimized 3D Oil Well GLB (`3.84 MB`; raw `60.4 MB` `oil-well.glb` is `.gitignore`d) |
| `extracted_src/main.js` | Extracted JS snapshot for Graphify/AST inspection (do not edit directly unless re-bundling) |

---

## 4. Recommended Next Steps for the Next Agent

1. **Rebalance Remaining 3D Scenes (User's 3-Point Strategic Feedback):**
   - **Scene 03 (`s3` — Gas Siting for Data Centers):** Currently `s3` still uses the Permian wellhead (`this.turbines`) on the globe while its text says `Oil, Gas & Data Siting`. Build or import a **Data Center + Substation + Gas Tie-In** 3D scene with cursor-driven gas flow (`MMcf/d`) / grid load (`MW`) telemetry.
   - **Scene 05 (`s5` — Dissection):** Currently `this.exploded` (`partMeshes`) still dissects the 5-part wind turbine geometry (`blades`, `hub`, `nacelle`, `tower`, `foundation`) while the HUD says `Permian Basin E&P`. Replace `this.exploded` with a **5-part Natural Gas Compressor Station** (*Inlet Scrubber*, *Compressor Skid*, *Fin-Fan Cooler*, *Metering & SCADA Skid*, *Discharge Header*) with per-part dynamic Rextag attributes.
   - **Scene 02 (`s2`):** Add a subtle pipeline/wellpad callout or orbital node highlight for the Permian/Appalachian/Gulf Coast corridors.
2. **Blender Live Sync (Optional):**
   - If the user opens Blender and enables the Blender MCP server (`localhost:9876`), run `scripts/build_rextag_globe_blender.py` via `execute_blender_code` to build the matching 3D scene in Blender.
3. **Verification:**
   - Always test `file:///.../Rextag___Energy_Infrastructure_Inte%20(2).html` in headless Edge (`channel="msedge"`) after any edit to confirm `ERRORS: []` and visually inspect screenshots before committing/pushing.
