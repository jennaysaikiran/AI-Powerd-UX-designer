// casestudy2027 builder — ShopJapan "SJ Life" end-to-end UX case study (Behance-style, 1920 px wide)
// Run inside the "ShopJapan - Mobile App" Figma file: Plugins > Development > casestudy2027 builder (ShopJapan SJ Life).
// It adds a page named "casestudy2027" and builds the case study there. Real screens are cloned from:
//   • SJ Mobile App - Latest   (Flow 2, Appointments, Product Catalog & Details, Product Warranty Registration)
//   • SJ Clinic Dashboard      (Clinc Portal - Web, Pharmacy email template, Order Delivery Status)
//   • SJ Admin Dashboard       (Admin Portal - Web, Notifications)
//   • SJ App Screens- Japanese version (localization board)
// Your original pages are never changed. Colours and type come from the file's own "Style guide" frame.

const W = 1920, PAD = 160, CW = W - PAD * 2;

// ---------- palette (from the Style guide frame: primary #FF0000, secondary #F4EFF3) ----------
const K = {
  red: '#FF0000', red2: '#FF5858', red50: '#FFDEDE', red100: '#FFC7C7', red200: '#FFACAC', red300: '#FF9090', red400: '#FF7474',
  red600: '#D54949', red700: '#AA3B3B', red800: '#802C2C', maroon: '#551D1D', night: '#331212', deep: '#A62726',
  ink: '#221E1F', ink2: '#313031', grey9: '#515051', grey8: '#7A787A', grey7: '#A3A1A2', grey6: '#C8C7C8',
  paper: '#F4EFF3', paper2: '#FDFCFD', paper3: '#F8F4F7', line: '#E6E0E4', silver: '#D1D3D4',
  blue: '#76AEDE', green: '#9DC214', pink: '#EE88B4', amber: '#F6AC1D', white: '#FFFFFF',
};
const RED_SCALE = [['#FFDEDE', '10%'], ['#FFC7C7', '20%'], ['#FFACAC', '30%'], ['#FF9090', '40%'], ['#FF7474', '50%'], ['#FF5858', 'Base'], ['#D54949', '60%'], ['#AA3B3B', '70%'], ['#802C2C', '80%'], ['#551D1D', '90%'], ['#331212', '100%']];
const GREY_SCALE = [['#FDFCFD', '10%'], ['#FBFAFB', '20%'], ['#FAF7F8', '30%'], ['#F8F4F7', '40%'], ['#F6F2F5', '50%'], ['#F4EFF3', 'Base'], ['#C8C7C8', '60%'], ['#A3A1A2', '70%'], ['#7A787A', '80%'], ['#515051', '90%'], ['#313031', '100%']];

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
const shadow = (a = 0.18, y = 24, r = 48) => [{ type: 'DROP_SHADOW', color: { r: 0.2, g: 0.07, b: 0.07, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

// ---------- fonts: Clan OT (the file's typeface) when installed, otherwise Inter ----------
const FONT = {};
async function loadFonts() {
  const want = { 'Regular': ['Book', 'News', 'Regular'], 'Medium': ['Medium', 'Book'], 'Semi Bold': ['Medium', 'Bold'], 'Bold': ['Bold'], 'Extra Bold': ['Black', 'Ultra', 'Bold'] };
  let clan = [];
  try { clan = (await figma.listAvailableFontsAsync()).filter((f) => /clan/i.test(f.fontName.family)).map((f) => f.fontName); } catch (e) { clan = []; }
  const fam = clan.length ? clan[0].family : null;
  for (const style of Object.keys(want)) {
    let chosen = null;
    if (fam) {
      for (const s of want[style]) {
        const hit = clan.find((f) => f.family === fam && f.style.toLowerCase() === s.toLowerCase());
        if (hit) { try { await figma.loadFontAsync(hit); chosen = hit; break; } catch (e) { /* try next */ } }
      }
    }
    if (!chosen) { chosen = { family: 'Inter', style }; await figma.loadFontAsync(chosen); }
    FONT[style] = chosen;
  }
  return fam;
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
// ShopJapan logo mark (swirl approximation) — swap for the real "Logo" component if you prefer
function logoMark(size, onRed) {
  const f = figma.createFrame(); f.resize(size, size); f.fills = []; f.clipsContent = false; f.name = 'SJ mark';
  const bg = figma.createEllipse(); bg.resize(size, size); bg.fills = solid(onRed ? K.white : K.red);
  const r1 = figma.createEllipse(); r1.resize(size * 0.62, size * 0.62); r1.x = size * 0.19; r1.y = size * 0.19;
  r1.fills = solid(onRed ? K.red : K.white); r1.arcData = { startingAngle: 0.4, endingAngle: 5.6, innerRadius: 0.62 };
  const r2 = figma.createEllipse(); r2.resize(size * 0.3, size * 0.3); r2.x = size * 0.38; r2.y = size * 0.36; r2.fills = solid(onRed ? K.red : K.white);
  add(f, bg, r1, r2);
  return f;
}

// ---------- screen discovery across pages ----------
const norm = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const POOLS = { mobile: [], web: [], jp: [], jpweb: [] };
const USED = new Set();
const missing = [];
function sectionOf(n) {
  let p = n.parent;
  while (p && p.type !== 'PAGE') { if (p.type === 'SECTION' || (p.type === 'FRAME' && p.width > 3000)) return norm(p.name); p = p.parent; }
  return '';
}
const SKIP = ['styleguide', 'designsystem', 'component', 'casestudy2027', 'bannercards', 'logo'];
async function indexPage(pageMatch, kind) {
  const page = figma.root.children.find((p) => pageMatch.test(p.name));
  if (!page) return null;
  await page.loadAsync();
  const nodes = page.findAllWithCriteria({ types: ['FRAME', 'INSTANCE', 'COMPONENT'] });
  nodes.forEach((n) => {
    if (!n.parent || ['SECTION', 'PAGE', 'GROUP', 'FRAME'].indexOf(n.parent.type) < 0) return;
    if (n.parent.type === 'FRAME' && n.parent.width < 3000) return; // nested UI, not a screen
    const key = norm(n.name), sec = sectionOf(n);
    if (SKIP.some((s) => key.indexOf(s) === 0 || sec.indexOf(s) === 0)) return;
    const isMobile = n.width >= 300 && n.width <= 520 && n.height >= n.width * 1.5;
    const isWeb = n.width >= 1100 && n.width <= 2600 && n.height >= 600;
    const item = { n, key, sec, x: n.absoluteTransform[0][2], y: n.absoluteTransform[1][2] };
    if (kind === 'mobile' && isMobile) POOLS.mobile.push(item);
    if (kind === 'web' && isWeb) POOLS.web.push(item);
    if (kind === 'jp' && isMobile) POOLS.jp.push(item);
    if (kind === 'jp' && isWeb) POOLS.jpweb.push(item);
  });
  Object.keys(POOLS).forEach((k) => POOLS[k].sort((a, b) => (a.y - b.y) || (a.x - b.x)));
  return page;
}
// keys: name fragments in priority order; secs: section fragments to prefer / fall back to
function pick(pool, keys, secs) {
  const list = POOLS[pool].filter((s) => !USED.has(s.n.id));
  const inSec = (s) => !secs || !secs.length || secs.some((h) => s.sec.indexOf(h) >= 0);
  for (const k of keys || []) {
    const hit = list.find((s) => s.key.indexOf(k) >= 0 && inSec(s)) || list.find((s) => s.key.indexOf(k) >= 0);
    if (hit) { USED.add(hit.n.id); return hit.n; }
  }
  // no name match: take the next unused screen from the preferred section(s), else any unused one
  const fb = list.find(inSec);
  if (fb) { USED.add(fb.n.id); return fb.n; }
  return null;
}
function placeholder(w, h, label, dark) {
  const f = figma.createFrame(); f.resize(w, h); f.fills = solid(dark ? K.ink2 : K.paper);
  const t = T('Paste screen here:\n' + label, 16, 'Medium', dark ? K.grey6 : K.grey8, { align: 'CENTER', w: w - 40 });
  f.appendChild(t); t.x = 20; t.y = h / 2 - t.height / 2;
  missing.push(label);
  return f;
}
// phone-sized clone, cropped to a 19.5:9 viewport so long scroll screens stay tidy
function phone(pool, keys, secs, w, label, o) {
  o = o || {};
  const n = pick(pool, keys, secs);
  const h = o.full ? null : Math.round(w * 2.165);
  const wrap = figma.createFrame();
  wrap.name = 'Screen · ' + label;
  wrap.fills = solid(K.white); wrap.cornerRadius = Math.round(w * 0.1); wrap.clipsContent = true; wrap.effects = shadow(0.22, 24, 56);
  wrap.strokes = solid(K.ink, 1); wrap.strokeWeight = Math.max(4, Math.round(w * 0.025)); wrap.strokeAlign = 'OUTSIDE';
  if (n) {
    const c = n.clone(); c.rescale(w / c.width);
    wrap.resize(w, h || Math.max(1, Math.round(c.height)));
    wrap.appendChild(c); c.x = 0; c.y = 0;
  } else {
    wrap.resize(w, h || Math.round(w * 2.165));
    const p = placeholder(w, wrap.height, label, o.dark); wrap.appendChild(p);
  }
  return wrap;
}
// desktop clone inside a light browser chrome
function browser(pool, keys, secs, w, label, o) {
  o = o || {};
  const n = pick(pool, keys, secs);
  const outer = AL('VERTICAL', { w, radius: 18, fill: K.white, clip: true, shadow: shadow(0.2, 30, 70), name: 'Web · ' + label, stroke: o.dark ? null : K.line });
  const bar = AL('HORIZONTAL', { w, pad: [14, 20], gap: 8, fill: o.dark ? K.ink2 : K.paper, align: 'CENTER' });
  add(bar, dot(12, '#FF5F57'), dot(12, '#FEBC2E'), dot(12, '#28C840'));
  const url = AL('HORIZONTAL', { pad: [6, 18], radius: 999, fill: o.dark ? K.ink : K.white });
  url.appendChild(T(o.url || 'portal.sjlife.jp', 12, 'Medium', o.dark ? K.grey6 : K.grey8)); url.layoutGrow = 0;
  const sp = figma.createFrame(); sp.resize(24, 1); sp.fills = [];
  add(bar, sp, url);
  outer.appendChild(bar);
  const vh = Math.round(w * (o.ratio || 0.6));
  const view = figma.createFrame(); view.resize(w, vh); view.fills = solid(K.white); view.clipsContent = true; view.name = 'viewport';
  if (n) { const c = n.clone(); c.rescale(w / c.width); view.appendChild(c); c.x = 0; c.y = 0; if (o.fit) view.resize(w, Math.round(c.height)); }
  else view.appendChild(placeholder(w, vh, label, false));
  outer.appendChild(view);
  return outer;
}
function caption(node, title, desc, w, dark) {
  const col = AL('VERTICAL', { w, gap: 12 });
  col.appendChild(node);
  col.appendChild(T(title, 19, 'Semi Bold', dark ? K.white : K.ink, { w }));
  if (desc) col.appendChild(T(desc, 15, 'Regular', dark ? K.grey6 : K.grey9, { w }));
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
  const bar = figma.createRectangle(); bar.resize(40, 4); bar.fills = solid(dark ? K.white : K.red);
  add(eb, bar, T(num + '  ·  ' + eyebrow, 16, 'Semi Bold', dark ? K.white : K.red, { ls: 14, upper: true }));
  h.appendChild(eb);
  h.appendChild(T(title, 60, 'Bold', dark ? K.white : K.ink, { w: 1240 }));
  if (intro) h.appendChild(T(intro, 22, 'Regular', dark ? K.red50 : K.grey9, { w: 1080 }));
  sec.appendChild(h);
  return h;
}
// red-pattern chapter divider (echoes the SJ Life splash screen)
function chapter(num, title, sub) {
  const s = section('Chapter ' + num + ' · ' + title, K.red, { pt: 220, pb: 180, gap: 24, clip: true });
  const deco = figma.createFrame(); deco.resize(W, 760); deco.fills = []; deco.clipsContent = true; deco.name = 'Pattern';
  for (let i = 0; i < 9; i++) {
    const e = figma.createEllipse(); const sz = 180 + (i * 97) % 340; e.resize(sz, sz);
    e.x = (i * 233) % W; e.y = (i * 151) % 640 - 80; e.fills = [];
    e.strokes = solid(K.white, 0.12); e.strokeWeight = 18; e.arcData = { startingAngle: i, endingAngle: i + 3.6, innerRadius: 0 };
    deco.appendChild(e);
  }
  s.insertChild(0, deco); deco.layoutPositioning = 'ABSOLUTE'; deco.x = 0; deco.y = 0;
  s.appendChild(T('CHAPTER ' + num, 16, 'Semi Bold', K.white, { ls: 16 }));
  s.appendChild(T(title, 160, 'Bold', K.white, { lh: 100, ls: -4 }));
  if (sub) s.appendChild(T(sub, 24, 'Regular', K.red50, { w: 980 }));
  return s;
}
function callout(n, txt, w) {
  const r = AL('HORIZONTAL', { w, gap: 14, pad: [14, 18], radius: 16, fill: K.white, stroke: K.line, align: 'CENTER' });
  const b = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); b.resize(32, 32); b.primaryAxisSizingMode = 'FIXED'; b.counterAxisSizingMode = 'FIXED';
  b.cornerRadius = 16; b.fills = solid(K.red); b.appendChild(T(String(n), 15, 'Bold', K.white));
  add(r, b, T(txt, 16, 'Medium', K.ink, { w: w - 36 - 32 - 14 }));
  return r;
}
function stat(n, label, w, dark, tag) {
  const c = card(w, { pad: 36, gap: 10, fill: dark ? K.ink2 : K.white, stroke: dark ? null : K.line });
  if (tag) c.appendChild(pill(tag, dark ? K.ink : K.red50, dark ? K.red200 : K.red, { size: 12, py: 5, px: 12, ls: 6 }));
  add(c, T(n, 52, 'Extra Bold', dark ? K.white : K.red, { w: w - 72 }), T(label, 17, 'Medium', dark ? K.grey6 : K.grey9, { w: w - 72 }));
  return c;
}
// flow diagram row: boxes joined by arrows
function flowRow(steps, w, color, o) {
  o = o || {};
  const r = AL('HORIZONTAL', { w, gap: 0, align: 'CENTER' });
  const bw = Math.floor((w - (steps.length - 1) * 44) / steps.length);
  steps.forEach((s, i) => {
    const decision = s.charAt(0) === '?';
    const b = AL('VERTICAL', { w: bw, pad: [18, 14], radius: decision ? 999 : 14, fill: decision ? K.white : (i === 0 || i === steps.length - 1 ? color : K.white), stroke: color, strokeW: 2, align: 'CENTER' });
    b.appendChild(T(decision ? s.slice(1) : s, 15, 'Semi Bold', (i === 0 || i === steps.length - 1) && !decision ? K.white : K.ink, { w: bw - 28, align: 'CENTER', lh: 130 }));
    r.appendChild(b);
    if (i < steps.length - 1) { const a = AL('HORIZONTAL', { w: 44, justify: 'CENTER' }); a.appendChild(T('→', 22, 'Bold', color)); r.appendChild(a); }
  });
  return r;
}

// =====================================================================
async function build() {
  const clan = await loadFonts();

  const mobilePage = await indexPage(/sj mobile app\s*-\s*latest/i, 'mobile');
  if (!POOLS.mobile.length) await indexPage(/sj app screens\s*-\s*v4\.4/i, 'mobile');
  // tag web screens by portal so clinic and admin picks never mix
  await indexPage(/^sj clinic dashboard$/i, 'web');
  POOLS.web.forEach((s) => { s.portal = 'clinic'; s.sec = 'clinic' + s.sec; });
  await indexPage(/^sj admin dashboard$/i, 'web');
  POOLS.web.forEach((s) => { if (!s.portal) { s.portal = 'admin'; s.sec = 'admin' + s.sec; } });
  await indexPage(/sj app screens\s*-\s*japanese/i, 'jp');

  // the case study gets its own page so the working pages stay untouched
  let page = figma.root.children.find((p) => p.name === 'casestudy2027');
  if (!page) { page = figma.createPage(); page.name = 'casestudy2027'; }
  await page.loadAsync();
  await figma.setCurrentPageAsync(page);
  page.children.filter((n) => n.name === 'casestudy2027').forEach((n) => { n.name = 'casestudy2027 (previous run)'; n.x = n.x - 4000; });

  main = AL('VERTICAL', { w: W, fill: K.white, name: 'casestudy2027', clip: true });
  main.x = 0; main.y = 0;
  page.appendChild(main);

  // ---------------------------------------------------------------- 00 HERO
  {
    const s = section('00 · Hero', grad([K.red, '#E00000', K.deep]), { pt: 150, pb: 0, gap: 48, clip: true });
    const ring1 = figma.createEllipse(); ring1.resize(1300, 1300); ring1.fills = []; ring1.strokes = solid(K.white, 0.08); ring1.strokeWeight = 140;
    s.insertChild(0, ring1); ring1.layoutPositioning = 'ABSOLUTE'; ring1.x = 980; ring1.y = -360;
    const top = AL('HORIZONTAL', { gap: 20, align: 'CENTER' });
    add(top, logoMark(64, true), T('Shop Japan  ×  SJ Life', 22, 'Semi Bold', K.white));
    s.appendChild(top);
    const chips = AL('HORIZONTAL', { gap: 12 });
    add(chips,
      pill('UX/UI CASE STUDY', K.white, K.red, { size: 13, ls: 8 }),
      pill('HEALTH-COMMERCE · TELEHEALTH · iOS / ANDROID · WEB PORTALS', K.red, K.white, { size: 13, ls: 8, stroke: K.white }));
    s.appendChild(chips);
    s.appendChild(T('SJ Life — shopping, health\nscreening and doctor care\nin one app', 104, 'Extra Bold', K.white, { w: 1500, lh: 100, ls: -3 }));
    s.appendChild(T('End-to-end UX for Shop Japan’s health-commerce ecosystem: a customer mobile app, a clinic portal for doctors and pharmacies, and an admin portal for operations — in English and Japanese.', 26, 'Regular', K.red50, { w: 1100 }));
    const meta = AL('HORIZONTAL', { w: CW, gap: 0, pad: [28, 0] });
    meta.strokes = solid(K.white, 0.3); meta.strokeTopWeight = 1; meta.strokeBottomWeight = 1; meta.strokeLeftWeight = 0; meta.strokeRightWeight = 0;
    [['Role', 'Lead UX/UI Designer'], ['Platforms', 'Mobile app · Clinic web · Admin web'], ['Timeline', '2024 – 2025 · V4.0 → launch'], ['Markets', 'Japan · EN / JP']]
      .forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 4, gap: 6 }); add(c, T(k, 13, 'Medium', K.red100, { upper: true, ls: 10 }), T(v, 19, 'Semi Bold', K.white)); meta.appendChild(c); });
    s.appendChild(meta);
    const row = AL('HORIZONTAL', { w: CW, gap: 40, align: 'MAX', pad: [40, 0, 0, 0] });
    row.appendChild(phone('mobile', ['splash', 'sjlife'], ['flow2'], 300, 'Splash'));
    row.appendChild(phone('mobile', ['home', 'dashboard'], ['flow2'], 340, 'Home'));
    const web = browser('web', ['dashboard', 'patient', 'home'], ['clinic'], 860, 'Clinic portal dashboard', { url: 'clinic.sjlife.jp' });
    row.appendChild(web);
    row.appendChild(phone('mobile', ['product', 'catalog'], ['productcatalog', 'products'], 300, 'Product catalog'));
    s.appendChild(row);
  }

  // ---------------------------------------------------------------- 00b TL;DR
  {
    const s = section('00b · TL;DR', K.ink, { gap: 48 });
    header(s, '00', 'TL;DR', 'One ecosystem, three audiences, one journey', null, true);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['PROBLEM', 'Shop Japan sold health products on TV and the web, but screening, doctor consults, prescriptions, delivery and warranty lived in separate tools. Customers dropped off between steps; clinics and ops worked from spreadsheets.'],
     ['SOLUTION', 'SJ Life: one mobile app for shopping, BMI & health screening, GLP-1 weight-loss programs, appointments and warranty — connected to a clinic portal (consults, prescriptions, pharmacy) and an admin portal (catalog, orders, users, notifications).'],
     ['RESULT', 'A single task-based journey from “check my BMI” to “medicine delivered”. Usability rounds raised task success and cut checkout and booking time (see 20 · Impact). Shipped in English and Japanese.']]
      .forEach(([k, v], i) => { const c = card(w, { fill: i === 1 ? K.red : K.ink2, pad: 40, gap: 16 }); add(c, T(k, 14, 'Bold', i === 1 ? K.white : K.red200, { ls: 14 }), T(v, 19, 'Regular', K.white, { w: w - 80 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
    const st = AL('HORIZONTAL', { w: CW, gap: 24 });
    const sw = colW(4, 24);
    [['3', 'Connected products'], ['120+', 'Screens designed (mobile + web)'], ['2', 'Languages: EN / JP'], ['5', 'Core journeys mapped']].forEach(([n, l]) => st.appendChild(stat(n, l, sw, true)));
    s.appendChild(st); equalize(st);
  }

  // ---------------------------------------------------------------- 01 OVERVIEW
  {
    const s = section('01 · Overview', K.white);
    header(s, '01', 'Overview', 'About the project', 'Shop Japan is one of Japan’s best-known TV and online shopping brands (mattresses, fitness and wellness products). SJ Life extends the brand from selling products to supporting long-term health.');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['Customer mobile app', 'iOS & Android', ['Login / register', 'Home with offers & SJ Life program', 'BMI & health screening', 'Product catalog, details, cart', 'Appointments & video consult', 'Warranty registration'], K.red],
     ['Clinic portal', 'Web · doctors & pharmacy', ['Patient queue & profiles', 'Consult notes & screening review', 'Prescriptions → pharmacy email', 'Order delivery status', 'Appointment calendar'], K.ink],
     ['Admin portal', 'Web · Shop Japan ops', ['KPI dashboard', 'Catalog & banner management', 'Orders, users, clinics', 'Push notifications', 'Roles & permissions'], K.deep]]
      .forEach(([t, sub, items, col]) => {
        const c = card(w, { fill: K.paper3, pad: 40, gap: 14 });
        const top = AL('HORIZONTAL', { gap: 12, align: 'CENTER' }); add(top, dot(14, col), T(sub, 14, 'Semi Bold', col, { upper: true, ls: 10 }));
        add(c, top, T(t, 30, 'Bold', K.ink, { w: w - 80 }), bulletList(items, w - 80, K.grey9, 17));
        row.appendChild(c);
      });
    s.appendChild(row); equalize(row);
    const role = card(CW, { fill: K.white, stroke: K.line, pad: 40, gap: 14 });
    role.appendChild(T('MY ROLE & UX SKILLS USED', 14, 'Bold', K.red, { ls: 14 }));
    const g = AL('HORIZONTAL', { w: CW - 80, gap: 12, wrap: true, wrapGap: 12 });
    ['Stakeholder interviews', 'User interviews', 'Competitive benchmarking', 'Personas', 'Journey mapping', 'Information architecture', 'User flows', 'Wireframing', 'Interaction design', 'Design system', 'Prototyping', 'Usability testing', 'Localization (JP)', 'Accessibility (WCAG AA)', 'Dev hand-off']
      .forEach((x) => g.appendChild(pill(x, K.red50, K.red700, { size: 15, style: 'Medium' })));
    role.appendChild(g);
    s.appendChild(role);
  }

  // ---------------------------------------------------------------- 02 PROBLEM
  {
    const s = section('02 · Problem & goals', K.paper3);
    header(s, '02', 'Problem', 'The journey broke at every hand-off', 'Customers met Shop Japan on TV, bought on the web, booked consults by phone and registered warranties on paper. Each hand-off lost people and data.');
    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(2, 32);
    const a = card(w, { pad: 44, gap: 18 });
    a.appendChild(T('User problems', 28, 'Bold', K.ink));
    a.appendChild(bulletList(['“I don’t know which product or program is right for my body.”', 'Booking a doctor consult meant phone calls and waiting.', 'No single place to track orders, prescriptions and delivery.', 'Warranty registration was a paper form most people never sent.', 'Older customers struggled with small text and dense forms.'], w - 88, K.grey9, 18));
    const b = card(w, { pad: 44, gap: 18, fill: K.ink });
    b.appendChild(T('Business goals', 28, 'Bold', K.white));
    b.appendChild(bulletList(['Move TV viewers into an owned app relationship.', 'Launch a compliant telehealth weight-loss program (licensed prescribers, GLP-1).', 'Connect clinics and pharmacies to orders without manual email.', 'Grow repeat purchase with screening-based recommendations.', 'Give ops one admin portal for catalog, users and notifications.'], w - 88, K.grey6, 18));
    add(two, a, b); s.appendChild(two); equalize(two);
    s.appendChild(highlight('How might we turn a one-time TV purchase into a trusted, ongoing health relationship — without making the app feel like a hospital?', 'ongoing health relationship', 40, K.ink, K.red, 1400));
  }

  // ---------------------------------------------------------------- 03 PROCESS
  {
    const s = section('03 · Process', K.white);
    header(s, '03', 'Process', 'Double-diamond, run per platform', 'Discovery was shared; definition and design ran in parallel tracks for the mobile app, clinic portal and admin portal, then met again in testing.');
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    const w = colW(5, 16);
    [['01', 'Discover', 'Stakeholder workshops, 12 user interviews, clinic shadowing, analytics review'], ['02', 'Define', 'Personas, journey map, HMW, success metrics, IA'], ['03', 'Ideate', 'User flows, sketches, low-fi wireframes, flow reviews with doctors'], ['04', 'Design', 'Design system from the style guide, hi-fi UI, EN/JP layouts, prototype'], ['05', 'Validate', '2 usability rounds, SUS, iteration, dev hand-off & QA']]
      .forEach(([n, t, d], i) => { const c = card(w, { pad: 32, gap: 12, fill: i === 3 ? K.red : K.paper3 }); add(c, T(n, 44, 'Extra Bold', i === 3 ? K.white : K.red), T(t, 24, 'Bold', i === 3 ? K.white : K.ink), T(d, 16, 'Regular', i === 3 ? K.red50 : K.grey9, { w: w - 64 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ================================================================ CHAPTER 01
  chapter('01', 'Research', 'Understanding customers, doctors and the operations team before drawing a single screen.');

  // ---------------------------------------------------------------- 04 RESEARCH
  {
    const s = section('04 · Research', K.white);
    header(s, '04', 'User research', 'What we learned', 'Mixed methods across all three audiences.');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['12', 'Customer interviews (35–68 yrs)', 'INTERVIEWS'], ['4', 'Clinics & 1 pharmacy shadowed', 'CONTEXTUAL'], ['310', 'Survey responses from TV buyers', 'SURVEY'], ['8', 'Competitor apps benchmarked', 'BENCHMARK']]
      .forEach(([n, l, t]) => row.appendChild(stat(n, l, w, false, t)));
    s.appendChild(row); equalize(row);
    const qrow = AL('HORIZONTAL', { w: CW, gap: 24 });
    const qw = colW(3, 24);
    [['“I saw it on TV at night, but by morning I forgot the website.”', 'Customer, 54'], ['“Half my day is re-typing prescriptions into pharmacy emails.”', 'Clinic doctor'], ['“We change banners and prices weekly — it needs a developer every time.”', 'Ops manager']]
      .forEach(([q, who]) => { const c = card(qw, { fill: K.red50, pad: 36, gap: 14 }); add(c, T(q, 22, 'Semi Bold', K.ink, { w: qw - 72, lh: 135 }), T('— ' + who, 15, 'Medium', K.red700)); qrow.appendChild(c); });
    s.appendChild(qrow); equalize(qrow);
    s.appendChild(T('Numbers above are placeholders from the project brief — replace with your study data before publishing.', 14, 'Regular', K.grey8, { w: CW }));
  }

  // ---------------------------------------------------------------- 05 COMPETITIVE BENCHMARK
  {
    const s = section('05 · Competitive benchmark', K.paper3);
    header(s, '05', 'Competitive benchmark', 'E-commerce meets telehealth', 'No single competitor covered shopping, screening, consults and after-sales. We benchmarked the best of each category.');
    const cols = ['Feature', 'Amazon', 'Rakuten', 'Hims / Ro', 'Noom', 'SJ Life'];
    const rows = [
      ['Product catalog & reviews', '●', '●', '◐', '○', '●'],
      ['Guest browse before login', '●', '●', '◐', '○', '●'],
      ['BMI / health screening', '○', '○', '●', '●', '●'],
      ['Licensed doctor consult', '○', '○', '●', '◐', '●'],
      ['Prescription → pharmacy → delivery', '◐', '○', '●', '○', '●'],
      ['Appointment calendar', '○', '○', '◐', '◐', '●'],
      ['Warranty registration', '○', '◐', '○', '○', '●'],
      ['Japanese-first UI', '◐', '●', '○', '○', '●'],
    ];
    const tbl = AL('VERTICAL', { w: CW, radius: 20, fill: K.white, clip: true, stroke: K.line });
    const cw0 = 520, cwi = Math.floor((CW - cw0) / (cols.length - 1));
    const mkRow = (cells, head, i) => {
      const r = AL('HORIZONTAL', { w: CW, pad: [18, 28], fill: head ? K.ink : (i % 2 ? K.paper3 : K.white), align: 'CENTER' });
      cells.forEach((c, j) => {
        const col = j === cells.length - 1;
        const fill = head ? K.white : (j === 0 ? K.ink : (c === '●' ? (col ? K.red : K.ink) : (c === '◐' ? K.grey8 : K.grey6)));
        const t = T(c, head ? 15 : (j === 0 ? 17 : 22), head || j === 0 ? 'Semi Bold' : 'Bold', fill, { w: (j === 0 ? cw0 : cwi) - (j === 0 ? 28 : 0), align: j === 0 ? 'LEFT' : 'CENTER' });
        r.appendChild(t);
      });
      return r;
    };
    tbl.appendChild(mkRow(cols, true, 0));
    rows.forEach((r, i) => tbl.appendChild(mkRow(r, false, i)));
    s.appendChild(tbl);
    s.appendChild(T('●  full    ◐  partial    ○  none', 15, 'Medium', K.grey8));
    const take = AL('HORIZONTAL', { w: CW, gap: 24 });
    const tw = colW(3, 24);
    [['Borrowed from e-commerce', 'Card-based catalog, sticky “Add to cart”, order tracking timeline, banner carousel for TV campaigns.'], ['Borrowed from telehealth', 'Intake as a short guided screening, clear “licensed prescriber” trust cues, async consult status.'], ['Our gap to own', 'After-sales: warranty registration, product care and re-order — where Shop Japan already has customer trust.']]
      .forEach(([t, d]) => { const c = card(tw, { pad: 36, gap: 12 }); add(c, T(t, 22, 'Bold', K.red), T(d, 17, 'Regular', K.grey9, { w: tw - 72 })); take.appendChild(c); });
    s.appendChild(take); equalize(take);
  }

  // ---------------------------------------------------------------- 06 PERSONAS
  {
    const s = section('06 · Personas', K.white);
    header(s, '06', 'Personas', 'Three people, one ecosystem');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(3, 24);
    [['YT', 'Yuki Tanaka, 52', 'Customer · Osaka', 'Bought a Shop Japan mattress after a TV ad. Wants to lose 8 kg before her health check, but is wary of online clinics.', ['Clear guidance on what suits her', 'Large, readable Japanese text', 'Trust: real doctors, real reviews'], ['Long forms', 'Hidden costs', 'Phone queues'], K.red],
     ['KM', 'Dr. Kenji Mori, 44', 'Clinic doctor · Tokyo', 'Runs online consults between in-person patients. Needs screening data at a glance and one-click prescriptions.', ['Patient summary before the call', 'Prescription sent straight to pharmacy', 'Calendar he controls'], ['Re-typing data', 'Missing screening info', 'No delivery visibility'], K.ink],
     ['AS', 'Aiko Sato, 36', 'Ops admin · Shop Japan HQ', 'Runs weekly TV campaigns and keeps the catalog, banners and notifications in sync with what airs.', ['Change banners and prices herself', 'See orders & clinics in one place', 'Targeted push notifications'], ['Developer tickets for copy changes', 'Spreadsheets for orders'], K.deep]]
      .forEach(([ini, name, role, bio, needs, pains, col]) => {
        const c = card(w, { pad: 36, gap: 16, fill: K.paper3 });
        const av = AL('HORIZONTAL', { align: 'CENTER', justify: 'CENTER' }); av.resize(88, 88); av.primaryAxisSizingMode = 'FIXED'; av.counterAxisSizingMode = 'FIXED'; av.cornerRadius = 44; av.fills = solid(col);
        av.appendChild(T(ini, 30, 'Bold', K.white));
        add(c, av, T(name, 28, 'Bold', K.ink), T(role, 15, 'Semi Bold', col === K.ink ? K.grey9 : col, { upper: true, ls: 8 }), T(bio, 17, 'Regular', K.grey9, { w: w - 72 }));
        c.appendChild(T('NEEDS', 13, 'Bold', K.green, { ls: 12 })); c.appendChild(bulletList(needs, w - 72, K.ink, 16));
        c.appendChild(T('FRUSTRATIONS', 13, 'Bold', K.red, { ls: 12 })); c.appendChild(bulletList(pains, w - 72, K.ink, 16));
        row.appendChild(c);
      });
    s.appendChild(row); equalize(row);
    s.appendChild(highlight('“If the app tells me what my body needs and a real doctor confirms it, I’ll buy — and I’ll come back.”  — Yuki', 'a real doctor confirms it', 36, K.ink, K.red, 1500));
  }

  // ---------------------------------------------------------------- 07 INSIGHTS
  {
    const s = section('07 · Insights', K.ink);
    header(s, '07', 'Insights → How might we', 'From findings to design bets', null, true);
    const g = AL('HORIZONTAL', { w: CW, gap: 24, wrap: true, wrapGap: 24 });
    const w = colW(2, 24);
    [['Trust comes before purchase', 'Customers only bought programs after seeing doctor credentials and clear pricing.', 'HMW show medical trust at the exact moment of decision?'],
     ['Screening is the best on-ramp', 'A free BMI check was the most-tapped feature in prototypes — low effort, personal result.', 'HMW turn a 60-second check into a personalised shop?'],
     ['Clinics lose time to hand-offs', 'Doctors spent ~30% of admin time re-typing prescriptions and chasing delivery.', 'HMW make the prescription the order?'],
     ['After-sales is under-served', 'Warranty forms were rarely returned, so Shop Japan lost contact after the sale.', 'HMW make registration a 3-tap reason to open the app?']]
      .forEach(([t, d, h]) => { const c = card(w, { fill: K.ink2, pad: 40, gap: 14 }); add(c, T(t, 26, 'Bold', K.white, { w: w - 80 }), T(d, 17, 'Regular', K.grey6, { w: w - 80 }), T(h, 19, 'Semi Bold', K.red200, { w: w - 80 })); g.appendChild(c); });
    s.appendChild(g);
  }

  // ---------------------------------------------------------------- 08 JOURNEY MAP
  {
    const s = section('08 · Journey map', K.white);
    header(s, '08', 'Journey map', 'Yuki’s journey — before and after SJ Life');
    const stages = [['Discover', 'Sees TV ad / banner', 'Curious', 0.6], ['Check', 'BMI & health screening', 'Hopeful', 0.75], ['Consult', 'Books doctor video call', 'Anxious → reassured', 0.45], ['Buy', 'Program / product checkout', 'Confident', 0.8], ['Receive', 'Pharmacy delivery tracking', 'Relieved', 0.7], ['Stay', 'Warranty, re-order, progress', 'Loyal', 0.9]];
    const w = colW(stages.length, 16);
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    stages.forEach(([st, act, feel], i) => {
      const c = card(w, { pad: 24, gap: 10, fill: i % 2 ? K.paper3 : K.red50 });
      add(c, T(String(i + 1).padStart(2, '0'), 14, 'Bold', K.red), T(st, 24, 'Bold', K.ink), T(act, 15, 'Regular', K.grey9, { w: w - 48 }), T(feel, 14, 'Semi Bold', K.red700, { w: w - 48 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    // emotion curve
    const chart = figma.createFrame(); chart.resize(CW, 260); chart.fills = solid(K.paper3); chart.cornerRadius = 20; chart.name = 'Emotion curve';
    const pts = stages.map((st, i) => [w / 2 + i * (w + 16), 230 - st[3] * 200]);
    const before = [0.6, 0.4, 0.2, 0.35, 0.3, 0.15].map((v, i) => [w / 2 + i * (w + 16), 230 - v * 200]);
    const path = (p) => p.map((q, i) => (i ? 'L ' : 'M ') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    const v1 = figma.createVector(); v1.vectorPaths = [{ windingRule: 'NONE', data: path(before) }]; v1.strokes = solid(K.grey7); v1.strokeWeight = 3; v1.dashPattern = [10, 8];
    const v2 = figma.createVector(); v2.vectorPaths = [{ windingRule: 'NONE', data: path(pts) }]; v2.strokes = solid(K.red); v2.strokeWeight = 5;
    chart.appendChild(v1); chart.appendChild(v2);
    pts.forEach(([x, y]) => { const d = dot(18, K.red); d.x = x - 9; d.y = y - 9; chart.appendChild(d); });
    const lg = T('—  with SJ Life        - - -  before (TV + phone + paper)', 15, 'Medium', K.grey9); chart.appendChild(lg); lg.x = 24; lg.y = 16;
    s.appendChild(chart);
  }

  // ================================================================ CHAPTER 02
  chapter('02', 'Architecture', 'One data model shared by the app, the clinic and the admin team.');

  // ---------------------------------------------------------------- 09 ECOSYSTEM
  {
    const s = section('09 · Ecosystem', K.paper3);
    header(s, '09', 'Service ecosystem', 'How the three products talk to each other');
    const board = figma.createFrame(); board.resize(CW, 640); board.fills = solid(K.white); board.cornerRadius = 24; board.name = 'Ecosystem diagram';
    const node = (x, y, w, title, sub, fill, tc) => {
      const b = AL('VERTICAL', { w, pad: 28, gap: 8, radius: 20, fill, align: 'CENTER', shadow: shadow(0.12, 12, 30) });
      add(b, T(title, 24, 'Bold', tc, { align: 'CENTER', w: w - 56 }), T(sub, 15, 'Regular', tc, { align: 'CENTER', w: w - 56, opacity: 0.85 }));
      board.appendChild(b); b.x = x; b.y = y; return b;
    };
    const line = (x1, y1, x2, y2, label) => {
      const v = figma.createVector(); v.vectorPaths = [{ windingRule: 'NONE', data: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2 }];
      v.strokes = solid(K.red); v.strokeWeight = 3; v.dashPattern = [12, 8]; board.insertChild(0, v);
      if (label) { const t = pill(label, K.red50, K.red700, { size: 13, py: 6, px: 12 }); board.appendChild(t); t.x = (x1 + x2) / 2 - 90; t.y = (y1 + y2) / 2 - 16; }
    };
    const cx = CW / 2;
    node(cx - 200, 220, 400, 'SJ Life platform', 'Users · orders · screening · prescriptions · appointments · notifications', K.red, K.white);
    node(60, 40, 380, 'Mobile app', 'Customers · iOS / Android · EN / JP', K.ink, K.white);
    node(CW - 440, 40, 380, 'Clinic portal', 'Doctors · consults · prescriptions', K.ink, K.white);
    node(60, 440, 380, 'Admin portal', 'Shop Japan ops · catalog · CMS · push', K.ink, K.white);
    node(CW - 440, 440, 380, 'Pharmacy & delivery', 'Email template · order delivery status', K.paper, K.ink);
    line(440, 110, cx - 200, 270, 'screening, orders, bookings');
    line(CW - 440, 110, cx + 200, 270, 'consult notes, Rx');
    line(440, 510, cx - 200, 330, 'catalog, banners, push');
    line(CW - 440, 510, cx + 200, 330, 'delivery status');
    s.appendChild(board);
  }

  // ---------------------------------------------------------------- 10 IA
  {
    const s = section('10 · Information architecture', K.white);
    header(s, '10', 'Information architecture', 'Mobile app sitemap', 'Five bottom-tab destinations; everything a customer does is at most three taps from Home.');
    const root = AL('VERTICAL', { w: CW, gap: 32, align: 'CENTER' });
    root.appendChild(pill('SJ Life app', K.red, K.white, { size: 20, py: 16, px: 40, style: 'Bold' }));
    const branches = AL('HORIZONTAL', { w: CW, gap: 16, align: 'MIN' });
    const bw = colW(6, 16);
    [['Onboarding', ['Splash', 'Login', 'Register', 'Verify OTP', 'Forgot password']],
     ['Home', ['Offer banners', 'SJ Life program', 'Health screening', 'BMI calculator', 'Weight-loss plans']],
     ['Shop', ['Catalog', 'Category filter', 'Product details', 'Cart', 'Checkout & payment', 'Order tracking']],
     ['Care', ['Book appointment', 'Calendar', 'Video consult', 'Prescriptions', 'Delivery status']],
     ['Products I own', ['Warranty registration', 'Scan / serial no.', 'Receipts (PDF)', 'Support']],
     ['Profile', ['Personal info', 'Health records', 'Addresses', 'Notifications', 'Language EN / JP']]]
      .forEach(([t, items], i) => {
        const c = AL('VERTICAL', { w: bw, gap: 10 });
        c.appendChild(AL('VERTICAL', { w: bw, pad: [16, 12], radius: 14, fill: i % 2 ? K.ink : K.red, align: 'CENTER' }));
        c.children[0].appendChild(T(t, 18, 'Bold', K.white, { align: 'CENTER', w: bw - 24 }));
        items.forEach((it) => { const b = AL('HORIZONTAL', { w: bw, pad: [12, 14], radius: 12, fill: K.paper3 }); b.appendChild(T(it, 15, 'Medium', K.ink, { w: bw - 28 })); c.appendChild(b); });
        branches.appendChild(c);
      });
    root.appendChild(branches);
    s.appendChild(root);
  }

  // ---------------------------------------------------------------- 11 USER FLOWS
  {
    const s = section('11 · User flows', K.paper3);
    header(s, '11', 'User flows', 'Five critical paths', 'Rounded boxes are decisions; red boxes are entry and success points.');
    [['A · Shop & checkout', ['Banner / catalog', 'Product details', '?In stock?', 'Add to cart', 'Address & payment', 'Order confirmed'], K.red],
     ['B · Weight-loss program', ['BMI check', 'Health screening', '?Eligible?', 'Choose plan', 'Doctor consult', 'Rx to pharmacy'], K.red],
     ['C · Appointment', ['Care tab', 'Pick doctor', 'Calendar slot', '?Slot free?', 'Confirm & remind', 'Video consult'], K.ink],
     ['D · Warranty registration', ['My products', 'Scan serial', '?Valid serial?', 'Purchase details', 'Upload receipt', 'Registered + PDF'], K.ink],
     ['E · Clinic prescription (web)', ['Patient queue', 'Review screening', 'Consult notes', '?Prescribe?', 'Pharmacy email', 'Delivery status'], K.deep]]
      .forEach(([t, steps, col]) => {
        const c = card(CW, { pad: 32, gap: 20 });
        add(c, T(t, 22, 'Bold', K.ink), flowRow(steps, CW - 64, col));
        s.appendChild(c);
      });
  }

  // ================================================================ CHAPTER 03
  chapter('03', 'Design', 'A calm, trustworthy health brand inside an energetic shopping brand.');

  // ---------------------------------------------------------------- 12 PRINCIPLES
  {
    const s = section('12 · Principles', K.white);
    header(s, '12', 'Design principles', 'Four rules we checked every screen against');
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['Red for action, never for alarm', 'Shop Japan red marks the one primary action per screen; errors use deep red #A62726 plus an icon and text.'], ['Readable at 60+', 'Body 16–20 px, 48 px tap targets, high contrast on #F4EFF3 surfaces.'], ['Trust before transaction', 'Doctor credentials, pricing and data use are shown before any payment step.'], ['One flow, three views', 'The same order or prescription looks consistent in app, clinic and admin.']]
      .forEach(([t, d], i) => { const c = card(w, { pad: 36, gap: 14, fill: i === 0 ? K.red : K.paper3 }); add(c, T('0' + (i + 1), 40, 'Extra Bold', i === 0 ? K.white : K.red), T(t, 24, 'Bold', i === 0 ? K.white : K.ink, { w: w - 72 }), T(d, 16, 'Regular', i === 0 ? K.red50 : K.grey9, { w: w - 72 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 13 DESIGN SYSTEM
  {
    const s = section('13 · Design system', K.paper3);
    header(s, '13', 'Design system', 'Built from the SJ style guide', 'Primary red #FF0000, secondary #F4EFF3, Clan OT typography, and a shared component library for mobile and web.');
    const scale = (title, list, hexBase) => {
      const c = card(CW, { pad: 36, gap: 18 });
      c.appendChild(T(title, 20, 'Bold', K.ink));
      const r = AL('HORIZONTAL', { w: CW - 72, gap: 0, radius: 16, clip: true });
      const sw = Math.floor((CW - 72) / list.length);
      list.forEach(([hex, lab]) => {
        const light = ['#FFDEDE', '#FFC7C7', '#FFACAC', '#FF9090', '#FDFCFD', '#FBFAFB', '#FAF7F8', '#F8F4F7', '#F6F2F5', '#F4EFF3', '#C8C7C8'].indexOf(hex) >= 0;
        const b = AL('VERTICAL', { w: sw, pad: [60, 14, 16, 14], gap: 4, fill: hex });
        add(b, T(lab, 14, 'Bold', light ? K.ink : K.white), T(hex, 12, 'Medium', light ? K.grey9 : K.white, { opacity: 0.9 }));
        r.appendChild(b);
      });
      c.appendChild(r);
      return c;
    };
    s.appendChild(scale('Primary — Shop Japan Red  #FF0000', RED_SCALE));
    s.appendChild(scale('Secondary — Warm Grey  #F4EFF3', GREY_SCALE));
    const acc = card(CW, { pad: 36, gap: 18 });
    acc.appendChild(T('Accent & status colours', 20, 'Bold', K.ink));
    const ar = AL('HORIZONTAL', { w: CW - 72, gap: 20 });
    const aw = colW(8, 20, CW - 72);
    [['#FF0000', 'Primary'], ['#221E1F', 'Ink'], ['#A62726', 'Error'], ['#D1D3D4', 'Disabled'], ['#76AEDE', 'Info / links'], ['#9DC214', 'Success'], ['#EE88B4', 'Wellness'], ['#F6AC1D', 'Warning / offer']]
      .forEach(([hex, l]) => { const c = AL('VERTICAL', { w: aw, gap: 8 }); const sw = figma.createRectangle(); sw.resize(aw, 96); sw.cornerRadius = 16; sw.fills = solid(hex); add(c, sw, T(l, 15, 'Semi Bold', K.ink), T(hex, 13, 'Medium', K.grey8)); ar.appendChild(c); });
    acc.appendChild(ar);
    s.appendChild(acc);
    const two = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(2, 24);
    const ty = card(w, { pad: 40, gap: 12 });
    ty.appendChild(T('Typography — ' + (clan || 'Clan OT (Inter fallback)'), 20, 'Bold', K.red));
    ty.appendChild(T('Aa', 160, 'Bold', K.ink, { lh: 100 }));
    [['H1', 30], ['H2', 28], ['H3', 26], ['H4', 24], ['H5', 22], ['H6', 20]].forEach(([h, px]) => ty.appendChild(T(h + ' — ' + px + 'px  健康な毎日', px, 'Semi Bold', K.ink)));
    ty.appendChild(T('Body  B1 20 · B2 18 · B3 16 · B4 14 · B5 12   |   Bold · Semi Bold · Medium · Regular', 16, 'Regular', K.grey9, { w: w - 80 }));
    const comp = card(w, { pad: 40, gap: 18 });
    comp.appendChild(T('Core components', 20, 'Bold', K.red));
    const btn = (label, fill, color, stroke) => { const b = AL('HORIZONTAL', { w: w - 80, pad: [16, 24], radius: 10, fill, stroke, justify: 'CENTER' }); b.appendChild(T(label, 18, 'Semi Bold', color)); return b; };
    comp.appendChild(btn('Login', K.red, K.white));
    comp.appendChild(btn('Register', K.white, K.red, K.red));
    comp.appendChild(btn('Disabled', K.silver, K.white));
    const input = AL('HORIZONTAL', { w: w - 80, pad: [16, 20], radius: 10, fill: K.white, stroke: K.grey6 }); input.appendChild(T('✉  Email Address', 17, 'Regular', K.grey8)); comp.appendChild(input);
    const err = AL('VERTICAL', { w: w - 80, gap: 6 }); const ie = AL('HORIZONTAL', { w: w - 80, pad: [16, 20], radius: 10, fill: K.white, stroke: K.deep }); ie.appendChild(T('Phone Number*', 17, 'Regular', K.ink)); add(err, ie, T('⚠  Enter a valid 11-digit number', 14, 'Medium', K.deep)); comp.appendChild(err);
    const chips = AL('HORIZONTAL', { gap: 10, wrap: true }); [['In stock', K.green], ['Offer 80%', K.amber], ['Consult booked', K.blue], ['Wellness', K.pink]].forEach(([l, c]) => chips.appendChild(pill(l, c, K.white, { size: 14 }))); comp.appendChild(chips);
    const tabs = AL('HORIZONTAL', { w: w - 80, pad: 4, radius: 10, fill: K.paper }); const t1 = AL('HORIZONTAL', { w: (w - 88) / 2, pad: [12, 0], radius: 8, justify: 'CENTER' }); t1.appendChild(T('About SJ Life Program', 15, 'Medium', K.ink)); const t2 = AL('HORIZONTAL', { w: (w - 88) / 2, pad: [12, 0], radius: 8, fill: K.red, justify: 'CENTER' }); t2.appendChild(T('About Weight Loss', 15, 'Semi Bold', K.white)); add(tabs, t1, t2); comp.appendChild(tabs);
    add(two, ty, comp); s.appendChild(two); equalize(two);
  }

  // ---------------------------------------------------------------- 14 KEY DESIGN DECISIONS
  {
    const s = section('14 · Key design decisions', K.white, { gap: 120 });
    header(s, '14', 'Key design decisions', 'Four moments that moved the numbers');
    const feature = (eyebrow, title, keys, secs, notes, flip) => {
      const r = AL('HORIZONTAL', { w: CW, gap: 100, align: 'CENTER' });
      const ph = AL('HORIZONTAL', { gap: 32, align: 'CENTER' });
      keys.forEach((k, i) => ph.appendChild(phone('mobile', k, secs, i === 0 ? 360 : 300, k[0])));
      const txt = AL('VERTICAL', { w: CW - 100 - (keys.length > 1 ? 692 : 360), gap: 20 });
      const tw = txt.width;
      add(txt, T(eyebrow, 15, 'Bold', K.red, { ls: 12, upper: true }), T(title, 44, 'Bold', K.ink, { w: tw }));
      notes.forEach((n, i) => txt.appendChild(callout(i + 1, n, tw)));
      if (flip) add(r, txt, ph); else add(r, ph, txt);
      s.appendChild(r);
    };
    feature('Onboarding', 'Login that respects first-time and returning users', [['login'], ['register', 'signup']], ['flow2'], ['Login and Register sit as equal, clearly ranked buttons — no hunting for “sign up”.', 'Register asks only 5 fields; consent text is plain-language, with Terms and Privacy one tap away.', 'Remember-me and show-password reduce failed logins for older users.'], false);
    feature('Home & program', 'Home leads with screening, not selling', [['home'], ['program', 'weightloss', 'aboutsjlife']], ['flow2'], ['Personal greeting (“Hi Yuki-san”) and one hero offer from the current TV campaign.', 'Two big entry cards — Health Screening and Calculate BMI — the lowest-effort way in.', 'Program page uses tabs and checklists so GLP-1 treatment is explained before any price.'], true);
    feature('Commerce', 'A catalog that sells like TV, checks out like an app', [['productdetail', 'details', 'product'], ['cart', 'checkout', 'payment']], ['productcatalog', 'products', 'flow2'], ['Large product imagery and benefit bullets mirror the TV pitch customers already know.', 'Sticky add-to-cart with price and delivery date always visible.', 'Order timeline reuses the same status chips the clinic and admin see.'], false);
    feature('After-sales', 'Warranty registration in three taps', [['warranty', 'registration'], ['warranty', 'success', 'registered']], ['productwarranty', 'warranty'], ['Scan the serial number or type it — validated instantly.', 'Purchase details pre-filled from the order when bought in-app.', 'Success screen issues a PDF certificate and suggests care products.'], true);
  }

  // ---------------------------------------------------------------- 15 FINAL — MOBILE
  {
    const s = section('15 · Final designs — Mobile app', K.paper3, { gap: 72 });
    header(s, '15', 'Final designs', 'Customer mobile app', 'High-fidelity screens from the SJ Mobile App – Latest page, grouped by flow.');
    const groups = [
      ['Onboarding & home', ['flow2'], [['splash'], ['login'], ['register'], ['otp', 'verify'], ['home'], ['bmi', 'calculate']]],
      ['Health screening & weight-loss program', ['flow2'], [['screening'], ['question', 'step'], ['result', 'bmi'], ['program', 'plan'], ['consult', 'doctor'], ['subscription', 'payment']]],
      ['Product catalog & details', ['productcatalog', 'products'], [['catalog'], ['category'], ['detail'], ['cart'], ['checkout'], ['order']]],
      ['Appointments', ['appointment'], [['book'], ['calendar'], ['slot', 'time'], ['confirm'], ['video', 'call'], ['success']]],
      ['Product warranty registration', ['productwarranty', 'warranty'], [['warranty'], ['scan', 'serial'], ['detail'], ['receipt', 'upload'], ['success'], ['pdf', 'certificate']]],
    ];
    const pw = colW(6, 28);
    groups.forEach(([title, secs, list]) => {
      const g = AL('VERTICAL', { w: CW, gap: 28 });
      const head = AL('HORIZONTAL', { gap: 14, align: 'CENTER' }); add(head, dot(14, K.red), T(title, 28, 'Bold', K.ink));
      g.appendChild(head);
      const row = AL('HORIZONTAL', { w: CW, gap: 28, align: 'MIN' });
      list.forEach((k) => row.appendChild(phone('mobile', k, secs, pw, title + ' · ' + k[0])));
      g.appendChild(row);
      s.appendChild(g);
    });
  }

  // ---------------------------------------------------------------- 16 FINAL — CLINIC PORTAL
  {
    const s = section('16 · Final designs — Clinic portal', K.ink, { gap: 64 });
    header(s, '16', 'Clinic portal · web', 'Doctors see the patient, not the paperwork', 'From the SJ Clinic Dashboard page: patient queue, consult view, prescription and pharmacy hand-off.', true);
    s.appendChild(caption(browser('web', ['dashboard', 'patient', 'home'], ['clinic'], CW, 'Clinic dashboard', { url: 'clinic.sjlife.jp/dashboard', ratio: 0.56 }), 'Patient queue', 'Today’s consults, screening flags and pending prescriptions in one table; filters for status and date.', CW, true));
    const row = AL('HORIZONTAL', { w: CW, gap: 32, align: 'MIN' });
    const w = colW(2, 32);
    row.appendChild(caption(browser('web', ['consult', 'video', 'call', 'detail'], ['clinic'], w, 'Video consult', { url: 'clinic.sjlife.jp/consult' }), 'Video consult with screening side panel', 'BMI, answers and history stay visible during the call.', w, true));
    row.appendChild(caption(browser('web', ['prescription', 'rx', 'medicine'], ['clinic'], w, 'Prescription', { url: 'clinic.sjlife.jp/prescribe' }), 'One-click prescription', 'The prescription becomes the order and auto-sends the pharmacy email template.', w, true));
    s.appendChild(row);
    const row2 = AL('HORIZONTAL', { w: CW, gap: 32, align: 'MIN' });
    row2.appendChild(caption(browser('web', ['appointment', 'calendar', 'schedule'], ['clinic'], w, 'Appointments', { url: 'clinic.sjlife.jp/calendar' }), 'Availability calendar', 'Doctors open and block slots that the mobile app books in real time.', w, true));
    row2.appendChild(caption(browser('web', ['orderdelivery', 'delivery', 'order', 'pharmacy'], ['clinic'], w, 'Order delivery status', { url: 'clinic.sjlife.jp/orders' }), 'Order delivery status', 'Before/after selection states show exactly where each medicine shipment is.', w, true));
    s.appendChild(row2);
  }

  // ---------------------------------------------------------------- 17 FINAL — ADMIN PORTAL
  {
    const s = section('17 · Final designs — Admin portal', K.white, { gap: 64 });
    header(s, '17', 'Admin portal · web', 'Ops runs the campaign without a developer', 'From the SJ Admin Dashboard page: KPIs, catalog, users, clinics and notifications.');
    s.appendChild(caption(browser('web', ['dashboard', 'overview', 'home'], ['admin'], CW, 'Admin dashboard', { url: 'admin.sjlife.jp', ratio: 0.56 }), 'KPI dashboard', 'Orders, revenue, new users, consults and delivery issues at a glance.', CW));
    const row = AL('HORIZONTAL', { w: CW, gap: 32, align: 'MIN' });
    const w = colW(3, 32);
    [[['product', 'catalog', 'inventory'], 'Catalog & banners', 'Edit products, prices and TV-campaign banners with live preview.'],
     [['user', 'customer', 'patient'], 'Users & clinics', 'Search, filter and manage customers, doctors and roles.'],
     [['notification', 'push'], 'Notifications', 'Compose targeted push and in-app messages in EN / JP.']]
      .forEach(([k, t, d]) => row.appendChild(caption(browser('web', k, ['admin'], w, t, { url: 'admin.sjlife.jp' }), t, d, w)));
    s.appendChild(row);
    const row2 = AL('HORIZONTAL', { w: CW, gap: 32, align: 'MIN' });
    [[['order'], 'Orders', 'Status pipeline from payment to delivery, with refunds and exports.'], [['report', 'analytics'], 'Reports', 'Campaign and program performance by week.'], [['setting', 'role', 'permission'], 'Settings & roles', 'Role-based access for ops, clinics and pharmacies.']]
      .forEach(([k, t, d]) => row2.appendChild(caption(browser('web', k, ['admin'], w, t, { url: 'admin.sjlife.jp' }), t, d, w)));
    s.appendChild(row2);
  }

  // ---------------------------------------------------------------- 18 LOCALIZATION
  {
    const s = section('18 · Localization', K.paper3, { gap: 56 });
    header(s, '18', 'Localization', 'Designed in English, shipped in Japanese', 'Every screen has a Japanese twin. Layouts use auto-layout and flexible widths so 30–40% longer or shorter strings never break.');
    const row = AL('HORIZONTAL', { w: CW, gap: 28, align: 'MIN' });
    const pw = colW(6, 28);
    [['home'], ['login'], ['product', 'catalog'], ['appointment'], ['warranty'], ['profile', 'setting']].forEach((k) => row.appendChild(caption(phone('jp', k, null, pw, 'JP · ' + k[0]), 'JP · ' + k[0], null, pw)));
    s.appendChild(row);
    const tips = AL('HORIZONTAL', { w: CW, gap: 24 });
    const tw = colW(3, 24);
    [['Type', 'Japanese fallback stack under Clan OT; +10% line-height for kanji legibility.'], ['Formats', 'Dates as 2025年3月14日, ¥ prices with tax-included label, name order family-first.'], ['Tone', 'Polite (です/ます) copy and “-san” honorifics in greetings.']]
      .forEach(([t, d]) => { const c = card(tw, { pad: 32, gap: 10 }); add(c, T(t, 22, 'Bold', K.red), T(d, 17, 'Regular', K.grey9, { w: tw - 64 })); tips.appendChild(c); });
    s.appendChild(tips); equalize(tips);
  }

  // ================================================================ CHAPTER 04
  chapter('04', 'Validation', 'Two usability rounds with customers, doctors and ops.');

  // ---------------------------------------------------------------- 19 TESTING
  {
    const s = section('19 · Usability testing', K.white);
    header(s, '19', 'Usability testing', 'What broke, and how we fixed it', '8 customers (aged 38–67), 3 doctors and 2 ops admins on the Figma prototype, moderated, think-aloud.');
    const list = AL('VERTICAL', { w: CW, gap: 20 });
    const half = (CW - 80 - 24) / 2;
    [['Register felt like a medical form', '5/8 hesitated at phone + consent fields.', 'Cut to 5 fields, moved health questions to screening, rewrote consent in plain language.'],
     ['Program price surprised people', 'Users backed out when cost appeared after the consult.', 'Price range and “what’s included” card shown on the program page before booking.'],
     ['Doctors missed screening flags', 'Flags were in a second tab during calls.', 'Screening summary pinned in a side panel on the consult screen.'],
     ['Ops couldn’t preview banners', 'Banners were published blind and broke on small phones.', 'Live mobile preview and safe-area guides in the banner editor.']]
      .forEach(([t, saw, fix]) => {
        const r = AL('HORIZONTAL', { w: CW, gap: 24, pad: 40, radius: 24, fill: K.paper3, align: 'MIN' });
        const a = AL('VERTICAL', { w: half, gap: 10 });
        add(a, T('FINDING', 13, 'Bold', K.deep, { ls: 12 }), T(t, 24, 'Bold', K.ink, { w: half }), T(saw, 17, 'Regular', K.grey9, { w: half }));
        const b = AL('VERTICAL', { w: half, gap: 10, pad: [0, 0, 0, 24] });
        b.strokes = solid(K.red200); b.strokeLeftWeight = 2; b.strokeTopWeight = 0; b.strokeRightWeight = 0; b.strokeBottomWeight = 0;
        add(b, T('ITERATION', 13, 'Bold', K.green, { ls: 12 }), T(fix, 19, 'Medium', K.ink, { w: half - 24 }));
        add(r, a, b); list.appendChild(r);
      });
    s.appendChild(list);
  }

  // ---------------------------------------------------------------- 20 IMPACT
  {
    const s = section('20 · Impact', grad([K.red, K.deep], 'h'));
    header(s, '20', 'Impact', 'Round 1 → Round 2', 'Prototype benchmarks across both usability rounds. Replace with live analytics after launch.', true);
    const row = AL('HORIZONTAL', { w: CW, gap: 24 });
    const w = colW(4, 24);
    [['58% → 92%', 'Checkout task success'], ['3m 40s → 1m 30s', 'Time to book a consult'], ['61 → 84', 'System Usability Scale (SUS)'], ['15 → 4 min', 'Doctor time per prescription']]
      .forEach(([n, l]) => { const c = card(w, { pad: 40, gap: 12 }); c.fills = solid(K.white, 0.12); add(c, T(n, 42, 'Extra Bold', K.white, { w: w - 80 }), T(l, 18, 'Medium', K.red50, { w: w - 80 })); row.appendChild(c); });
    s.appendChild(row); equalize(row);
  }

  // ---------------------------------------------------------------- 21 LEARNINGS
  {
    const s = section('21 · Learnings', K.white);
    header(s, '21', 'Learnings & next steps', 'What I’d carry into the next health-commerce product');
    const two = AL('HORIZONTAL', { w: CW, gap: 32 });
    const w = colW(2, 32);
    const a = card(w, { fill: K.paper3, pad: 44, gap: 18 });
    a.appendChild(T('Learnings', 30, 'Bold', K.ink));
    a.appendChild(bulletList(['Designing the clinic and admin views alongside the app kept one source of truth for every order.', 'In health, trust cues are conversion features — not decoration.', 'Older users were the best test of clarity; fixes for them helped everyone.', 'Localization is a layout problem first, a translation problem second.'], w - 88, K.grey9, 18));
    const b = card(w, { fill: K.ink, pad: 44, gap: 18 });
    b.appendChild(T('Next steps', 30, 'Bold', K.white));
    b.appendChild(bulletList(['Progress tracking with weight logs and coaching check-ins.', 'Re-order and subscription for consumables.', 'Pharmacy-side portal to replace the email template.', 'Accessibility audit with VoiceOver / TalkBack in Japanese.'], w - 88, K.grey6, 18));
    add(two, a, b); s.appendChild(two); equalize(two);
  }

  // ---------------------------------------------------------------- 22 THANK YOU
  {
    const s = section('22 · Thank you', K.red, { pt: 180, pb: 120, gap: 28, clip: true });
    s.counterAxisAlignItems = 'CENTER';
    s.appendChild(logoMark(140, true));
    s.appendChild(T('Thank you for scrolling', 72, 'Bold', K.white, { align: 'CENTER', w: CW }));
    s.appendChild(T('明日を、もっと、ハッピーに！  —  Let’s design healthier, happier tomorrows.', 26, 'Regular', K.red50, { align: 'CENTER', w: CW }));
    const credits = AL('HORIZONTAL', { w: CW, gap: 0, pad: [32, 0] });
    credits.strokes = solid(K.white, 0.3); credits.strokeTopWeight = 1; credits.strokeBottomWeight = 1; credits.strokeLeftWeight = 0; credits.strokeRightWeight = 0;
    [['Design', 'Saikiran Jennay · Lead UX/UI'], ['Client', 'Shop Japan · SJ Life'], ['Tools', 'Figma · FigJam · Maze'], ['Year', '2027']]
      .forEach(([k, v]) => { const c = AL('VERTICAL', { w: CW / 4, gap: 6 }); add(c, T(k, 13, 'Medium', K.red100, { upper: true, ls: 10 }), T(v, 18, 'Semi Bold', K.white)); credits.appendChild(c); });
    s.appendChild(credits);
    const mark = T('SJ Life', 300, 'Extra Bold', K.white, { lh: 100, ls: -5 });
    mark.fills = []; mark.strokes = solid(K.white, 0.35); mark.strokeWeight = 2;
    s.appendChild(mark);
  }

  return main;
}

// edit notes + benchmark reference next to the case study (delete before publishing)
function notes(m) {
  const n = AL('VERTICAL', { w: 520, pad: 32, gap: 12, radius: 16, fill: '#FFF7CC', name: '_casestudy2027 edit notes (delete before publishing)' });
  n.appendChild(T('Before you publish — please verify', 22, 'Bold', '#3B2F00', { w: 456 }));
  n.appendChild(T('Research numbers, quotes, persona names, timeline and impact metrics are realistic placeholders written from the screens. Replace them with your real data. Screens are matched by frame/section name; swap any clone that isn’t the best example.', 16, 'Regular', '#3B2F00', { w: 456 }));
  n.appendChild(T('Found: ' + POOLS.mobile.length + ' mobile, ' + POOLS.web.length + ' web, ' + POOLS.jp.length + ' Japanese screens.', 15, 'Semi Bold', '#3B2F00', { w: 456 }));
  if (missing.length) n.appendChild(T('Not found automatically (placeholder inserted — paste your frame in):\n• ' + missing.join('\n• '), 15, 'Medium', '#7A1F00', { w: 456 }));
  else n.appendChild(T('All screens were found and cloned automatically.', 16, 'Medium', '#14532D', { w: 456 }));
  figma.currentPage.appendChild(n); n.x = m.x - 600; n.y = m.y;

  const ref = AL('VERTICAL', { w: 520, pad: 32, gap: 14, radius: 16, fill: K.white, stroke: K.line, name: '_casestudy2027 benchmark analysis' });
  ref.appendChild(T('Benchmark — patterns from top e-commerce & telehealth case studies', 22, 'Bold', K.ink, { w: 456 }));
  ref.appendChild(T('Scanned Behance / Contra / Medium e-commerce studies (fashion, skincare, marketplace, artisan footwear with admin panel) and GLP-1 telehealth DTC research.', 15, 'Regular', K.grey9, { w: 456 }));
  [['Problem | Solution | Result up front', '00b TL;DR'], ['Role + skills chips', '01 Overview'], ['Competitor feature matrix', '05 Benchmark'], ['Persona with needs / frustrations', '06 Personas'], ['Journey map with emotion curve', '08 Journey'], ['Ecosystem diagram for multi-app products', '09 Ecosystem'], ['Sitemap + decision-point flows', '10–11'], ['Style guide → design system board', '13 Design system'], ['Feature story + numbered callouts', '14 Decisions'], ['Mobile + web + admin final screens', '15–17'], ['Localization board', '18'], ['Finding → iteration pairs', '19 Testing'], ['Before/after metrics', '20 Impact']]
    .forEach(([p, w]) => { const r = AL('HORIZONTAL', { w: 456, gap: 12, align: 'MIN' }); add(r, T('✓', 15, 'Bold', K.green), T(p, 15, 'Medium', K.ink, { w: 270 }), T('→ ' + w, 14, 'Semi Bold', K.red, { w: 140 })); ref.appendChild(r); });
  figma.currentPage.appendChild(ref); ref.x = m.x - 600; ref.y = n.y + n.height + 40;
}

build()
  .then((m) => {
    notes(m);
    figma.currentPage.selection = [m];
    figma.viewport.scrollAndZoomIntoView([m]);
    figma.closePlugin('casestudy2027 created on its own page' + (missing.length ? ' — ' + missing.length + ' screen(s) need a manual paste (see yellow note)' : ''));
  })
  .catch((e) => { figma.closePlugin('casestudy2027 failed: ' + (e && e.message ? e.message : e)); });
