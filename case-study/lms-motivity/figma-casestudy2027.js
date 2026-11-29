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
hero.appendChild(T('CASE STUDY 2027 · EDTECH · B2B SAAS · MULTI-TENANT', 15, 'Semi Bold', '#41D8FF'));
hero.appendChild(T('Motivity LMS', 120, 'Bold', '#EEF3FA'));
hero.appendChild(T('Every tenant, every role.', 56, 'Medium', '#41D8FF'));
hero.appendChild(T('A multi-tenant Learning Management System where each client organisation gets its own space: learners, teams, course catalogue and reports. I designed it end to end, from research and information architecture through user flows to high-fidelity screens, for four roles: Learner, Admin, Skill-Master and Content Authoriser.', 22, 'Regular', '#C3CEDD', 1100));
cards(hero, [['Role', 'UX/UI Product Designer', 'End-to-end owner'], ['Platform', 'Responsive web', 'MUI · blue theme · mobile-ready'], ['Scope', '4 role modules', 'Auth · reports · design system'], ['Deliverables', 'Research → Hi-fi', 'IA · flows · low-fi · hi-fi · style guide']], 4);

// 00 TLDR
let s = section('00', 'TL;DR', 'From a course list to a learning journey for every role.', '#070D18');
cards(s, [['4 roles', 'One login, scoped UI', 'Learner, Admin, Skill-Master and Content Authoriser each see only their modules.'], ['8 areas', 'Learner navigation', 'Overview, Social Feed, Team Learning, Recommendations, Certificates, Categories, Reports, Settings.'], ['2 paths', 'Internal SSO + external email', 'Employees and outside learners land in the same tenant.'], ['11 reports', 'One report hub', 'Completion, login, leaderboard, assessments, journeys, plus a scheduler.']], 4, '#FFB547');

// 01 CONTEXT
s = section('01', 'Business context', 'Companies wanted to grow skills, not just host videos.');
para(s, 'Motivity sells one learning platform to many client organisations. Each organisation is a tenant with its own users, teams, branding, catalogue and reports. The first version was a course list with a progress bar: learners watched one video and never came back, and L&D managers could not prove training changed anything.');
cards(s, [['Goal 01 · Engagement', 'Make learners come back', 'Journey, gamification, social feed and team rankings.'], ['Goal 02 · Scale', 'Onboard a client fast', 'Tenant setup, user import, roles, shared catalogue.'], ['Goal 03 · Proof', 'Show learning outcomes', 'Report hub with scheduling and export.'], ['Goal 04 · Content', 'Publish quality courses', 'Authoring plus a review gate before publish.']], 4);

// 02 PROCESS
s = section('02', 'Process · research to design', 'Double diamond, mapped to the Figma pages.', '#070D18');
cards(s, [['01 · Discover', 'Research', 'Stakeholder and learner interviews, LMS benchmark.'], ['02 · Define', 'Synthesis', 'Personas per role, problem statements, HMWs, metrics.'], ['03 · Structure', 'IA & flows', 'Role sitemap and learner flow map (Style Guide=flow).'], ['04 · Develop', 'Low-fi', 'LowFi, UI Layouts – Draft, High and low level designs.'], ['05 · Deliver', 'Hi-fi & system', 'Final Hifi – Layouts per module, style guide.'], ['06 · Validate', 'Test & iterate', 'Usability sessions, then the Modified elements round.']], 3);

// 03 BENCHMARK
s = section('03', 'Benchmark · competitive analysis', 'What the strongest LMS experiences get right.');
cards(s, [['Coursera · LinkedIn Learning', 'Continue where you left off', '→ Overview opens on My Journey.'], ['LinkedIn Learning · Udemy Business', 'Personalised recommendations', '→ Recommendations from skills, likes, trends.'], ['Duolingo · 360Learning', 'Gamification & leaderboards', '→ Learner score + friendly team ranking.'], ['360Learning · Workplace', 'Peer learning', '→ Social Feed: post, edit, react.'], ['Coursera · Skillshop', 'Certificates as proof', '→ Earned + recommended certifications.'], ['Docebo · Degreed', 'Skills taxonomy', '→ Categories by functional skills & digital tools.'], ['Docebo · TalentLMS', 'Report hub & scheduler', '→ Reports & Analytics with scheduling.'], ['TalentLMS · Docebo', 'Tenant-aware admin', '→ Tenant always visible in Admin.']], 4, '#3DDC97');
cards(s, [['Gap we owned', 'Team learning', 'Teams are first-class: lists, rankings, shared courses.'], ['Gap we owned', 'One login, many roles', 'One interface scoped by role, not separate apps.'], ['Gap we owned', 'Content governance', 'A Content Authoriser reviews courses before learners see them.']], 3, '#FFB547');

// 04 PROBLEM
s = section('04', 'The problem', 'Learners drifted away, admins flew blind, content went stale.', '#070D18');
cards(s, [['Learner', 'No reason to return', 'Flat course list, no progress across courses, learning felt lonely.'], ['Admin', 'No proof of impact', 'Manual spreadsheet reports, no view of lagging teams, slow user setup.'], ['Skill-Master', 'Skills not linked to courses', 'Loose tags, no skill → category → course structure.'], ['Content Authoriser', 'No review step', 'Courses went live unchecked; no draft / review / published status.']], 4, '#FF6B6B');
s.appendChild(T('“I can tell you how many people logged in. I can’t tell you if anyone got better at their job.”  — L&D manager', 26, 'Medium', '#EEF3FA', IN));

// 05 RESEARCH
s = section('05', 'Research · personas · insights', 'Four roles, four very different days.');
cards(s, [['Learner · Arjun', 'Learns on breaks', 'Needs: resume fast, see progress, earn certificates. Pain: too many courses, no guidance.'], ['Admin · Meera', 'L&D manager, 800 learners', 'Needs: add users and teams, assign, schedule reports. Pain: manual exports.'], ['Skill-Master · Ravi', 'Owns a skill area', 'Needs: organise skills, build courses. Pain: scattered content.'], ['Content Authoriser · Sana', 'Quality reviewer', 'Needs: review queue, approve or send back. Pain: no status or history.']], 4, '#A78BFA');
cards(s, [['Insight 1', 'Learners return for progress, not content', 'HMW show “my journey” and the next step first?'], ['Insight 2', 'Peers motivate more than reminders', 'HMW make team learning visible without shaming anyone?'], ['Insight 3', 'Admins rebuild the same report monthly', 'HMW let them save and schedule reports?'], ['Insight 4', 'Each tenant thinks it is the only customer', 'HMW keep tenant scope obvious in one product?']], 4);

// 06 IA
s = section('06', 'Information architecture', 'Tenant → sign-in → role → module.', '#070D18');
para(s, 'Every session resolves the tenant and the role first. Internal employees use company SSO and external learners use email; both reach Authentication Success and land in the modules their role allows.');
cards(s, [['Learner', '8 areas', 'Overview · Social Feed · Team Learning · Recommendations · Certificates · Categories · Reports · Settings'], ['Admin', 'Tenant control', 'Overview · Users & teams · Team creation · Course catalogue · Assignment · Reports & analytics · Settings'], ['Skill-Master', 'Build', 'Skills & categories · Course catalogue · Add course · Modules & lessons · Quizzes · Submit for review'], ['Content Authoriser', 'Govern', 'Review queue · Course preview · Approve / send back · Comments & history · Published content']], 4);
cards(s, [['Overview', 'Dashboard', 'Analytics, My Journey, gamification, new & top courses, profile, calendar, notifications'], ['Recommendations', 'Discover', 'Recent search, liked topics, trending, newly added'], ['Team Learning', 'Together', 'All teams, team list by ranking, team courses'], ['Reports', 'Measure', 'Login frequency, completion ratio, leaderboard, quiz, journeys, graded assessment, scheduler, report hub, progress']], 4, '#FFB547');

// 07 FLOWS
s = section('07', 'Screen-wise user flows', 'Every role, screen by screen.');
const flows = [
  ['Flow A · All roles', 'Sign in and land in the right tenant', '#FFB547', [['Login', 'Tenant branding; SSO or email'], ['?Internal or external', 'Pick sign-in path'], ['SSO / email verify', 'Identity provider or code'], ['?Resolve tenant + role', 'Authentication success'], ['First-time profile', 'Team, interests'], ['Role home', 'Module per role']]],
  ['Flow B · Learner', 'Find a course, learn, earn a certificate', '#41D8FF', [['Overview', 'My Journey, score'], ['Recommendations', 'Trending, new, liked'], ['Categories', 'Skills & tools'], ['Course details', 'Outcomes, enrol'], ['Lesson player', 'Progress saved'], ['?Quiz passed', 'Fail → review, retry'], ['Course complete', 'Points, badge, share'], ['Certificates', 'Download, next one']]],
  ['Flow C · Learner', 'Learn with the team', '#41D8FF', [['Overview', '“Team moved to #3”'], ['Team Learning', 'Teams ranked'], ['Team detail', 'Members, progress'], ['Join team course', 'Enrol together'], ['Social Feed', 'Post, react, comment'], ['Calendar', 'Sessions, deadlines']]],
  ['Flow D · Admin', 'Create teams, assign learning, report results', '#3DDC97', [['Admin overview', 'Teams behind schedule'], ['Users', 'Invite / bulk import'], ['Team creation', 'Name, lead, members'], ['Course catalogue', 'Filter by skill'], ['Assign courses', 'Due dates, reminders'], ['Reports & analytics', 'Report hub'], ['?Save & schedule', 'Monthly to leadership'], ['Export / share', 'PDF, CSV, link']]],
  ['Flow E · Skill-Master', 'Build a course for a skill', '#FFB547', [['Skill-Master home', 'My skills & courses'], ['Category', 'Pick or create'], ['Add course', 'Title, outcomes, tags'], ['Modules & lessons', 'Upload, reorder'], ['Quiz builder', 'Pass mark, grading'], ['Preview', 'As a learner sees it'], ['Submit for review', 'Status: In review']]],
  ['Flow F · Content Authoriser', 'Review and publish', '#A78BFA', [['Review queue', 'Sorted by date'], ['Course preview', 'Lessons, quiz, metadata'], ['Checklist & comments', 'Inline notes'], ['?Approve or send back', 'Back → Skill-Master'], ['Publish', 'Choose audience'], ['Learners notified', 'Appears in Newly added']]]
];
flows.forEach(([tag, title, col, steps], fi) => {
  const box = AL('VERTICAL', { name: tag, itemSpacing: 22, paddingLeft: 32, paddingRight: 32, paddingTop: 32, paddingBottom: 32 });
  box.fills = fill('#070D18'); box.strokes = fill('#16304D'); box.cornerRadius = 16;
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

// 08 DECISIONS
s = section('08', 'Design decisions', 'Six calls that shaped the product.', '#070D18');
cards(s, [['Decision 01', 'One app, role-scoped navigation', 'Why: separate apps confused people with two roles. Trade-off: permissions designed per screen.'], ['Decision 02', 'Journey-first dashboard', 'Why: people return for progress. Trade-off: less room for promoted content.'], ['Decision 03', 'Friendly gamification', 'Why: public individual ranks discouraged people. Teams compete; individual rank is private.'], ['Decision 04', 'Two sign-in paths, one destination', 'Why: clients train partners too. Trade-off: tenant picker for shared emails.'], ['Decision 05', 'Report hub with scheduler', 'Why: same report rebuilt monthly. Trade-off: custom builder postponed.'], ['Decision 06', 'Review gate before publish', 'Why: outdated content risk. Trade-off: slower, so a minor-edit fast lane.']], 3, '#3DDC97');

// 09 SYSTEM
s = section('09', 'Design system', 'Blue for trust, orange for momentum.');
const sw = AL('HORIZONTAL', { itemSpacing: 16 }); s.appendChild(sw);
for (const [h, n] of [['#1D5BD8', 'Primary blue'], ['#FF8A1F', 'Orange accent'], ['#142033', 'Ink'], ['#8190A6', 'Grey'], ['#F4F6FA', 'Surface']]) {
  const c = AL('VERTICAL', { itemSpacing: 8 }); sw.appendChild(c);
  const r = figma.createRectangle(); r.resize(150, 90); r.cornerRadius = 10; r.fills = fill(h); c.appendChild(r);
  c.appendChild(T(n, 14, 'Semi Bold', '#EEF3FA')); c.appendChild(T(h, 12, 'Regular', '#8592A8'));
}
cards(s, [['Typography', 'Clear hierarchy', 'H1 36 · H2 34 · H3 32 · H4 28 · body 18 / 16 / 14 / 12 · Bold, Semibold, Medium, Regular'], ['Components', 'Built on MUI', 'Course tiles, tables, progress rings, status chips, role-scoped sidebar'], ['Iteration', 'Modified elements', 'Refined components after testing, rolled across all modules']], 3);

// 10 IMPACT + 11 REFLECTION
s = section('10', 'Impact · success metrics', 'What we set out to move.', '#070D18');
cards(s, [['Metric', 'Weekly active learners', 'per tenant · add measured before → after'], ['Metric', 'Course completion ratio', 'add measured before → after'], ['Metric', 'Admin time to assign', 'create team + assign course'], ['Metric', 'Draft → published', 'days from authoring to live']], 4, '#FFB547');
s = section('11', 'Reflection', 'What I learned designing for many tenants.');
cards(s, [['01', 'Roles are the real navigation', 'Designing four role flows first made the IA obvious.'], ['02', 'Motivation is a design problem', 'Progress, peers and recognition beat reminder emails.'], ['03', 'Tenant scope must stay visible', 'Admins must always know which organisation they change.'], ['Next', 'What’s coming', 'Native learner app, AI recommendations from skill gaps, custom report builder.']], 4);

figma.viewport.scrollAndZoomIntoView([root]);
figma.currentPage.selection = [root];
