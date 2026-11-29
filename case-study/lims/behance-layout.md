# Behance project: Mr Yoda LIMS

**Project title:** Mr Yoda LIMS · Multi-tenant Lab Management System · UX Case Study
**Tagline:** One lab OS for every branch
**Tools used (Behance field):** Figma, FigJam, Adobe Photoshop, Claude
**Creative fields:** UI/UX, Interaction Design, Web Design
**Tags:** LIMS, healthcare UX, B2B SaaS, dashboard, design system, multi-tenant, lab software, enterprise UX, case study, prototype

---

## Canvas setup
- Width **1920 px** (Behance displays at 1400). Export PNG at 2× for screens and JPG at 85% for large boards.
- Background: `#04070D`. Accent: `#41D8FF`. Product UI on light `#F4F6FA` inside device frames.
- Type: Tektur 900 (titles), Saira (body), JetBrains Mono (labels).
- Keep each board 1920 × 1080 to 1920 × 2400 so the project scrolls like a story.

## Board order (19 modules)

| # | Board | Content | Source |
|---|---|---|---|
| 01 | **Cover** | Title + tagline + Work orders dashboard in a device frame, angled | Hero section |
| 02 | **Overview** | Role, team, timeline, platform, scope, tools (6 fact tiles) | Hero facts |
| 03 | **TL;DR numbers** | 68% faster · 52→9 fields · 1-click switch · <5 min dispatch | Section 00 |
| 04 | **Business context** | Centre map (Ameerpet, Kukatpally, Khammam, Vizag) + 4 goals with baseline → target | Section 01 |
| 05 | **Problem** | 4 pain cards + the front-office quote, set large | Section 02 |
| 06 | **Legacy audit** | 3 old screens from Figma ("Old screens" section) with red severity callouts | Figma → Frontdesk module → Old screens |
| 07 | **Research** | 4 methods + numbers (3 centres, 14 interviews, 3 months of data, 6 competitors) | Section 03 |
| 08 | **Personas** | 6 persona cards + "10 system roles" strip | Section 03 |
| 09 | **Insights → HMW** | 4 insight cards | Section 03 |
| 10 | **Information architecture** | Tenant → centre → role → module diagram | Section 04 SVG + Figma "LIS-Information Arch" |
| 11 | **Service blueprint** | End-to-end flow with timestamps | Section 05 SVG + Figma "High-Level Sample Management Flow" |
| 12 | **Design decisions 1–4** | Each: screen crop + "Why" + "Trade-off" | Section 06 |
| 13 | **Design decisions 5–8** | Same | Section 06 |
| 14 | **Front office flow** | Register → Investigations → Payment → Barcode, 4 screens in a row with arrows | Gallery |
| 15 | **Sample → lab → approval** | Collection, SRA reject, Result entry, Approval | Gallery |
| 16 | **Report delivery + Admin** | Dispatch screen + WhatsApp phone mock + Admin role matrix | Gallery |
| 17 | **Design system** | Colour, type, density spacing (30/38/34/60/40/25), components | Section 09 + Figma "Design systems" page |
| 18 | **Impact** | 8 metric tiles + methodology note | Section 10 |
| 19 | **Thank you** | Learnings (3) + contact + link to the live prototype | Section 12 |

## How to export screens from the case study page
1. Open `case-study/lims/index.html` in Chrome at 1920 width.
2. Click any screen in **08 Revamped screens** to open it full size in the lightbox.
3. Use DevTools → `Ctrl+Shift+P` → "Capture node screenshot" on the `.screen` element for a clean 1280 × 800 PNG. Set DevTools device pixel ratio to 2 for retina.
4. For diagrams, capture the `.diagram` node the same way.

## Prototype link (add as an embed or the last module)
- Add a text module with "Try the interactive prototype →" linking to the live case study URL, section `#prototype`.
- Optional: screen-record the prototype walk-through (13 steps, ~45 s) and upload it as an MP4 module after board 13.

## Project description (paste into Behance)
> Mr Yoda LIMS is a multi-tenant Laboratory Information Management System for a growing diagnostics chain. I led the end-to-end UX redesign across seven modules: front office, sample management, laboratory, approvals, report dispatch, laboratory master and admin. That covered research, IA, service blueprint, a 64-component design system and 120+ screens.
> Results from moderated testing: 68% faster patient registration, 63% fewer clicks to create a work order, and SUS up from 52 to 81. Reports now reach patients on WhatsApp minutes after pathologist approval.
