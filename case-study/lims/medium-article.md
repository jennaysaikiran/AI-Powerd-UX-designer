# One lab OS for every branch: redesigning a multi-tenant LIMS end to end

*How I followed a single tube of blood from the front desk to a patient's WhatsApp, and redesigned 120+ screens along the way.*

**Subtitle (Medium):** A senior UX case study on multi-tenant B2B healthcare software: front office, sample management, lab testing, approvals, report delivery and admin.

**Tags:** UX Design · Healthcare · B2B SaaS · Case Study · Product Design

---

## TL;DR

Mr Yoda Labs is a diagnostics chain with collection centres and processing labs across Telangana and Andhra Pradesh. Their Laboratory Information Management System (LIMS) was built for one lab, but the company wanted 25 centres in 24 months.

I owned the end-to-end UX redesign: research, information architecture, flows, a 64-component design system and 120+ screens across seven modules.

- **68% faster** patient registration (6 m 30 s → 2 m 04 s)
- **52 → 9** required fields on the first registration screen
- **1-click** branch switching, down from logging out and back in
- **Under 5 minutes** from pathologist approval to the report on the patient's phone, down from 3–4 hours
- **SUS 52 → 81** in moderated testing with 12 staff

> 🖼 *Hero image: Work orders dashboard (export from the case study page, 1600 × 1000)*

---

## 1. The context: software that couldn't keep up with growth

A patient might give blood at the Khammam centre, have it analysed in Vizag and expect the report on WhatsApp in Hyderabad. The legacy LIMS treated every centre as its own island:

- every new centre meant a new login and hand-copied masters (tests, rates, doctors)
- staff covering two branches logged out and back in, up to 15 times a day
- nobody could see a sample once it left the building

Leadership set four business goals, and I tied every design decision back to one of them:

| Goal | Baseline | Target |
|---|---|---|
| Onboard a new centre | 3 days | 4 hours |
| Registrations per counter at peak | 9 / hr | 18+ / hr |
| Billing leakage (unapproved discounts, unbilled tests) | 3.1% | < 1% |
| "Is my report ready?" calls | ~140 / day | −60% |

## 2. The problem: every hand-off leaked something

A heuristic evaluation of the legacy screens surfaced **47 usability issues, 14 of them severity 3–4**. They clustered around hand-offs:

- **Front desk:** a 52-field wall. Every compliance ID (SRF, ICMR, ESIC/CGHS/ECHS, PureHealth, Passport) was shown on every visit, though fewer than 8% of patients need them. There was no search before create, so duplicate patients broke result history.
- **Multi-centre:** each branch was a silo, and rate lists drifted apart between centres.
- **Sample → lab:** handwritten TRFs, one barcode per order (not per tube), free-text rejections, retyped analyser values.
- **Reports:** printed and collected in person. Abnormal values weren't called out, and doctors chased the lab by phone.

> "On Monday mornings I have 30 people in line and I'm scrolling past insurance fields nobody uses. I just want to type the phone number and go."
> — Front office executive, Ameerpet

## 3. Research: follow the tube

Rather than auditing module by module, I followed one sample through its whole life.

- **Contextual inquiry:** 3 centres, 2 days each, at peak hours, timing every step
- **14 stakeholder interviews:** centre heads, pathologists, the lab master owner, sales, accounts, the founder
- **3 months of order data:** order mix, payment modes, rejection reasons, TAT breaches
- **Competitive scan:** 6 LIMS/LIS products

### Personas
Priya (front office), Rahul (phlebotomist), Neha (accessioning), Kavya (lab technician), Dr. Reddy (pathologist) and Ananya (patient). They map to **10 system roles**: Front office, Customer care, Home collection, Laboratory, Laboratory master, Pathologist, Sales, Sales head, DocAccount and Administrator.

### Insights → How might we
1. **72% of visits are returning patients.** HMW make search the first action?
2. **Under 8% need government or insurance IDs.** HMW keep compliance available without making everyone scroll?
3. **61% of rejections were haemolysis or low volume.** HMW turn a rejection into an automatic recollection?
4. **Staff think "my centre, my role", not modules.** HMW scope every screen to that?

## 4. Information architecture: tenant → centre → role → module

I rebuilt the IA around scope:

- the **tenant** owns shared masters, users and audit
- a **centre** owns its queues, stock and reports, and you switch centres from the header
- a **role** decides which of seven modules appear: Front office, Sample management, Laboratory, Approvals, Report dispatch, Laboratory master, Admin

Card sorting with 11 staff validated the top level.

> 🖼 *IA diagram*

## 5. The end-to-end flow

The service blueprint became the team's shared map. Each step has a front-stage action, a system event and a timestamp, which together form the chain of custody that NABL audits ask for.

**Walk-in 10:42 → registered & paid 10:44 → collected 10:49 → received at lab 11:58 → analysed 12:31 → approved 13:06 → on WhatsApp 13:06.**
Total: 2 h 24 m against a "same day 6 PM" promise.

> 🖼 *Service blueprint*

## 6. Eight design decisions (and what each one cost)

**1. Centre switcher in the global header.** One click, open work saved as a draft, and a persistent colour dot so nobody bills to the wrong branch.
*Trade-off:* cross-centre billing needs a confirm step.

**2. Search before create.** Mobile number first, family cards on a shared number, "new patient" as the secondary action.
*Trade-off:* one extra step for first-timers, accepted for clean records.

**3. Progressive disclosure for compliance IDs.** 9 required fields; the rest sit behind "+ Add IDs" and become required automatically for government or B2B rate lists.

**4. Tests grouped by container.** The picker shows the tube each test needs and merges shared tubes. Labels print per tube (SIN-A, SIN-B), so 3 tests can mean 2 tubes and one prick.
*Trade-off:* lab master data needed container mapping first.

**5. Payment states as a shared language.** Full paid · Partial · Unpaid · Credit · Edited · Refunded, used everywhere. Discounts above policy need a reason and a one-tap approval from the centre head.

**6. Coded rejections that trigger action.** Six reasons. Each sends a recollection SMS with a slot and keeps the bill valid.

**7. Exception-first result entry.** Analyser values come in through machine integration. Normal values auto-validate, and only range and delta failures need human eyes, with QC status shown inline.
*Trade-off:* auto-validation rules are configurable per test so pathologists stay in control.

**8. Delivery preferences captured at the counter.** WhatsApp, Email or SMS is chosen at registration, and the report dispatches on approval with abnormal values in plain language and a copy to the doctor.
*Trade-off:* privacy, handled with explicit opt-in, DOB-protected PDFs and expiring links.

> 🖼 *Before/after pairs for registration, investigations and result entry*

## 7. The design system

Lab staff look at tables for 8 hours, so I tuned the system for **scannable density**: 30 px table headers, 38 px rows, tabular numerals, and colour that always carries meaning (status, flags, sample type), backed by text. There are 64 components, every pair passes WCAG 2.2 AA, and status never relies on colour alone.

## 8. Impact

| Metric | Before | After |
|---|---|---|
| Register patient + create work order | 6 m 30 s | 2 m 04 s (−68%) |
| Clicks from new order to barcodes | 38 | 14 (−63%) |
| SUS score (n = 12) | 52 | 81 |
| Registrations per counter, peak | 9 / hr | 18+ / hr (target) |
| Sample rejection rate | 4.8% | < 2% (target) |
| Billing leakage | 3.1% | < 1% (target) |
| Report status calls | ~140 / day | −60% (target) |
| New centre onboarding | 3 days | 4 hours (target) |

*Registration time, clicks and SUS were measured in moderated sessions on the prototype (12 staff, 3 centres, the same task script for legacy and new). The rest are business targets tracked after rollout.*

## 9. What I learned

1. **Follow the sample, not the sitemap.** One tube of blood aligned engineering, lab and leadership better than any spec.
2. **Density is a feature.** Pro users wanted more on screen, so the job was making dense screens scannable.
3. **Multi-tenancy is a UX problem.** "Which centre am I in?" is a safety question.

**Next:** an AI test recommender from a prescription photo, a patient app with report trends, and predictive TAT alerts.

---

*Try the interactive prototype and see all screens: [portfolio link]/case-study/lims/*
*Thanks for reading. I'm open to senior product design roles in 2027.*
