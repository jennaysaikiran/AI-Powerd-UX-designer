// SAMpatee · casestudy2027 (Behance case study) for the Scripter plugin
// 1. Open the "SAMpatee - UI Screens" file in Figma.
// 2. Plugins > Scripter > New script, delete the sample code, paste ALL of this, press Run (Ctrl+Enter).
// It builds a 1920 px frame "casestudy2027" next to your screens and clones your real screens into it.
// Your original frames are not changed. Export the frame (or each section) as PNG/JPG for Behance.


const SOURCE_NODE_ID = '1610:3461';
const W = 1920, PAD = 160, CW = W - PAD * 2;

// ---------- colour + paint helpers ----------
const C = (hex) => {
  const h = hex.replace('#', '');
  return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 };
};
const solid = (hex, opacity = 1) => [{ type: 'SOLID', color: C(hex), opacity }];
const grad = (stops, dir = 'v') => [{
  type: 'GRADIENT_LINEAR',
  gradientTransform: dir === 'v' ? [[0, 1, 0], [-1, 0, 1]] : [[1, 0, 0], [0, 1, 0]],
  gradientStops: stops.map((h, i) => ({ position: i / (stops.length - 1), color: Object.assign(C(h), { a: 1 }) })),
}];
const shadow = (a = 0.35, y = 24, r = 48) => [{ type: 'DROP_SHADOW', color: { r: 0.03, g: 0.02, b: 0.15, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

const K = {
  night: '#0B0A24', indigo: '#15114A', ink: '#1F1A5E', ink2: '#2A2475', violet: '#5B3DF5', purple: '#8B5CF6',
  aqua: '#22D3EE', green: '#22C55E', gold: '#FACC15', red: '#F43F5E', white: '#FFFFFF', paper: '#F6F5FF',
  text: '#100E2E', muted: '#5C5A78', line: '#E4E2F3', soft: '#EEEAFE', dimText: '#B8B4E3',
};

// ---------- layout helpers ----------
function AL(dir, o) {
  o = o || {};
  const f = figma.createFrame();
  f.layoutMode = dir;
  if (o.w) f.resize(o.w, 10);
  f.primaryAxisSizingMode = (o.w && dir === 'HORIZONTAL') ? 'FIXED' : 'AUTO';
  f.counterAxisSizingMode = (o.w && dir === 'VERTICAL') ? 'FIXED' : 'AUTO';
  f.fills = o.fill ? (typeof o.fill === 'string' ? solid(o.fill, o.opacity == null ? 1 : o.opacity) : o.fill) : [];
  f.itemSpacing = o.gap || 0;
  const p = o.pad || 0;
  const q = Array.isArray(p) ? (p.length === 2 ? [p[0], p[1], p[0], p[1]] : p) : [p, p, p, p];
  f.paddingTop = q[0]; f.paddingRight = q[1]; f.paddingBottom = q[2]; f.paddingLeft = q[3];
  if (o.radius) f.cornerRadius = o.radius;
  if (o.stroke) { f.strokes = solid(o.stroke, o.strokeOpacity == null ? 1 : o.strokeOpacity); f.strokeWeight = o.strokeW || 1; }
  if (o.align) f.counterAxisAlignItems = o.align;
  if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wrapGap == null ? f.itemSpacing : o.wrapGap; }
  if (o.shadow) f.effects = o.shadow;
  f.clipsContent = !!o.clip;
  if (o.name) f.name = o.name;
  return f;
}
const colW = (n, gap, total) => Math.floor(((total || CW) - gap * (n - 1)) / n);

function T(str, size, style, color, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: style || 'Regular' };
  t.characters = String(str);
  t.fontSize = size || 18;
  t.fills = solid(color || K.text, o.opacity == null ? 1 : o.opacity);
  t.lineHeight = { unit: 'PERCENT', value: o.lh || (size >= 40 ? 112 : 150) };
  if (size >= 32) t.letterSpacing = { unit: 'PERCENT', value: -2 };
  if (o.ls != null) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.upper) t.textCase = 'UPPER';
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.w) { t.resize(o.w, Math.max(1, t.height)); t.textAutoResize = 'HEIGHT'; }
  return t;
}
function add(parent) { for (let i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]); return parent; }

function pill(txt, fill, color, o) {
  o = o || {};
  const p = AL('HORIZONTAL', { pad: [o.py || 8, o.px || 16], radius: 999, fill, align: 'CENTER', stroke: o.stroke });
  p.appendChild(T(txt, o.size || 14, o.style || 'Semi Bold', color, { ls: o.ls }));
  return p;
}
function card(w, o) {
  o = o || {};
  return AL('VERTICAL', { w, pad: o.pad == null ? 40 : o.pad, gap: o.gap == null ? 16 : o.gap, radius: o.radius == null ? 24 : o.radius, fill: o.fill || K.white, stroke: o.stroke, shadow: o.shadow, name: o.name });
}
function equalize(row) {
  let h = 0;
  row.children.forEach((c) => { h = Math.max(h, c.height); });
  row.children.forEach((c) => {
    if (c.type === 'FRAME' && c.layoutMode === 'VERTICAL') { c.primaryAxisSizingMode = 'FIXED'; c.resize(c.width, h); }
  });
}
function avatar(initials, colors, size) {
  size = size || 88;
  const f = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' });
  f.resize(size, size);
  f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED';
  f.cornerRadius = size / 2; f.fills = grad(colors, 'h');
  f.appendChild(T(initials, size * 0.34, 'Bold', K.white));
  return f;
}
function ring(size, pct, color, label, sub, dark) {
  const f = figma.createFrame(); f.resize(size, size); f.fills = []; f.clipsContent = false; f.name = 'Ring ' + label;
  const bg = figma.createEllipse(); bg.resize(size, size); bg.fills = solid(dark ? K.ink2 : K.line);
  bg.arcData = { startingAngle: 0, endingAngle: 2 * Math.PI, innerRadius: 0.84 };
  const fg = figma.createEllipse(); fg.resize(size, size); fg.fills = solid(color);
  fg.arcData = { startingAngle: -Math.PI / 2, endingAngle: -Math.PI / 2 + 2 * Math.PI * pct, innerRadius: 0.84 };
  f.appendChild(bg); f.appendChild(fg);
  const t = T(label, Math.round(size * 0.22), 'Bold', dark ? K.white : K.text, { align: 'CENTER', w: size, lh: 110 });
  f.appendChild(t); t.x = 0; t.y = size / 2 - t.height / 2 - (sub ? size * 0.07 : 0);
  if (sub) { const s = T(sub, Math.round(size * 0.09), 'Medium', dark ? K.dimText : K.muted, { align: 'CENTER', w: size }); f.appendChild(s); s.x = 0; s.y = t.y + t.height; }
  return f;
}

// ---------- screen lookup (clones your real screens) ----------
const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
let SCREENS = [];
function sectionOf(n) {
  let p = n.parent;
  while (p && p.type !== 'PAGE') { if (p.type === 'SECTION') return norm(p.name); p = p.parent; }
  return '';
}
function indexScreens(page) {
  SCREENS = page.findAllWithCriteria({ types: ['FRAME', 'INSTANCE', 'COMPONENT'] })
    .filter((n) => n.parent && ['SECTION', 'PAGE', 'GROUP'].indexOf(n.parent.type) >= 0 && n.width >= 300 && n.width <= 1300 && n.height >= n.width * 1.4)
    .filter((n) => norm(n.name) !== 'casestudy2027')
    .map((n) => ({ n, key: norm(n.name), sec: sectionOf(n) }));
}
const FIRST = ['firsttimeuserlogin', 'firsttime', 'newuserlogin'];
const EXIST = ['existinguserloginlatest', 'existinguserlogin'];
const missing = [];
function findScreen(keys, hints) {
  for (const k of keys) {
    const c = SCREENS.filter((s) => s.key.indexOf(k) >= 0);
    if (!c.length) continue;
    for (const h of (hints || [])) { const m = c.find((s) => s.sec.indexOf(h) >= 0); if (m) return m.n; }
    return c[0].n;
  }
  return null;
}
function phone(keys, hints, w, label) {
  const n = findScreen(keys, hints);
  const wrap = figma.createFrame();
  wrap.name = 'Screen · ' + (label || keys[0]);
  wrap.fills = []; wrap.cornerRadius = Math.round(w * 0.11); wrap.clipsContent = true; wrap.effects = shadow(0.45, 30, 60);
  if (n) {
    const c = n.clone();
    c.rescale(w / c.width);
    wrap.resize(w, Math.max(1, Math.round(c.height)));
    wrap.appendChild(c); c.x = 0; c.y = 0;
  } else {
    missing.push(label || keys[0]);
    wrap.resize(w, Math.round(w * 2.165));
    wrap.fills = grad([K.ink, K.indigo]);
    const t = T('Drop screen here:\n' + (label || keys[0]), 16, 'Medium', K.dimText, { align: 'CENTER', w: w - 40 });
    wrap.appendChild(t); t.x = 20; t.y = wrap.height / 2 - t.height / 2;
  }
  return wrap;
}
function screenWithCaption(keys, hints, w, title, desc, dark) {
  const col = AL('VERTICAL', { w, gap: 14 });
  col.appendChild(phone(keys, hints, w, title));
  col.appendChild(T(title, 18, 'Semi Bold', dark ? K.white : K.text, { w }));
  if (desc) col.appendChild(T(desc, 14, 'Regular', dark ? K.dimText : K.muted, { w }));
  return col;
}

// ---------- section scaffolding ----------
let main;
function section(name, fill, o) {
  o = o || {};
  const s = AL('VERTICAL', { w: W, pad: [o.pt == null ? 140 : o.pt, PAD, o.pb == null ? 140 : o.pb, PAD], gap: o.gap || 64, fill, name, clip: !!o.clip });
  main.appendChild(s);
  return s;
}
function header(sec, num, eyebrow, title, intro, dark) {
  const h = AL('VERTICAL', { w: CW, gap: 18, name: 'Header' });
  h.appendChild(T(num + '  —  ' + eyebrow, 16, 'Semi Bold', dark ? K.aqua : K.violet, { ls: 14, upper: true }));
  h.appendChild(T(title, 60, 'Bold', dark ? K.white : K.text, { w: 1200 }));
  if (intro) h.appendChild(T(intro, 22, 'Regular', dark ? K.dimText : K.muted, { w: 1040 }));
  sec.appendChild(h);
  return h;
}
function bulletList(items, w, color, size) {
  const l = AL('VERTICAL', { w, gap: 10 });
  items.forEach((it) => l.appendChild(T('•  ' + it, size || 17, 'Regular', color, { w })));
  return l;
}

// halftone dot field (FlowDesk-style chapter backdrop)
function dots(w, h, gap, color, maxOpacity) {
  const f = figma.createFrame(); f.name = 'Halftone'; f.resize(w, h); f.fills = []; f.clipsContent = true;
  const cols = Math.ceil(w / gap), rows = Math.ceil(h / gap);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const v = Math.max(0, 1 - Math.hypot(c / cols - 0.78, (r / rows - 0.15) * 0.8) * 1.35);
    if (v < 0.06) continue;
    const s = 2 + v * 6;
    const d = figma.createEllipse(); d.resize(s, s);
    d.x = c * gap + (gap - s) / 2; d.y = r * gap + (gap - s) / 2;
    d.fills = solid(color, maxOpacity * v);
    f.appendChild(d);
  }
  return f;
}
// chapter divider board: giant title on halftone
function chapter(num, title, sub) {
  const s = section('Chapter ' + num + ' · ' + title, K.night, { pt: 220, pb: 160, gap: 24, clip: true });
  const d = dots(W, 620, 30, K.violet, 0.95);
  s.insertChild(0, d); d.layoutPositioning = 'ABSOLUTE'; d.x = 0; d.y = 0;
  s.appendChild(T('CHAPTER ' + num, 16, 'Semi Bold', K.aqua, { ls: 16 }));
  s.appendChild(T(title, 160, 'Bold', K.white, { lh: 100, ls: -4 }));
  if (sub) s.appendChild(T(sub, 24, 'Regular', K.dimText, { w: 960 }));
  return s;
}
// numbered annotation callout
function callout(n, txt, w, dark) {
  const r = AL('HORIZONTAL', { w, gap: 14, pad: [14, 18], radius: 16, fill: dark ? K.ink : K.white, stroke: dark ? null : K.line, align: 'CENTER' });
  const b = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); b.resize(32, 32); b.primaryAxisSizingMode = 'FIXED'; b.counterAxisSizingMode = 'FIXED';
  b.cornerRadius = 16; b.fills = solid(K.aqua); b.appendChild(T(String(n), 15, 'Bold', K.night));
  add(r, b, T(txt, 16, 'Medium', dark ? K.white : K.text, { w: w - 36 - 32 - 14 }));
  return r;
}
// text with one highlighted phrase
function highlight(str, phrase, size, base, hi, w) {
  const t = T(str, size, 'Semi Bold', base, { w, lh: 125 });
  const i = str.indexOf(phrase);
  if (i >= 0) t.setRangeFills(i, i + phrase.length, solid(hi));
  return t;
}

// =====================================================================
async function build() {
  for (const s of ['Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });

  // locate the SAMpatee screens page
  let page = figma.currentPage;
  const src = await figma.getNodeByIdAsync(SOURCE_NODE_ID);
  if (src) { let p = src; while (p && p.type !== 'PAGE') p = p.parent; if (p) page = p; }
  await figma.setCurrentPageAsync(page);
  indexScreens(page);

  // keep any previous run instead of deleting it
  page.children.filter((n) => n.name === 'casestudy2027').forEach((n) => { n.name = 'casestudy2027 (previous run)'; });

  let right = 0, top = Infinity;
  page.children.forEach((n) => { right = Math.max(right, n.x + n.width); top = Math.min(top, n.y); });
  if (!isFinite(top)) top = 0;

  main = AL('VERTICAL', { w: W, fill: K.night, name: 'casestudy2027', clip: true });
  main.x = right + 800; main.y = top;
  page.appendChild(main);

  // ---------------------------------------------------------------- 00 HERO
  {
    const s = section('00 · Hero', grad(['#0B0A24', '#1A1260', '#3B1FB8']), { pt: 160, pb: 0, gap: 56, clip: true });
    const glow = figma.createEllipse(); glow.resize(1000, 1000); glow.fills = solid(K.purple, 0.5);
    glow.effects = [{ type: 'LAYER_BLUR', radius: 320, visible: true }];
    s.insertChild(0, glow); glow.layoutPositioning = 'ABSOLUTE'; glow.x = 1100; glow.y = -300;
    const glow2 = figma.createEllipse(); glow2.resize(700, 700); glow2.fills = solid(K.aqua, 0.25);
    glow2.effects = [{ type: 'LAYER_BLUR', radius: 280, visible: true }];
    s.insertChild(1, glow2); glow2.layoutPositioning = 'ABSOLUTE'; glow2.x = -200; glow2.y = 900;

    const chips = AL('HORIZONTAL', { gap: 12 });
    add(chips,
      pill('UX/UI CASE STUDY', K.white, K.violet, { size: 13, ls: 8 }),
      pill('HEALTH-TECH · AI VOICE AGENT · IoT', '#FFFFFF', K.white, { size: 13, ls: 8 }),
      pill('2027', K.aqua, K.night, { size: 13, ls: 8 }));
    chips.children[1].fills = solid(K.white, 0.12);
    s.appendChild(chips);

    s.appendChild(T('SAMpatee', 168, 'Extra Bold', K.white, { lh: 100, ls: -4 }));
    s.appendChild(T('Your AI Wellness Companion', 44, 'Semi Bold', K.aqua));
    s.appendChild(T('Designing a voice-first AI agent that connects every wearable, health monitor and smart-home device, turns scattered data into plain-language guidance, and rewards healthy habits for the whole family.', 26, 'Regular', K.dimText, { w: 1120 }));

    const meta = AL('HORIZONTAL', { w: CW, gap: 0, pad: [32, 0], name: 'Meta' });
    meta.strokes = solid(K.white, 0.15); meta.strokeTopWeight = 1; meta.strokeBottomWeight = 1; meta.strokeLeftWeight = 0; meta.strokeRightWeight = 0;
    const metaItems = [['My role', 'Lead UX/UI Designer'], ['Timeline', '16 weeks'], ['Platform', 'iOS · Android'], ['Team', 'PM, 2 designers, 5 engineers, AI lead'], ['Tools', 'Figma · FigJam · Maze · AI synthesis']];
    metaItems.forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 5, gap: 8 }); add(c, T(k, 14, 'Medium', K.dimText, { upper: true, ls: 8 }), T(v, 20, 'Semi Bold', K.white, { w: CW / 5 - 24 })); meta.appendChild(c); });
    s.appendChild(meta);

    const row = AL('HORIZONTAL', { w: CW, gap: 40, justify: 'CENTER', align: 'MIN', pad: [40, 0, 0, 0] });
    add(row,
      phone(['01splash', 'splash'], EXIST, 280, 'Splash'),
      phone(['04welcome', 'welcome'], FIRST, 280, 'Welcome to SAM'),
      phone(['home', 'dashboard', 'todayshealth'], EXIST, 280, "Today's Health"),
      phone(['42sleepscore', 'sleepscore'], EXIST, 280, 'Sleep score'),
      phone(['11congratulation', 'congratulation'], FIRST, 280, 'Congratulations'));
    s.appendChild(row);
    // crop the bottom of the phones for a cinematic cover
    row.clipsContent = true; row.counterAxisSizingMode = 'FIXED'; row.resize(CW, 560);
  }

  // ---------------------------------------------------------------- 00b TL;DR (problem | solution + results)
  {
    const s = section('00b · TL;DR', K.night, { pt: 120, pb: 120, gap: 64 });
    const split = AL('HORIZONTAL', { w: CW, gap: 0 });
    const hw = (CW - 1) / 2;
    const pcol = AL('VERTICAL', { w: hw, gap: 16, pad: [0, 80, 0, 0] });
    add(pcol, T('PROBLEM', 14, 'Bold', K.red, { ls: 14 }),
      T('Families own a watch, a ring, a BP cuff and a kids tracker — and open four apps to read them. They get numbers, not answers, and stop checking within weeks.', 24, 'Regular', K.dimText, { w: hw - 80, lh: 145 }));
    const div = figma.createRectangle(); div.resize(1, 220); div.fills = solid(K.white, 0.15);
    const scol = AL('VERTICAL', { w: hw, gap: 16, pad: [0, 0, 0, 80] });
    add(scol, T('SOLUTION', 14, 'Bold', K.green, { ls: 14 }),
      T('SAM — one voice agent on top of every device. Ask in plain words, get plain answers, manage the whole household and earn credits for healthy habits.', 24, 'Regular', K.white, { w: hw - 80, lh: 145 }));
    add(split, pcol, div, scol);
    s.appendChild(split);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['94%', 'onboarding task success', 'Validation'], ['1m 25s', 'to connect a first device', 'Connection'], ['86', 'System Usability Scale', 'Usability'], ['12+', 'device types, one conversation', 'Ecosystem']]
      .forEach(([n, l, tag]) => { const c = card(w, { fill: K.indigo, pad: 32, gap: 10, stroke: K.ink2 }); add(c, pill(tag, K.ink2, K.aqua, { size: 12, ls: 8 }), T(n, 64, 'Extra Bold', K.white), T(l, 18, 'Medium', K.dimText, { w: w - 64 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 01 OVERVIEW
  {
    const s = section('01 · Overview', K.paper);
    header(s, '01', 'Overview', 'One companion for every device, every metric and every member of the family.', 'SAMpatee is an AI wellness companion. Users talk to SAM — a conversational voice agent — to understand their sleep, heart, activity and vitals, manage connected health and household devices, and earn SAM credits they can redeem for wellness products.');
    const row = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(3, 32);
    [
      ['The product', 'A voice + chat AI agent sitting on top of Apple Health / Health Connect, wearables (watch, ring, kids tracker, BP monitor) and smart-home devices — wrapped in a rewards economy.'],
      ['The challenge', 'Design an end-to-end mobile experience — from first launch to daily use — that works for a 27-year-old athlete and a 65-year-old with hypertension, and makes sharing health data feel safe.'],
      ['My contribution', 'Owned research synthesis, information architecture, all user flows, interaction design for the voice agent, the visual language and design system, prototyping and two rounds of usability testing.'],
    ].forEach(([t, d], i) => {
      const c = card(w, { pad: 44, gap: 18 });
      add(c, T('0' + (i + 1), 16, 'Bold', K.violet, { ls: 10 }), T(t, 30, 'Bold', K.text), T(d, 18, 'Regular', K.muted, { w: w - 88 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 02 PROBLEM
  {
    const s = section('02 · Problem', K.night);
    header(s, '02', 'The problem', 'Five devices. Five apps. Zero answers.', null, true);
    s.appendChild(T('“People own more health devices than ever, yet their data lives in silos. They see numbers, not meaning — and they stop opening the apps within weeks. Older users and busy parents struggle the most, because every task needs typing, menus and logins.”', 34, 'Medium', K.white, { w: 1400, lh: 140 }));
    const row = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(3, 32);
    [
      ['Fragmented data', 'Watch, ring, BP monitor and kids tracker each live in a separate app with its own login.'],
      ['Numbers without meaning', '“Your HRV is 42 ms” — so what? Users want to know what to do next, in plain language.'],
      ['Low trust, low retention', 'Permission walls feel risky, and with no reason to return, engagement drops after the first month.'],
    ].forEach(([t, d]) => {
      const c = card(w, { fill: K.ink, pad: 40 });
      add(c, T(t, 26, 'Bold', K.white), T(d, 18, 'Regular', K.dimText, { w: w - 80 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    const goal = card(CW, { fill: grad([K.violet, K.purple], 'h'), pad: 48, gap: 12 });
    add(goal, T('DESIGN GOAL', 14, 'Bold', K.white, { ls: 14, opacity: 0.8 }),
      T('How might we turn scattered health and home data into one trusted conversation — that anyone can use by simply talking — and keep people coming back?', 32, 'Semi Bold', K.white, { w: CW - 96, lh: 135 }));
    s.appendChild(goal);
  }

  // ---------------------------------------------------------------- 03 PROCESS
  {
    const s = section('03 · Process', K.white);
    header(s, '03', 'Design process', 'Double Diamond, with AI-assisted synthesis', 'Research → define → ideate → design → validate. AI tools sped up interview tagging and affinity clustering so more time went to testing with real people.');
    const row = AL('HORIZONTAL', { w: CW, gap: 20 });
    const w = colW(5, 20);
    const steps = [
      ['Discover', K.violet, ['Stakeholder workshops', '12 user interviews', 'Survey (n=150)', 'Competitive audit']],
      ['Define', K.purple, ['Affinity mapping', '3 personas', 'Journey map', 'HMW statements']],
      ['Ideate', '#A855F7', ['Information architecture', 'User flows', 'Voice conversation scripts', 'Crazy 8s']],
      ['Design', '#06B6D4', ['Low-fi wireframes', 'Design system', 'Hi-fi UI', 'Interactive prototype']],
      ['Validate', K.green, ['2 usability rounds', 'SUS + task success', 'Iterations', 'Dev hand-off']],
    ];
    steps.forEach(([t, col, items], i) => {
      const c = card(w, { fill: K.paper, pad: 32, gap: 16 });
      const bar = figma.createRectangle(); bar.resize(w - 64, 6); bar.cornerRadius = 3; bar.fills = solid(col);
      add(c, bar, T('STEP 0' + (i + 1), 13, 'Bold', col, { ls: 12 }), T(t, 28, 'Bold', K.text), bulletList(items, w - 64, K.muted, 16));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
  }

  chapter('01', 'User Research', 'Before drawing a single screen, we listened — to families, seniors, athletes and the stakeholders building SAM.');

  // ---------------------------------------------------------------- 04 RESEARCH
  {
    const s = section('04 · Research', K.paper);
    header(s, '04', 'Research', 'Listening before designing', 'A mixed-method study to understand how people track health today, which devices they own, and what stops them from acting on their data.');
    const methods = AL('HORIZONTAL', { w: CW, gap: 24 });
    const mw = colW(5, 24);
    [['2', 'Stakeholder workshops'], ['12', 'In-depth user interviews · age 24–68'], ['150', 'Survey responses'], ['8', 'Apps in competitive audit'], ['16', 'Usability test sessions (2 rounds)']]
      .forEach(([n, l]) => { const c = card(mw, { pad: 32, gap: 8 }); add(c, T(n, 64, 'Extra Bold', K.violet), T(l, 17, 'Medium', K.muted, { w: mw - 64 })); methods.appendChild(c); });
    s.appendChild(methods); equalize(methods);

    s.appendChild(T('What the survey told us', 32, 'Bold', K.text));
    const stats = AL('HORIZONTAL', { w: CW, gap: 24 });
    const sw = colW(4, 24);
    [[0.72, '72%', 'use 2+ health devices, but check each one in a separate app'], [0.64, '64%', 'stopped using a health app within 3 months'], [0.58, '58%', 'of users aged 50+ prefer speaking over typing'], [0.81, '81%', 'would share more data if privacy and rewards were clear']]
      .forEach(([p, l, d], i) => { const c = card(sw, { pad: 32, gap: 20 }); c.counterAxisAlignItems = 'MIN'; add(c, pill(['Fragmentation', 'Retention', 'Accessibility', 'Trust'][i], K.soft, K.violet, { size: 12, ls: 8 }), ring(140, p, K.violet, l, null, false), T(d, 18, 'Medium', K.text, { w: sw - 64 })); stats.appendChild(c); });
    s.appendChild(stats); equalize(stats);
    s.appendChild(T('Where these numbers come from: SAMpatee discovery survey (n=150) and 12 moderated interviews, 2026. Secondary research from public digital-health reports was used to frame questions.', 14, 'Regular', K.muted, { w: CW }));

    s.appendChild(T('Voices from interviews', 32, 'Bold', K.text));
    const qs = AL('HORIZONTAL', { w: CW, gap: 24 });
    const qw = colW(3, 24);
    [['“I have a watch, a ring and a BP cuff. I just want someone to tell me if I’m okay.”', 'Ramesh, 63 · retired, hypertension'],
      ['“I track my kids’ sleep and my own on three different apps. By evening I’m too tired to check.”', 'Priya, 38 · working parent'],
      ['“The data is great but I need a reason to open the app every day.”', 'Arjun, 27 · fitness enthusiast']]
      .forEach(([q, who]) => { const c = card(qw, { pad: 36, fill: K.white, stroke: K.line }); add(c, T(q, 22, 'Medium', K.text, { w: qw - 72, lh: 140 }), T(who, 15, 'Semi Bold', K.violet)); qs.appendChild(c); });
    s.appendChild(qs); equalize(qs);
  }

  // ---------------------------------------------------------------- 05 COMPETITIVE
  {
    const s = section('05 · Competitive analysis', K.white, { gap: 48 });
    header(s, '05', 'Competitive analysis', 'No one combines health, home and a voice agent', 'We audited the apps our participants already used. Each solves one slice — none connects health devices, the home and the family through one conversational agent with rewards.');
    const prods = ['Apple Health', 'Google Fit', 'Samsung Health', 'Oura', 'Alexa', 'SAMpatee'];
    const feats = [
      ['Multi-brand device sync', [2, 1, 1, 0, 0, 2]],
      ['Conversational voice AI agent', [0, 0, 0, 0, 2, 2]],
      ['Plain-language insights', [1, 1, 1, 2, 0, 2]],
      ['Smart-home device control', [0, 0, 1, 0, 2, 2]],
      ['Family / multi-user management', [1, 0, 0, 0, 1, 2]],
      ['Rewards & redemption store', [0, 0, 1, 0, 0, 2]],
      ['Accessible for 60+ users', [1, 1, 1, 1, 2, 2]],
    ];
    const fw = 380, pw = Math.floor((CW - fw) / prods.length);
    const table = AL('VERTICAL', { w: CW, radius: 24, fill: K.paper, clip: true });
    const hr = AL('HORIZONTAL', { w: CW, fill: K.night, pad: [22, 0] });
    hr.appendChild(AL('VERTICAL', { w: fw, pad: [0, 32] }));
    hr.children[0].appendChild(T('Feature', 16, 'Bold', K.white));
    prods.forEach((p) => { const c = AL('VERTICAL', { w: pw, align: 'CENTER' }); c.appendChild(T(p, 16, 'Bold', p === 'SAMpatee' ? K.aqua : K.white)); hr.appendChild(c); });
    table.appendChild(hr);
    const sym = [['—', K.muted], ['◐', K.gold], ['●', K.green]];
    feats.forEach(([f, v], i) => {
      const r = AL('HORIZONTAL', { w: CW, pad: [20, 0], fill: i % 2 ? K.paper : K.white, align: 'CENTER' });
      const fc = AL('VERTICAL', { w: fw, pad: [0, 32] }); fc.appendChild(T(f, 18, 'Medium', K.text)); r.appendChild(fc);
      v.forEach((x, j) => { const c = AL('VERTICAL', { w: pw, align: 'CENTER', fill: j === 5 ? K.soft : null }); c.appendChild(T(sym[x][0], 24, 'Bold', x === 2 && j === 5 ? K.violet : sym[x][1])); r.appendChild(c); });
      table.appendChild(r);
    });
    s.appendChild(table);
    s.appendChild(T('●  Full support      ◐  Partial      —  Not available', 15, 'Medium', K.muted));
  }

  // ---------------------------------------------------------------- 06 PERSONAS
  {
    const s = section('06 · Personas', K.paper);
    header(s, '06', 'User personas', 'Three people, one companion', 'Personas built from interview clusters. They kept the team honest about accessibility, family use and motivation.');
    s.appendChild(highlight('Families own a dozen health and home devices, yet nobody can answer the one question that matters — is everyone okay today?', 'is everyone okay today?', 44, K.text, K.violet, 1400));
    const row = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(3, 32);
    const personas = [
      ['RK', [K.violet, K.purple], 'Ramesh Kumar', '63 · Retired banker · Hyderabad', 'Apple Watch · BP monitor', '“Just tell me, in simple words, if my numbers are okay.”',
        ['Keep blood pressure in range', 'Share reports with his doctor and son'], ['Small text and too many menus', 'Doesn’t trust apps asking for “all” data', 'Forgets to sync the BP cuff']],
      ['PS', ['#06B6D4', K.violet], 'Priya Sharma', '38 · Product manager · Mum of two', 'Health ring · Kids tracker · Smart home', '“I’m the family’s health manager — I need one place for all of us.”',
        ['See the whole family’s sleep & activity at a glance', 'Control home devices without opening five apps'], ['Juggles 3 apps and 4 logins', 'No time to read charts', 'Can’t easily invite her parents']],
      ['AR', [K.green, '#06B6D4'], 'Arjun Reddy', '27 · Software engineer · Runner', 'Apple Watch · Oura ring', '“If I hit my goals, I want something back for it.”',
        ['Improve sleep score and recovery', 'Earn rewards for consistency'], ['Data is great but not actionable', 'Gets bored after the novelty fades', 'Wants answers hands-free while training']],
    ];
    personas.forEach(([ini, cols, name, meta, devices, quote, goals, pains]) => {
      const c = card(w, { pad: 40, gap: 22 });
      const top = AL('HORIZONTAL', { gap: 20, align: 'CENTER' });
      const nm = AL('VERTICAL', { gap: 4 }); add(nm, T(name, 26, 'Bold', K.text), T(meta, 15, 'Medium', K.muted));
      add(top, avatar(ini, cols), nm);
      c.appendChild(top);
      c.appendChild(pill(devices, K.soft, K.violet, { size: 13 }));
      c.appendChild(T(quote, 20, 'Medium', K.text, { w: w - 80, lh: 140 }));
      c.appendChild(T('GOALS', 13, 'Bold', K.green, { ls: 12 }));
      c.appendChild(bulletList(goals, w - 80, K.muted, 16));
      c.appendChild(T('FRUSTRATIONS', 13, 'Bold', K.red, { ls: 12 }));
      c.appendChild(bulletList(pains, w - 80, K.muted, 16));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 07 INSIGHTS
  {
    const s = section('07 · Insights', K.night);
    header(s, '07', 'Key insights → How might we', 'From pain points to design opportunities', null, true);
    const list = AL('VERTICAL', { w: CW, gap: 16 });
    [
      ['Health data is scattered across apps and brands.', 'HMW unify every device into one place — and one conversation?'],
      ['Users see numbers, not meaning.', 'HMW translate raw metrics into plain-language actions?'],
      ['Motivation fades after a few weeks.', 'HMW reward healthy habits so people want to come back daily?'],
      ['Typing and menus exclude older and busy users.', 'HMW make voice the fastest path, with tap always available?'],
      ['Permission screens trigger privacy anxiety.', 'HMW earn trust before asking for sensitive data?'],
    ].forEach(([ins, hmw], i) => {
      const r = AL('HORIZONTAL', { w: CW, gap: 32, pad: [28, 36], radius: 20, fill: K.ink, align: 'CENTER' });
      const half = Math.floor((CW - 72 - 32 - 60 - 32) / 2);
      add(r, T('0' + (i + 1), 28, 'Bold', K.aqua), T(ins, 22, 'Medium', K.white, { w: half }), T('→', 28, 'Bold', K.purple), T(hmw, 22, 'Semi Bold', K.aqua, { w: half }));
      list.appendChild(r);
    });
    s.appendChild(list);
  }

  // ---------------------------------------------------------------- 08 JOURNEY MAP
  {
    const s = section('08 · Journey map', K.white, { gap: 40 });
    header(s, '08', 'User journey map', 'Ramesh’s journey — today vs. with SAM', 'Mapping the current experience of a 60+ user with multiple devices showed where emotion dips — and where SAM should step in.');
    const lw = 180, gap = 12, sw = Math.floor((CW - lw - gap * 5) / 5);
    const stages = ['Discover', 'Onboard', 'Connect devices', 'Daily check-in', 'Act & reward'];
    const rows = [
      ['Doing', ['Son recommends SAMpatee; downloads it', 'Creates account, reads permission requests', 'Pairs watch and BP cuff, waits for sync', 'Checks sleep & BP each morning', 'Follows a tip, redeems credits']],
      ['Thinking', ['“Another health app?”', '“Why does it need all this data?”', '“Did it work? Is it syncing?”', '“What do these numbers mean?”', '“This is actually helping me.”']],
      ['Pain points', ['Unclear value', 'Fear of sharing data, long forms', 'No feedback during sync', 'Dense charts, small text', 'Rewards feel distant']],
      ['Opportunity', ['SAM introduces itself by voice', 'Value-first permissions + credits per step', 'Live sync status + progress ring', 'Ask SAM: plain-language answers', 'Instant credits, simple redemption']],
    ];
    const grid = AL('VERTICAL', { w: CW, gap: gap });
    const hr = AL('HORIZONTAL', { w: CW, gap });
    hr.appendChild(AL('VERTICAL', { w: lw }));
    stages.forEach((st, i) => { const c = AL('VERTICAL', { w: sw, pad: [16, 20], radius: 14, fill: grad([K.violet, K.purple], 'h') }); c.appendChild(T((i + 1) + '. ' + st, 17, 'Bold', K.white)); hr.appendChild(c); });
    grid.appendChild(hr);
    rows.forEach(([label, cells], ri) => {
      const r = AL('HORIZONTAL', { w: CW, gap });
      const l = AL('VERTICAL', { w: lw, pad: [18, 0] }); l.appendChild(T(label, 16, 'Bold', ri === 2 ? K.red : ri === 3 ? K.green : K.text, { upper: true, ls: 8 })); r.appendChild(l);
      cells.forEach((c) => { const cc = card(sw, { pad: 18, radius: 14, fill: ri === 3 ? '#ECFDF3' : ri === 2 ? '#FFF1F3' : K.paper, gap: 0 }); cc.appendChild(T(c, 16, ri === 1 ? 'Medium' : 'Regular', K.text, { w: sw - 36 })); r.appendChild(cc); });
      equalize(r);
      if (ri === 1) {
        grid.appendChild(r);
        // emotion curve row
        const er = AL('HORIZONTAL', { w: CW, gap, align: 'MAX' });
        const el = AL('VERTICAL', { w: lw, pad: [18, 0] }); el.appendChild(T('Emotion', 16, 'Bold', K.text, { upper: true, ls: 8 })); er.appendChild(el);
        [[0.5, '😐'], [0.25, '😟'], [0.15, '😣'], [0.6, '🙂'], [0.95, '😄']].forEach(([v, e]) => {
          const col = AL('VERTICAL', { w: sw, gap: 8, align: 'CENTER' });
          col.appendChild(T(e, 30, 'Regular', K.text));
          const bar = figma.createRectangle(); bar.resize(sw, Math.round(20 + v * 120)); bar.cornerRadius = 12;
          bar.fills = solid(v < 0.3 ? K.red : v < 0.55 ? K.gold : K.green, 0.85);
          col.appendChild(bar); er.appendChild(col);
        });
        grid.appendChild(er);
      } else grid.appendChild(r);
    });
    s.appendChild(grid);
  }

  chapter('02', 'Information Architecture', 'How households, people, devices and one AI agent fit together — and who is allowed to see what.');

  // ---------------------------------------------------------------- 09 IA
  {
    const s = section('09 · Information architecture', K.paper, { gap: 48 });
    header(s, '09', 'Information architecture', 'Four tabs, one agent everywhere', 'The app is organised around four destinations. SAM — the voice/chat agent — floats above all of them, so any task can start with a sentence instead of a menu.');
    const root = AL('HORIZONTAL', { w: CW, justify: 'CENTER' });
    root.appendChild(pill('🎙  SAM — AI voice & chat agent  (available on every screen)', grad([K.violet, K.purple], 'h'), K.white, { size: 20, px: 32, py: 18 }));
    s.appendChild(root);
    const cols = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(5, 24);
    [
      ['Onboarding', ['Splash · SAM speaks', 'Welcome', 'Create account (voice / Apple / Google)', 'Health permissions', 'Sync devices', 'Progress & 500-credit reward']],
      ['Home · Today’s Health', ['Health rings: sleep, steps, heart, stress, SpO₂, BP', 'Ask SAM about any metric', 'Sleep bot & sleep score', 'Daily health quests']],
      ['Rewards', ['Credit balance', 'Completed & active quests', 'Catalog (via SAM)', 'Product detail', 'Order & redemption history']],
      ['Devices', ['Connected devices', 'Health devices', 'Household devices by room', 'Add device · settings', 'Power usage · access management']],
      ['Profile', ['My profile', 'Manage users & roles', 'Invite family', 'Subscriptions', 'App settings · identification']],
    ].forEach(([t, items]) => {
      const c = AL('VERTICAL', { w, gap: 10 });
      const h = AL('VERTICAL', { w, pad: [18, 20], radius: 14, fill: K.night }); h.appendChild(T(t, 19, 'Bold', K.white, { w: w - 40 }));
      c.appendChild(h);
      items.forEach((it) => { const b = AL('VERTICAL', { w, pad: [14, 18], radius: 12, fill: K.white, stroke: K.line }); b.appendChild(T(it, 15, 'Medium', K.text, { w: w - 36 })); c.appendChild(b); });
      cols.appendChild(c);
    });
    s.appendChild(cols);
  }

  // ---------------------------------------------------------------- 10 MULTI-USER / MULTI-TENANT MODEL
  {
    const s = section('10 · Multi-user model', K.white);
    header(s, '10', 'Multi-user & multi-tenant model', 'Every household is its own tenant', 'SAMpatee serves many households on one platform. Each household is an isolated tenant with its own members, devices, credits and subscription. Inside it, roles decide who can see health data, control devices or pay — and personal health data stays private unless the owner shares it.');
    const two = AL('HORIZONTAL', { w: CW, gap: 32, align: 'MIN' });
    const lw = 620, rw = CW - lw - 32;

    // tenant diagram
    const diag = card(lw, { fill: K.night, pad: 40, gap: 20 });
    diag.appendChild(pill('SAMpatee platform · shared AI + rewards services', grad([K.violet, K.purple], 'h'), K.white, { size: 15, px: 20, py: 12 }));
    diag.appendChild(T('↓  isolated per household', 15, 'Medium', K.dimText));
    const tenants = [
      ['Sharma household', [['Priya', 'Owner'], ['Rahul', 'Admin'], ['Aarav, 9', 'Child'], ['Nani', 'Caregiver view']], 'Ring · Kids tracker · 6 home devices'],
      ['Kumar household', [['Ramesh', 'Owner'], ['Vikram (son)', 'Caregiver']], 'Apple Watch · BP monitor'],
    ];
    tenants.forEach(([name, members, devs]) => {
      const t = card(lw - 80, { fill: K.indigo, pad: 24, gap: 12, radius: 18, stroke: K.ink2 });
      add(t, T('TENANT', 12, 'Bold', K.aqua, { ls: 12 }), T(name, 22, 'Bold', K.white));
      const m = AL('HORIZONTAL', { w: lw - 128, gap: 8, wrap: true, wrapGap: 8 });
      members.forEach(([n, r]) => m.appendChild(pill(n + ' · ' + r, K.ink2, K.white, { size: 13, style: 'Medium' })));
      add(t, m, T('Devices: ' + devs, 14, 'Regular', K.dimText, { w: lw - 128 }));
      diag.appendChild(t);
    });
    diag.appendChild(T('Health data private by default · sharing is opt-in per metric · credits & billing scoped to the household', 14, 'Medium', K.dimText, { w: lw - 80 }));

    // permission matrix
    const roles = ['Owner', 'Admin', 'Member', 'Child', 'Caregiver'];
    const perms = [
      ['View own health data', [2, 2, 2, 2, 2]],
      ['View family dashboard', [2, 2, 1, 0, 1]],
      ['Receive health alerts for others', [2, 1, 0, 0, 2]],
      ['Add / remove devices', [2, 2, 1, 0, 0]],
      ['Control household devices', [2, 2, 2, 1, 0]],
      ['Invite / remove users', [2, 1, 0, 0, 0]],
      ['Redeem rewards', [2, 2, 2, 1, 0]],
      ['Manage subscription & billing', [2, 0, 0, 0, 0]],
    ];
    const fw = 300, cw2 = Math.floor((rw - fw) / roles.length);
    const tbl = AL('VERTICAL', { w: rw, radius: 24, fill: K.paper, clip: true });
    const hr = AL('HORIZONTAL', { w: rw, fill: K.night, pad: [20, 0] });
    const h0 = AL('VERTICAL', { w: fw, pad: [0, 28] }); h0.appendChild(T('Permission', 15, 'Bold', K.white)); hr.appendChild(h0);
    roles.forEach((r) => { const c = AL('VERTICAL', { w: cw2, align: 'CENTER' }); c.appendChild(T(r, 15, 'Bold', K.white)); hr.appendChild(c); });
    tbl.appendChild(hr);
    const sym = [['—', K.muted], ['◐', K.gold], ['●', K.green]];
    perms.forEach(([p, v], i) => {
      const r = AL('HORIZONTAL', { w: rw, pad: [16, 0], fill: i % 2 ? K.paper : K.white, align: 'CENTER' });
      const fc = AL('VERTICAL', { w: fw, pad: [0, 28] }); fc.appendChild(T(p, 16, 'Medium', K.text, { w: fw - 56 })); r.appendChild(fc);
      v.forEach((x) => { const c = AL('VERTICAL', { w: cw2, align: 'CENTER' }); c.appendChild(T(sym[x][0], 22, 'Bold', sym[x][1])); r.appendChild(c); });
      tbl.appendChild(r);
    });
    const rcol = AL('VERTICAL', { w: rw, gap: 14 });
    add(rcol, tbl, T('●  Allowed      ◐  Limited / with consent      —  Not allowed', 14, 'Medium', K.muted));
    add(two, diag, rcol);
    s.appendChild(two);

    const why = AL('HORIZONTAL', { w: CW, gap: 24 });
    const ww = colW(3, 24);
    [['Role-aware home', 'Owners see the family dashboard first; children see their own quests and a simplified, voice-only SAM.'],
      ['Consent, not surveillance', 'Caregivers get alerts only for metrics the person chose to share — never raw data by default.'],
      ['Switch without logging out', 'Users who belong to two households (e.g. Vikram) switch tenant from Profile; SAM always says which household it is acting in.']]
      .forEach(([t, d]) => { const c = card(ww, { fill: K.paper, pad: 32, gap: 10 }); add(c, T(t, 22, 'Bold', K.text), T(d, 16, 'Regular', K.muted, { w: ww - 64 })); why.appendChild(c); });
    s.appendChild(why); equalize(why);
  }

  // ---------------------------------------------------------------- 11 DEVICE ECOSYSTEM
  {
    const s = section('11 · Device ecosystem', K.night);
    header(s, '11', 'Device ecosystem & connection', 'From twelve device types to one conversation', 'Wearables, medical monitors and smart-home devices connect through health platforms and an IoT hub. SAM normalises the data, reasons over it and talks back — so the user never has to know which brand or protocol a reading came from.', true);
    const row = AL('HORIZONTAL', { w: CW, gap: 16, align: 'CENTER' });
    const colw = Math.floor((CW - 3 * 30 - 6 * 16) / 4);
    const cols = [
      ['1 · Sources', K.aqua, ['Apple Watch / smartwatch', 'Health ring', 'Blood-pressure monitor', 'Kids tracker', 'Lights · cameras · TV · plugs']],
      ['2 · Connect', K.purple, ['Apple HealthKit', 'Android Health Connect', 'Vendor cloud APIs (OAuth)', 'Smart-home hub (Wi-Fi / BLE / Matter)']],
      ['3 · SAM AI core', K.violet, ['Normalise & de-duplicate readings', 'Trends, scores & anomaly flags', 'Voice NLU + conversation memory', 'Household roles & consent rules']],
      ['4 · Experiences', K.green, ['Today’s Health rings', 'Voice & chat answers', 'Alerts to caregivers', 'Quests & credits']],
    ];
    cols.forEach(([t, col, items], i) => {
      if (i) row.appendChild(T('→', 30, 'Bold', K.dimText));
      const c = card(colw, { fill: K.indigo, pad: 24, gap: 12, stroke: K.ink2 });
      const bar = figma.createRectangle(); bar.resize(colw - 48, 4); bar.cornerRadius = 2; bar.fills = solid(col);
      add(c, bar, T(t, 20, 'Bold', K.white));
      items.forEach((it) => { const b = AL('VERTICAL', { w: colw - 48, pad: [12, 14], radius: 12, fill: K.ink }); b.appendChild(T(it, 15, 'Medium', K.white, { w: colw - 76 })); c.appendChild(b); });
      row.appendChild(c);
    });
    s.appendChild(row);
    s.appendChild(T('Connection states — designed, not left to chance', 30, 'Bold', K.white));
    const st = AL('HORIZONTAL', { w: CW, gap: 20 });
    const sw = colW(5, 20);
    [['Searching', K.aqua, 'Pulsing radar + “Make sure your device is nearby and charged.”'],
      ['Pairing', K.purple, 'Step indicator, SAM narrates each step by voice.'],
      ['Syncing', K.gold, 'Live % per data type so users know it is working.'],
      ['Connected', K.green, 'Confirmation + what SAM can now tell you + credits earned.'],
      ['Needs attention', K.red, 'Offline, low battery or permission revoked — one-tap fix, never a dead end.']]
      .forEach(([t, col, d]) => { const c = card(sw, { fill: K.indigo, pad: 28, gap: 12, stroke: K.ink2 }); const dot = figma.createEllipse(); dot.resize(14, 14); dot.fills = solid(col); add(c, dot, T(t, 20, 'Bold', K.white), T(d, 15, 'Regular', K.dimText, { w: sw - 56 })); st.appendChild(c); });
    s.appendChild(st); equalize(st);
  }

  chapter('03', 'User Flow', 'Every journey mapped step by step — from first launch to managing the whole household by voice.');

  // ---------------------------------------------------------------- 12 USER FLOWS
  {
    const s = section('12 · User flows', K.night, { gap: 56 });
    header(s, '12', 'User flows', 'Every journey, end to end', 'Five core flows cover the full product. Each one can be completed by voice or by tap — SAM answers inside the same chat, so users never lose context.', true);
    const node = (txt, kind) => {
      const styles = {
        start: [K.aqua, K.night], screen: [K.ink2, K.white], decision: [K.gold, K.night], reward: [K.green, K.night], voice: [K.purple, K.white],
      }[kind || 'screen'];
      return pill(txt, styles[0], styles[1], { size: 16, px: 20, py: 14, style: kind === 'screen' ? 'Medium' : 'Bold' });
    };
    const chain = (items, cw) => {
      const r = AL('HORIZONTAL', { w: cw, gap: 12, wrap: true, wrapGap: 16, align: 'CENTER' });
      items.forEach((it, i) => { if (i) r.appendChild(T('→', 22, 'Bold', K.dimText)); r.appendChild(node(it[0], it[1])); });
      return r;
    };
    const flows = [
      ['A', 'First-time user onboarding', [['App launch', 'start'], ['Splash'], ['SAM speaks (voice intro)', 'voice'], ['Welcome to SAM'], ['◆ New user?', 'decision'], ['Create account — voice / Apple / Google'], ['Apple sign-in'], ['Health permissions'], ['iOS Health access'], ['Sync devices & data'], ['Onboarding progress 80%'], ['🎉 +500 SAM credits', 'reward'], ['Today’s Health', 'start']]],
      ['A2', 'Returning user', [['◆ New user? → No', 'decision'], ['Splash'], ['Login — email · Face ID · social'], ['Today’s Health', 'start']]],
      ['B', 'Daily check-in by voice', [['Today’s Health', 'start'], ['Tap orb / “Hey SAM”', 'voice'], ['SAM is listening…', 'voice'], ['Sleep bot conversation'], ['Sleep score + insights'], ['Suggested actions (chips)'], ['Quest completed · credits', 'reward']]],
      ['C', 'Rewards & redemption', [['Rewards hub', 'start'], ['Ask SAM for catalog', 'voice'], ['Catalog'], ['Product detail'], ['◆ Enough credits?', 'decision'], ['Order confirmed', 'reward'], ['Redemption history']]],
      ['D', 'Device management', [['Devices hub', 'start'], ['◆ Voice or tap?', 'decision'], ['Device management (SAM)', 'voice'], ['Add device — health / household'], ['Pairing & settings'], ['Power usage insights', 'reward']]],
      ['E', 'Family & account', [['Profile', 'start'], ['My profile'], ['Manage users & roles'], ['Invite user — email / code / link', 'voice'], ['Subscriptions & billing', 'reward']]],
    ];
    flows.forEach(([id, title, items]) => {
      const blk = AL('VERTICAL', { w: CW, gap: 20, pad: 36, radius: 24, fill: K.indigo, stroke: K.white, strokeOpacity: 0.08 });
      const ttl = AL('HORIZONTAL', { gap: 14, align: 'CENTER' });
      add(ttl, pill('FLOW ' + id, K.violet, K.white, { size: 13, ls: 10 }), T(title, 26, 'Bold', K.white));
      blk.appendChild(ttl);
      // inner width for chain
      const r = chain(items, CW - 72);
      blk.appendChild(r);
      s.appendChild(blk);
    });
    const legend = AL('HORIZONTAL', { gap: 16, wrap: false });
    add(legend, node('Entry / destination', 'start'), node('Screen'), node('Voice interaction', 'voice'), node('Decision', 'decision'), node('Reward / success', 'reward'));
    s.appendChild(legend);
  }

  // ---------------------------------------------------------------- 13 PRINCIPLES
  {
    const s = section('13 · Design principles', K.white);
    header(s, '13', 'Design principles', 'Five rules every screen had to pass');
    const row = AL('HORIZONTAL', { w: CW, gap: 20 });
    const w = colW(5, 20);
    [['🎙', 'Voice first, tap always', 'Every task can start with a sentence; every voice answer has a tappable fallback.'],
      ['💬', 'Meaning over metrics', 'Show what a number means and what to do next — in plain language.'],
      ['📈', 'Progress you can see', 'Rings, checklists and live sync states remove uncertainty.'],
      ['🏅', 'Reward the habit', 'Credits for onboarding, quests and consistency make returning worthwhile.'],
      ['🔒', 'Trust before data', 'Explain why, ask granularly, let users stay in control.']]
      .forEach(([e, t, d]) => { const c = card(w, { fill: K.paper, pad: 32, gap: 14 }); add(c, T(e, 40, 'Regular', K.text), T(t, 22, 'Bold', K.text, { w: w - 64 }), T(d, 16, 'Regular', K.muted, { w: w - 64 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  chapter('04', 'Design', 'Key decisions, the visual language and every final screen.');

  // ---------------------------------------------------------------- 14 KEY DESIGN DECISIONS
  {
    const s = section('14 · Key design decisions', K.night, { gap: 120 });
    header(s, '14', 'Key design decisions', 'Four decisions that shaped SAMpatee', 'Each decision came from a research insight and was validated in testing.', true);
    const decisions = [
      ['VOICE', 'Talk first, tap always', 'Typing excluded older users and busy parents. SAM’s orb is on every screen; one tap or “Hey SAM” starts a conversation, and every voice answer ends with tappable suggestion chips.', ['33samlisten'], EXIST, 'SAM is listening', ['Pulsing orb = SAM is listening', 'Live transcript builds confidence', 'Text input always available as fallback']],
      ['TRUST', 'Earn trust before asking for data', 'Permission walls caused hesitation. We explain why each data type matters, ask granularly and reward each permission with credits.', ['07healthpermi'], FIRST, 'Health permissions', ['Plain-language reason per data type', 'Granular toggles, not “allow all”', 'Privacy promise + credits per permission']],
      ['PROGRESS', 'Make progress visible', 'Users abandoned during sync because nothing seemed to happen. A progress ring, checklist and live sync status remove uncertainty.', ['10onboarding'], FIRST, 'Onboarding progress', ['80% ring shows how close you are', 'Checklist of what is done / pending', 'Celebration with 500 credits at the end']],
      ['ECOSYSTEM', 'One hub, two worlds', 'Health and household devices were mixed in one list. We split them, grouped home devices by room and added quick actions and voice management.', ['06devices'], EXIST, 'Devices hub', ['Health devices and household devices separated', 'Grouped by room with live status', 'Quick actions + “Manage via SAM”']],
    ];
    decisions.forEach(([eb, title, body, keys, hints, label, notes], i) => {
      const r = AL('HORIZONTAL', { w: CW, gap: 64, align: 'CENTER' });
      const tw = 600, nw = CW - tw - 340 - 128;
      const txt = AL('VERTICAL', { w: tw, gap: 18 });
      add(txt, T('0' + (i + 1) + ' · ' + eb, 14, 'Bold', K.aqua, { ls: 14 }), T(title, 52, 'Bold', K.white, { w: tw }), T(body, 20, 'Regular', K.dimText, { w: tw, lh: 155 }));
      const ph = phone(keys, hints, 340, label);
      const nc = AL('VERTICAL', { w: nw, gap: 14 });
      notes.forEach((n, j) => nc.appendChild(callout(j + 1, n, nw, true)));
      if (i % 2) add(r, nc, ph, txt); else add(r, txt, ph, nc);
      s.appendChild(r);
    });
  }

  // ---------------------------------------------------------------- 15 DESIGN SYSTEM
  {
    const s = section('15 · Design system', K.paper);
    header(s, '15', 'Visual language & design system', 'Calm night-sky UI with an electric, living agent', 'A deep-indigo dark theme keeps health data easy on the eyes at night (when sleep is reviewed) and lets SAM’s glowing orb, rings and rewards stand out.');
    const spec = card(CW, { fill: K.night, pad: 64, gap: 8, radius: 32 });
    add(spec, T('TYPOGRAPHY', 14, 'Bold', K.aqua, { ls: 14 }), T('Inter', 220, 'Bold', K.white, { lh: 100, ls: -5 }),
      T('Neutral, highly legible at small sizes and in dark mode — chosen for 60+ readability.', 22, 'Regular', K.dimText, { w: 900 }));
    const wts = AL('HORIZONTAL', { gap: 48, pad: [24, 0, 0, 0] });
    [['Regular', 'Regular'], ['Medium', 'Medium'], ['Semi Bold', 'Semi Bold'], ['Bold', 'Bold'], ['Extra Bold', 'Extra Bold']].forEach(([l, st]) => wts.appendChild(T(l, 34, st, K.white)));
    spec.appendChild(wts);
    s.appendChild(spec);
    s.appendChild(T('Colour', 28, 'Bold', K.text));
    const sw = AL('HORIZONTAL', { w: CW, gap: 20 });
    const w = colW(8, 20);
    [['Midnight', K.night], ['Deep Indigo', K.indigo], ['Card Ink', K.ink], ['SAM Violet', K.violet], ['Electric Purple', K.purple], ['Aqua Glow', K.aqua], ['Success', K.green], ['Reward Gold', K.gold]]
      .forEach(([n, h]) => { const c = AL('VERTICAL', { w, gap: 10 }); const r = figma.createRectangle(); r.resize(w, 140); r.cornerRadius = 20; r.fills = solid(h); add(c, r, T(n, 16, 'Semi Bold', K.text), T(h, 14, 'Regular', K.muted)); sw.appendChild(c); });
    s.appendChild(sw);

    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const hw = colW(2, 32);
    const typo = card(hw, { pad: 40, gap: 18 });
    typo.appendChild(T('Typography', 28, 'Bold', K.text));
    [['Display · 40 Bold', 40, 'Bold'], ['Heading · 24 Semi Bold', 24, 'Semi Bold'], ['Body · 16 Regular — readable at arm’s length', 16, 'Regular'], ['Caption · 13 Medium', 13, 'Medium']]
      .forEach(([t, sz, st]) => typo.appendChild(T(t, sz, st, K.text)));
    typo.appendChild(T('Minimum body size 16 pt and 4.5:1 contrast on all dark surfaces for 60+ users.', 15, 'Regular', K.muted, { w: hw - 80 }));

    const comp = card(hw, { pad: 40, gap: 20, fill: K.night });
    comp.appendChild(T('Core components', 28, 'Bold', K.white));
    const btns = AL('HORIZONTAL', { gap: 12 });
    add(btns, pill('Continue with SAM', grad([K.violet, K.purple], 'h'), K.white, { size: 16, px: 24, py: 14 }), pill('View History', K.ink2, K.white, { size: 16, px: 24, py: 14 }), pill('+500 credits', K.gold, K.night, { size: 14 }));
    comp.appendChild(btns);
    const bub1 = AL('HORIZONTAL', { pad: [14, 18], radius: 18, fill: K.violet }); bub1.appendChild(T('How did I sleep last night?', 16, 'Medium', K.white));
    const bub2 = AL('VERTICAL', { pad: [14, 18], radius: 18, fill: K.ink2, w: hw - 160 }); bub2.appendChild(T('You slept 7h 12m with 1h 40m deep sleep — better than your weekly average. Try winding down 20 min earlier tonight. 🌙', 16, 'Regular', K.white, { w: hw - 196 }));
    const chatR = AL('HORIZONTAL', { w: hw - 80, justify: 'MAX' }); chatR.appendChild(bub1);
    add(comp, chatR, bub2);
    const chips = AL('HORIZONTAL', { gap: 10 });
    ['Sleep tips', 'Show my BP trend', 'Add a device'].forEach((c) => chips.appendChild(pill(c, K.indigo, K.dimText, { size: 14, stroke: K.ink2 })));
    comp.appendChild(chips);
    const rings = AL('HORIZONTAL', { gap: 20, align: 'CENTER' });
    add(rings, ring(110, 0.8, K.aqua, '80%', 'completed', true), ring(110, 0.72, K.purple, '72', 'sleep', true), ring(110, 0.55, K.green, '8.4k', 'steps', true), ring(110, 0.9, K.gold, '500', 'credits', true));
    comp.appendChild(rings);
    add(two, typo, comp); s.appendChild(two); equalize(two);
  }

  // ---------------------------------------------------------------- 13 FINAL DESIGNS
  {
    const s = section('16 · Final designs', grad([K.night, '#140F45', K.night]), { gap: 72 });
    header(s, '16', 'Final designs', 'The complete experience', 'High-fidelity screens for every flow. SAM’s orb appears whenever the agent speaks or listens, so users always know who they are talking to.', true);
    const groups = [
      ['A', 'Onboarding that talks to you', 'SAM introduces itself by voice, explains each permission, shows live sync progress and celebrates completion with 500 credits.', [
        [['01splash', 'splash'], EXIST, 'Splash', 'Brand moment + promise'],
        [['samspeaking'], FIRST, 'SAM speaking', 'Voice intro sets expectations'],
        [['04welcome'], FIRST, 'Welcome', 'What SAM can do for you'],
        [['05createacc'], FIRST, 'Create account', 'Voice, Apple or Google sign-up'],
        [['06applesign'], FIRST, 'Apple sign-in', 'Native, one-tap auth'],
        [['07healthpermi'], FIRST, 'Health permissions', 'Value-first, granular toggles'],
        [['08permissions'], FIRST, 'iOS Health access', 'System sheet, pre-explained'],
        [['09syncdata'], FIRST, 'Sync your device', 'Live status + data types'],
        [['10onboarding'], FIRST, 'Onboarding progress', '80% ring + checklist'],
        [['11congratulation'], FIRST, 'Congratulations', '+500 credits, next steps'],
      ]],
      ['B', 'Voice-first health insights', 'Today’s Health turns 12 metrics into glanceable rings. One tap on the orb opens SAM, who explains sleep and vitals in plain language.', [
        [['02login'], EXIST, 'Login', 'Welcome back, Face ID / social'],
        [['home', 'dashboard', 'todayshealth'], EXIST, 'Today’s Health', 'All metrics at a glance'],
        [['33samlisten'], EXIST, 'SAM is listening', 'Clear voice state + transcript'],
        [['41sleepbot'], EXIST, 'Sleep bot', 'Conversational analysis'],
        [['42sleepscore'], EXIST, 'Sleep score', 'Insight + suggested actions'],
      ]],
      ['C', 'Rewards marketplace', 'Quests turn healthy habits into credits. Users browse, order and track redemptions — by chat or by tap.', [
        [['05rewards'], EXIST, 'Rewards hub', 'Balance, quests, recent activity'],
        [['51catalog'], EXIST, 'Catalog', 'Curated wellness products'],
        [['52product'], EXIST, 'Product detail', 'Specs, credits, redeem'],
        [['53order'], EXIST, 'Order confirmed', 'Delivery info + what’s next'],
        [['54redemption'], EXIST, 'Redemption history', 'Every order in one place'],
      ]],
      ['D', 'One hub for every device', 'Health wearables and household devices live together, grouped by type and room, with SAM handling pairing, settings and energy insights.', [
        [['06devices'], EXIST, 'Devices hub', 'Health + household, by room'],
        [['61deviceman'], EXIST, 'Device management', 'Manage by conversation'],
        [['61adddevice'], EXIST, 'Add device', 'Guided pairing'],
        [['62settings'], EXIST, 'Device settings', 'Per-device controls'],
        [['63power'], EXIST, 'Power usage', 'Energy insights by device'],
      ]],
      ['E', 'Family & account', 'Priya manages the whole family: roles, invitations and subscriptions — all reachable through SAM.', [
        [['7profile', 'profile'], EXIST, 'Profile', 'Account shortcuts'],
        [['71myprofile'], EXIST, 'My profile', 'Personal & health details'],
        [['72manageusers'], EXIST, 'Manage users', 'Family members & roles'],
        [['73inviteusers'], EXIST, 'Invite users', 'Email, code or link'],
        [['74subscriptions'], EXIST, 'Subscriptions', 'Plans & billing'],
      ]],
    ];
    const pw = 280, gap = Math.floor((CW - pw * 5) / 4);
    groups.forEach(([id, title, desc, screens]) => {
      const g = AL('VERTICAL', { w: CW, gap: 36 });
      const h = AL('HORIZONTAL', { w: CW, gap: 40, align: 'MIN' });
      const left = AL('VERTICAL', { gap: 10, w: 520 });
      add(left, T('FLOW ' + id, 14, 'Bold', K.aqua, { ls: 14 }), T(title, 40, 'Bold', K.white, { w: 520 }));
      add(h, left, T(desc, 20, 'Regular', K.dimText, { w: CW - 560 }));
      g.appendChild(h);
      const grid = AL('HORIZONTAL', { w: CW, gap, wrap: true, wrapGap: 56, align: 'MIN' });
      screens.forEach(([keys, hints, t, d]) => grid.appendChild(screenWithCaption(keys, hints, pw, t, d, true)));
      g.appendChild(grid);
      s.appendChild(g);
    });
  }

  // ---------------------------------------------------------------- 16b LIFESTYLE TAGLINE
  {
    const s = section('16b · Tagline', grad(['#05040F', '#1A1260']), { pt: 120, pb: 120, clip: true });
    const glow = figma.createEllipse(); glow.resize(800, 800); glow.fills = solid(K.violet, 0.45);
    glow.effects = [{ type: 'LAYER_BLUR', radius: 260, visible: true }];
    s.insertChild(0, glow); glow.layoutPositioning = 'ABSOLUTE'; glow.x = 560; glow.y = 0;
    const r = AL('HORIZONTAL', { w: CW, gap: 80, align: 'CENTER', justify: 'CENTER' });
    const left = AL('VERTICAL', { w: 520, gap: 12 });
    add(left, T('SAMpatee', 88, 'Extra Bold', K.white, { ls: -3 }), T('Your AI wellness companion', 22, 'Medium', K.dimText));
    const right = AL('VERTICAL', { w: 520, gap: 8 });
    ['Ask it.', 'Understand it.', 'Act on it.'].forEach((l, i) => right.appendChild(T(l, 64, 'Bold', i === 2 ? K.aqua : K.white, { lh: 110 })));
    add(r, left, phone(['42sleepscore', 'sleepscore'], EXIST, 360, 'Sleep score'), right);
    s.appendChild(r);
  }

  chapter('05', 'Validation', 'Testing the prototype with real people, fixing what broke and measuring the difference.');

  // ---------------------------------------------------------------- 17 USABILITY TESTING
  {
    const s = section('17 · Usability testing', K.paper);
    header(s, '17', 'Usability testing & iteration', 'What broke, and how we fixed it', 'Two rounds of moderated testing (8 participants each, age 24–68) on the Figma prototype. Tasks: onboard, connect a device, ask about sleep, redeem a reward, invite a family member.');
    const list = AL('VERTICAL', { w: CW, gap: 20 });
    const half = Math.floor((CW - 80 - 24 - 40) / 2);
    [
      ['Users didn’t realise SAM could listen', '5 of 8 participants tapped around instead of speaking.', 'Added a pulsing orb, a “SAM is listening…” state with live transcript, and suggestion chips under every answer.'],
      ['Permissions felt like a trap', '3 of 8 hesitated or denied Apple Health access.', 'Value-first permission screen: why each data type matters, privacy promise, granular toggles and credits per permission.'],
      ['Onboarding felt endless', 'Participants asked “how much longer?” during sync.', 'Live sync status, an 80% progress ring with checklist, and a celebration screen awarding 500 credits.'],
      ['Device list was overwhelming', 'Health and household devices were mixed in one list.', 'Split into Health vs Household devices, grouped by room, with quick actions and “Manage via SAM”.'],
    ].forEach(([t, saw, fix]) => {
      const r = AL('HORIZONTAL', { w: CW, gap: 24, pad: 40, radius: 24, fill: K.white, align: 'MIN' });
      const a = AL('VERTICAL', { w: half, gap: 10 });
      add(a, T('FINDING', 13, 'Bold', K.red, { ls: 12 }), T(t, 24, 'Bold', K.text, { w: half }), T(saw, 17, 'Regular', K.muted, { w: half }));
      const b = AL('VERTICAL', { w: half, gap: 10, pad: [0, 0, 0, 24] });
      b.strokes = solid(K.line); b.strokeLeftWeight = 2; b.strokeTopWeight = 0; b.strokeRightWeight = 0; b.strokeBottomWeight = 0;
      add(b, T('ITERATION', 13, 'Bold', K.green, { ls: 12 }), T(fix, 19, 'Medium', K.text, { w: half - 24 }));
      add(r, a, b); list.appendChild(r);
    });
    s.appendChild(list);
  }

  // ---------------------------------------------------------------- 15 IMPACT
  {
    const s = section('18 · Impact', grad(['#1A1260', K.violet], 'h'));
    header(s, '18', 'Impact', 'Round 1 → Round 2 results', 'Benchmarks measured across the two usability rounds on the prototype.', true);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['62% → 94%', 'Onboarding task success'], ['4m 10s → 1m 25s', 'Time to connect first device'], ['64 → 86', 'System Usability Scale (SUS)'], ['3/8 → 8/8', 'Users who discovered voice on their own']]
      .forEach(([n, l]) => { const c = card(w, { pad: 40, gap: 12, fill: K.white, opacity: 1 }); c.fills = solid(K.white, 0.1); add(c, T(n, 44, 'Extra Bold', K.white, { w: w - 80 }), T(l, 18, 'Medium', K.dimText, { w: w - 80 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 16 LEARNINGS
  {
    const s = section('19 · Learnings', K.white);
    header(s, '19', 'Learnings & next steps', 'What I’d carry into the next AI product');
    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(2, 32);
    const a = card(w, { fill: K.paper, pad: 44, gap: 18 });
    a.appendChild(T('Learnings', 30, 'Bold', K.text));
    a.appendChild(bulletList(['Design the conversation like a screen: scripts, states and fallbacks need the same rigour as layouts.', 'Trust is a feature — explaining “why” before asking for data changed behaviour more than any visual tweak.', 'Rewards work best when they are immediate and tied to a moment the user already cares about.', 'Testing with 60+ users early made the product better for everyone.'], w - 88, K.muted, 18));
    const b = card(w, { fill: K.night, pad: 44, gap: 18 });
    b.appendChild(T('Next steps', 30, 'Bold', K.white));
    b.appendChild(bulletList(['Android Health Connect parity and a Wear OS / watchOS companion.', 'Caregiver mode: alerts for family members when vitals go out of range.', 'Multilingual voice (Hindi, Telugu, Tamil) for SAM.', 'Doctor-shareable health reports generated by SAM.'], w - 88, K.dimText, 18));
    add(two, a, b); s.appendChild(two); equalize(two);
    const open = card(CW, { fill: K.paper, pad: 40, gap: 18 });
    open.appendChild(T('STILL OPEN · NEXT TO DESIGN', 14, 'Bold', K.violet, { ls: 14 }));
    const og = AL('HORIZONTAL', { w: CW - 80, gap: 24, wrap: true, wrapGap: 14 });
    const ow = colW(2, 24, CW - 80);
    ['01  Emergency flow: what SAM does when a reading is critical (call, notify caregiver).', '02  Child-mode SAM with a simplified voice and parental controls.', '03  Offline mode — cached insights when the phone or hub has no connection.', '04  Data export & delete-my-data flow for full user control.']
      .forEach((t) => og.appendChild(T(t, 17, 'Medium', K.text, { w: ow })));
    open.appendChild(og);
    s.appendChild(open);
  }

  // ---------------------------------------------------------------- 20 THANK YOU + CREDITS
  {
    const s = section('20 · Thank you', grad([K.night, '#2A1690']), { pt: 180, pb: 120, gap: 28, clip: true });
    s.counterAxisAlignItems = 'CENTER';
    s.appendChild(ring(160, 1, K.aqua, 'SAM', null, true));
    s.appendChild(T('Thank you for scrolling', 72, 'Bold', K.white, { align: 'CENTER', w: CW }));
    s.appendChild(T('Let’s build calm, human AI experiences together.', 26, 'Regular', K.dimText, { align: 'CENTER', w: CW }));
    const credits = AL('HORIZONTAL', { w: CW, gap: 0, pad: [32, 0] });
    credits.strokes = solid(K.white, 0.15); credits.strokeTopWeight = 1; credits.strokeBottomWeight = 1; credits.strokeLeftWeight = 0; credits.strokeRightWeight = 0;
    [['Design', 'Your name · Lead UX/UI'], ['Project', 'SAMpatee · AI wellness'], ['Tools', 'Figma · FigJam · Maze'], ['Year', '2027']]
      .forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 4, gap: 6 }); add(c, T(k, 13, 'Medium', K.dimText, { upper: true, ls: 10 }), T(v, 18, 'Semi Bold', K.white)); credits.appendChild(c); });
    s.appendChild(credits);
    const mark = T('SAMpatee', 300, 'Extra Bold', K.white, { lh: 100, ls: -5 });
    mark.fills = []; mark.strokes = solid(K.white, 0.18); mark.strokeWeight = 2;
    s.appendChild(mark);
  }

  return main;
}

// edit notes placed next to the case study (delete before publishing)
async function notes(main) {
  const n = AL('VERTICAL', { w: 520, pad: 32, gap: 12, radius: 16, fill: '#FFF7CC', name: '_casestudy2027 edit notes (delete before publishing)' });
  n.appendChild(T('Before you publish — please verify', 22, 'Bold', '#3B2F00', { w: 456 }));
  n.appendChild(T('Research numbers, interview quotes, persona names, team size, timeline and the impact metrics are realistic placeholders written from your screens. Replace them with your real study data.', 16, 'Regular', '#3B2F00', { w: 456 }));
  if (missing.length) n.appendChild(T('Screens not found automatically (placeholders inserted — paste your frame in):\n• ' + missing.join('\n• '), 16, 'Medium', '#7A1F00', { w: 456 }));
  else n.appendChild(T('All screens were found and cloned automatically.', 16, 'Medium', '#14532D', { w: 456 }));
  figma.currentPage.appendChild(n);
  n.x = main.x - 600; n.y = main.y;

  const ref = AL('VERTICAL', { w: 520, pad: 32, gap: 14, radius: 16, fill: K.white, stroke: K.line, name: '_casestudy2027 reference analysis' });
  ref.appendChild(T('Reference analysis — what top Behance case studies do', 22, 'Bold', K.text, { w: 456 }));
  ref.appendChild(T('Main reference: FlowDesk — B2B SaaS Task Management UI/UX Case Study (Behance, Nov 2026). Also scanned: health & wearable studies (Mindful, Docuverse, Health Hub), multi-role SaaS (Fruitful, RBAC case studies) and AI smart-home apps.', 15, 'Regular', K.muted, { w: 456 }));
  [
    ['Problem | Solution split up front', '00b TL;DR'],
    ['Results numbers before the story (TL;DR)', '00b TL;DR'],
    ['Giant chapter titles on a halftone backdrop', 'Chapters 01–05'],
    ['Stats with category tags + “where numbers come from” note', '04 Research'],
    ['One bold persona statement with a highlighted phrase', '06 Personas'],
    ['Role-based views (manager vs member → owner, child, caregiver)', '10 Multi-user model'],
    ['Ecosystem / connection diagram for connected products', '11 Device ecosystem'],
    ['Tree-style user flows with entry & decision points', '12 User flows'],
    ['Feature stories: eyebrow + claim headline + screen + annotated callouts', '14 Key design decisions'],
    ['Large typography specimen board', '15 Design system'],
    ['Lifestyle mockup with a 3-beat tagline', '16b Tagline'],
    ['Honest “still open · next to design” list', '19 Learnings'],
    ['Credits strip over a giant outlined wordmark', '20 Thank you'],
  ].forEach(([p, w]) => {
    const r = AL('HORIZONTAL', { w: 456, gap: 12, align: 'MIN' });
    add(r, T('✓', 15, 'Bold', K.green), T(p, 15, 'Medium', K.text, { w: 260 }), T('→ ' + w, 14, 'Semi Bold', K.violet, { w: 150 }));
    ref.appendChild(r);
  });
  figma.currentPage.appendChild(ref);
  ref.x = main.x - 600; ref.y = n.y + n.height + 40;
}

await build()
  .then(async (m) => {
    await notes(m);
    figma.currentPage.selection = [m];
    figma.viewport.scrollAndZoomIntoView([m]);
    print('casestudy2027 created' + (missing.length ? ' — ' + missing.length + ' screen(s) need a manual paste (see yellow note)' : ''));
  })
  .catch((e) => { print('casestudy2027 failed: ' + (e && e.message ? e.message : e)); });
