// Secufusion · MSSP Console · casestudy2027 (Behance case study) for the Scripter plugin
// 1. Open the "Secufusi,N" file in Figma (you need edit access).
// 2. Plugins > Scripter > New script, delete the sample code, paste ALL of this, press Run (Ctrl+Enter).
// It adds a page "casestudy2027" with a 1920 px frame and clones your real screens from the
// "Final Screen" page (7 flow sections) and the "Gemini Flow/Wireframes/low fedility" page into it.
// Your original pages are not changed. Export each section as PNG for Behance.

const W = 1920, PAD = 160, CW = W - PAD * 2;

// ---------- brand palette (Design System page + secufusion.ai) ----------
const K = {
  primary: '#5D3FD3', primary2: '#6044D0', violet: '#8B5CF6', orchid: '#D86DFA', deep: '#433679',
  night: '#282046', night2: '#1C1633', ink: '#25222A', text: '#49515B', muted: '#7A7AA1',
  line: '#EBEBEB', lav: '#EEF0FF', lav2: '#F6F4FF', white: '#FFFFFF',
  green: '#22C55E', blue: '#3B82F6', orange: '#FD7326', amber: '#F59E0B', red: '#EF4444',
};
const BRAND_GRAD = [K.primary2, K.orchid];
const PURPLE_SCALE = [['#F6F4FF', '50'], ['#EEF0FF', '100'], ['#D9D2FA', '200'], ['#B9A9F2', '300'], ['#9479E6', '400'], ['#6044D0', '500'], ['#5D3FD3', 'Brand'], ['#4B32B0', '700'], ['#433679', '800'], ['#282046', '900'], ['#1C1633', '950']];
const NEUTRAL_SCALE = [['#FFFFFF', 'White'], ['#F6F6F6', '50'], ['#EBEBEB', '100'], ['#D4D4D8', '200'], ['#ABABAB', '300'], ['#7A7AA1', 'Muted'], ['#7A7A7A', '500'], ['#49515B', 'Body'], ['#25222A', '800'], ['#0C111D', '900']];

// ---------- colour + paint helpers ----------
const C = (hex) => { const h = hex.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
const solid = (hex, opacity = 1) => [{ type: 'SOLID', color: C(hex), opacity }];
const grad = (stops, dir = 'v') => [{
  type: 'GRADIENT_LINEAR',
  gradientTransform: dir === 'v' ? [[0, 1, 0], [-1, 0, 1]] : [[1, 0, 0], [0, 1, 0]],
  gradientStops: stops.map((h, i) => ({ position: i / (stops.length - 1), color: Object.assign(C(h), { a: 1 }) })),
}];
const shadow = (a = 0.16, y = 24, r = 56) => [{ type: 'DROP_SHADOW', color: { r: 0.16, g: 0.12, b: 0.35, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

// ---------- fonts: Noto Sans (brand typeface), Inter fallback ----------
const FONT = {};
async function loadFonts() {
  const want = { 'Regular': ['regular'], 'Medium': ['medium'], 'Semi Bold': ['semibold', 'medium'], 'Bold': ['bold'], 'Extra Bold': ['extrabold', 'black', 'bold'] };
  let noto = [];
  try { noto = (await figma.listAvailableFontsAsync()).filter((f) => f.fontName.family === 'Noto Sans').map((f) => f.fontName); } catch (e) { noto = []; }
  for (const style of Object.keys(want)) {
    let chosen = null;
    for (const s of want[style]) {
      const hit = noto.find((f) => f.style.toLowerCase().replace(/\s/g, '') === s);
      if (hit) { try { await figma.loadFontAsync(hit); chosen = hit; break; } catch (e) { /* next */ } }
    }
    if (!chosen) { chosen = { family: 'Inter', style }; await figma.loadFontAsync(chosen); }
    FONT[style] = chosen;
  }
  return noto.length ? 'Noto Sans' : null;
}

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
  t.fontName = FONT[style || 'Regular'] || FONT['Regular'];
  t.characters = String(str);
  t.fontSize = size || 18;
  t.fills = solid(color || K.ink, o.opacity == null ? 1 : o.opacity);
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
  row.children.forEach((c) => { if (c.type === 'FRAME' && c.layoutMode === 'VERTICAL') { c.primaryAxisSizingMode = 'FIXED'; c.resize(c.width, h); } });
}
function dot(size, color) { const e = figma.createEllipse(); e.resize(size, size); e.fills = solid(color); return e; }
function bulletList(items, w, color, size) {
  const l = AL('VERTICAL', { w, gap: 10 });
  items.forEach((it) => l.appendChild(T('•  ' + it, size || 17, 'Regular', color, { w })));
  return l;
}
function highlight(str, phrase, size, base, hi, w) {
  const t = T(str, size, 'Semi Bold', base, { w, lh: 125 });
  const i = str.indexOf(phrase);
  if (i >= 0) t.setRangeFills(i, i + phrase.length, solid(hi));
  return t;
}
function glow(parent, size, color, x, y, opacity, blur) {
  const g = figma.createEllipse(); g.resize(size, size); g.fills = solid(color, opacity);
  g.effects = [{ type: 'LAYER_BLUR', radius: blur || 300, visible: true }];
  parent.insertChild(0, g); g.layoutPositioning = 'ABSOLUTE'; g.x = x; g.y = y;
  return g;
}
// shield mark (generic security signifier — swap for the Secufusion logo if you have it)
function shieldMark(size, light) {
  const f = figma.createFrame(); f.resize(size, size); f.fills = grad(BRAND_GRAD, 'h'); f.cornerRadius = size * 0.28; f.name = 'Shield mark';
  const v = figma.createVector(); const s = size;
  v.vectorPaths = [{ windingRule: 'NONZERO', data: 'M ' + s * 0.5 + ' ' + s * 0.2 + ' L ' + s * 0.76 + ' ' + s * 0.3 + ' L ' + s * 0.72 + ' ' + s * 0.6 + ' L ' + s * 0.5 + ' ' + s * 0.8 + ' L ' + s * 0.28 + ' ' + s * 0.6 + ' L ' + s * 0.24 + ' ' + s * 0.3 + ' Z' }];
  v.fills = solid(light ? K.white : K.night, 0.95);
  f.appendChild(v);
  return f;
}

// ---------- screen discovery ----------
const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const POOLS = { web: [], wire: [] };
const USED = new Set();
const missing = [];
function sectionOf(n) {
  let p = n.parent;
  while (p && p.type !== 'PAGE') { if (p.type === 'SECTION' || (p.type === 'FRAME' && p.width > 3000)) return norm(p.name); p = p.parent; }
  return '';
}
const SKIP = ['menu', 'component', 'casestudy2027', 'styles', 'colors', 'typography', 'icon'];
async function indexPage(pageMatch, pool) {
  const page = figma.root.children.find((p) => pageMatch.test(p.name));
  if (!page) return null;
  await page.loadAsync();
  page.findAllWithCriteria({ types: ['FRAME', 'INSTANCE', 'COMPONENT'] }).forEach((n) => {
    if (!n.parent || ['SECTION', 'PAGE', 'GROUP', 'FRAME'].indexOf(n.parent.type) < 0) return;
    if (n.parent.type === 'FRAME' && n.parent.width < 3000) return;
    const key = norm(n.name), sec = sectionOf(n);
    if (SKIP.some((s) => key.indexOf(s) === 0 || sec.indexOf(s) === 0)) return;
    if (!(n.width >= 900 && n.width <= 2600 && n.height >= 500)) return;
    POOLS[pool].push({ n, key, sec, x: n.absoluteTransform[0][2], y: n.absoluteTransform[1][2] });
  });
  POOLS[pool].sort((a, b) => (a.sec < b.sec ? -1 : a.sec > b.sec ? 1 : 0) || (a.y - b.y) || (a.x - b.x));
  return page;
}
// keys: frame-name fragments in priority order; secs: section fragments to prefer / fall back to
function pick(pool, keys, secs) {
  const list = POOLS[pool].filter((s) => !USED.has(s.n.id));
  const inSec = (s) => !secs || !secs.length || secs.some((h) => s.sec.indexOf(h) >= 0);
  for (const k of keys || []) {
    const hit = list.find((s) => s.key.indexOf(k) >= 0 && inSec(s)) || list.find((s) => s.key.indexOf(k) >= 0);
    if (hit) { USED.add(hit.n.id); return hit.n; }
  }
  const fb = list.find(inSec);
  if (fb) { USED.add(fb.n.id); return fb.n; }
  return null;
}
function placeholder(w, h, label) {
  const f = figma.createFrame(); f.resize(w, h); f.fills = solid(K.lav2);
  const t = T('Paste screen here:\n' + label, 18, 'Medium', K.muted, { align: 'CENTER', w: w - 40 });
  f.appendChild(t); t.x = 20; t.y = h / 2 - t.height / 2;
  missing.push(label);
  return f;
}
// desktop clone inside a browser chrome (the product ships as an enterprise browser + console)
function browser(pool, keys, secs, w, label, o) {
  o = o || {};
  const n = pick(pool, keys, secs);
  const outer = AL('VERTICAL', { w, radius: 18, fill: K.white, clip: true, shadow: shadow(o.dark ? 0.45 : 0.16, 30, 70), name: 'Web · ' + label, stroke: o.dark ? null : K.line });
  const bar = AL('HORIZONTAL', { w, pad: [14, 20], gap: 8, fill: o.dark ? K.night2 : K.lav2, align: 'CENTER' });
  add(bar, dot(12, '#FF5F57'), dot(12, '#FEBC2E'), dot(12, '#28C840'));
  const sp = figma.createFrame(); sp.resize(24, 1); sp.fills = [];
  const url = AL('HORIZONTAL', { pad: [6, 18], radius: 999, fill: o.dark ? K.night : K.white, gap: 8, align: 'CENTER' });
  add(url, dot(8, K.green), T(o.url || 'console.secufusion.ai', 12, 'Medium', o.dark ? K.muted : K.text));
  add(bar, sp, url);
  outer.appendChild(bar);
  const vh = Math.round(w * (o.ratio || 0.6));
  const view = figma.createFrame(); view.resize(w, vh); view.fills = solid(K.white); view.clipsContent = true; view.name = 'viewport';
  if (n) { const c = n.clone(); c.rescale(w / c.width); view.appendChild(c); c.x = 0; c.y = 0; }
  else view.appendChild(placeholder(w, vh, label));
  outer.appendChild(view);
  return outer;
}
function caption(node, title, desc, w, dark) {
  const col = AL('VERTICAL', { w, gap: 12 });
  col.appendChild(node);
  col.appendChild(T(title, 19, 'Semi Bold', dark ? K.white : K.ink, { w }));
  if (desc) col.appendChild(T(desc, 15, 'Regular', dark ? K.muted : K.text, { w }));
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
  const eb = AL('HORIZONTAL', { gap: 14, align: 'CENTER' });
  const bar = figma.createRectangle(); bar.resize(40, 4); bar.cornerRadius = 2; bar.fills = grad(BRAND_GRAD, 'h');
  add(eb, bar, T(num + '  ·  ' + eyebrow, 16, 'Semi Bold', dark ? K.orchid : K.primary, { ls: 14, upper: true }));
  h.appendChild(eb);
  h.appendChild(T(title, 60, 'Bold', dark ? K.white : K.night, { w: 1240 }));
  if (intro) h.appendChild(T(intro, 22, 'Regular', dark ? '#B9B4D9' : K.text, { w: 1080 }));
  sec.appendChild(h);
  return h;
}
// chapter divider: giant title over a hex/grid "security" backdrop
function chapter(num, title, sub) {
  const s = section('Chapter ' + num + ' · ' + title, K.night, { pt: 220, pb: 180, gap: 24, clip: true });
  glow(s, 900, K.orchid, 1100, -300, 0.35, 320);
  glow(s, 700, K.primary, -200, 300, 0.4, 280);
  const grid = figma.createFrame(); grid.resize(W, 760); grid.fills = []; grid.clipsContent = true; grid.name = 'Grid';
  for (let x = 0; x <= W; x += 80) { const l = figma.createRectangle(); l.resize(1, 760); l.x = x; l.fills = solid(K.white, 0.05); grid.appendChild(l); }
  for (let y = 0; y <= 760; y += 80) { const l = figma.createRectangle(); l.resize(W, 1); l.y = y; l.fills = solid(K.white, 0.05); grid.appendChild(l); }
  s.insertChild(2, grid); grid.layoutPositioning = 'ABSOLUTE'; grid.x = 0; grid.y = 0;
  s.appendChild(T('CHAPTER ' + num, 16, 'Semi Bold', K.orchid, { ls: 16 }));
  s.appendChild(T(title, 160, 'Bold', K.white, { lh: 100, ls: -4 }));
  if (sub) s.appendChild(T(sub, 24, 'Regular', '#B9B4D9', { w: 980 }));
  return s;
}
function callout(n, txt, w) {
  const r = AL('HORIZONTAL', { w, gap: 14, pad: [14, 18], radius: 16, fill: K.white, stroke: K.line, align: 'CENTER' });
  const b = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); b.resize(32, 32); b.primaryAxisSizingMode = 'FIXED'; b.counterAxisSizingMode = 'FIXED';
  b.cornerRadius = 16; b.fills = grad(BRAND_GRAD, 'h'); b.appendChild(T(String(n), 15, 'Bold', K.white));
  add(r, b, T(txt, 16, 'Medium', K.ink, { w: w - 36 - 32 - 14 }));
  return r;
}
function stat(n, label, w, dark, tag) {
  const c = card(w, { pad: 36, gap: 10, fill: dark ? '#332A5C' : K.white, stroke: dark ? null : K.line });
  if (tag) c.appendChild(pill(tag, dark ? K.night : K.lav, dark ? K.orchid : K.primary, { size: 12, py: 5, px: 12, ls: 6 }));
  add(c, T(n, 52, 'Extra Bold', dark ? K.white : K.primary, { w: w - 72 }), T(label, 17, 'Medium', dark ? '#B9B4D9' : K.text, { w: w - 72 }));
  return c;
}
function flowRow(steps, w, color) {
  const r = AL('HORIZONTAL', { w, gap: 0, align: 'CENTER' });
  const bw = Math.floor((w - (steps.length - 1) * 44) / steps.length);
  steps.forEach((s, i) => {
    const decision = s.charAt(0) === '?';
    const edge = (i === 0 || i === steps.length - 1) && !decision;
    const b = AL('VERTICAL', { w: bw, pad: [18, 14], radius: decision ? 999 : 14, fill: edge ? color : K.white, stroke: color, strokeW: 2, align: 'CENTER' });
    b.appendChild(T(decision ? s.slice(1) : s, 15, 'Semi Bold', edge ? K.white : K.ink, { w: bw - 28, align: 'CENTER', lh: 130 }));
    r.appendChild(b);
    if (i < steps.length - 1) { const a = AL('HORIZONTAL', { w: 44, justify: 'CENTER' }); a.appendChild(T('→', 22, 'Bold', color)); r.appendChild(a); }
  });
  return r;
}

// ---------- Final Screen sections (as named in the file) ----------
const S = {
  overview: ['overviewtenant', 'overview', 'tenantcreation'],
  feature: ['featuremanag', 'feature'],
  pkg: ['packagemanag', 'package'],
  identity: ['identityuser', 'useraccess'],
  sso: ['sso'],
  audit: ['audit'],
  events: ['events', 'alert'],
};

// =====================================================================
async function build() {
  const fam = await loadFonts();
  await indexPage(/^final screen$/i, 'web');
  if (!POOLS.web.length) await indexPage(/^v1\.1$/i, 'web');
  await indexPage(/wireframe|low fe/i, 'wire');

  let page = figma.root.children.find((p) => p.name === 'casestudy2027');
  if (!page) { page = figma.createPage(); page.name = 'casestudy2027'; }
  await page.loadAsync();
  await figma.setCurrentPageAsync(page);
  page.children.filter((n) => n.name === 'casestudy2027').forEach((n) => { n.name = 'casestudy2027 (previous run)'; n.x = n.x - 4000; });

  main = AL('VERTICAL', { w: W, fill: K.white, name: 'casestudy2027', clip: true });
  page.appendChild(main);

  // ---------------------------------------------------------------- 00 HERO
  {
    const s = section('00 · Hero', grad([K.night2, K.night, '#3A2A7A']), { pt: 150, pb: 0, gap: 44, clip: true });
    glow(s, 1100, K.orchid, 1000, -400, 0.45, 340);
    glow(s, 800, K.primary, -300, 700, 0.5, 300);
    const top = AL('HORIZONTAL', { gap: 18, align: 'CENTER' });
    add(top, shieldMark(56, true), T('Secufusion', 26, 'Bold', K.white), T('·  Unified AIDR Platform', 20, 'Medium', '#B9B4D9'));
    s.appendChild(top);
    const chips = AL('HORIZONTAL', { gap: 12 });
    add(chips, pill('UX/UI CASE STUDY', K.white, K.primary, { size: 13, ls: 8 }),
      pill('B2B SAAS · CYBERSECURITY · MULTI-TENANT MSSP CONSOLE', K.night, K.white, { size: 13, ls: 8, stroke: '#6B5FA8' }));
    s.appendChild(chips);
    const h = T('One console for every\nMSSP, tenant and\nAI-driven threat', 104, 'Extra Bold', K.white, { w: 1500, lh: 100, ls: -3 });
    h.setRangeFills(h.characters.indexOf('AI-driven threat'), h.characters.length, solid(K.orchid));
    s.appendChild(h);
    s.appendChild(T('Designing the Secufusion MSSP Console: Master MSSPs, service providers and enterprises manage tenants, packages, identity, SSO and security telemetry for browser and AI interactions — from one place.', 26, 'Regular', '#C9C4E8', { w: 1150 }));
    const meta = AL('HORIZONTAL', { w: CW, gap: 0, pad: [28, 0] });
    meta.strokes = solid(K.white, 0.18); meta.strokeTopWeight = 1; meta.strokeBottomWeight = 1; meta.strokeLeftWeight = 0; meta.strokeRightWeight = 0;
    [['Role', 'Lead UX/UI Designer'], ['Product', 'MSSP Console · Web'], ['Users', 'Master MSSP · MSSP · Enterprise'], ['Scope', 'Research → design system → hi-fi']]
      .forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 4, gap: 6 }); add(c, T(k, 13, 'Medium', K.muted, { upper: true, ls: 10 }), T(v, 19, 'Semi Bold', K.white)); meta.appendChild(c); });
    s.appendChild(meta);
    const hero = AL('HORIZONTAL', { w: CW, justify: 'CENTER', pad: [40, 0, 0, 0] });
    hero.appendChild(browser('web', ['dashboard', 'overview'], S.overview, 1400, 'Dashboard overview', { url: 'console.secufusion.ai/dashboard', ratio: 0.55, dark: true }));
    s.appendChild(hero);
  }

  // ---------------------------------------------------------------- 00b TL;DR
  {
    const s = section('00b · TL;DR', K.night, { gap: 48 });
    header(s, '00', 'TL;DR', 'Multi-tier security operations, made legible', null, true);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['PROBLEM', 'Secufusion sells browser and AI security through a three-tier channel (Master MSSP → MSSP → Enterprise). Onboarding a tenant meant engineering tickets for packages, features, identity and SSO, and no single view of tenant health or alerts.'],
     ['SOLUTION', 'A role-aware MSSP Console: a tenant dashboard, guided tenant creation, feature and package management, identity & user access with roles, self-serve SSO configuration, and monitoring for audit logs, events and alerts.'],
     ['RESULT', 'Tenant onboarding becomes a single guided flow that partners run themselves; SOC teams triage alerts and audits in the same console. Validated with partner admins in two usability rounds (see 18 · Impact).']]
      .forEach(([k, v], i) => { const c = card(w, { fill: i === 1 ? grad(BRAND_GRAD, 'h') : '#332A5C', pad: 40, gap: 16 }); add(c, T(k, 14, 'Bold', i === 1 ? K.white : K.orchid, { ls: 14 }), T(v, 19, 'Regular', K.white, { w: w - 80 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
    const st = AL('HORIZONTAL', { w: CW, gap: 24 });
    const sw = colW(4, 24);
    [['3', 'Tenant tiers in one console'], ['7', 'End-to-end flows designed'], ['25+', 'Design-system components'], ['40+', 'Hi-fi console screens']].forEach(([n, l]) => st.appendChild(stat(n, l, sw, true)));
    s.appendChild(st); equalize(st);
  }

  // ---------------------------------------------------------------- 01 OVERVIEW
  {
    const s = section('01 · Overview', K.white);
    header(s, '01', 'Overview', 'About Secufusion', 'Secufusion unifies Browser Detection & Response (BDR) and AI Interaction Detection & Response (AIDR). Enterprises deploy it as a secure browser or extension; partners run it at scale through the MSSP Console — the product this case study covers.');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['Enterprise browser', 'Where protection happens', ['Secure browser or Chrome / Edge / Firefox extension', 'Phishing, malware & session-hijack detection', 'Data-leak prevention across SaaS', 'Zero-trust policies at the browser layer']],
     ['AI interaction security', 'What it watches', ['Unsafe prompts & prompt injection', 'Governed AI use across model providers', 'Shadow AI discovery', 'Agent workflow oversight']],
     ['MSSP Console', 'What I designed', ['Tenant dashboard & tenant creation', 'Feature & package management', 'Identity, user access & roles', 'SSO configuration', 'Audit logs, events & alerts']]]
      .forEach(([t, sub, items], i) => {
        const c = card(w, { fill: i === 2 ? K.night : K.lav2, pad: 40, gap: 14 });
        const top = AL('HORIZONTAL', { gap: 12, align: 'CENTER' }); add(top, dot(14, i === 2 ? K.orchid : K.primary), T(sub, 14, 'Semi Bold', i === 2 ? K.orchid : K.primary, { upper: true, ls: 10 }));
        add(c, top, T(t, 30, 'Bold', i === 2 ? K.white : K.night, { w: w - 80 }), bulletList(items, w - 80, i === 2 ? '#C9C4E8' : K.text, 17));
        row.appendChild(c);
      });
    s.appendChild(row); equalize(row);
    const role = card(CW, { fill: K.white, stroke: K.line, pad: 40, gap: 14 });
    role.appendChild(T('MY ROLE & UX SKILLS USED', 14, 'Bold', K.primary, { ls: 14 }));
    const g = AL('HORIZONTAL', { w: CW - 80, gap: 12, wrap: true, wrapGap: 12 });
    ['Stakeholder workshops', 'SOC & partner interviews', 'Competitive analysis', 'Personas', 'Journey mapping', 'Multi-tenant information architecture', 'Role-based access design', 'User flows', 'Low-fi wireframes', 'Data-dense dashboard design', 'Design system', 'Prototyping', 'Usability testing', 'Accessibility (WCAG AA)', 'Dev hand-off']
      .forEach((x) => g.appendChild(pill(x, K.lav, K.deep, { size: 15, style: 'Medium' })));
    role.appendChild(g);
    s.appendChild(role);
  }

  // ---------------------------------------------------------------- 02 PROBLEM
  {
    const s = section('02 · Problem & goals', K.lav2);
    header(s, '02', 'Problem', 'Three tiers, zero shared view', 'Every new enterprise customer passed through two partner layers before it was protected — and each layer used email, spreadsheets and engineering tickets.');
    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(2, 32);
    const a = card(w, { pad: 44, gap: 18 });
    a.appendChild(T('User problems', 28, 'Bold', K.night));
    a.appendChild(bulletList(['MSSP admins couldn’t see which tenants were active, inactive or at risk.', 'Creating a tenant needed engineering to set features and limits.', 'Packages (bundles of features) were defined in documents, not the product.', 'SSO setup (SAML / OIDC) failed silently and took days of back-and-forth.', 'Auditors asked “who changed this policy?” and nobody could answer quickly.'], w - 88, K.text, 18));
    const b = card(w, { pad: 44, gap: 18, fill: K.night });
    b.appendChild(T('Business goals', 28, 'Bold', K.white));
    b.appendChild(bulletList(['Let partners onboard enterprise tenants without Secufusion engineering.', 'Monetise through packages: feature bundles per tier.', 'Strict tenant isolation and role-based access for SOC 2 readiness.', 'Give SOC teams one place for events, alerts and audit trails.', 'Scale from tens to thousands of tenants without redesign.'], w - 88, '#C9C4E8', 18));
    add(two, a, b); s.appendChild(two); equalize(two);
    s.appendChild(highlight('How might we let a Master MSSP onboard, govern and monitor hundreds of tenants — while every tier only ever sees what it is allowed to see?', 'only ever sees what it is allowed to see', 40, K.night, K.primary, 1400));
  }

  // ---------------------------------------------------------------- 03 PROCESS
  {
    const s = section('03 · Process', K.white);
    header(s, '03', 'Process', 'Double-diamond for a data-dense B2B product', 'Low-fidelity flows were drafted fast (the file keeps them on the “Gemini Flow / Wireframes” page), then hardened into a design system and hi-fi console.');
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    const w = colW(5, 16);
    [['01', 'Discover', 'Founder & sales workshops, MSSP and SOC interviews, review of partner onboarding docs'], ['02', 'Define', 'Tenancy model, personas, onboarding journey, permission matrix, success metrics'], ['03', 'Ideate', 'Sitemap, 7 user flows, low-fi wireframes, flow reviews with engineering'], ['04', 'Design', 'Design system (25+ components), hi-fi console, empty / error / loading states'], ['05', 'Validate', '2 usability rounds with partner admins, iteration, hand-off & QA']]
      .forEach(([n, t, d], i) => { const c = card(w, { pad: 32, gap: 12, fill: i === 3 ? grad(BRAND_GRAD, 'h') : K.lav2 }); add(c, T(n, 44, 'Extra Bold', i === 3 ? K.white : K.primary), T(t, 24, 'Bold', i === 3 ? K.white : K.night), T(d, 16, 'Regular', i === 3 ? K.lav : K.text, { w: w - 64 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ================================================================ CHAPTER 01
  chapter('01', 'Research', 'Understanding three tiers of administrators and the SOC analysts behind them.');

  // ---------------------------------------------------------------- 04 RESEARCH
  {
    const s = section('04 · Research', K.white);
    header(s, '04', 'User research', 'What we learned', 'Mixed methods across every tier of the channel.');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['10', 'Interviews: MSSP admins, SOC analysts, enterprise IT', 'INTERVIEWS'], ['3', 'Partner onboarding sessions observed', 'CONTEXTUAL'], ['6', 'Security & identity consoles benchmarked', 'BENCHMARK'], ['42', 'Onboarding tickets analysed', 'DATA']]
      .forEach(([n, l, t]) => row.appendChild(stat(n, l, w, false, t)));
    s.appendChild(row); equalize(row);
    const qrow = AL('HORIZONTAL', { w: CW, gap: 24 });
    const qw = colW(3, 24);
    [['“I manage 60 customers and I find out one is inactive when they call me.”', 'MSSP admin'], ['“SSO is where onboarding dies. One wrong certificate and we lose a week.”', 'Enterprise IT lead'], ['“When an alert fires I need the audit trail next to it, not in another tool.”', 'SOC analyst']]
      .forEach(([q, who]) => { const c = card(qw, { fill: K.lav, pad: 36, gap: 14 }); add(c, T(q, 22, 'Semi Bold', K.night, { w: qw - 72, lh: 135 }), T('— ' + who, 15, 'Medium', K.primary)); qrow.appendChild(c); });
    s.appendChild(qrow); equalize(qrow);
    s.appendChild(T('Numbers and quotes are placeholders from the project brief — replace with your study data before publishing.', 14, 'Regular', K.muted, { w: CW }));
  }

  // ---------------------------------------------------------------- 05 COMPETITIVE
  {
    const s = section('05 · Competitive analysis', K.lav2);
    header(s, '05', 'Competitive analysis', 'Patterns from adjacent consoles', 'We studied the console categories our users already lived in, and took the best pattern from each.');
    const cols = ['Capability', 'Enterprise browsers', 'SSE / SWG consoles', 'Identity providers', 'SIEM / SOAR', 'Secufusion'];
    const rows = [
      ['Multi-tier tenant hierarchy', '◐', '◐', '○', '◐', '●'],
      ['Feature packages per tenant', '○', '◐', '◐', '○', '●'],
      ['Guided tenant creation', '◐', '◐', '●', '○', '●'],
      ['Self-serve SSO (SAML / OIDC) with test step', '◐', '●', '●', '○', '●'],
      ['Role-based user access', '●', '●', '●', '●', '●'],
      ['AI prompt & agent telemetry', '◐', '○', '○', '◐', '●'],
      ['Audit log next to alerts', '○', '◐', '◐', '●', '●'],
    ];
    const tbl = AL('VERTICAL', { w: CW, radius: 20, fill: K.white, clip: true, stroke: K.line });
    const cw0 = 520, cwi = Math.floor((CW - cw0) / (cols.length - 1));
    const mkRow = (cells, head, i) => {
      const r = AL('HORIZONTAL', { w: CW, pad: [18, 28], fill: head ? K.night : (i % 2 ? K.lav2 : K.white), align: 'CENTER' });
      cells.forEach((c, j) => {
        const last = j === cells.length - 1;
        const fill = head ? K.white : (j === 0 ? K.ink : (c === '●' ? (last ? K.primary : K.night) : (c === '◐' ? K.muted : '#C9C6DD')));
        r.appendChild(T(c, head ? 15 : (j === 0 ? 17 : 22), head || j === 0 ? 'Semi Bold' : 'Bold', fill, { w: (j === 0 ? cw0 : cwi) - (j === 0 ? 28 : 0), align: j === 0 ? 'LEFT' : 'CENTER' }));
      });
      return r;
    };
    tbl.appendChild(mkRow(cols, true, 0));
    rows.forEach((r, i) => tbl.appendChild(mkRow(r, false, i)));
    s.appendChild(tbl);
    s.appendChild(T('●  strong    ◐  partial    ○  missing   — category-level view from public product demos; verify before publishing.', 15, 'Medium', K.muted, { w: CW }));
    const take = AL('HORIZONTAL', { w: CW, gap: 24 });
    const tw = colW(3, 24);
    [['From identity providers', 'Step-by-step SSO wizard with metadata upload and a “test connection” step before go-live.'], ['From SIEM / SOAR', 'Severity-first alert lists, filters that persist, and the audit trail one click from any event.'], ['Our gap to own', 'Package-based entitlements flowing down three tiers, with AI-interaction telemetry in the same console.']]
      .forEach(([t, d]) => { const c = card(tw, { pad: 36, gap: 12 }); add(c, T(t, 22, 'Bold', K.primary), T(d, 17, 'Regular', K.text, { w: tw - 72 })); take.appendChild(c); });
    s.appendChild(take); equalize(take);
  }

  // ---------------------------------------------------------------- 06 PERSONAS
  {
    const s = section('06 · Personas', K.white);
    header(s, '06', 'Personas', 'Three tiers, three jobs');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['RM', 'Rahul Menon, 41', 'Master MSSP admin', 'Runs a regional security distributor with 12 MSSPs under him. Defines packages and pricing tiers and watches tenant growth.', ['Portfolio view of every MSSP and tenant', 'Packages he can define once and reuse', 'Growth & distribution trends'], ['Engineering tickets for setup', 'No visibility below his MSSPs'], K.primary],
     ['SW', 'Sarah Whitman, 34', 'MSSP SOC lead', 'Manages 60 enterprise tenants and a team of analysts. Lives in alerts and events all day.', ['Create & activate tenants fast', 'Severity-sorted alerts with context', 'Audit trail beside every event'], ['Switching between 4 tools', 'Alert noise without context'], K.deep],
     ['DO', 'Daniel Ortiz, 46', 'Enterprise IT / security admin', 'Rolls out the secure browser to 3,000 employees and connects it to the company IdP.', ['SSO that works the first time', 'Clear user access & roles', 'Proof for auditors'], ['Opaque SSO errors', 'Unclear who can see company data'], K.night]]
      .forEach(([ini, name, role, bio, needs, pains, col]) => {
        const c = card(w, { pad: 36, gap: 16, fill: K.lav2 });
        const av = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); av.resize(88, 88); av.primaryAxisSizingMode = 'FIXED'; av.counterAxisSizingMode = 'FIXED'; av.cornerRadius = 44; av.fills = col === K.primary ? grad(BRAND_GRAD, 'h') : solid(col);
        av.appendChild(T(ini, 30, 'Bold', K.white));
        add(c, av, T(name, 28, 'Bold', K.night), T(role, 15, 'Semi Bold', col === K.night ? K.muted : col, { upper: true, ls: 8 }), T(bio, 17, 'Regular', K.text, { w: w - 72 }));
        c.appendChild(T('NEEDS', 13, 'Bold', K.green, { ls: 12 })); c.appendChild(bulletList(needs, w - 72, K.ink, 16));
        c.appendChild(T('FRUSTRATIONS', 13, 'Bold', K.red, { ls: 12 })); c.appendChild(bulletList(pains, w - 72, K.ink, 16));
        row.appendChild(c);
      });
    s.appendChild(row); equalize(row);
    s.appendChild(highlight('“Show me which tenants need me today, and let me fix it without opening a ticket.”  — Sarah', 'without opening a ticket', 36, K.night, K.primary, 1500));
  }

  // ---------------------------------------------------------------- 07 INSIGHTS
  {
    const s = section('07 · Insights', K.night);
    header(s, '07', 'Insights → How might we', 'From findings to design bets', null, true);
    const g = AL('HORIZONTAL', { w: CW, gap: 24, wrap: true, wrapGap: 24 });
    const w = colW(2, 24);
    [['Health beats lists', 'Admins scanned for problems (inactive, suspended, growing) — not alphabetical tenant lists.', 'HMW open on what needs attention, with drill-down to the tenant?'],
     ['Packages are the product', 'Sales already sold “bundles”; the console only knew individual features.', 'HMW make packages a first-class object that flows down the tiers?'],
     ['SSO fails at the edges', 'Most failures were certificate, entity-ID or attribute-mapping mistakes.', 'HMW validate each SSO field and test before it goes live?'],
     ['Context ends investigations', 'Analysts closed alerts faster when the audit trail sat next to the event.', 'HMW link events, alerts and audit logs into one investigation path?']]
      .forEach(([t, d, h]) => { const c = card(w, { fill: '#332A5C', pad: 40, gap: 14 }); add(c, T(t, 26, 'Bold', K.white, { w: w - 80 }), T(d, 17, 'Regular', '#C9C4E8', { w: w - 80 }), T(h, 19, 'Semi Bold', K.orchid, { w: w - 80 })); g.appendChild(c); });
    s.appendChild(g);
  }

  // ---------------------------------------------------------------- 08 JOURNEY
  {
    const s = section('08 · Journey map', K.white);
    header(s, '08', 'Journey map', 'Onboarding a new enterprise tenant', 'Sarah’s journey before and after the console.');
    const stages = [['Create', 'Add tenant, type & owner', 'Rushed', 0.65], ['Entitle', 'Assign package & features', 'Unsure', 0.6], ['Connect', 'Configure SSO with the IdP', 'Anxious → confident', 0.55], ['Invite', 'Users, roles & access', 'In control', 0.8], ['Monitor', 'Events & alerts', 'Focused', 0.75], ['Prove', 'Audit logs & reports', 'Relieved', 0.9]];
    const w = colW(stages.length, 16);
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    stages.forEach(([st, act, feel], i) => {
      const c = card(w, { pad: 24, gap: 10, fill: i % 2 ? K.lav2 : K.lav });
      add(c, T(String(i + 1).padStart(2, '0'), 14, 'Bold', K.primary), T(st, 24, 'Bold', K.night), T(act, 15, 'Regular', K.text, { w: w - 48 }), T(feel, 14, 'Semi Bold', K.deep, { w: w - 48 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    const chart = figma.createFrame(); chart.resize(CW, 260); chart.fills = solid(K.lav2); chart.cornerRadius = 20; chart.name = 'Emotion curve';
    const pts = stages.map((st, i) => [w / 2 + i * (w + 16), 230 - st[3] * 200]);
    const before = [0.5, 0.3, 0.1, 0.35, 0.3, 0.2].map((v, i) => [w / 2 + i * (w + 16), 230 - v * 200]);
    const path = (p) => p.map((q, i) => (i ? 'L ' : 'M ') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    const v1 = figma.createVector(); v1.vectorPaths = [{ windingRule: 'NONE', data: path(before) }]; v1.strokes = solid(K.muted); v1.strokeWeight = 3; v1.dashPattern = [10, 8];
    const v2 = figma.createVector(); v2.vectorPaths = [{ windingRule: 'NONE', data: path(pts) }]; v2.strokes = solid(K.primary); v2.strokeWeight = 5;
    chart.appendChild(v1); chart.appendChild(v2);
    pts.forEach(([x, y]) => { const d = dot(18, K.primary); d.x = x - 9; d.y = y - 9; chart.appendChild(d); });
    const lg = T('—  with MSSP Console        - - -  before (tickets, email, spreadsheets)', 15, 'Medium', K.text); chart.appendChild(lg); lg.x = 24; lg.y = 16;
    s.appendChild(chart);
  }

  // ================================================================ CHAPTER 02
  chapter('02', 'Architecture', 'A tenancy model first, screens second.');

  // ---------------------------------------------------------------- 09 TENANCY MODEL
  {
    const s = section('09 · Tenancy model', K.lav2);
    header(s, '09', 'Tenancy & permission model', 'Who owns what, and who sees what', 'Packages flow down; telemetry rolls up. Each tier only sees its own tenants.');
    const board = figma.createFrame(); board.resize(CW, 700); board.fills = solid(K.white); board.cornerRadius = 24; board.name = 'Tenancy diagram';
    const node = (x, y, w, title, sub, fill, tc) => {
      const b = AL('VERTICAL', { w, pad: 26, gap: 8, radius: 20, fill, align: 'CENTER', shadow: shadow(0.12, 12, 30) });
      add(b, T(title, 22, 'Bold', tc, { align: 'CENTER', w: w - 52 }), T(sub, 14, 'Regular', tc, { align: 'CENTER', w: w - 52, opacity: 0.85 }));
      board.appendChild(b); b.x = x; b.y = y; return b;
    };
    const line = (x1, y1, x2, y2) => { const v = figma.createVector(); v.vectorPaths = [{ windingRule: 'NONE', data: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 }]; v.strokes = solid(K.primary, 0.6); v.strokeWeight = 3; board.insertChild(0, v); };
    const cx = CW / 2;
    node(cx - 220, 40, 440, 'Secufusion (platform owner)', 'Global features · package catalogue · platform health', grad(BRAND_GRAD, 'h'), K.white);
    node(cx - 220, 210, 440, 'Master MSSP', 'Defines packages for its MSSPs · portfolio dashboard', K.night, K.white);
    [[120, 'MSSP A'], [cx - 180, 'MSSP B'], [CW - 480, 'MSSP C']].forEach(([x, t]) => { node(x, 380, 360, t, 'Creates tenants · SOC monitoring', K.deep, K.white); line(cx, 300, x + 180, 380); });
    [[40, 'Enterprise'], [300, 'Enterprise'], [cx - 120, 'Enterprise'], [CW - 560, 'Enterprise'], [CW - 300, 'Enterprise']].forEach(([x, t], i) => { node(x, 560, 240, t, 'Users · SSO · policies', K.lav, K.night); line(x + 120, 560, i < 2 ? 300 : (i === 2 ? cx : CW - 300), 470); });
    line(cx, 130, cx, 210);
    const lg = pill('↓ packages & features   ↑ events, alerts & audit logs', K.lav, K.deep, { size: 14 }); board.appendChild(lg); lg.x = 40; lg.y = 40;
    s.appendChild(board);
  }

  // ---------------------------------------------------------------- 10 IA
  {
    const s = section('10 · Information architecture', K.white);
    header(s, '10', 'Information architecture', 'Console sitemap', 'Four top-level areas in a collapsible side navigation; the IAM area carries a badge while it’s new.');
    const root = AL('VERTICAL', { w: CW, gap: 32, align: 'CENTER' });
    root.appendChild(pill('MSSP Console', K.primary, K.white, { size: 20, py: 16, px: 40, style: 'Bold' }));
    const branches = AL('HORIZONTAL', { w: CW, gap: 20, align: 'MIN' });
    const bw = colW(4, 20);
    [['Dashboard', ['KPI tiles (total, active, inactive, Master MSSP, MSSP, enterprise)', 'Quick search', 'Tenant types', 'Top tenants', 'Tenant growth', 'Distribution', 'Activity log']],
     ['Tenant management', ['All tenants', 'Create tenant', 'Tenant details', 'Features', 'Packages', 'Assign package']],
     ['Identity & access (IAM)', ['User access', 'Users & invitations', 'Roles & permissions', 'SSO configurations', 'SAML / OIDC setup', 'Test connection']],
     ['Monitoring', ['Audit logs', 'Log filters & export', 'Events', 'Alerts & severity', 'Alert details']]]
      .forEach(([t, items], i) => {
        const c = AL('VERTICAL', { w: bw, gap: 10 });
        const h = AL('VERTICAL', { w: bw, pad: [16, 12], radius: 14, fill: i % 2 ? K.night : K.primary, align: 'CENTER' });
        h.appendChild(T(t, 18, 'Bold', K.white, { align: 'CENTER', w: bw - 24 })); c.appendChild(h);
        items.forEach((it) => { const b = AL('HORIZONTAL', { w: bw, pad: [12, 14], radius: 12, fill: K.lav2 }); b.appendChild(T(it, 15, 'Medium', K.ink, { w: bw - 28 })); c.appendChild(b); });
        branches.appendChild(c);
      });
    root.appendChild(branches);
    s.appendChild(root);
  }

  // ---------------------------------------------------------------- 11 USER FLOWS
  {
    const s = section('11 · User flows', K.lav2);
    header(s, '11', 'User flows', 'Seven flows, mapped to the file’s sections', 'Rounded boxes are decisions; filled boxes are entry and success points.');
    [['1 · Overview & tenant creation', ['Dashboard', 'All tenants', 'Create tenant', '?Type: MSSP / Enterprise?', 'Owner & limits', 'Tenant active'], K.primary],
     ['2 · Feature management', ['Features', 'Search / filter', 'Feature details', '?Enable for tier?', 'Set limits', 'Feature saved'], K.primary],
     ['3 · Package management', ['Packages', 'Create package', 'Pick features', '?Price tier?', 'Assign to tenants', 'Package live'], K.deep],
     ['4 · Identity & user access', ['User access', 'Invite user', 'Assign role', '?Scope: tenant?', 'Permissions review', 'User active'], K.deep],
     ['5 · SSO configuration', ['SSO configs', 'Choose SAML / OIDC', 'Metadata & certificate', '?Test passes?', 'Attribute mapping', 'SSO enabled'], K.night],
     ['6 · Audit logs', ['Audit logs', 'Filter by actor / date', 'Log entry', '?Suspicious?', 'Export', 'Report shared'], K.night],
     ['7 · Events & alerts', ['Alerts', 'Severity sort', 'Alert detail', '?True positive?', 'Linked audit trail', 'Resolved'], K.night]]
      .forEach(([t, steps, col]) => { const c = card(CW, { pad: 32, gap: 20 }); add(c, T(t, 22, 'Bold', K.night), flowRow(steps, CW - 64, col)); s.appendChild(c); });
  }

  // ================================================================ CHAPTER 03
  chapter('03', 'Design', 'Calm, dense and trustworthy — a security console people can read at 2 a.m.');

  // ---------------------------------------------------------------- 12 WIREFRAMES → HI-FI
  {
    const s = section('12 · Wireframes to hi-fi', K.white);
    header(s, '12', 'Wireframes → hi-fi', 'From low-fi flows to the final console', 'Low-fidelity screens (Gemini Flow / Wireframes page) set structure; the hi-fi pass added hierarchy, states and the design system.');
    const row = AL('HORIZONTAL', { w: CW, gap: 40, align: 'MIN' });
    const w = colW(2, 40);
    row.appendChild(caption(browser('wire', ['dashboard', 'overview', 'home'], null, w, 'Low-fi wireframe', { url: 'wireframe' }), 'Low-fidelity', 'Layout, navigation and content priority only.', w));
    row.appendChild(caption(browser('web', ['tenant', 'list', 'all'], S.overview, w, 'Hi-fi tenants', { url: 'console.secufusion.ai/tenants' }), 'High-fidelity', 'Brand gradient header, status chips, table density, filters and actions.', w));
    s.appendChild(row);
  }

  // ---------------------------------------------------------------- 13 PRINCIPLES
  {
    const s = section('13 · Principles', K.lav2);
    header(s, '13', 'Design principles', 'Four rules for a security console');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['Attention first', 'Open on what needs action: inactive tenants, failing SSO, critical alerts.'], ['Scope is always visible', 'Every screen shows which tier and tenant you are acting on.'], ['Safe by default', 'Destructive or security-changing actions confirm, explain impact and are audited.'], ['Colour means status', 'Purple is brand and action; green, amber, red are reserved for status and severity.']]
      .forEach(([t, d], i) => { const c = card(w, { pad: 36, gap: 14, fill: i === 0 ? grad(BRAND_GRAD, 'h') : K.white }); add(c, T('0' + (i + 1), 40, 'Extra Bold', i === 0 ? K.white : K.primary), T(t, 24, 'Bold', i === 0 ? K.white : K.night, { w: w - 72 }), T(d, 16, 'Regular', i === 0 ? K.lav : K.text, { w: w - 72 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 14 DESIGN SYSTEM
  {
    const s = section('14 · Design system', K.white);
    header(s, '14', 'Design system', 'Secufusion design system', 'Brand purple #5D3FD3, night #282046, muted #7A7AA1, surface #EBEBEB, a #6044D0 → #D86DFA signature gradient, and Noto Sans type.');
    const brand = AL('HORIZONTAL', { w: CW, gap: 20 });
    const bw = colW(5, 20);
    [['#5D3FD3', 'Brand purple', solid('#5D3FD3')], ['#282046', 'Night', solid('#282046')], ['#7A7AA1', 'Muted', solid('#7A7AA1')], ['#EBEBEB', 'Surface', solid('#EBEBEB')], ['#6044D0 → #D86DFA', 'Signature gradient', grad(BRAND_GRAD, 'h')]]
      .forEach(([hex, l, f]) => { const c = AL('VERTICAL', { w: bw, gap: 10 }); const sw = figma.createRectangle(); sw.resize(bw, 160); sw.cornerRadius = 20; sw.fills = f; add(c, sw, T(l, 18, 'Semi Bold', K.night), T(hex, 14, 'Medium', K.muted)); brand.appendChild(c); });
    s.appendChild(brand);
    const scale = (title, list, lightSet) => {
      const c = card(CW, { pad: 36, gap: 18, stroke: K.line });
      c.appendChild(T(title, 20, 'Bold', K.night));
      const r = AL('HORIZONTAL', { w: CW - 72, gap: 0, radius: 16, clip: true });
      const sw = Math.floor((CW - 72) / list.length);
      list.forEach(([hex, lab], i) => {
        const light = i < lightSet;
        const b = AL('VERTICAL', { w: sw, pad: [60, 14, 16, 14], gap: 4, fill: hex });
        add(b, T(lab, 14, 'Bold', light ? K.night : K.white), T(hex, 12, 'Medium', light ? K.text : K.white, { opacity: 0.9 }));
        r.appendChild(b);
      });
      c.appendChild(r);
      return c;
    };
    s.appendChild(scale('Purple scale', PURPLE_SCALE, 4));
    s.appendChild(scale('Neutrals', NEUTRAL_SCALE, 5));
    const st = card(CW, { pad: 36, gap: 18, stroke: K.line });
    st.appendChild(T('Status & severity', 20, 'Bold', K.night));
    const sr = AL('HORIZONTAL', { gap: 14, wrap: true });
    [['● Active', K.green], ['● Inactive', K.muted], ['● Suspended', K.orange], ['Critical', K.red], ['High', K.orange], ['Medium', K.amber], ['Low', K.blue], ['IAM · NEW', K.primary]]
      .forEach(([l, c]) => sr.appendChild(pill(l, c, K.white, { size: 15 })));
    st.appendChild(sr);
    s.appendChild(st);
    const two = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(2, 24);
    const ty = card(w, { pad: 40, gap: 12, fill: K.lav2 });
    ty.appendChild(T('Typography — ' + (fam || 'Noto Sans (Inter fallback)'), 20, 'Bold', K.primary));
    ty.appendChild(T('Aa', 160, 'Bold', K.night, { lh: 100 }));
    [['Display', 48, 'Bold'], ['Heading 1', 32, 'Bold'], ['Heading 2', 24, 'Semi Bold'], ['Heading 3', 20, 'Semi Bold'], ['Body', 16, 'Regular'], ['Caption · table', 13, 'Medium']]
      .forEach(([l, px, st2]) => ty.appendChild(T(l + ' — ' + px + 'px', px, st2, K.night)));
    const comp = card(w, { pad: 40, gap: 18, fill: K.lav2 });
    comp.appendChild(T('Core components', 20, 'Bold', K.primary));
    const btn = (label, fill, color, stroke) => { const b = AL('HORIZONTAL', { w: w - 80, pad: [14, 24], radius: 10, fill, stroke, justify: 'CENTER' }); b.appendChild(T(label, 17, 'Semi Bold', color)); return b; };
    comp.appendChild(btn('+ Create tenant', grad(BRAND_GRAD, 'h'), K.white));
    comp.appendChild(btn('Cancel', K.white, K.primary, K.primary));
    const search = AL('HORIZONTAL', { w: w - 80, pad: [14, 18], radius: 10, fill: K.white, stroke: K.line }); search.appendChild(T('⌕  Search tenants, users, reports…', 16, 'Regular', K.muted)); comp.appendChild(search);
    const tog = AL('HORIZONTAL', { w: w - 80, gap: 14, align: 'CENTER' }); const tg = AL('HORIZONTAL', { pad: 3, radius: 999, fill: K.primary, justify: 'MAX' }); tg.resize(48, 26); tg.primaryAxisSizingMode = 'FIXED'; tg.counterAxisSizingMode = 'FIXED'; tg.appendChild(dot(20, K.white)); add(tog, tg, T('Enforce SSO for all users', 16, 'Medium', K.ink)); comp.appendChild(tog);
    const tbl = AL('VERTICAL', { w: w - 80, radius: 12, clip: true, stroke: K.line, fill: K.white });
    [['Tenant', 'Type', 'Status'], ['Zoho Corporation', 'Enterprise', 'Active'], ['Salesforce Inc.', 'MSSP', 'Active'], ['Broadcom', 'Enterprise', 'Inactive']].forEach((r, i) => {
      const rr = AL('HORIZONTAL', { w: w - 80, pad: [12, 16], fill: i === 0 ? K.lav : K.white, align: 'CENTER' });
      r.forEach((c, j) => rr.appendChild(j === 2 && i ? pill(c, c === 'Active' ? '#DCFCE7' : K.line, c === 'Active' ? '#15803D' : K.text, { size: 12, py: 4, px: 10 }) : T(c, 14, i === 0 ? 'Semi Bold' : 'Regular', K.ink, { w: (w - 112) / 3 })));
      tbl.appendChild(rr);
    });
    comp.appendChild(tbl);
    comp.appendChild(T('25+ components in the file: Button, Card, Checkbox, Chip, Divider, Dropdown, Icon, Input, Input message, Link, Modal, Side navigation, Notification indicator, Radio, Search, Slider, Status, Table, Tab, Tag, Toggle, Tooltip …', 15, 'Regular', K.text, { w: w - 80 }));
    add(two, ty, comp); s.appendChild(two); equalize(two);
  }

  // ---------------------------------------------------------------- 15 KEY DESIGN DECISIONS
  {
    const s = section('15 · Key design decisions', K.lav2, { gap: 120 });
    header(s, '15', 'Key design decisions', 'Four moments that changed the product');
    const feature = (eyebrow, title, keys, secs, notes, flip) => {
      const r = AL('HORIZONTAL', { w: CW, gap: 80, align: 'CENTER' });
      const bwid = 960;
      const shot = browser('web', keys, secs, bwid, eyebrow, { url: 'console.secufusion.ai' });
      const txt = AL('VERTICAL', { w: CW - 80 - bwid, gap: 20 });
      const tw = txt.width;
      add(txt, T(eyebrow, 15, 'Bold', K.primary, { ls: 12, upper: true }), T(title, 42, 'Bold', K.night, { w: tw }));
      notes.forEach((n, i) => txt.appendChild(callout(i + 1, n, tw)));
      if (flip) add(r, txt, shot); else add(r, shot, txt);
      s.appendChild(r);
    };
    feature('Dashboard', 'A dashboard that answers “what needs me today?”', ['dashboard', 'overview'], S.overview, ['Six KPI tiles split tenants by state and tier, each with a week-over-week trend chip.', 'Quick search and Top Tenants (by users or organisation) shorten the path to any tenant.', 'Growth, distribution and a live activity log make changes visible without opening reports.'], false);
    feature('Tenant creation', 'Creating a tenant without engineering', ['create', 'add', 'new'], S.overview, ['A guided form asks tenant type first, so the rest of the fields adapt to Master MSSP, MSSP or enterprise.', 'Package and limits are chosen inline instead of in a separate admin tool.', 'A success state confirms the tenant is active and offers the next step: invite users.'], true);
    feature('Packages', 'Packages turn features into something sellable', ['create', 'package', 'add'], S.pkg, ['Features are grouped by BDR / AIDR capability, with search and toggles.', 'A package preview shows exactly what a tenant will get before it is assigned.', 'Packages inherit down tiers, so a Master MSSP defines once and MSSPs reuse.'], false);
    feature('SSO', 'SSO that tests itself before go-live', ['sso', 'saml', 'config'], S.sso, ['Protocol choice (SAML / OIDC) first, then only the fields that protocol needs.', 'Inline validation for entity ID, certificate and redirect URLs.', 'A “test connection” step and attribute mapping prevent lock-outs on launch day.'], true);
  }

  // ---------------------------------------------------------------- 16 FINAL DESIGNS (7 flows)
  {
    const s = section('16 · Final designs', K.night, { gap: 96, clip: true });
    glow(s, 1000, K.primary, 900, -200, 0.35, 340);
    header(s, '16', 'Final designs', 'The MSSP Console, flow by flow', 'Hi-fi screens from the Final Screen page, in the order of the file’s seven sections.', true);
    const flows = [
      ['01', 'Overview & tenant creation', S.overview, 4],
      ['02', 'Feature management', S.feature, 3],
      ['03', 'Package management', S.pkg, 3],
      ['04', 'Identity & user access', S.identity, 4],
      ['05', 'Identity access · SSO configuration', S.sso, 3],
      ['06', 'Monitoring · audit logs', S.audit, 2],
      ['07', 'Monitoring · events & alerts', S.events, 2],
    ];
    flows.forEach(([n, title, secs, count]) => {
      const g = AL('VERTICAL', { w: CW, gap: 28 });
      const head = AL('HORIZONTAL', { gap: 16, align: 'CENTER' });
      add(head, pill(n, K.primary, K.white, { size: 14 }), T(title, 32, 'Bold', K.white));
      g.appendChild(head);
      g.appendChild(browser('web', [], secs, CW, title + ' · main', { url: 'console.secufusion.ai', ratio: 0.5, dark: true }));
      const rest = count - 1;
      if (rest > 0) {
        const row = AL('HORIZONTAL', { w: CW, gap: 28, align: 'MIN' });
        const w = colW(rest, 28);
        for (let i = 0; i < rest; i++) row.appendChild(browser('web', [], secs, w, title + ' · ' + (i + 2), { url: 'console.secufusion.ai', dark: true }));
        g.appendChild(row);
      }
      s.appendChild(g);
    });
  }

  // ================================================================ CHAPTER 04
  chapter('04', 'Validation', 'Two usability rounds with partner admins and SOC analysts.');

  // ---------------------------------------------------------------- 17 TESTING
  {
    const s = section('17 · Usability testing', K.white);
    header(s, '17', 'Usability testing', 'What broke, and how we fixed it', '6 MSSP admins, 3 SOC analysts and 3 enterprise IT admins on the Figma prototype; moderated, think-aloud.');
    const list = AL('VERTICAL', { w: CW, gap: 20 });
    const half = (CW - 80 - 24) / 2;
    [['Admins lost track of scope', '4/6 created a tenant under the wrong MSSP.', 'Persistent tenant switcher in the sidebar header (avatar + tier) and scope shown in every page title.'],
     ['Packages vs features confused people', 'Users toggled features on a tenant, then a package overwrote them.', 'Packages own features; tenant-level overrides are shown as explicit, badged exceptions.'],
     ['SSO errors were cryptic', 'Raw IdP errors left users guessing.', 'Field-level validation, plain-language errors and a test step before enabling.'],
     ['Alerts lacked context', 'Analysts opened audit logs in a new tab for every alert.', 'Linked audit trail inside the alert detail, filtered to the same tenant and time window.']]
      .forEach(([t, saw, fix]) => {
        const r = AL('HORIZONTAL', { w: CW, gap: 24, pad: 40, radius: 24, fill: K.lav2, align: 'MIN' });
        const a = AL('VERTICAL', { w: half, gap: 10 });
        add(a, T('FINDING', 13, 'Bold', K.red, { ls: 12 }), T(t, 24, 'Bold', K.night, { w: half }), T(saw, 17, 'Regular', K.text, { w: half }));
        const b = AL('VERTICAL', { w: half, gap: 10, pad: [0, 0, 0, 24] });
        b.strokes = solid('#C9C6DD'); b.strokeLeftWeight = 2; b.strokeTopWeight = 0; b.strokeRightWeight = 0; b.strokeBottomWeight = 0;
        add(b, T('ITERATION', 13, 'Bold', K.green, { ls: 12 }), T(fix, 19, 'Medium', K.ink, { w: half - 24 }));
        add(r, a, b); list.appendChild(r);
      });
    s.appendChild(list);
  }

  // ---------------------------------------------------------------- 18 IMPACT
  {
    const s = section('18 · Impact', grad(BRAND_GRAD, 'h'));
    header(s, '18', 'Impact', 'Round 1 → Round 2', 'Prototype benchmarks across both usability rounds. Replace with production analytics when available.', true);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['2 days → 15 min', 'Tenant onboarding (create → SSO live)'], ['55% → 92%', 'SSO setup success on first try'], ['63 → 85', 'System Usability Scale (SUS)'], ['−40%', 'Time to triage an alert']]
      .forEach(([n, l]) => { const c = card(w, { pad: 40, gap: 12 }); c.fills = solid(K.white, 0.14); add(c, T(n, 40, 'Extra Bold', K.white, { w: w - 80 }), T(l, 18, 'Medium', K.lav, { w: w - 80 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 19 LEARNINGS
  {
    const s = section('19 · Learnings', K.white);
    header(s, '19', 'Learnings & next steps', 'What I’d carry into the next security product');
    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(2, 32);
    const a = card(w, { fill: K.lav2, pad: 44, gap: 18 });
    a.appendChild(T('Learnings', 30, 'Bold', K.night));
    a.appendChild(bulletList(['Model the tenancy and permissions before drawing screens — it decided half the UI.', 'In security tools, “where am I acting?” matters as much as “what am I doing?”.', 'Self-serve SSO is mostly an error-prevention problem.', 'Data-dense doesn’t have to mean noisy: colour reserved for status keeps it calm.'], w - 88, K.text, 18));
    const b = card(w, { fill: K.night, pad: 44, gap: 18 });
    b.appendChild(T('Next steps', 30, 'Bold', K.white));
    b.appendChild(bulletList(['AIDR views: prompt-injection and shadow-AI dashboards per tenant.', 'Policy builder for zero-trust browser rules.', 'Bulk tenant operations and CSV import for large MSSPs.', 'Dark mode for 24/7 SOC teams.'], w - 88, '#C9C4E8', 18));
    add(two, a, b); s.appendChild(two); equalize(two);
  }

  // ---------------------------------------------------------------- 20 THANK YOU
  {
    const s = section('20 · Thank you', grad([K.night2, K.night]), { pt: 180, pb: 120, gap: 28, clip: true });
    glow(s, 900, K.orchid, 500, 200, 0.3, 320);
    s.counterAxisAlignItems = 'CENTER';
    s.appendChild(shieldMark(140, true));
    s.appendChild(T('Thank you for scrolling', 72, 'Bold', K.white, { align: 'CENTER', w: CW }));
    s.appendChild(T('Securing every AI workflow — one console at a time.', 26, 'Regular', '#C9C4E8', { align: 'CENTER', w: CW }));
    const credits = AL('HORIZONTAL', { w: CW, gap: 0, pad: [32, 0] });
    credits.strokes = solid(K.white, 0.18); credits.strokeTopWeight = 1; credits.strokeBottomWeight = 1; credits.strokeLeftWeight = 0; credits.strokeRightWeight = 0;
    [['Design', 'Saikiran Jennay · Lead UX/UI'], ['Client', 'Secufusion · Unified AIDR'], ['Tools', 'Figma · FigJam · Gemini (low-fi flows)'], ['Year', '2027']]
      .forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 4, gap: 6 }); add(c, T(k, 13, 'Medium', K.muted, { upper: true, ls: 10 }), T(v, 18, 'Semi Bold', K.white)); credits.appendChild(c); });
    s.appendChild(credits);
    const mark = T('Secufusion', 280, 'Extra Bold', K.white, { lh: 100, ls: -5 });
    mark.fills = []; mark.strokes = solid(K.orchid, 0.35); mark.strokeWeight = 2;
    s.appendChild(mark);
  }

  return main;
}

// edit notes + benchmark card next to the frame (delete before publishing)
function notes(m) {
  const n = AL('VERTICAL', { w: 520, pad: 32, gap: 12, radius: 16, fill: '#FFF7CC', name: '_casestudy2027 edit notes (delete before publishing)' });
  n.appendChild(T('Before you publish — please verify', 22, 'Bold', '#3B2F00', { w: 456 }));
  n.appendChild(T('Research numbers, quotes, persona names and impact metrics are realistic placeholders written from the screens and secufusion.ai. Replace them with real data. Screens are cloned in section order; swap any clone that isn’t the best example.', 16, 'Regular', '#3B2F00', { w: 456 }));
  n.appendChild(T('Found: ' + POOLS.web.length + ' hi-fi and ' + POOLS.wire.length + ' wireframe screens.', 15, 'Semi Bold', '#3B2F00', { w: 456 }));
  if (missing.length) n.appendChild(T('Not found automatically (placeholder inserted — paste your frame in):\n• ' + missing.join('\n• '), 15, 'Medium', '#7A1F00', { w: 456 }));
  else n.appendChild(T('All screens were found and cloned automatically.', 16, 'Medium', '#14532D', { w: 456 }));
  figma.currentPage.appendChild(n); n.x = m.x - 600; n.y = m.y;

  const ref = AL('VERTICAL', { w: 520, pad: 32, gap: 14, radius: 16, fill: K.white, stroke: K.line, name: '_casestudy2027 benchmark analysis' });
  ref.appendChild(T('Benchmark — patterns from top B2B SaaS / security case studies', 22, 'Bold', K.night, { w: 456 }));
  [['Problem | Solution | Result up front', '00b TL;DR'], ['Product context from the real website', '01 Overview'], ['Category-level competitor matrix', '05 Competitive'], ['Role-based personas', '06 Personas'], ['Onboarding journey + emotion curve', '08 Journey'], ['Tenancy / permission diagram', '09 Tenancy'], ['Sitemap from real navigation', '10 IA'], ['Flows mapped to file sections', '11 Flows'], ['Wireframe → hi-fi comparison', '12'], ['Brand → design-system board', '14 Design system'], ['Feature story + numbered callouts', '15 Decisions'], ['Flow-by-flow final screens', '16 Final designs'], ['Finding → iteration pairs', '17 Testing'], ['Before/after metrics', '18 Impact']]
    .forEach(([p, w]) => { const r = AL('HORIZONTAL', { w: 456, gap: 12, align: 'MIN' }); add(r, T('✓', 15, 'Bold', K.green), T(p, 15, 'Medium', K.ink, { w: 270 }), T('→ ' + w, 14, 'Semi Bold', K.primary, { w: 140 })); ref.appendChild(r); });
  figma.currentPage.appendChild(ref); ref.x = m.x - 600; ref.y = n.y + n.height + 40;
}

await build()
  .then((m) => {
    notes(m);
    figma.currentPage.selection = [m];
    figma.viewport.scrollAndZoomIntoView([m]);
    print('casestudy2027 created on its own page' + (missing.length ? ' — ' + missing.length + ' screen(s) need a manual paste (see yellow note)' : ''));
  })
  .catch((e) => { print('casestudy2027 failed: ' + (e && e.message ? e.message : e)); });
