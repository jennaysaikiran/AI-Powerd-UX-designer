# ShopJapan · SJ Life — casestudy2027

A Behance-style UX case study for **SJ Life**, Shop Japan's health-commerce app. It covers the customer mobile app, the clinic portal (web) and the admin portal (web). A Figma plugin builds it inside the **ShopJapan - Mobile App** file, on a new page called `casestudy2027`.

## Run it (Figma desktop app, about 1–2 minutes)
1. Open **ShopJapan - Mobile App** in the **Figma desktop app**. You need edit access, and development plugins don't run in the browser.
2. Go to Menu → **Plugins → Development → Import plugin from manifest…**
3. Pick `case-study/shopjapan/figma-plugin/manifest.json`.
4. Go to **Plugins → Development → casestudy2027 builder (ShopJapan SJ Life)**.

The plugin creates a `casestudy2027` page with a 1920 px frame. It copies real screens from these pages:

| Page | Used for |
|---|---|
| SJ Mobile App - Latest (Flow 2, Appointments, Product Catalog & Details, Product Warranty Registration) | Hero, key decisions, mobile final designs |
| SJ Clinic Dashboard (Clinc Portal - Web, Order Delivery Status, Pharmacy email) | Clinic portal board |
| SJ Admin Dashboard (Admin Portal - Web, Notifications) | Admin portal board |
| SJ App Screens- Japanese version | Localization board |

Your working pages are never changed. If you run the plugin again, the old frame is renamed `casestudy2027 (previous run)`.

## Theme (taken from the file's own Style guide frame)
- Primary red `#FF0000`. Tints go from `#FFDEDE` to `#331212`, with `#FF5858` as the base.
- Secondary warm grey `#F4EFF3`. Shades go from `#FDFCFD` to `#313031`. Ink is `#221E1F`.
- Accents: `#76AEDE` info, `#9DC214` success, `#EE88B4` wellness, `#F6AC1D` offer, `#A62726` error, `#D1D3D4` disabled.
- Type: **Clan OT** (H1 30 → H6 20, body 20 → 12). The plugin uses it when it's installed and falls back to Inter when it isn't.

## Sections
00 Hero · 00b TL;DR · 01 Overview (role + UX skills) · 02 Problem & goals · 03 Process
**Ch.01 Research:** 04 Research · 05 Competitive benchmark (Amazon, Rakuten, Hims/Ro, Noom) · 06 Personas (customer, doctor, ops admin) · 07 Insights → HMW · 08 Journey map with emotion curve
**Ch.02 Architecture:** 09 Service ecosystem · 10 Information architecture · 11 User flows (shop, weight-loss program, appointment, warranty, clinic prescription)
**Ch.03 Design:** 12 Principles · 13 Design system · 14 Key design decisions · 15 Mobile final designs · 16 Clinic portal · 17 Admin portal · 18 Localization EN/JP
**Ch.04 Validation:** 19 Usability testing · 20 Impact · 21 Learnings · 22 Thank you

## Benchmark this follows
Patterns come from e-commerce case studies on Behance, Contra and Medium: TL;DR first, competitor matrix, personas, journey map, admin panel boards, and finding → iteration pairs. Telehealth GLP-1 research shaped the content too: trust cues before payment, intake framed as a benefit to the patient, and engagement through check-ins. A white "benchmark analysis" card next to the frame maps each pattern to its board.

## Before publishing
A yellow note sits next to the frame. Replace the placeholder research numbers, quotes, personas, timeline and impact metrics with real data. The plugin matches screens by frame and section name. The note lists any screen it couldn't match, and each of those gets a "Paste screen here" placeholder.

## Exporting for Behance
Select each section frame (`00 · Hero`, `01 · Overview` …) and export it as PNG at 1x. Then upload the images stacked in order.
