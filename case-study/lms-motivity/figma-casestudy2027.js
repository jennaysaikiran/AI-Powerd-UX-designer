// Builds the "casestudy2027" frame in the LMS - Motivity Figma file.
// Run it in Figma with the free "Scripter" plugin (Plugins > Scripter > paste > Run),
// or hand it to Claude once the Figma MCP limit resets.
// Plain Figma Plugin API only: no MCP-only helpers.

const anchor = await figma.getNodeByIdAsync('3494:24534');
let page = anchor; while (page && page.type !== 'PAGE') page = page.parent;
if (!page) page = figma.currentPage;
await figma.setCurrentPageAsync(page);
for (const s of ['Regular', 'Medium', 'Semi Bold', 'Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });

const C = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const fill = h => [{ type: 'SOLID', color: C(h) }];
const W = 1600, PAD = 120, IN = W - PAD * 2;

function T(str, size, weight, color, width) {
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: weight || 'Regular' };
  t.characters = str; t.fontSize = size; t.fills = fill(color || '#C3CEDD');
  t.lineHeight = { unit: 'PERCENT', value: size > 30 ? 115 : 150 };
  if (width) { t.resize(width, 20); t.textAutoResize = 'HEIGHT'; }
  return t;
}
function AL(dir, p = {}) {
  const f = figma.createFrame();
  f.layoutMode = dir; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
  f.fills = []; f.clipsContent = false;
  for (const k of ['name', 'itemSpacing', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'primaryAxisAlignItems', 'counterAxisAlignItems']) if (p[k] !== undefined) f[k] = p[k];
  return f;
}

const root = AL('VERTICAL', { name: 'casestudy2027', itemSpacing: 0 });
root.fills = fill('#04070D');
let maxX = 0; for (const n of page.children) if (n !== root) maxX = Math.max(maxX, n.x + n.width);
root.x = maxX + 400; root.y = anchor && anchor.type !== 'PAGE' ? anchor.y : 0;
root.counterAxisSizingMode = 'FIXED'; root.resize(W, 100); root.primaryAxisSizingMode = 'AUTO';

function section(num, label, title, bg) {
  const s = AL('VERTICAL', { name: num + ' ' + label, itemSpacing: 40, paddingLeft: PAD, paddingRight: PAD, paddingTop: 110, paddingBottom: 110 });
  s.fills = fill(bg || '#04070D');
  root.appendChild(s); s.layoutSizingHorizontal = 'FILL';
  const head = AL('HORIZONTAL', { itemSpacing: 40 });
  s.appendChild(head);
  head.appendChild(T(num, 72, 'Bold', '#16304D'));
  const col = AL('VERTICAL', { itemSpacing: 10 });
  head.appendChild(col);
  col.appendChild(T(label.toUpperCase(), 14, 'Semi Bold', '#41D8FF'));
  col.appendChild(T(title, 44, 'Bold', '#EEF3FA', IN - 180));
  return s;
}
function cards(parent, items, cols, accent) {
  const row = AL('HORIZONTAL', { itemSpacing: 20, name: 'cards' });
  row.layoutWrap = 'WRAP'; row.counterAxisSpacing = 20;
  parent.appendChild(row); row.layoutSizingHorizontal = 'FILL';
  const cw = Math.floor((IN - 20 * (cols - 1)) / cols);
  for (const [lab, h, p] of items) {
    const c = AL('VERTICAL', { itemSpacing: 10, paddingLeft: 24, paddingRight: 24, paddingTop: 24, paddingBottom: 24 });
    c.fills = fill('#0A1424'); c.strokes = fill('#16304D'); c.cornerRadius = 12;
    row.appendChild(c);
    c.counterAxisSizingMode = 'FIXED'; c.resize(cw, 10); c.primaryAxisSizingMode = 'AUTO';
    c.appendChild(T(lab.toUpperCase(), 12, 'Semi Bold', accent || '#41D8FF'));
    c.appendChild(T(h, 20, 'Semi Bold', '#EEF3FA', cw - 48));
    c.appendChild(T(p, 15, 'Regular', '#AAB6C8', cw - 48));
  }
  return row;
}
function para(parent, str) { parent.appendChild(T(str, 19, 'Regular', '#C3CEDD', 1000)); }

// HERO
const hero = AL('VERTICAL', { name: 'Hero', itemSpacing: 28, paddingLeft: PAD, paddingRight: PAD, paddingTop: 140, paddingBottom: 120 });
hero.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: { r: .04, g: .12, b: .24, a: 1 } }, { position: 1, color: { r: .016, g: .027, b: .05, a: 1 } }] }];
root.appendChild(hero); hero.layoutSizingHorizontal = 'FILL';
hero.appendChild(T('CASE STUDY 2027 · EDTECH · B2B SAAS · MOTIVITY LABS', 15, 'Semi Bold', '#41D8FF'));
hero.appendChild(T('Motivity LMS', 120, 'Bold', '#EEF3FA'));
hero.appendChild(T('Every tenant, every role.', 56, 'Medium', '#41D8FF'));
hero.appendChild(T('A multi-tenant Learning Management System for Motivity Labs. Each client organisation gets its own space for compliance policies, skills training, teams and reports. I designed it end to end for four roles, from research and IA through user flows to hi-fi screens: Learner, Admin, Skill-Master and Content Authoriser.', 22, 'Regular', '#C3CEDD', 1100));
cards(hero, [['Role', 'UX/UI Product Designer', 'End-to-end owner'], ['Platform', 'Responsive web', 'MUI · blue theme'], ['Scope', '4 role modules', '35+ hi-fi screens'], ['Deliverables', 'Research → Hi-fi', 'IA · flows · low-fi · hi-fi · prototype · style guide']], 4);

// 00 TLDR
let s = section('00', 'TL;DR', 'One platform where policies get read, skills get built and progress gets seen.', '#070D18');
cards(s, [['4 roles', 'One shell, four sidebars', 'Learner, Admin, Skill-Master and Content Authoriser.'], ['8 tiles', 'Learner Overview', 'Enrolled, teams, posts, content, rank, analytics, certificates, in progress.'], ['5 rules', 'Journey assignment', 'All together, in order, flexible, rigid, drip.'], ['4 channels', 'Admin notifications', 'Email, In-App & Push, SMS, WhatsApp.']], 4, '#FFB547');

// 01 CONTEXT
s = section('01', 'Business context', 'Compliance training nobody finished, skills training nobody could track.');
para(s, 'Client companies had to roll out mandatory policies (ISMS, QMS, HIPAA, variable pay, car lease) and grow skills like UI/UX, SQL, HR and code testing. Policies went out as PDFs by email, courses lived in separate tools, and managers had no single view of who had done what.');
cards(s, [['Goal 01 · Completion', 'Get policies done', 'My Journey checklist on the Overview.'], ['Goal 02 · Engagement', 'Make learning social', 'Social Feed, Team Learning, badges, AI Points.'], ['Goal 03 · Quality', 'Review before publish', 'Skill-Masters create, Authorisers approve.'], ['Goal 04 · Proof', 'Report on everything', 'By learner, skill, module and journey.']], 4);

// 02 PROCESS
s = section('02', 'Process · research to design', 'Double diamond, mapped to the Figma pages.', '#070D18');
cards(s, [['01 · Discover', 'Research', 'Stakeholder and user interviews, LMS benchmark.'], ['02 · Define', 'Synthesis', 'Four role personas, problems, HMWs.'], ['03 · Structure', 'IA & flows', 'Role sitemap and flow map (Style Guide=flow).'], ['04 · Develop', 'Low-fi', 'LowFi, UI Layouts – Draft, High and low level designs.'], ['05 · Deliver', 'Hi-fi & prototype', 'Four module sections on Final Hifi – Layouts.'], ['06 · Iterate', 'Refine', 'Feedback rounds captured as Modified elements.']], 3);

// 03 BENCHMARK
s = section('03', 'Benchmark · competitive analysis', 'What strong LMS products do, and where it shows up in Motivity.');
cards(s, [['Coursera · LinkedIn Learning', 'Resume where you left off', '→ Overview: My Journey + Let’s start learning'], ['LinkedIn Learning · Udemy Business', 'Recommendations', '→ Top Recommendations · Recommended Certification Courses'], ['Duolingo · 360Learning', 'Points, badges, leaderboard', '→ AI Points · podium · Badges · Gamifications'], ['360Learning · Workplace', 'Social learning', '→ Social Feed · Team Learning'], ['Docebo · Degreed', 'Learning paths', '→ Journeys: configure, sequence, audience, analytics'], ['Docebo · Degreed', 'Skills taxonomy', '→ Skill Families → Skills → Modules'], ['Enterprise CMS', 'Content approval', '→ Content Review: Approve / Reject'], ['Docebo · TalentLMS', 'Report hub', '→ Admin Reports (6 views)']], 4, '#3DDC97');

// 04 PROBLEM
s = section('04', 'The problem', 'Four roles, four broken jobs.', '#070D18');
cards(s, [['Learner', '“What do I still owe?”', 'Policies scattered across email, no view of progress, tests and certificates elsewhere.'], ['Admin', '“Who has done what?”', 'Manual users and permissions, no engagement levers, spreadsheet reports.'], ['Skill-Master', '“How do I structure this?”', 'No skill families, no learning paths, no enrolment control.'], ['Content Authoriser', '“Was this checked?”', 'No review queue, no approval record.']], 4, '#FF6B6B');

// 05 RESEARCH
s = section('05', 'Research · personas · insights', 'Designing for four very different days.');
cards(s, [['Learner · John', 'UI/UX designer', 'Needs to finish policies, build skills, see rank and certificates.'], ['Admin · Meera', 'L&D lead', 'Needs to add users, set permissions, reward activity, report up.'], ['Skill-Master · Ravi', 'Subject expert', 'Needs to build courses and journeys and control enrolment.'], ['Content Authoriser · Sana', 'Quality reviewer', 'Needs a queue, quick preview, approve or reject.']], 4, '#A78BFA');
cards(s, [['Insight 1', 'Learners act on a to-do list', '→ My Journey first on the Overview.'], ['Insight 2', 'Recognition drives return visits', '→ AI Points, badges, podium, Social Feed.'], ['Insight 3', 'Experts think in paths', '→ Journeys with assignment rules.'], ['Insight 4', 'Admins need levers', '→ Gamification rules + multi-channel notifications.']], 4);

// 06 IA
s = section('06', 'Information architecture', 'Tenant → sign-in → role → sidebar.', '#070D18');
para(s, 'Every role shares one shell (logo, sidebar, search, calendar, notifications, profile). Only the sidebar items change by role.');
cards(s, [['Learner', 'Sidebar', 'Overview · Social Feed · Team Learning · Course Catalog · Achievements · Reports & Analytics · Settings'], ['Admin', 'Sidebar', 'Dashboard · Social Feed · User Permissions · Gamifications · Teams · Skill Category · Survey · Reports · Settings'], ['Skill-Master', 'Sidebar', 'Dashboard · Social Feed · Courses · Teams · Skill Category · Journeys · Certificates · Settings'], ['Content Authoriser', 'Sidebar', 'Overview · Content Review · learner areas · Settings']], 4);

// 07 SCREEN INVENTORY
s = section('07', 'Screen inventory · from Figma', 'Every screen, by module.');
const inv = [
  ['Learner', '#41D8FF', [['Overview', '8 stat tiles · My Journey · Let’s start learning · New Courses · Top Recommendations · profile, AI Points, podium, leaderboard'], ['Social Feed', 'Start a post · certificate posts · like, comment, share'], ['Team Learning', 'All Teams · Created by me · Created by Others · Join Team'], ['Team detail', 'Team List · Courses · Invite Users'], ['Course Catalog', 'Explore Modules · Enrolled Modules · category filter'], ['Module detail', 'Micro Learning Module · Description · Enroll Now'], ['Course player', 'Video · Welcome · Sequence · Tags · Related videos'], ['Test', '15 questions · numbered navigator'], ['Score card', 'PASSED 80% · Right / Wrong / Unanswered'], ['Achievements', 'Certifications · Badges · recommended courses'], ['Reports & Analytics', 'Enrolled · Completed · In Progress · Not Started']]],
  ['Admin', '#3DDC97', [['Overview', 'Tiles · Active Users · Timeline · Platform Usage · Top Skills · Completion Ratio'], ['User administration', 'User list · Permissions · edit, delete'], ['Add user', 'Employee ID, name, email, role'], ['Gamifications', 'Leaderboard Points · rules with points'], ['Team Learning', 'Teams, members, courses'], ['Survey', 'Survey list · Add Survey'], ['Reports', 'Dashboard · Learner Attributes · Skill Category · Learner · Module · Journeys'], ['Settings', 'Email · In-App & Push · SMS · WhatsApp · Logo & Name · Announcements']]],
  ['Skill-Master', '#FFB547', [['Dashboard', 'Course table · status toggles · Add New Course'], ['Add Course', 'Details · YouTube, Video, Document, PDF, Web link, quizzes'], ['Content Flow', 'Sections and lessons in order'], ['Course Settings', 'Enrolment · social learning · e-signature · audience · tags · due dates'], ['Audience & Analytics', 'Completion per learner and activity'], ['Skill Families', 'Family cards · Add New Skill Family'], ['Skills', 'Modules · User Management · Analytics · Social Feed'], ['Journeys', 'Configure · Sequence · Audience · Analytics'], ['Add New Module', 'Name, description, thumbnail']]],
  ['Content Authoriser', '#A78BFA', [['Overview', 'Pending Reviews 16 · Completed Reviews 142 · review table'], ['Content Review', 'Course overview · content items with Preview · comments · Approve / Reject']]]
];
const invRow = AL('HORIZONTAL', { itemSpacing: 20, name: 'inventory' });
invRow.layoutWrap = 'WRAP'; invRow.counterAxisSpacing = 20;
s.appendChild(invRow); invRow.layoutSizingHorizontal = 'FILL';
const iw = Math.floor((IN - 20) / 2);
for (const [mod, col, list] of inv) {
  const c = AL('VERTICAL', { itemSpacing: 12, paddingLeft: 28, paddingRight: 28, paddingTop: 28, paddingBottom: 28 });
  c.fills = fill('#0A1424'); c.strokes = fill('#16304D'); c.cornerRadius = 14;
  invRow.appendChild(c); c.counterAxisSizingMode = 'FIXED'; c.resize(iw, 10); c.primaryAxisSizingMode = 'AUTO';
  c.appendChild(T(mod + ' · ' + list.length + ' screens', 24, 'Bold', col));
  list.forEach(([n, d], i) => {
    const r = AL('HORIZONTAL', { itemSpacing: 12 }); c.appendChild(r);
    r.appendChild(T(String(i + 1).padStart(2, '0'), 12, 'Semi Bold', '#41D8FF'));
    const tc = AL('VERTICAL', { itemSpacing: 2 }); r.appendChild(tc);
    tc.appendChild(T(n, 16, 'Semi Bold', '#EEF3FA'));
    tc.appendChild(T(d, 13, 'Regular', '#AAB6C8', iw - 100));
  });
}

// 08 FLOWS
s = section('08', 'Screen-wise user flows', 'Each role’s job, screen by screen.', '#070D18');
const flows = [
  ['Flow A · All roles', 'Sign in and land on the role home', '#FFB547', [['Login', 'Motivity Labs login'], ['?SSO or email', 'Internal vs external'], ['Verify', 'Credentials or SSO'], ['?Tenant + role', 'Authentication success'], ['Role home', 'Overview per role']]],
  ['Flow B · Learner', 'Enrol, learn, pass the test, earn a certificate', '#41D8FF', [['Overview', 'My Journey'], ['Course Catalog', 'Explore Modules'], ['Module detail', 'Enroll Now'], ['Course player', 'Video + sequence'], ['Test', '15 questions'], ['?Passed', '80% · 8 right'], ['Achievements', 'Certificate added'], ['Social Feed', 'Certificate post']]],
  ['Flow C · Learner', 'Learn with a team', '#41D8FF', [['Overview', 'Teams: 02'], ['Team Learning', 'All Teams'], ['Join Team', 'UI/UX, HR, SQL'], ['Team detail', 'Team List + Courses'], ['Course player', 'Team course'], ['Badges', 'Rank, AI Points']]],
  ['Flow D · Skill-Master', 'Create and configure a course', '#FFB547', [['Dashboard', 'Add New Course'], ['Add Course', 'Details + content'], ['Content Flow', 'Order lessons'], ['Settings', 'Enrolment, audience'], ['?Submit', 'To Authoriser'], ['Audience & Analytics', 'Completion']]],
  ['Flow E · Skill-Master', 'Build a learning journey', '#FFB547', [['Journeys', 'Journey cards'], ['Add New Journey', 'Details'], ['?Assignment rule', 'All · order · flexible · rigid · drip'], ['Sequence', 'Order modules'], ['Audience', 'Pick learners'], ['Analytics', 'Channel, journey, learner']]],
  ['Flow F · Skill-Master', 'Organise skills', '#FFB547', [['Skill Families', 'Family cards'], ['Add Skill Family', 'Name, thumbnail'], ['Courses', 'Inside the skill'], ['Skills · Modules', 'Modules list'], ['Skills · Analytics', 'Engagement, time']]],
  ['Flow G · Content Authoriser', 'Review and approve content', '#A78BFA', [['Overview', 'Pending 16'], ['Review queue', 'Pending / Approved / Rejected'], ['Content Review', 'Overview + items'], ['Preview items', 'PDF, video, link'], ['?Decision', 'Approve or Reject'], ['Published', 'In Course Catalog']]],
  ['Flow H · Admin', 'Run the tenant', '#3DDC97', [['Overview', 'Active users'], ['User admin', 'List · Permissions'], ['Add user', 'ID, name, email'], ['Gamifications', 'Points per action'], ['Survey', 'Create, track'], ['Reports', '6 report views'], ['Settings', 'Notifications, branding']]]
];
flows.forEach(([tag, title, col, steps], fi) => {
  const box = AL('VERTICAL', { name: tag, itemSpacing: 22, paddingLeft: 32, paddingRight: 32, paddingTop: 32, paddingBottom: 32 });
  box.fills = fill('#04070D'); box.strokes = fill('#16304D'); box.cornerRadius = 16;
  s.appendChild(box); box.layoutSizingHorizontal = 'FILL';
  const hd = AL('HORIZONTAL', { itemSpacing: 16, counterAxisAlignItems: 'CENTER' });
  box.appendChild(hd);
  hd.appendChild(T(tag.toUpperCase(), 13, 'Semi Bold', col));
  hd.appendChild(T(title, 24, 'Semi Bold', '#EEF3FA'));
  const strip = AL('HORIZONTAL', { itemSpacing: 8, counterAxisAlignItems: 'MIN' });
  box.appendChild(strip);
  const nw = Math.floor((IN - 64 - (steps.length - 1) * 34) / steps.length);
  steps.forEach(([name, sub], i) => {
    const dec = name.startsWith('?');
    const n = AL('VERTICAL', { itemSpacing: 8 });
    strip.appendChild(n);
    const scr = AL('VERTICAL', { itemSpacing: 6, paddingLeft: 10, paddingRight: 10, paddingTop: 10, paddingBottom: 10, primaryAxisAlignItems: dec ? 'CENTER' : 'MIN', counterAxisAlignItems: dec ? 'CENTER' : 'MIN' });
    scr.cornerRadius = 10; scr.fills = fill(dec ? '#1F1708' : '#F4F6FA'); scr.strokes = fill(dec ? '#FFB547' : '#2A4466');
    n.appendChild(scr);
    scr.primaryAxisSizingMode = 'FIXED'; scr.counterAxisSizingMode = 'FIXED'; scr.resize(nw, 110);
    if (dec) scr.appendChild(T(name.slice(1) + '?', 13, 'Semi Bold', '#FFB547', nw - 20));
    else {
      const bar = figma.createRectangle(); bar.resize(nw - 20, 10); bar.cornerRadius = 3; bar.fills = fill('#1D5BD8'); scr.appendChild(bar);
      for (let k = 0; k < 4; k++) { const l = figma.createRectangle(); l.resize((nw - 20) * (k % 2 ? 0.6 : 0.9), 8); l.cornerRadius = 3; l.fills = fill('#DFE6F1'); scr.appendChild(l); }
    }
    n.appendChild(T(String.fromCharCode(65 + fi) + (i + 1), 11, 'Semi Bold', col));
    n.appendChild(T(dec ? name.slice(1) : name, 15, 'Semi Bold', '#EEF3FA', nw));
    n.appendChild(T(sub, 12, 'Regular', '#8592A8', nw));
    if (i < steps.length - 1) strip.appendChild(T('→', 18, 'Bold', '#41D8FF'));
  });
});

// 09 DECISIONS
s = section('09', 'Design decisions', 'Six calls that shaped the product.');
cards(s, [['Decision 01', 'My Journey first', 'Assigned policies as a checklist above any catalogue content. Trade-off: recommendations moved down.'], ['Decision 02', 'Eight colour-coded stat tiles', 'Progress across everything at a glance. Wraps to two per row on small widths.'], ['Decision 03', 'Navigator + instant score card', '15 questions with jump bubbles; Right / Wrong / Unanswered and review one-by-one.'], ['Decision 04', 'Journeys with five rules', 'All together, in order, flexible, rigid, drip, each explained in one line.'], ['Decision 05', 'Separate Content Authoriser', 'Queue, preview every item, comment, Approve / Reject. Slower, but trusted.'], ['Decision 06', 'Tunable gamification + notifications', 'Points per action; Email, In-App & Push, SMS, WhatsApp, with defaults per tenant.']], 3, '#3DDC97');

// 10 SYSTEM
s = section('10', 'Design system', 'Blue for trust, orange for Motivity.', '#070D18');
const sw = AL('HORIZONTAL', { itemSpacing: 16 }); s.appendChild(sw);
for (const [h, n] of [['#1D5BD8', 'Primary blue'], ['#F47B20', 'Motivity orange'], ['#E8F0FF', 'Tile blue'], ['#FDEBDD', 'Tile peach'], ['#E6F6EA', 'Tile green'], ['#FBE3EE', 'Tile pink'], ['#142033', 'Ink']]) {
  const c = AL('VERTICAL', { itemSpacing: 8 }); sw.appendChild(c);
  const r = figma.createRectangle(); r.resize(140, 90); r.cornerRadius = 10; r.fills = fill(h); c.appendChild(r);
  c.appendChild(T(n, 14, 'Semi Bold', '#EEF3FA')); c.appendChild(T(h, 12, 'Regular', '#8592A8'));
}
cards(s, [['Typography', 'Clear hierarchy', 'H1 36 → H4 28 · body 18 / 16 / 14 / 12 · Bold, Semibold, Medium, Regular'], ['Components', 'Built on MUI', 'Sidebar, stat tile, course card, video player, question navigator, score card, table, tabs, toggle, podium'], ['Iteration', 'Modified elements', 'Refined after feedback across all four modules']], 3);

// 11 IMPACT + 12 REFLECTION
s = section('11', 'Impact · success metrics', 'What we set out to move.');
cards(s, [['Metric', 'Policy completion rate', 'My Journey · add before → after'], ['Metric', 'Weekly active learners', 'per tenant · add before → after'], ['Metric', 'First-attempt pass rate', 'Test + score card'], ['Metric', 'Submission → approval', 'days, Content Review']], 4, '#FFB547');
s = section('12', 'Reflection', 'What I learned designing for many tenants.', '#070D18');
cards(s, [['01', 'One shell, many roles', 'Same layout, different sidebar.'], ['02', 'To-do beats catalogue', 'Showing what’s owed drove completion.'], ['03', 'Governance is UX', 'A clear review step built trust.'], ['Next', 'What’s coming', 'Native learner app, AI recommendations from skill gaps.']], 4);

figma.viewport.scrollAndZoomIntoView([root]);
figma.currentPage.selection = [root];
