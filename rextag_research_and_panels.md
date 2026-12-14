# Rextag Corporation — Research, Sitemap Audit & Progressive Disclosure Panel Plan

> **Sources Audited:**
> - [Product Overview — Rextag Corporation](https://rextag.com/pages/product-overview)
> - Live Sitemap Index (`https://rextag.com/sitemap.xml`) — 231 pages, 34 collections, 28 printed/bundled products, blogs & articles
> - Current HTML Scrollytelling Deck: [Rextag___Energy_Infrastructure_Inte (2).html](file:///c:/Users/yuze2/Documents/antigravity/keen-maxwell/Rextag___Energy_Infrastructure_Inte%20(2).html)

---

## 1. Who Is Rextag Corporation?

**Rextag Corporation** is a North American energy geospatial intelligence (GIS) and data analytics company operating for **19+ years**, trusted by **95% of major U.S. energy companies**.

### Core Offering: Energy DataLink™
- **Largest North American energy infrastructure GIS database** (5M+ oil & gas wells, 4M+ miles of pipelines, power lines, and fiber).
- Tracks full asset lifecycles: **asset ownership, production records, processing capacities, physical locations, planned projects, permits, and A&D/M&A acquisition records**.
- Powered by high-performance vector/GIS serving (monthly dataset updates, dynamic query mapping, downloadable GIS layers).

### 8 Core Infrastructure Datasets (from Sitemap & Product Overview)
1. **Upstream Oil & Gas** — Wells (5M+), acreages, directionals, permitting, drilling, completions, production (`pages/upstream-oil-gas`, `pages/oil-gas-production`, basin pages: Permian, Appalachian, Williston, Anadarko, Powder River, Gulf of Mexico, etc.)
2. **Natural Gas Infrastructure** — Interstate/intrastate pipelines, meter & pricing points, compressor stations, processing plants, gas storage, LNG terminals, CNG stations, plus **Gas Informational Postings** (`pages/natural-gas-pipelines-informational-postings-unofficial`)
3. **Crude Oil Infrastructure** — Gathering & trunk pipelines, pump stations, terminals, refineries (`pages/global-crude-oil-refined-products-other-liquids-gis-data`)
4. **Other Liquids (NGL / LPG / HVL)** — Fractionators, NGL/LPG pipelines, storage, LPG filling stations
5. **Refined Products Infrastructure** — Product pipelines, rail/truck loading & unloading terminals, petrochemical facilities
6. **Power & Renewables** — Electric transmission lines, substations, wind turbines, solar farms, battery storage, geothermal, hydrogen plants, RNG/methane landfills, ethanol/biodiesel biorefineries
7. **Telecommunications Infrastructure** — Fiber-optic cables, towers, data-center-adjacent corridors (`pages/telecommunications-infrastructure-fiber-optic-cables-more`)
8. **Other Industries & Auxiliary Layers** — Water/CO₂/H₂/N₂/Ammonia pipelines, **Parcel Owners' Data**, **Live Weather Services**, **Energy Library (5M+ documents: investor decks, annual reports, permits, searchable A&D deals)**, cultural & environmental layers (wetlands, floodways, elevation).

### Delivery Formats & Products (from Sitemap)
- **Energy DataLink™** (Web SaaS mapping & analytics)
- **Dynamic GIS Databases** (ESRI File Geodatabases, Shapefiles)
- **API Mapping Services** (WMS / WFS / REST)
- **SQL Server Connections**
- **Printed Products** (U.S. Wall Maps, Regional Permian/Louisiana Maps, *American Gas Data & Map Book*)

### 5 Flagship Solutions (from Navigation / Sitemap)
1. **Gas Infrastructure Tie-In Planning**
2. **Gas Siting for Data Centers** *(high-growth AI/data center energy demand!)*
3. **Solar Farm Siting** (substation proximity & transmission voltage)
4. **Upstream Asset Evaluation**
5. **Energy Infrastructure Investment Analysis** (M&A / Banking / Private Equity)

---

## 2. Progressive Disclosure Architecture (Panel-by-Panel Blueprint)

> **Design Law:** Every scrollytelling panel must pass the **2-Second Squint Test** — 1 dominant headline + 1 primary visual/metric on the surface. All deep Rextag taxonomy, datasets, use cases, and delivery specs are revealed **only on demand** via clean progressive disclosure patterns (drawers, tabs, tooltips, expandable rows, and `<details>` accordions). Never dump walls of text onto the 3D canvas.

| Scene | Current Panel Title | What's Missing vs. Rextag Reality | What to Add (Surface Layer — 1st Glance) | Progressive Disclosure Pattern (Reveal on Demand) |
| :--- | :--- | :--- | :--- | :--- |
| **01 · Hero (`s1`)** | `Rextag` / `Energy company` *(now centered)* | Doesn't yet hint at the 5 flagship solutions or quick-jump paths for different personas (GIS Analyst vs. Developer vs. Investor). | Keep centered **`REXTAG`** + **`ENERGY COMPANY`** + concise 1-line subline + **1 primary CTA** (`Start Free Trial`) + quiet `Explore Solutions ↓` cue. | **Quick-Jump Persona Pill Bar (Optional Popover / Drawer):** Subtle bottom pill `"Built for: Upstream · Midstream · Power · Finance"` — clicking any pill opens a lightweight **Popover** showing the 2-line workflow & jumps to the relevant scene. |
| **02 · Drone Descent (`s2`)** | `From orbit to asset.` | Mentions pipelines & power lines drawing on, but omits Rextag's specific regional/basin coverage (Permian, Appalachian, Gulf Coast) and live altitude/corridor context. | Keep altitude counter (`35,000 ft → 150 ft`) + short subline. Add **3 subtle interactive corridor legend chips** (`Natural Gas`, `Crude & NGL`, `Electric Grid`). | **Interactive Hotspots + Contextual Tooltips:** Hovering/tapping a legend chip highlights that layer and reveals a 1-line **Tooltip** with real Rextag metrics (e.g., *"Interstate & intrastate pipelines, compressor stations, LNG & meter points"*). |
| **03 · Wind Farm (`s3`)** | `Power and Renewables` | Only shows a single wind turbine (`WTG 07 · 6.2 MW`). Rextag's Power & Renewables dataset covers **substations, transmission voltage, solar siting, battery storage, hydrogen, geothermal, and RNG**. | Keep the clean kinetic `Power and Renewables` + wind gauge readout + turbine tag. | **Slide-Over Detail Drawer (`Inspect Power Dataset →`):** Clicking the turbine tag or a quiet bottom-right pill opens a **Slide-Over Drawer** with **Tabs** (`Solar Siting` · `Data Center Gas/Power` · `Grid & Storage`) showing exact attributes tracked (voltage, substation distance, capacity). |
| **04 · Zoom-Through (`s4`)** | `Through the hull. No cuts.` | Pure visual transition — good! Don't clutter it. | Keep 100% pure cinematic transition (`Through the hull. No cuts.`). Zero added text on surface. | **None** — intentional visual breathing room (Gestalt isolation). |
| **05 · Dissection (`s5`)** | `Every part, accounted for.` | The right-hand HUD currently shows placeholder dashes (`Owner: —`, `Operator: —`). Rextag's core differentiator is **rich asset attributes + 5M+ linked documents (permits, A&D deals, corporate affiliations)**. | Populate realistic Rextag-style attribute fields (`Owner`, `Operator`, `Status`, `Capacity`) dynamically when hovering each part. | **Expandable Accordion (`<details>`) inside the HUD:** Default view shows only the 4 core specs. A clean `"View Linked Intelligence (3)"` toggle expands inline to reveal **Parcel Owner Data**, **Permit / Regulatory Filings**, and **Corporate & A&D History** from the 5M+ Energy Library. |
| **06 · Layer Peel (`s6`)** | `One continent. Every network.` | Currently only lists 4 layers (`L1 Wells`, `L2 Pipelines`, `L3 Power`, `L4 Fiber`). Rextag actually covers **8 supply-chain segments + Auxiliary Layers (Parcels, Weather, Environmental)**. | Keep `5,000,000+ Wells` and `4,000,000+ Miles` counters and the 4 core visual layers on the canvas. | **Master-Detail Dataset Drawer (`All 8 Datasets + Auxiliary Layers`):** Clicking any `L1–L4` label or a compact `"View Full Taxonomy (8)"` button opens a **Split/Tabbed Sheet** listing all 8 datasets (Upstream, Natural Gas, Crude, NGL/LPG/HVL, Refined Products, Power & Renewables, Telecom/Fiber, Misc Water/CO₂/H₂) + Auxiliary Layers (Parcel Owners, Weather, Wetlands/Elevation). |
| **07 · Rextag Edge (`s7`)** | `Why operators choose the Edge.` | Lists 6 generic benefit titles and 3 deliverables (`File Geodatabases`, `WMS/WFS/REST`, `Energy DataLink`). Missing **SQL Server Connections**, **Printed Wall Maps / American Gas Book**, **Monthly Updates**, and **Use-Case Scenarios**. | Keep the clean light-stage contrast, 6 benefit cards, and dark `Energy DataLink` deliverables card (add `SQL Server` + `Printed Maps & Map Books` cleanly). | **Inline Expandable Cards + Tabbed Use-Case Switcher:** Each of the 6 Edge cards stays 1-line at rest and expands on click to show proof (e.g., *"Updated monthly via regulatory filings, press releases & aerial verification"*). Add a compact **4-Tab Use-Case Bar** (`Upstream` · `Midstream` · `Downstream` · `Power & Data Centers`) showing 1 concrete Rextag scenario per tab. |
| **08 · Pull Back CTA (`s8`)** | `See your network on Rextag.` | Floating 8 industry pills are non-interactive, and both CTAs go to the same generic `/contact` URL. Missing **Brochure Download**, **Free Trial vs. Live Demo** distinction, and **Phone `(281) 938-9721`**. | Keep **1 filled Primary CTA** (`Start Free Trial`) and **1 quiet Secondary CTA** (`Schedule Demo`). Make the 8 floating industry pills clickable. | **Interactive Industry Popover + "More Resources" Overflow (`•••`):** Clicking any floating industry pill reveals a compact **Popover** with that sector's included layers + direct link. Tuck secondary actions (`Download Brochure`, `Printed Wall Maps`, `Gas Informational Postings`, `(281) 938-9721`) behind a quiet footer/overflow menu so the primary CTA never competes for attention. |

---

## 3. Summary of High-Impact Additions to Prioritize Next

1. **Replace placeholder `—` values in Scene 05 (Dissection)** with real Rextag attribute depth + an expandable *"Energy Library & Parcel Data"* `<details>` panel.
2. **Surface "Gas Siting for Data Centers" & "Solar Farm Siting"** (Rextag's highest-value modern solutions from `rextag.com`) inside Scene 03's slide-over drawer.
3. **Complete the Deliverables list in Scene 07** (`Energy DataLink™`, `File Geodatabases`, `WMS / WFS / REST`, `SQL Server`, `Printed Wall Maps & American Gas Book`) + a 4-tab Use-Case switcher.
4. **Make the 8 industry pills in Scene 08 interactive** with lightweight popovers instead of static decorative badges.
