// casestudy2027 builder: Mr Yoda LIMS end-to-end UX case study
// Run in the Mr_Yoda_LIMS_application_case-study file, on the page where you want it
// (for example "UX Document/IA/Userflowa/UX"): Plugins > Development > casestudy2027 builder (LIMS).
//
// It builds, on the CURRENT page, to the right of your existing work:
//   1. A section "LIMS 2.0 · Revamped screens + prototype" with 13 screens (1440×900),
//      wired as a clickable end-to-end prototype (flow "LIMS end-to-end").
//   2. A 1920 px frame "casestudy2027": the full Behance-style case study.
// Your original frames are never changed. Old screens are cloned (copied) for "Before".

const W = 1920, PAD = 160, CW = W - PAD * 2;
const SW = 1440, SH = 900;                  // screen size
const OLD_SCREENS_SECTION = '2456:73641';   // Frontdesk module › "Old screens"
const NEW_REG_FRAME_HINT = 'New Registration';
const ORDER_CREATION_SECTION = '1631:186566'; // Frontdesk module › "Oder Creation"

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
const shadow = (a = 0.18, y = 18, r = 40) => [{ type: 'DROP_SHADOW', color: { r: 0.08, g: 0.12, b: 0.2, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

// story (dark) + product (light) tokens
const K = {
  bg: '#04070D', bg2: '#0A1222', card: '#0B1628', line: '#1B2C45', cyan: '#41D8FF', blue: '#2F7BFF',
  text: '#EEF3FA', soft: '#C3CEDD', mute: '#8592A8', red: '#FF6B6B', green: '#3DDC97', amber: '#FFB547', violet: '#A78BFA', pink: '#FF8FA3',
};
const P = {
  bg: '#F4F6FA', surface: '#FFFFFF', ink: '#142033', ink2: '#4A5870', ink3: '#8190A6', line: '#E2E7EF', head: '#F8FAFC',
  primary: '#1D5BD8', primary50: '#EAF1FF', teal: '#0E9F8E', teal50: '#E3F6F3', amber: '#C97A06', amber50: '#FFF4DF',
  red: '#D23C3C', red50: '#FDEAEA', violet: '#6C4AD6', violet50: '#F0ECFF', navy: '#0F1D36', grey50: '#EEF1F5',
};
const TONE = { g: [P.teal50, P.teal], a: [P.amber50, P.amber], r: [P.red50, P.red], b: [P.primary50, P.primary], v: [P.violet50, P.violet], n: [P.grey50, P.ink2] };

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
  if (o.stroke) { f.strokes = solid(o.stroke, o.strokeOpacity == null ? 1 : o.strokeOpacity); f.strokeWeight = o.strokeW || 1; if (o.dash) f.dashPattern = [6, 5]; }
  if (o.align) f.counterAxisAlignItems = o.align;
  if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.wrapGap == null ? f.itemSpacing : o.wrapGap; }
  if (o.shadow) f.effects = o.shadow;
  f.clipsContent = !!o.clip;
  if (o.name) f.name = o.name;
  return f;
}
// fixed-size auto-layout frame
function FX(dir, w, h, o) {
  const f = AL(dir, o);
  f.resize(w, h);
  f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED';
  return f;
}
const colW = (n, gap, total) => Math.floor(((total || CW) - gap * (n - 1)) / n);
function add(parent) { for (let i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]); return parent; }
function T(str, size, style, color, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = { family: 'Inter', style: style || 'Regular' };
  t.characters = String(str);
  t.fontSize = size || 16;
  t.fills = solid(color || P.ink, o.opacity == null ? 1 : o.opacity);
  t.lineHeight = { unit: 'PERCENT', value: o.lh || (size >= 40 ? 108 : 145) };
  if (size >= 32) t.letterSpacing = { unit: 'PERCENT', value: -2 };
  if (o.ls != null) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.upper) t.textCase = 'UPPER';
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.mono) t.fontName = { family: 'Inter', style: 'Medium' };
  if (o.w) { t.resize(o.w, Math.max(1, t.height)); t.textAutoResize = 'HEIGHT'; }
  if (o.name) t.name = o.name;
  return t;
}
function equalize(row) {
  let h = 0;
  row.children.forEach((c) => { h = Math.max(h, c.height); });
  row.children.forEach((c) => { if (c.type === 'FRAME' && c.layoutMode === 'VERTICAL') { c.primaryAxisSizingMode = 'FIXED'; c.resize(c.width, h); } });
}

/* =========================================================
   PRODUCT UI KIT (light)
   ========================================================= */
const CTA = [];   // [node, targetScreenKey]
let TENANT_BTNS = [];

function btn(label, kind, o) {
  o = o || {};
  const k = kind || 'p';
  const fill = k === 'p' ? P.primary : k === 'teal' ? P.teal : k === 'red' ? P.red : P.surface;
  const color = (k === 's' || k === 'g') ? (k === 'g' ? P.primary : P.ink) : '#FFFFFF';
  const b = AL('HORIZONTAL', { pad: [0, o.px || 16], radius: 8, fill: k === 'g' ? null : fill, stroke: k === 's' ? P.line : null, align: 'CENTER', justify: 'CENTER', name: 'Button / ' + label });
  b.resize(o.w || 10, o.h || 38);
  b.counterAxisSizingMode = 'FIXED';
  b.primaryAxisSizingMode = o.w ? 'FIXED' : 'AUTO';
  b.appendChild(T(label, o.size || 14, 'Semi Bold', color));
  if (o.go) { b.name = 'CTA → ' + o.go; CTA.push([b, o.go]); }
  return b;
}
function chip(txt, tone, dot) {
  const [bg, fg] = TONE[tone || 'n'];
  const c = AL('HORIZONTAL', { pad: [3, 9], radius: 999, fill: bg, gap: 6, align: 'CENTER', name: 'Chip / ' + txt });
  if (dot !== false) { const d = figma.createEllipse(); d.resize(6, 6); d.fills = solid(fg); c.appendChild(d); }
  c.appendChild(T(txt, 11.5, 'Semi Bold', fg));
  return c;
}
function fchip(txt, on, count) {
  const c = AL('HORIZONTAL', { pad: [5, 11], radius: 999, fill: on ? P.ink : P.surface, stroke: on ? null : P.line, gap: 6, align: 'CENTER' });
  c.appendChild(T(txt, 12.5, 'Medium', on ? '#FFFFFF' : P.ink2));
  if (count != null) { const b = AL('HORIZONTAL', { pad: [0, 6], radius: 999, fill: on ? '#33415A' : P.bg }); b.appendChild(T(String(count), 11, 'Semi Bold', on ? '#FFFFFF' : P.ink2)); c.appendChild(b); }
  return c;
}
function panel(w, title, sub, right) {
  const p = AL('VERTICAL', { w, radius: 12, fill: P.surface, stroke: P.line, clip: true, name: 'Panel / ' + (title || '') });
  if (title) {
    const h = AL('HORIZONTAL', { w, pad: [14, 16], align: 'CENTER', justify: 'SPACE_BETWEEN', gap: 12 });
    h.strokes = solid(P.line); h.strokeTopWeight = 0; h.strokeLeftWeight = 0; h.strokeRightWeight = 0; h.strokeBottomWeight = 1;
    const tt = AL('VERTICAL', { gap: 2 }); tt.appendChild(T(title, 15, 'Bold', P.ink)); if (sub) tt.appendChild(T(sub, 12, 'Regular', P.ink3));
    add(h, tt, right);
    p.appendChild(h);
  }
  const body = AL('VERTICAL', { w, pad: 16, gap: 12 });
  p.appendChild(body);
  return { p, body, iw: w - 32 };
}
function field(w, label, value, state, req) {
  const f = AL('VERTICAL', { w, gap: 5 });
  f.appendChild(T(label + (req ? ' *' : ''), 12, 'Semi Bold', P.ink2));
  const i = FX('HORIZONTAL', w, 38, { pad: [0, 12], radius: 8, fill: P.surface, stroke: state === 'ok' ? P.teal : state === 'focus' ? P.primary : P.line, strokeW: state === 'focus' ? 2 : 1, align: 'CENTER', justify: 'SPACE_BETWEEN' });
  const parts = String(value).split('|');
  i.appendChild(T(parts[0], 13.5, 'Regular', state === 'ph' ? P.ink3 : P.ink));
  if (parts[1]) i.appendChild(T(parts[1], 12, 'Medium', state === 'ok' ? P.teal : P.ink3));
  f.appendChild(i);
  return f;
}
function fieldGrid(w, cols, items) {
  const g = AL('HORIZONTAL', { w, gap: 14, wrap: true, wrapGap: 14 });
  const cw = colW(cols, 14, w);
  items.forEach((it) => g.appendChild(field(cw * (it[4] || 1) + 14 * ((it[4] || 1) - 1), it[0], it[1], it[2], it[3])));
  return g;
}
function seg(options, on) {
  const s = AL('HORIZONTAL', { radius: 8, stroke: P.line, clip: true, fill: P.surface });
  options.forEach((o, i) => { const c = AL('HORIZONTAL', { pad: [9, 14], fill: i === on ? P.primary50 : null }); c.appendChild(T(o, 13, i === on ? 'Semi Bold' : 'Regular', i === on ? P.primary : P.ink2)); s.appendChild(c); });
  return s;
}
function banner(w, txt, tone) {
  const map = { g: [P.teal50, '#075E54'], b: [P.primary50, '#163E8C'], a: [P.amber50, '#7A4A05'], r: [P.red50, '#8A1F1F'] };
  const [bg, fg] = map[tone || 'b'];
  const b = AL('HORIZONTAL', { w, pad: [11, 14], radius: 8, fill: bg });
  b.appendChild(T(txt, 13, 'Medium', fg, { w: w - 28 }));
  return b;
}
function disclose(w, left, right) {
  const d = AL('HORIZONTAL', { w, pad: [11, 14], radius: 8, stroke: P.line, dash: true, justify: 'SPACE_BETWEEN', align: 'CENTER' });
  add(d, T(left, 12.5, 'Regular', P.ink2, { w: w - 200 }), T(right, 12.5, 'Semi Bold', P.primary));
  return d;
}
function kpis(w, items) {
  const row = AL('HORIZONTAL', { w, gap: 14 });
  const cw = colW(items.length, 14, w);
  items.forEach(([label, val, delta, tone]) => {
    const k = AL('VERTICAL', { w: cw, pad: [14, 16], gap: 4, radius: 12, fill: P.surface, stroke: P.line });
    add(k, T(label, 12, 'Regular', P.ink3), T(val, 24, 'Bold', P.ink), T(delta, 11.5, 'Semi Bold', tone === 'r' ? P.red : P.teal));
    row.appendChild(k);
  });
  return row;
}
// table: cols = [[header, weight, align]], rows = [[cell...]] (cell = string | () => node)
function table(w, cols, rows, selRows) {
  const t = AL('VERTICAL', { w, name: 'Table' });
  const tw = cols.reduce((s, c) => s + c[1], 0);
  const widths = cols.map((c) => Math.floor(w * c[1] / tw));
  const mk = (cells, head, sel) => {
    const r = AL('HORIZONTAL', { w, fill: head ? P.head : (sel ? P.primary50 : P.surface) });
    r.strokes = solid(P.line); r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1;
    cells.forEach((c, i) => {
      const cell = FX('HORIZONTAL', widths[i], head ? 34 : 44, { pad: [0, 12], align: 'CENTER', justify: cols[i][2] === 'r' ? 'MAX' : 'MIN', clip: true });
      if (typeof c === 'function') cell.appendChild(c());
      else cell.appendChild(T(c, head ? 11 : 13, head ? 'Semi Bold' : 'Regular', head ? P.ink3 : P.ink, { upper: head, ls: head ? 4 : 0 }));
      r.appendChild(cell);
    });
    return r;
  };
  t.appendChild(mk(cols.map((c) => c[0]), true));
  rows.forEach((r, i) => t.appendChild(mk(r, false, selRows && selRows.indexOf(i) >= 0)));
  return t;
}
const who = (name, sub) => () => { const v = AL('VERTICAL', { gap: 0 }); add(v, T(name, 13, 'Semi Bold', P.ink), T(sub, 11, 'Regular', P.ink3)); return v; };
const bold = (s, color) => () => T(s, 13, 'Semi Bold', color || P.ink);
function stepper(w, cur) {
  const s = AL('HORIZONTAL', { w, gap: 10, align: 'CENTER', name: 'Stepper' });
  const steps = ['Patient', 'Investigations', 'Payment', 'Barcode & TRF'];
  const sw = colW(4, 10, w);
  steps.forEach((l, i) => {
    const st = AL('HORIZONTAL', { w: sw, gap: 8, align: 'CENTER' });
    const dot = FX('HORIZONTAL', 22, 22, { radius: 11, align: 'CENTER', justify: 'CENTER', fill: i < cur ? P.teal : P.surface, stroke: i < cur ? null : i === cur ? P.primary : P.line, strokeW: 2 });
    if (i < cur) dot.appendChild(T('✓', 11, 'Bold', '#FFFFFF'));
    add(st, dot, T(l, 13, i === cur ? 'Bold' : 'Medium', i <= cur ? P.ink : P.ink3));
    const bar = figma.createRectangle(); bar.resize(Math.max(10, sw - 190), 2); bar.fills = solid(i < cur ? P.teal : P.line);
    if (i < 3) st.appendChild(bar);
    s.appendChild(st);
  });
  return s;
}
function tube(w, color, title, sub, right, hl) {
  const t = AL('HORIZONTAL', { w, pad: 12, gap: 12, radius: 10, stroke: hl === 'ok' ? P.teal : hl === 'on' ? P.primary : P.line, fill: hl === 'on' ? P.primary50 : P.surface, align: 'CENTER' });
  if (color) { const cap = figma.createRectangle(); cap.resize(14, 32); cap.cornerRadius = 4; cap.fills = solid(color); t.appendChild(cap); }
  const v = AL('VERTICAL', { gap: 1 }); add(v, T(title, 13.5, 'Semi Bold', P.ink), T(sub, 11.5, 'Regular', P.ink3));
  t.appendChild(v);
  if (right) { const sp = figma.createFrame(); sp.fills = []; sp.resize(1, 1); t.appendChild(sp); sp.layoutGrow = 1; t.appendChild(right); }
  return t;
}
function barcode(w, h) {
  const b = AL('HORIZONTAL', { gap: 2, align: 'MAX', name: 'Barcode' });
  const pat = [1, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2];
  let x = 0;
  for (let i = 0; x < (w || 110); i++) { const r = figma.createRectangle(); const bw = pat[i % pat.length]; r.resize(bw, h || 26); r.fills = solid(P.ink); b.appendChild(r); x += bw + 2; }
  return b;
}
function summary(w, rows, total, totalColor) {
  const v = AL('VERTICAL', { w, gap: 8 });
  rows.forEach(([a, b]) => { const r = AL('HORIZONTAL', { w, justify: 'SPACE_BETWEEN' }); add(r, T(a, 13, 'Regular', P.ink2), T(b, 13, 'Medium', P.ink)); v.appendChild(r); });
  const r = AL('HORIZONTAL', { w, justify: 'SPACE_BETWEEN', pad: [10, 0, 0, 0] });
  r.strokes = solid(P.line); r.strokeTopWeight = 1; r.strokeBottomWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.dashPattern = [4, 4];
  add(r, T(total[0], 16, 'Bold', P.ink), T(total[1], 16, 'Bold', totalColor || P.ink));
  v.appendChild(r);
  return v;
}
function toast(txt) {
  const t = AL('HORIZONTAL', { pad: [12, 16], gap: 10, radius: 10, fill: P.navy, align: 'CENTER', shadow: shadow(0.35, 14, 30), name: 'Toast' });
  const d = FX('HORIZONTAL', 20, 20, { radius: 10, fill: P.teal, align: 'CENTER', justify: 'CENTER' }); d.appendChild(T('✓', 11, 'Bold', '#FFFFFF'));
  add(t, d, T(txt, 13, 'Medium', '#FFFFFF'));
  return t;
}

/* ---------- app shell: rail + header + main + footer ---------- */
const CENTERS = [['Ameerpet', 'Hyderabad · HQ lab'], ['Khammam', 'Collection centre'], ['Vizag', 'Processing lab'], ['Kukatpally', 'Collection centre']];
const NAV = [['DB', 'Dashboard'], ['FO', 'Front office'], ['SM', 'Sample management'], ['LB', 'Laboratory'], ['AP', 'Approvals'], ['RD', 'Report dispatch'], ['LM', 'Laboratory master']];
const MAIN_W = SW - 72 - 48;   // 1320 content width

function shell(name, o) {
  const root = FX('HORIZONTAL', SW, SH, { fill: P.bg, clip: true, name });
  // rail
  const rail = FX('VERTICAL', 72, SH, { fill: P.navy, pad: [14, 0], gap: 8, align: 'CENTER', name: 'Rail' });
  const logo = FX('HORIZONTAL', 42, 42, { radius: 11, fill: grad(['#3B82F6', '#14B8A6'], 'h'), align: 'CENTER', justify: 'CENTER' });
  logo.appendChild(T('Y', 17, 'Extra Bold', '#FFFFFF'));
  rail.appendChild(logo);
  const sp0 = figma.createFrame(); sp0.resize(1, 10); sp0.fills = []; rail.appendChild(sp0);
  NAV.concat([['AD', 'Admin']]).forEach(([ab, label]) => {
    const on = o.nav === ab;
    const it = FX('HORIZONTAL', 48, 48, { radius: 11, fill: on ? '#21407A' : null, align: 'CENTER', justify: 'CENTER', name: 'Nav / ' + label });
    it.appendChild(T(ab, 12, 'Bold', on ? '#FFFFFF' : '#8EA3C4'));
    rail.appendChild(it);
  });
  root.appendChild(rail);
  // column
  const col = AL('VERTICAL', { name: 'Column' });
  root.appendChild(col); col.layoutSizingHorizontal = 'FILL'; col.layoutSizingVertical = 'FILL';
  const head = FX('HORIZONTAL', SW - 72, 64, { fill: P.surface, pad: [0, 24], gap: 14, align: 'CENTER', name: 'Header' });
  head.strokes = solid(P.line); head.strokeTopWeight = 0; head.strokeLeftWeight = 0; head.strokeRightWeight = 0; head.strokeBottomWeight = 1;
  head.appendChild(T(o.crumb, 13, 'Medium', P.ink3));
  const search = FX('HORIZONTAL', 400, 38, { radius: 8, fill: P.bg, stroke: P.line, pad: [0, 12], align: 'CENTER', justify: 'SPACE_BETWEEN' });
  add(search, T('Search visit no, SIN, patient, mobile, UHID…', 12.5, 'Regular', P.ink3), T('Ctrl K', 11, 'Medium', P.ink3));
  head.appendChild(search);
  const grow = figma.createFrame(); grow.fills = []; grow.resize(1, 1); head.appendChild(grow); grow.layoutGrow = 1;
  const ten = AL('HORIZONTAL', { pad: [9, 12], gap: 8, radius: 8, stroke: P.line, fill: P.surface, align: 'CENTER', name: 'Centre switcher' });
  const tdot = figma.createEllipse(); tdot.resize(8, 8); tdot.fills = solid(P.teal);
  add(ten, tdot, T(CENTERS[o.center || 0][0], 13, 'Semi Bold', P.ink), T('· Mr Yoda Labs  ▾', 12, 'Regular', P.ink3));
  head.appendChild(ten); TENANT_BTNS.push(ten);
  const bell = FX('HORIZONTAL', 38, 38, { radius: 8, stroke: P.line, align: 'CENTER', justify: 'CENTER' }); const bi = figma.createEllipse(); bi.resize(14, 14); bi.fills = []; bi.strokes = solid(P.ink2); bi.strokeWeight = 1.6; bell.appendChild(bi);
  head.appendChild(bell);
  const u = o.user || ['Priya S.', 'Front office'];
  const user = AL('HORIZONTAL', { gap: 8, align: 'CENTER' });
  const av = FX('HORIZONTAL', 34, 34, { radius: 17, fill: '#DBE6FF', align: 'CENTER', justify: 'CENTER' });
  av.appendChild(T(u[0].split(' ').map((x) => x[0]).join('').slice(0, 2), 12, 'Bold', P.primary));
  const un = AL('VERTICAL'); add(un, T(u[0], 13, 'Semi Bold', P.ink), T(u[1], 11, 'Regular', P.ink3));
  add(user, av, un); head.appendChild(user);
  col.appendChild(head);
  const main = AL('VERTICAL', { pad: [20, 24], gap: 16, name: 'Main', clip: true });
  col.appendChild(main); main.layoutSizingHorizontal = 'FILL'; main.layoutSizingVertical = 'FILL';
  const foot = FX('HORIZONTAL', SW - 72, 32, { fill: P.surface, pad: [0, 24], align: 'CENTER', justify: 'SPACE_BETWEEN', name: 'Footer' });
  foot.strokes = solid(P.line); foot.strokeTopWeight = 1; foot.strokeBottomWeight = 0; foot.strokeLeftWeight = 0; foot.strokeRightWeight = 0;
  add(foot, T('© 2026 Mr Yoda Labs · LIMS v2.0', 11, 'Regular', P.ink3), T('Support · Privacy · Terms', 11, 'Regular', P.ink3));
  col.appendChild(foot);
  return { root, main };
}
function titleRow(title, sub, actions) {
  const r = AL('HORIZONTAL', { w: MAIN_W, justify: 'SPACE_BETWEEN', align: 'CENTER' });
  const tt = AL('VERTICAL', { gap: 2 }); add(tt, T(title, 22, 'Bold', P.ink), T(sub, 13, 'Regular', P.ink3));
  const a = AL('HORIZONTAL', { gap: 8, align: 'CENTER' }); (actions || []).forEach((x) => a.appendChild(x));
  add(r, tt, a);
  return r;
}
function two(leftW) {
  const row = AL('HORIZONTAL', { w: MAIN_W, gap: 16 });
  const L = AL('VERTICAL', { w: leftW, gap: 16 });
  const R = AL('VERTICAL', { w: MAIN_W - leftW - 16, gap: 16 });
  add(row, L, R);
  return { row, L, R, lw: leftW, rw: MAIN_W - leftW - 16 };
}
function pinToast(root, txt) {
  const t = toast(txt);
  root.appendChild(t); t.layoutPositioning = 'ABSOLUTE'; t.x = SW - t.width - 28; t.y = SH - t.height - 48;
}

/* =========================================================
   SCREENS
   ========================================================= */
const S = {};

S.login = () => {
  const root = FX('HORIZONTAL', SW, SH, { fill: P.surface, clip: true, name: '01 · Sign in' });
  const art = FX('VERTICAL', 780, SH, { fill: grad(['#0F1D36', '#14305E', '#0E5A60']), pad: 64, justify: 'SPACE_BETWEEN' });
  const brand = AL('HORIZONTAL', { gap: 10, align: 'CENTER' });
  const lg = FX('HORIZONTAL', 42, 42, { radius: 11, fill: grad(['#3B82F6', '#14B8A6'], 'h'), align: 'CENTER', justify: 'CENTER' }); lg.appendChild(T('Y', 17, 'Extra Bold', '#FFFFFF'));
  add(brand, lg, T('Mr Yoda LIMS', 18, 'Bold', '#FFFFFF'));
  const mid = AL('VERTICAL', { gap: 16 });
  add(mid, T('One lab OS for every branch.', 48, 'Bold', '#FFFFFF', { w: 560 }), T('Register patients, track every sample by barcode, validate results from analysers and deliver reports to patients on WhatsApp in minutes.', 16, 'Regular', '#B9C8E2', { w: 520 }));
  const stats = AL('HORIZONTAL', { gap: 40 });
  [['4', 'Centres on one tenant'], ['10', 'Role-based workspaces'], ['1', 'Patient record']].forEach(([a, b]) => { const s = AL('VERTICAL'); add(s, T(a, 30, 'Bold', '#FFFFFF'), T(b, 12, 'Regular', '#9FB2D3')); stats.appendChild(s); });
  add(art, brand, mid, stats);
  const form = FX('VERTICAL', SW - 780, SH, { pad: [0, 110], gap: 18, justify: 'CENTER' });
  const fw = SW - 780 - 220;
  add(form, T('Sign in', 30, 'Bold', P.ink), T('Use your staff ID. Your workspace opens for your role and centre.', 14, 'Regular', P.ink3),
    field(fw, 'Staff ID or email', 'priya.s@mryoda.in', 'ok'), field(fw, 'Password', '••••••••••|Show'), field(fw, 'Centre', 'Ameerpet · Hyderabad HQ|▾', 'focus'));
  const roles = AL('VERTICAL', { gap: 6 }); const rr = AL('HORIZONTAL', { gap: 6 });
  add(rr, chip('Front office', 'b', false), chip('Customer care', 'n', false), chip('Home collection', 'n', false));
  add(roles, T('Your role (auto-detected)', 12, 'Semi Bold', P.ink2), rr);
  add(form, roles, btn('Sign in to Front office →', 'p', { w: fw, h: 46, size: 15, go: 'orders' }), T('Protected by SSO + 2FA · Session locks after 15 min idle · All actions audited', 12, 'Regular', P.ink3));
  add(root, art, form);
  return root;
};

S.orders = () => {
  const { root, main } = shell('02 · Work orders', { nav: 'FO', crumb: 'Front office / Work orders' });
  main.appendChild(titleRow('Work orders', 'Today · 22 Jan 2026 · Ameerpet', [btn('Export', 's'), btn('Bulk action ▾', 's'), btn('+ New work order', 'p', { go: 'register' })]));
  main.appendChild(kpis(MAIN_W, [['Patients today', '148', '+12% vs last Thu'], ['Net amount', '₹2,84,500', '+8.4%'], ['Pending payments', '₹19,240', '11 orders', 'r'], ['Samples in transit', '36', '2 runs to Vizag'], ['TAT on track', '94%', 'Target 90%']]));
  const pn = panel(MAIN_W);
  const fl = AL('HORIZONTAL', { w: pn.iw, justify: 'SPACE_BETWEEN', align: 'CENTER' });
  const fa = AL('HORIZONTAL', { gap: 8 }); [['All', 1, 148], ['Full paid', 0, 119], ['Partial', 0, 9], ['Unpaid', 0, 2], ['Credit', 0, 14], ['Edited', 0, 3], ['Refund', 0, 1]].forEach(([a, on, n]) => fa.appendChild(fchip(a, on, n)));
  const fb = AL('HORIZONTAL', { gap: 8 }); ['22/01/26 – 22/01/26 ▾', 'All users ▾', 'Panel ▾'].forEach((x) => fb.appendChild(fchip(x)));
  add(fl, fa, fb); pn.body.appendChild(fl);
  const stTone = { 'Report sent': 'g', 'In lab': 'b', Collected: 'v', 'Awaiting approval': 'a', Registered: 'n', Cancelled: 'r' };
  const rows = [
    ['MYD968', '10924929', 'Mr. Oliver Twist', '28Y · M', '98767 67676', '₹1,000', '₹0', 'g', 'Full paid', 'Report sent'],
    ['MYD969', '10924930', 'Ms. Ananya Rao', '34Y · F', '98490 11223', '₹2,450', '₹450', 'a', 'Partial', 'In lab'],
    ['MYD970', '10924931', 'Mr. Ravi Kumar', '52Y · M', '90000 44120', '₹3,800', '₹3,800', 'r', 'Unpaid', 'Collected'],
    ['MYD971', '10924932', 'Mrs. Lakshmi D.', '61Y · F', '97011 88990', '₹1,650', '₹0', 'v', 'Credit', 'Awaiting approval'],
    ['MYD972', '10924933', 'Mr. Arjun Mehta', '19Y · M', '99887 76655', '₹700', '₹0', 'g', 'Full paid', 'Registered'],
    ['MYD973', '10924934', 'Ms. Fatima Khan', '27Y · F', '91234 56780', '₹5,200', '₹0', 'b', 'Edited', 'In lab'],
    ['MYD974', '10924935', 'Mr. John Peter', '45Y · M', '93456 12345', '₹980', '₹0', 'n', 'Refunded', 'Cancelled'],
  ].map((o) => [o[0], o[1], who(o[2], o[3]), o[4], o[5], o[6], () => chip(o[8], o[7]), () => chip(o[9], stTone[o[9]], false), 'Dr. Mayuka', '⋯']);
  pn.body.appendChild(table(pn.iw, [['Visit', 8], ['SIN no', 9], ['Patient', 15], ['Mobile', 11], ['Net', 8, 'r'], ['Due', 8, 'r'], ['Payment', 10], ['Stage', 13], ['Doctor', 10], ['', 4]], rows));
  pn.body.appendChild(T('Showing 7 of 148 · row actions: View · Edit info · Receipt · Dept slip · Send on WhatsApp / SMS / Email', 12, 'Regular', P.ink3));
  main.appendChild(pn.p);
  return root;
};

S.register = () => {
  const { root, main } = shell('03 · New registration', { nav: 'FO', crumb: 'Front office / Work orders / New work order' });
  main.appendChild(stepper(MAIN_W, 0));
  const t = two(900);
  const a = panel(t.lw, 'Find or register patient', 'Search first: 7 in 10 visits are returning patients', seg(['Walk-in', 'Home collection', 'Pre-booked', 'B2B client'], 0));
  add(a.body, banner(a.iw, 'Mobile 98490 11223 matched 1 family · 3 patients. Pick one or add a new member.', 'b'),
    fieldGrid(a.iw, 3, [['Mobile no', '+91 98490 11223|✓ verified', 'ok', 1], ['Patient name', 'Ananya Rao', 'focus', 1], ['UHID', 'UH-2026-004812|auto'], ['DOB / Age', '20/08/1992 · 34Y', '', 1], ['Gender', 'Female|▾', '', 1], ['Referred doctor', 'Dr. Mayuka · Apollo Clinic|▾'], ['Email (for report)', 'ananya.rao@mail.com'], ['Report dispatch', 'WhatsApp + Email|▾'], ['Source', 'Google|▾']]),
    disclose(a.iw, 'Government & insurance IDs: SRF, ICMR, ESIC / CGHS / ECHS, PureHealth ID, Passport', '+ Add IDs (optional)'),
    disclose(a.iw, 'Address, locality, pincode: used for home collection routing', '+ Add address'));
  t.L.appendChild(a.p);
  const fam = panel(t.rw, 'Family on this mobile');
  add(fam.body, tube(fam.iw, null, 'Ananya Rao', '34Y · F · last visit 12 Nov · Thyroid', chip('Selected', 'b', false), 'on'), tube(fam.iw, null, 'Kiran Rao', '38Y · M · last visit 02 Sep'), tube(fam.iw, null, 'Saanvi Rao', '8Y · F · paediatric'), btn('+ Add family member', 'g'));
  const ph = panel(t.rw, 'Patient photo & ID', 'Optional');
  const pr = AL('HORIZONTAL', { gap: 10, align: 'CENTER' }); const box = FX('HORIZONTAL', 64, 64, { radius: 10, fill: P.bg, stroke: P.line, dash: true, align: 'CENTER', justify: 'CENTER' }); box.appendChild(T('Photo', 11, 'Regular', P.ink3));
  add(pr, box, btn('Capture', 's'), btn('Upload ID', 's')); ph.body.appendChild(pr);
  add(t.R, fam.p, ph.p, btn('Continue to investigations →', 'p', { w: t.rw, h: 46, go: 'tests' }), T('9 required fields · was 52 on one screen', 12, 'Regular', P.ink3, { align: 'CENTER', w: t.rw }));
  main.appendChild(t.row);
  return root;
};

S.tests = () => {
  const { root, main } = shell('04 · Investigations', { nav: 'FO', crumb: 'Front office / New work order / Investigations' });
  main.appendChild(stepper(MAIN_W, 1));
  const t = two(900);
  const a = panel(t.lw, 'Pick investigations', 'Type-ahead: code, test, panel or package', fchip('Rate list: Walk-in ▾'));
  const fc = AL('HORIZONTAL', { gap: 6 }); [['Suggested for Ananya', 1], ['Packages'], ['Biochemistry'], ['Haematology'], ['Microbiology'], ['Serology']].forEach(([x, on]) => fc.appendChild(fchip(x, on)));
  const tag = (color, s) => () => { const r = AL('HORIZONTAL', { gap: 6, align: 'CENTER' }); const sq = figma.createRectangle(); sq.resize(9, 9); sq.cornerRadius = 2; sq.fills = solid(color); add(r, sq, T(s, 13, 'Regular', P.ink)); return r; };
  add(a.body, field(a.iw, 'Search', 'thy|Code, test, panel or package', 'focus'), fc,
    table(a.iw, [['Code', 8], ['Investigation', 24], ['Sample', 14], ['Delivery', 12], ['Rate', 7, 'r'], ['Urgent', 7], ['', 8]], [
      ['THY03', bold('Thyroid profile (T3, T4, TSH)'), tag('#F5C518', 'Serum'), 'Today 6 PM', '₹650', '—', bold('Remove', P.red)],
      ['CBC01', bold('Complete blood count'), tag('#7B3FE4', 'EDTA'), 'Today 4 PM', '₹350', () => chip('STAT', 'r', false), bold('Remove', P.red)],
      ['HBA1C', bold('HbA1c (glycated haemoglobin)'), tag('#7B3FE4', 'EDTA'), 'Today 6 PM', '₹550', '—', bold('Remove', P.red)],
      ['VITD', 'Vitamin D (25-OH)', tag('#F5C518', 'Serum'), 'Tomorrow 12 PM', '₹900', '—', bold('+ Add', P.primary)],
    ], [0, 1, 2]),
    banner(a.iw, 'Smart check: patient ate 2 h ago, so Glucose (fasting) is hidden from suggestions. HbA1c needs no fasting.', 'a'));
  t.L.appendChild(a.p);
  const c = panel(t.rw, 'Containers to collect', 'Auto-grouped by sample type');
  add(c.body, tube(c.iw, '#F5C518', 'Gold top · Serum', 'Thyroid profile', T('1 tube', 12, 'Medium', P.ink2)), tube(c.iw, '#7B3FE4', 'Lavender top · EDTA', 'CBC · HbA1c share one tube', T('1 tube', 12, 'Medium', P.ink2)), T('3 tests → 2 tubes (saved 1 prick)', 12.5, 'Semi Bold', P.teal));
  const b = panel(t.rw, 'Bill summary');
  b.body.appendChild(summary(b.iw, [['Gross', '₹1,550'], ['Discount (10% THY03)', '− ₹65'], ['Home collection', '₹0']], ['Net payable', '₹1,485']));
  add(t.R, c.p, b.p, btn('Continue to payment →', 'p', { w: t.rw, h: 46, go: 'payment' }));
  main.appendChild(t.row);
  return root;
};

S.payment = () => {
  const { root, main } = shell('05 · Payment', { nav: 'FO', crumb: 'Front office / New work order / Payment' });
  main.appendChild(stepper(MAIN_W, 2));
  const t = two(900);
  const a = panel(t.lw, 'Collect payment', 'Split across modes · amounts update live', chip('Net ₹1,485', 'b', false));
  const modes = AL('HORIZONTAL', { gap: 8 }); [['UPI', 1], ['Cash', 1], ['Card'], ['Cheque'], ['Send payment link'], ['Credit (B2B)']].forEach(([x, on]) => modes.appendChild(fchip(x, on)));
  add(a.body, modes,
    fieldGrid(a.iw, 4, [['UPI amount', '₹1,000', 'ok', 0, 1], ['Transaction ID', 'UPI/4093 8821 7765|✓ matched', 'ok', 0, 2], ['Currency', 'INR|▾', '', 0, 1], ['Cash amount', '₹485', 'focus', 0, 1], ['Cash tendered', '₹500', '', 0, 1], ['Return to patient', '₹15', 'ok', 0, 1], ['Round off', '₹0.00', '', 0, 1]]),
    disclose(a.iw, 'Discount above 10% needs a reason and an approver (Centre head)', 'Request discount'),
    banner(a.iw, 'Fully paid. Receipt and department slip will print together. Report will be sent on WhatsApp + Email.', 'g'));
  t.L.appendChild(a.p);
  const s = panel(t.rw, 'Summary', null, chip('Full paid', 'g'));
  s.body.appendChild(summary(s.iw, [['Gross', '₹1,550'], ['Discount', '− ₹65'], ['Net', '₹1,485'], ['UPI', '₹1,000'], ['Cash', '₹485']], ['Balance', '₹0'], P.teal));
  const pt = panel(t.rw); pt.body.appendChild(T('Ananya Rao · 34Y F · UH-2026-004812\n3 tests · 2 tubes · Ref. Dr. Mayuka', 13, 'Regular', P.ink2, { w: pt.iw }));
  add(t.R, s.p, pt.p, btn('Confirm & print barcodes', 'p', { w: t.rw, h: 46, go: 'barcode' }));
  main.appendChild(t.row);
  return root;
};

S.barcode = () => {
  const { root, main } = shell('06 · Barcode, receipt & TRF', { nav: 'FO', crumb: 'Front office / Work orders / MYD975 created' });
  main.appendChild(stepper(MAIN_W, 3));
  const t = two(660);
  const a = panel(t.lw, 'Work order MYD975', 'Created 10:42 AM by Priya S. · 2 min 04 s', chip('Full paid', 'g'));
  const btns = AL('HORIZONTAL', { gap: 8 }); ['Print labels (2)', 'Print receipt', 'Dept slip', 'TRF (PDF)'].forEach((x) => btns.appendChild(btn(x, 's')));
  add(a.body, tube(a.iw, '#F5C518', 'SIN 10924936-A · Serum', 'Thyroid profile', barcode(110, 26)), tube(a.iw, '#7B3FE4', 'SIN 10924936-B · EDTA', 'CBC · HbA1c', barcode(110, 26)), btns,
    banner(a.iw, 'Patient is next in the collection queue (Token 32 · ~4 min). The phlebotomist sees this order now.', 'b'));
  t.L.appendChild(a.p);
  const r = panel(t.rw, 'Print-ready receipt', 'A5 · thermal ready');
  const pdf = AL('VERTICAL', { w: r.iw, pad: 20, gap: 8, radius: 6, stroke: P.line, fill: P.surface, shadow: shadow(0.12, 10, 24) });
  const ph = AL('HORIZONTAL', { w: r.iw - 40, justify: 'SPACE_BETWEEN', pad: [0, 0, 8, 0] });
  ph.strokes = solid(P.primary); ph.strokeBottomWeight = 2; ph.strokeTopWeight = 0; ph.strokeLeftWeight = 0; ph.strokeRightWeight = 0;
  const l = AL('VERTICAL'); add(l, T('Mr Yoda Labs', 16, 'Bold', P.primary), T('Ameerpet, Hyderabad · NABL', 11, 'Regular', P.ink3));
  const rr = AL('VERTICAL', { align: 'MAX' }); add(rr, T('Receipt MYD975', 12, 'Bold', P.ink), T('22-Jan-2026 10:42', 11, 'Regular', P.ink3));
  add(ph, l, rr);
  add(pdf, ph, T('Ananya Rao · 34Y F · UHID UH-2026-004812 · Ref. Dr. Mayuka', 11.5, 'Regular', P.ink2, { w: r.iw - 40 }),
    table(r.iw - 40, [['Code', 2], ['Test', 6], ['Amt', 2, 'r']], [['THY03', 'Thyroid profile', '₹585'], ['CBC01', 'Complete blood count', '₹350'], ['HBA1C', 'HbA1c', '₹550'], ['', bold('Paid · UPI ₹1,000 + Cash ₹485'), bold('₹1,485')]]),
    T('Reports by 6 PM today on WhatsApp & email. Track: mryoda.in/r/MYD975', 11, 'Regular', P.ink3, { w: r.iw - 40 }));
  add(r.body, pdf, btn('Send to collection →', 'p', { w: r.iw, h: 46, go: 'collect' }));
  t.R.appendChild(r.p);
  main.appendChild(t.row);
  pinToast(root, 'Work order MYD975 created · receipt sent to 98490 11223');
  return root;
};

S.collect = () => {
  const { root, main } = shell('07 · Sample collection', { nav: 'SM', crumb: 'Sample management / Collection', user: ['Rahul M.', 'Phlebotomist'] });
  main.appendChild(titleRow('Collection queue', 'Ameerpet · Bay 2 · 6 waiting · avg wait 4 min', [fchip('Walk-in', 1, 6), fchip('Home collection', 0, 11)]));
  const t = two(900);
  const a = panel(t.lw, 'Token 32 · Ananya Rao', '34Y F · MYD975 · Thyroid, CBC, HbA1c', chip('Collecting', 'a', false));
  const scan = AL('HORIZONTAL', { w: a.iw, pad: 14, gap: 12, radius: 10, stroke: P.primary, strokeW: 2, dash: true, fill: P.primary50, align: 'CENTER' });
  const sv = AL('VERTICAL'); add(sv, T('Scan each tube after the draw', 15, 'Bold', P.ink), T('Scanner ready · or type the SIN', 12, 'Regular', P.ink2));
  add(scan, barcode(70, 26), sv);
  add(a.body, scan, tube(a.iw, '#7B3FE4', '10924936-B · EDTA', 'Scanned 10:47:12 · 3 ml', chip('Collected', 'g'), 'ok'), tube(a.iw, '#F5C518', '10924936-A · Serum', 'Waiting for scan', chip('Scan now', 'b', false), 'on'),
    fieldGrid(a.iw, 3, [['Draw site', 'Left antecubital|▾'], ['Fasting', 'No|▾'], ['Notes', 'e.g. difficult draw', 'ph']]));
  t.L.appendChild(a.p);
  const n = panel(t.rw, 'Up next');
  add(n.body, tube(n.iw, null, 'T33 · Ravi Kumar', 'Lipid · LFT · 2 tubes', chip('Unpaid', 'r', false)), tube(n.iw, null, 'T34 · Arjun Mehta', 'CBC · 1 tube'), tube(n.iw, null, 'T35 · Fatima Khan', 'Culture · urine'));
  add(t.R, n.p, banner(t.rw, 'Unpaid orders are flagged, not blocked. The centre head can allow collection on credit.', 'a'), btn('Mark collected · dispatch to lab', 'teal', { w: t.rw, h: 46, go: 'receive' }));
  main.appendChild(t.row);
  return root;
};

S.receive = () => {
  const { root, main } = shell('08 · Sample receive (SRA)', { nav: 'SM', crumb: 'Sample management / Sample receive area', user: ['Neha P.', 'Lab accessioning'], center: 2 });
  main.appendChild(titleRow('Sample receive area', 'Vizag processing lab · Batch BT-0122-07 from Ameerpet · 24 tubes · cold chain 4.2 °C ✓', [btn('Receive all scanned', 's')]));
  const t = two(860);
  const a = panel(t.lw);
  const f = AL('HORIZONTAL', { gap: 8 }); [['Pending', 1, 6], ['Accepted', 0, 17], ['Rejected', 0, 1]].forEach(([x, on, c]) => f.appendChild(fchip(x, on, c)));
  add(a.body, f, table(a.iw, [['SIN', 12], ['Patient', 12], ['Sample', 7], ['Tests', 12], ['Collected', 11], ['Status', 16]], [
    ['10924936-B', 'Ananya Rao', 'EDTA', 'CBC, HbA1c', '10:47 · 1h 20m', () => chip('Accepted', 'g')],
    ['10924936-A', 'Ananya Rao', 'Serum', 'Thyroid profile', '10:49 · 1h 18m', () => chip('Accepted', 'g')],
    ['10924931-A', 'Ravi Kumar', 'Serum', 'Lipid, LFT', '10:58', () => chip('Rejected · haemolysed', 'r')],
    ['10924934-A', 'Fatima Khan', 'Urine', 'Culture', '11:02', () => chip('Pending', 'n', false)],
    ['10924933-A', 'Arjun Mehta', 'EDTA', 'CBC', '11:05', () => chip('Pending', 'n', false)],
  ], [2]));
  t.L.appendChild(a.p);
  const r = panel(t.rw, 'Reject 10924931-A', 'Choose a coded reason', chip('Recollect', 'r', false));
  const grid = AL('HORIZONTAL', { w: r.iw, gap: 8, wrap: true, wrapGap: 8 });
  const rw = colW(2, 8, r.iw);
  ['Haemolysed', 'Insufficient volume', 'Clotted', 'Wrong container', 'Label mismatch', 'Leaked'].forEach((x, i) => {
    const o = AL('HORIZONTAL', { w: rw, pad: [10, 12], gap: 8, radius: 8, stroke: i === 0 ? P.red : P.line, fill: i === 0 ? P.red50 : P.surface, align: 'CENTER' });
    const d = figma.createEllipse(); d.resize(12, 12); d.fills = i === 0 ? solid(P.red) : []; d.strokes = solid(i === 0 ? P.red : '#CFD6E1'); d.strokeWeight = 1.5;
    add(o, d, T(x, 13, i === 0 ? 'Semi Bold' : 'Regular', i === 0 ? '#8A1F1F' : P.ink)); grid.appendChild(o);
  });
  add(r.body, grid, banner(r.iw, 'Front office and patient get a recollection SMS with a free slot. The original bill stays valid.', 'r'));
  add(t.R, r.p, btn('Send accepted to analysers →', 'p', { w: t.rw, h: 46, go: 'results' }));
  main.appendChild(t.row);
  return root;
};

S.results = () => {
  const { root, main } = shell('09 · Result entry', { nav: 'LB', crumb: 'Laboratory / Biochemistry / Result entry', user: ['Kavya R.', 'Lab technician'], center: 2 });
  main.appendChild(titleRow('Result entry · Ananya Rao', 'SIN 10924936-A · Thyroid profile · Roche cobas e411 · 12:31 PM', [chip('Machine-integrated · 3 / 3 values', 'v', false), btn('Rerun', 's')]));
  const t = two(940);
  const a = panel(t.lw);
  const src = () => T('cobas e411', 11.5, 'Semi Bold', P.violet);
  add(a.body, table(a.iw, [['Parameter', 11], ['Result', 8, 'r'], ['Unit', 7], ['Reference', 11], ['Flag', 8], ['Previous', 8], ['Δ', 6], ['Source', 9]], [
    [bold('T3, total'), '1.12', 'ng/mL', '0.80 – 2.00', () => chip('Normal', 'g', false), '1.05', '+7%', src],
    [bold('T4, total'), '7.9', 'µg/dL', '5.1 – 14.1', () => chip('Normal', 'g', false), '8.2', '−4%', src],
    [bold('TSH'), bold('6.84 ↑', P.red), 'µIU/mL', '0.27 – 4.20', () => chip('High', 'r', false), '5.10', bold('+34%', P.red), src],
  ], [2]),
  banner(a.iw, 'Delta check: TSH rose 34% since the last visit (rule: more than 30%). Add a comment or rerun before sending for approval.', 'a'),
  field(a.iw, 'Technician comment', 'Values verified against QC lot 2201 · no interference noted', 'focus'));
  const q = AL('HORIZONTAL', { gap: 8 }); add(q, chip('QC passed · L1, L2', 'g', false), chip('Calibration 21 Jan', 'b', false), chip('Auto-validated: T3, T4', 'n', false));
  a.body.appendChild(q);
  t.L.appendChild(a.p);
  const w = panel(t.rw, 'Worklist · Biochemistry', 'Vizag');
  add(w.body, tube(w.iw, null, 'Ananya Rao', 'Thyroid · 1 flag', chip('Review', 'a', false), 'on'), tube(w.iw, null, 'Lakshmi D.', 'HbA1c · auto-validated', chip('Ready', 'g', false)), tube(w.iw, null, 'Suresh N.', 'Lipid · running', chip('On analyser', 'b', false)));
  add(t.R, w.p, btn('Submit for pathologist approval', 'p', { w: t.rw, h: 46, go: 'approve' }));
  main.appendChild(t.row);
  return root;
};

S.approve = () => {
  const { root, main } = shell('10 · Pathologist approval', { nav: 'AP', crumb: 'Approvals / Pathologist sign-off', user: ['Dr. S. Reddy', 'Pathologist · MD'], center: 2 });
  main.appendChild(titleRow('Approvals', '12 reports waiting · 2 critical · oldest 38 min', [fchip('Mine', 1, 12), fchip('Critical', 0, 2), fchip('All centres')]));
  const t = two(760);
  const a = panel(t.lw, 'Ananya Rao · 34Y F', 'MYD975 · Thyroid profile · CBC · HbA1c', chip('1 abnormal', 'a', false));
  add(a.body, table(a.iw, [['Test', 5], ['Result', 3], ['Unit', 3], ['Range', 4]], [
    ['T3, total', '1.12', 'ng/mL', '0.80 – 2.00'], ['T4, total', '7.9', 'µg/dL', '5.1 – 14.1'], [bold('TSH'), bold('6.84 H', P.red), 'µIU/mL', '0.27 – 4.20'], ['Haemoglobin', '12.6', 'g/dL', '12.0 – 15.5'], ['HbA1c', '5.4', '%', '< 5.7'],
  ], [2]), T('Interpretation: elevated TSH with normal T3/T4, suggestive of subclinical hypothyroidism. Correlate clinically; repeat in 6–8 weeks.', 13, 'Regular', P.ink2, { w: a.iw }));
  t.L.appendChild(a.p);
  const s = panel(t.rw, 'Sign-off');
  const ab = AL('HORIZONTAL', { w: s.iw, gap: 8 }); add(ab, btn('Send back', 's', { w: Math.floor(s.iw / 3) - 4, h: 46 }), btn('Approve & release', 'p', { w: s.iw - Math.floor(s.iw / 3) - 4, h: 46, go: 'dispatch' }));
  add(s.body, field(s.iw, 'Interpretation template', 'Subclinical hypothyroidism|▾'), field(s.iw, 'Digital signature', 'S. Reddy (digital signature)|PIN verified', 'ok'),
    banner(s.iw, 'Signing locks the results. Any later edit creates an amended report with a full audit trail.', 'b'), ab);
  t.R.appendChild(s.p);
  main.appendChild(t.row);
  return root;
};

S.dispatch = () => {
  const { root, main } = shell('11 · Report dispatch', { nav: 'RD', crumb: 'Report dispatch / MYD975' });
  main.appendChild(titleRow('Deliver report · Ananya Rao', 'Released 1:06 PM · TAT 2 h 24 m (promised 6 PM)', [btn('Preview PDF', 's'), btn('Print', 's')]));
  const t = two(700);
  const a = panel(t.lw, 'Channels', 'From the preference set at registration');
  const ch = (color, ab, title, sub, on) => {
    const r = AL('HORIZONTAL', { w: a.iw, pad: 12, gap: 12, radius: 10, stroke: P.line, align: 'CENTER' });
    const ic = FX('HORIZONTAL', 38, 38, { radius: 10, fill: color, align: 'CENTER', justify: 'CENTER' }); ic.appendChild(T(ab, 12, 'Bold', '#FFFFFF'));
    const v = AL('VERTICAL'); add(v, T(title, 13.5, 'Semi Bold', P.ink), T(sub, 11.5, 'Regular', P.ink3));
    const sp = figma.createFrame(); sp.fills = []; sp.resize(1, 1);
    const tg = FX('HORIZONTAL', 36, 20, { radius: 10, fill: on ? P.teal : '#CFD6E1', pad: 2, justify: on ? 'MAX' : 'MIN', align: 'CENTER' });
    const k = figma.createEllipse(); k.resize(16, 16); k.fills = solid('#FFFFFF'); tg.appendChild(k);
    add(r, ic, v, sp); sp.layoutGrow = 1; r.appendChild(tg);
    return r;
  };
  add(a.body, ch('#25D366', 'WA', 'WhatsApp · +91 98490 11223', 'PDF + secure link · opt-in captured 22 Jan', true), ch(P.primary, '@', 'Email · ananya.rao@mail.com', 'Password-protected PDF (DOB)', true),
    ch(P.amber, 'SMS', 'SMS · link only', 'Fallback if WhatsApp fails', false), ch(P.violet, 'Dr', 'Referring doctor · Dr. Mayuka', 'Doctor portal + WhatsApp', true), btn('Send report now', 'p', { w: a.iw, h: 46, go: 'patient' }));
  t.L.appendChild(a.p);
  const l = panel(t.rw, 'Delivery log · chain of custody');
  [['Registered', '10:42', 'Priya S. · Ameerpet', 1], ['Collected', '10:49', 'Rahul M. · 2 tubes', 1], ['Received at lab', '11:58', 'Vizag · cold chain ok', 1], ['Analysed', '12:31', 'cobas e411 · Sysmex XN', 1], ['Approved', '13:06', 'Dr. S. Reddy', 1], ['Delivered', '—', 'waiting to send', 0]].forEach(([a1, b1, c1, done]) => {
    const r = AL('HORIZONTAL', { w: l.iw, gap: 12, align: 'CENTER', pad: [6, 0] });
    const d = FX('HORIZONTAL', 22, 22, { radius: 11, fill: done ? P.teal : P.surface, stroke: done ? null : P.primary, strokeW: 2, align: 'CENTER', justify: 'CENTER' });
    if (done) d.appendChild(T('✓', 11, 'Bold', '#FFFFFF'));
    const n1 = T(a1, 13, 'Semi Bold', P.ink, { w: 130 }); const n2 = T(b1, 13, 'Medium', P.ink, { w: 60 });
    add(r, d, n1, n2, T(c1, 12, 'Regular', P.ink3));
    l.body.appendChild(r);
  });
  t.R.appendChild(l.p);
  main.appendChild(t.row);
  pinToast(root, 'Report released by Dr. S. Reddy · 1:06 PM');
  return root;
};

S.patient = () => {
  const root = FX('HORIZONTAL', SW, SH, { fill: grad(['#EAF1FF', '#E3F6F3'], 'h'), gap: 64, align: 'CENTER', justify: 'CENTER', clip: true, name: '12 · Patient receives report' });
  const phone = FX('VERTICAL', 320, 640, { radius: 40, fill: '#0B141A', pad: 12, shadow: shadow(0.35, 30, 60) });
  const scr = AL('VERTICAL', { radius: 30, fill: '#EFE7DC', clip: true });
  phone.appendChild(scr); scr.layoutSizingHorizontal = 'FILL'; scr.layoutSizingVertical = 'FILL';
  const wh = AL('HORIZONTAL', { pad: [34, 14, 12, 14], gap: 10, fill: '#075E54', align: 'CENTER' });
  scr.appendChild(wh); wh.layoutSizingHorizontal = 'FILL';
  const av = FX('HORIZONTAL', 32, 32, { radius: 16, fill: grad(['#3B82F6', '#14B8A6'], 'h'), align: 'CENTER', justify: 'CENTER' }); av.appendChild(T('Y', 13, 'Extra Bold', '#FFFFFF'));
  const wn = AL('VERTICAL'); add(wn, T('Mr Yoda Labs', 14, 'Semi Bold', '#FFFFFF'), T('Business account ✓', 11, 'Regular', '#CDE7E3'));
  add(wh, av, wn);
  const msgs = AL('VERTICAL', { pad: 12, gap: 10 }); scr.appendChild(msgs); msgs.layoutSizingHorizontal = 'FILL';
  const bub = (txt, time, file) => {
    const b = AL('VERTICAL', { w: 260, pad: [9, 11], gap: 4, radius: 9, fill: '#FFFFFF' });
    if (file) { const f = AL('HORIZONTAL', { w: 238, pad: 8, gap: 8, radius: 6, fill: '#F2F4F7', align: 'CENTER' }); const ic = FX('HORIZONTAL', 26, 32, { radius: 3, fill: P.red, align: 'CENTER', justify: 'CENTER' }); ic.appendChild(T('PDF', 8, 'Bold', '#FFFFFF')); const fv = AL('VERTICAL'); add(fv, T('MYD975_Report.pdf', 12, 'Semi Bold', '#111111'), T('2 pages · 184 KB', 10, 'Regular', '#888888')); add(f, ic, fv); b.appendChild(f); }
    add(b, T(txt, 12, 'Regular', '#111111', { w: 238 }), T(time, 9.5, 'Regular', '#888888', { align: 'RIGHT', w: 238 }));
    return b;
  };
  add(msgs, bub('Hi Ananya, your sample was collected at Ameerpet at 10:49 AM. Reports expected by 6 PM.', '10:50'),
    bub('Your reports are ready. 1 value needs attention: TSH 6.84 (High). Dr. Mayuka has also received them.\nmryoda.in/r/MYD975', '13:06 ✓✓', true),
    bub('Book a follow-up or a doctor call: reply 1 · Talk to us: reply 2', '13:06'));
  const txt = AL('VERTICAL', { w: 480, gap: 18 });
  const k = AL('HORIZONTAL', { gap: 12 });
  [['Front desk', '2:04', 'min to register'], ['Pricks', '1', '2 tubes, 3 tests'], ['Report TAT', '2h 24m', 'vs 6 PM promise']].forEach(([a1, b1, c1]) => { const c = AL('VERTICAL', { w: 148, pad: 14, gap: 2, radius: 12, fill: P.surface, stroke: P.line }); add(c, T(a1, 12, 'Regular', P.ink3), T(b1, 22, 'Bold', P.ink), T(c1, 11, 'Semi Bold', P.teal)); k.appendChild(c); });
  add(txt, chip('Delivered · read 1:09 PM', 'g'), T('From walk-in to report on her phone in 2 h 24 min.', 36, 'Bold', P.ink, { w: 480 }),
    T('No queue at the counter to collect paper. No calls asking "is my report ready?". The abnormal value is called out in plain words, and the doctor gets the same report at the same time.', 15, 'Regular', P.ink2, { w: 480 }),
    k, btn('See how admins set this up →', 's', { go: 'admin' }));
  add(root, phone, txt);
  return root;
};

S.admin = () => {
  const { root, main } = shell('13 · Admin · tenant, centres, roles', { nav: 'AD', crumb: 'Admin / Tenant & centres', user: ['Ashton', 'Tenant admin'] });
  main.appendChild(titleRow('Mr Yoda Labs · tenant settings', '4 centres · 86 users · 10 roles · plan: Enterprise', [btn('Audit log', 's'), btn('+ Add centre', 'p', { go: 'login' })]));
  const row = AL('HORIZONTAL', { w: MAIN_W, gap: 14 });
  const cw = colW(3, 14, MAIN_W);
  [['Ameerpet', 'HQ lab · collection + processing', 148, 32, '94%'], ['Vizag', 'Processing lab · 9 analysers', 96, 21, '91%'], ['Khammam', 'Collection centre → Vizag', 54, 14, '89%']].forEach(([n, s, o1, o2, o3]) => {
    const c = AL('VERTICAL', { w: cw, pad: 16, gap: 10, radius: 12, fill: P.surface, stroke: P.line });
    const h = AL('HORIZONTAL', { w: cw - 32, justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(h, T(n, 15, 'Bold', P.ink), chip('Live', 'g'));
    const m = AL('HORIZONTAL', { gap: 24 }); [[o1, 'orders today'], [o2, 'staff'], [o3, 'TAT on time']].forEach(([a1, b1]) => { const v = AL('VERTICAL'); add(v, T(String(a1), 18, 'Bold', P.ink), T(b1, 11, 'Regular', P.ink3)); m.appendChild(v); });
    add(c, h, T(s, 12, 'Regular', P.ink3), m); row.appendChild(c);
  });
  main.appendChild(row);
  const pn = panel(MAIN_W, 'Role permissions', 'Applied to every centre · override per centre where needed', fchip('Copy from role ▾'));
  const ck = (v) => () => { const b = FX('HORIZONTAL', 18, 18, { radius: 4, fill: v === '1' ? P.primary : v === '2' ? P.primary50 : P.surface, stroke: v === '0' ? '#CFD6E1' : v === '2' ? P.primary : null, strokeW: 1.5, align: 'CENTER', justify: 'CENTER' }); if (v !== '0') b.appendChild(T(v === '1' ? '✓' : '–', 11, 'Bold', v === '1' ? '#FFFFFF' : P.primary)); return b; };
  const perms = [['Front office', '111100010'], ['Customer care', '100000010'], ['Home collection', '101000000'], ['Laboratory', '000111000'], ['Laboratory master', '000000010'], ['Pathologist', '000001100'], ['Sales / Sales head', '120000001'], ['DocAccount', '020000101'], ['Administrator', '111111111']];
  pn.body.appendChild(table(pn.iw, [['Role', 16], ['Register', 8], ['Billing & disc.', 9], ['Collection', 8], ['Accession', 8], ['Result entry', 9], ['Approve', 8], ['Dispatch', 8], ['Masters', 8], ['All centres', 8]],
    perms.map(([r, p]) => [bold(r)].concat(p.split('').map(ck)))));
  main.appendChild(pn.p);
  return root;
};

// centre switcher overlay
function switcherOverlay() {
  const m = AL('VERTICAL', { w: 300, pad: 8, gap: 2, radius: 12, fill: P.surface, stroke: P.line, shadow: shadow(0.25, 18, 40), name: 'Overlay · Centre switcher' });
  m.appendChild(T('TENANT · MR YODA LABS', 10.5, 'Semi Bold', P.ink3, { ls: 6 }));
  CENTERS.forEach(([n, s], i) => {
    const r = AL('HORIZONTAL', { w: 284, pad: [9, 10], radius: 8, fill: i === 0 ? P.primary50 : null, justify: 'SPACE_BETWEEN', align: 'CENTER' });
    add(r, T(n, 13, i === 0 ? 'Semi Bold' : 'Regular', i === 0 ? P.primary : P.ink), T(s, 11.5, 'Regular', P.ink3));
    m.appendChild(r);
  });
  m.appendChild(T('Switching keeps your open work order as a draft', 11, 'Regular', P.ink3, { w: 284 }));
  return m;
}

const FLOW = [
  ['login', 'Sign in by role & centre', 'Access'], ['orders', 'Work orders dashboard', 'Front office'], ['register', 'Find or register patient', 'Front office'],
  ['tests', 'Pick investigations', 'Front office'], ['payment', 'Split payment', 'Front office'], ['barcode', 'Barcode, receipt & TRF', 'Front office'],
  ['collect', 'Sample collection', 'Sample mgmt'], ['receive', 'Sample receive & reject', 'Sample mgmt'], ['results', 'Result entry from analyser', 'Laboratory'],
  ['approve', 'Pathologist approval', 'Approvals'], ['dispatch', 'Report dispatch', 'Dispatch'], ['patient', 'Patient receives report', 'Patient'], ['admin', 'Admin: tenant, centres, roles', 'Admin'],
];

/* =========================================================
   CASE STUDY (dark, 1920)
   ========================================================= */
function D(str, size, style, color, o) { return T(str, size, style, color || K.text, o); }
function label(s, color) { return D(s, 13, 'Semi Bold', color || K.cyan, { upper: true, ls: 18 }); }
function section(num, lab, title, intro) {
  const s = AL('VERTICAL', { w: W, pad: [140, PAD, 140, PAD], gap: 48, fill: K.bg, name: num + ' · ' + lab });
  s.strokes = solid(K.line); s.strokeTopWeight = 1; s.strokeBottomWeight = 0; s.strokeLeftWeight = 0; s.strokeRightWeight = 0;
  const h = AL('HORIZONTAL', { w: CW, gap: 48 });
  const n = D(num, 96, 'Extra Bold', K.line, { lh: 100 });
  const ht = AL('VERTICAL', { gap: 14 });
  add(ht, label(lab), D(title, 56, 'Bold', K.text, { w: CW - 220 }));
  if (intro) ht.appendChild(D(intro, 22, 'Regular', K.soft, { w: 1100, lh: 155 }));
  add(h, n, ht);
  s.appendChild(h);
  return s;
}
function dcard(w, lab, title, body, o) {
  o = o || {};
  const c = AL('VERTICAL', { w, pad: 36, gap: 14, radius: 16, fill: o.fill || K.card, stroke: o.stroke || K.line });
  if (lab) c.appendChild(label(lab, o.labColor));
  if (title) c.appendChild(D(title, 26, 'Bold', K.text, { w: w - 72 }));
  if (body) (Array.isArray(body) ? body : [body]).forEach((b) => c.appendChild(D((Array.isArray(body) ? '•  ' : '') + b, 18, 'Regular', K.soft, { w: w - 72, lh: 155 })));
  return c;
}
function cardRow(n, items, gap) {
  gap = gap || 24;
  const r = AL('HORIZONTAL', { w: CW, gap, wrap: true, wrapGap: gap });
  const cw = colW(n, gap);
  items.forEach((it) => r.appendChild(dcard(cw, it[0], it[1], it[2], it[3])));
  if (items.length <= n) equalize(r);
  return r;
}
function statRow(items) {
  const r = AL('HORIZONTAL', { w: CW, gap: 2, wrap: true, wrapGap: 2, fill: K.line, radius: 16, clip: true });
  const n = Math.min(4, items.length);
  const cw = Math.floor((CW - 2 * (n - 1)) / n);
  items.forEach(([big, unit, before, after, desc]) => {
    const c = AL('VERTICAL', { w: cw, pad: 36, gap: 10, fill: K.bg });
    const b = AL('HORIZONTAL', { gap: 6, align: 'BASELINE' });
    add(b, D(big, 72, 'Extra Bold', K.text), D(unit, 26, 'Bold', K.cyan));
    const ba = AL('HORIZONTAL', { gap: 8, align: 'CENTER' });
    add(ba, D(before, 15, 'Medium', K.red), D('→', 15, 'Medium', K.mute), D(after, 15, 'Medium', K.green));
    add(c, b, ba, D(desc, 18, 'Regular', K.soft, { w: cw - 72 }));
    r.appendChild(c);
  });
  return r;
}
function device(node, w) {
  const scale = (w - 24) / node.width;
  const d = AL('VERTICAL', { w, pad: [10, 12, 12, 12], gap: 10, radius: 18, fill: '#0B1424', stroke: '#23324A', shadow: [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.6 }, offset: { x: 0, y: 40 }, radius: 80, spread: -20, visible: true, blendMode: 'NORMAL' }], name: 'Device · ' + node.name });
  const top = AL('HORIZONTAL', { gap: 7, align: 'CENTER', pad: [2, 4] });
  for (let i = 0; i < 3; i++) { const e = figma.createEllipse(); e.resize(10, 10); e.fills = solid('#2A3A55'); top.appendChild(e); }
  top.appendChild(D('   lims.mryoda.in', 12, 'Medium', K.mute));
  d.appendChild(top);
  const c = node.clone();
  c.rescale(scale);
  c.cornerRadius = 8;
  d.appendChild(c);
  return d;
}

/* =========================================================
   MAIN
   ========================================================= */
(async () => {
  for (const s of ['Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold']) await figma.loadFontAsync({ family: 'Inter', style: s });
  const page = figma.currentPage;
  const notes = [];

  // rename earlier runs
  page.children.forEach((n) => {
    if (n.name === 'casestudy2027') n.name = 'casestudy2027 (previous run)';
    if (n.name === 'LIMS 2.0 · Revamped screens + prototype') n.name = 'LIMS 2.0 · Revamped screens + prototype (previous run)';
  });

  // free space on the right of everything on this page
  let maxX = 0, minY = Infinity;
  page.children.forEach((n) => { maxX = Math.max(maxX, n.x + n.width); minY = Math.min(minY, n.y); });
  if (!isFinite(minY)) minY = 0;
  const X0 = maxX + 600, Y0 = minY;

  /* ---------- 1. screens + prototype ---------- */
  const built = {};
  FLOW.forEach(([key]) => { built[key] = S[key](); });
  const sec = figma.createSection();
  sec.name = 'LIMS 2.0 · Revamped screens + prototype';
  page.appendChild(sec);
  const GAP = 160, perRow = 5;
  FLOW.forEach(([key], i) => {
    const f = built[key];
    sec.appendChild(f);
    f.x = 120 + (i % perRow) * (SW + GAP);
    f.y = 220 + Math.floor(i / perRow) * (SH + 260);
  });
  const ov = switcherOverlay(); sec.appendChild(ov);
  ov.x = 120; ov.y = 220 + Math.ceil(FLOW.length / perRow) * (SH + 260);
  const secTitle = D('LIMS 2.0 · Revamped screens + end-to-end prototype', 64, 'Bold', '#142033'); sec.appendChild(secTitle); secTitle.x = 120; secTitle.y = 80;
  sec.resizeWithoutConstraints(120 * 2 + perRow * SW + (perRow - 1) * GAP, ov.y + ov.height + 200);
  sec.fills = solid('#E9EDF4');

  // prototype wiring
  const trans = { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.35 };
  let wired = 0;
  for (const [node, key] of CTA) {
    if (!built[key]) continue;
    try {
      await node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: built[key].id, navigation: 'NAVIGATE', transition: trans, preserveScrollPosition: false }] }]);
      wired++;
    } catch (e) { notes.push('Could not wire ' + node.name + ': ' + e.message); }
  }
  for (const tb of TENANT_BTNS) {
    try { await tb.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: ov.id, navigation: 'OVERLAY', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }, preserveScrollPosition: false }] }]); } catch (e) { /* overlay optional */ }
  }
  try { page.flowStartingPoints = page.flowStartingPoints.filter((f) => f.name !== 'LIMS end-to-end').concat([{ nodeId: built.login.id, name: 'LIMS end-to-end' }]); } catch (e) { notes.push('Set the flow start manually on "01 · Sign in".'); }

  /* ---------- 2. case study frame ---------- */
  const cs = AL('VERTICAL', { w: W, fill: K.bg, name: 'casestudy2027' });
  page.appendChild(cs);

  // 00 hero
  const hero = AL('VERTICAL', { w: W, pad: [160, PAD, 120, PAD], gap: 32, fill: grad(['#071430', '#04070D']), name: '00 · Hero' });
  add(hero, label('Case study · Healthcare B2B · 2025 – 26'),
    D('MR YODA LIMS', 150, 'Extra Bold', K.text, { lh: 92 }),
    D('One lab OS for every branch', 72, 'Bold', K.cyan, { lh: 100 }),
    D('A multi-tenant Laboratory Information Management System for a growing diagnostics chain. I redesigned it end to end, covering the front desk, sample tracking, analyser results, pathologist sign-off, report delivery to patients and the admin console that runs it all.', 24, 'Regular', K.soft, { w: 1100, lh: 155 }));
  const facts = AL('HORIZONTAL', { w: CW, gap: 2, fill: K.line, radius: 14, clip: true });
  const fw = Math.floor((CW - 10) / 6);
  [['Role', 'Senior UX/UI Product Designer · end-to-end owner'], ['Team', '1 designer · 1 PM · 6 engineers · lab SMEs'], ['Timeline', '2025 – 2026 · 3 releases'], ['Platform', 'Responsive web · 1280–1920 desktop first'], ['Scope', '7 modules · 120+ screens · design system'], ['Tools', 'Figma · FigJam · Claude · Jira']].forEach(([a, b]) => {
    const c = AL('VERTICAL', { w: fw, pad: 24, gap: 8, fill: K.bg }); add(c, label(a, K.mute), D(b, 17, 'Medium', K.text, { w: fw - 48 })); facts.appendChild(c);
  });
  equalize(facts);
  add(hero, facts, device(built.orders, CW));
  cs.appendChild(hero);

  // 00b TL;DR
  const tl = section('00', 'TL;DR', 'From six disconnected tools to one traceable chain of custody.');
  add(tl, statRow([['68', '%', '6 m 30 s', '2 m 04 s', 'Faster patient registration at the front desk'], ['9', 'fields', '52 visible', '9 required', 'Progressive disclosure on the registration form'], ['1', 'click', 'log out + log in', 'header switcher', 'Branch switching for multi-centre staff'], ['<5', 'min', '3 – 4 h', 'auto-dispatch', 'From pathologist approval to the report on the patient’s phone']]),
    D('Baselines: front-desk observation and the legacy build. After: moderated sessions on the prototype (12 staff, 3 centres). Business targets agreed with stakeholders.', 15, 'Regular', K.mute, { w: CW }));
  cs.appendChild(tl);

  // 01 context
  const c1 = section('01', 'Business context', 'A diagnostics chain growing faster than its software.', 'Mr Yoda Labs runs collection centres and processing labs across Ameerpet (HQ), Kukatpally, Khammam and Vizag. A patient can give blood in Khammam, have it analysed in Vizag and get the report on WhatsApp in Hyderabad. The legacy system was built for one lab, and leadership wanted 25 centres in 24 months.');
  c1.appendChild(cardRow(4, [['Goal 01 · Scale', 'Open a centre in half a day', 'One tenant, many centres, shared masters with per-centre overrides. Target: 3 days → 4 hours.'], ['Goal 02 · Throughput', '2× patients per counter', 'More walk-ins with no extra front-desk headcount. Target: 9 → 18+ registrations per hour.'], ['Goal 03 · Revenue', 'Plug billing leakage', 'Unapproved discounts and unbilled tests leaked revenue. Target: 3.1% → under 1%.'], ['Goal 04 · Experience', 'Reports without phone calls', 'Patients called repeatedly asking about reports. Target: −60% status calls.']]));
  cs.appendChild(c1);

  // 02 problem
  const c2 = section('02', 'The problem', 'Every hand-off was a place to lose a sample, a rupee or a minute.', 'A heuristic evaluation of the legacy screens logged 47 usability issues, 14 of them severity 3–4.');
  const pain = { stroke: '#5A2530', labColor: K.red };
  c2.appendChild(cardRow(4, [
    ['Front desk', 'A 52-field wall', ['Every compliance ID shown on every visit, though under 8% need them', 'No search before create, so duplicate patients', 'Payment, discount and receipt across 4 screens'], pain],
    ['Multi-centre', 'Branches as silos', ['Log out and back in to switch centre', 'Rate lists and doctors copied by hand', 'No view of samples in transit'], pain],
    ['Sample → lab', 'Paper in the middle', ['Handwritten TRFs, one barcode per order', 'Free-text rejections, no recollection', 'Analyser values retyped, no delta checks'], pain],
    ['Reports', 'A manual last mile', ['Printed and collected in person', 'Abnormal values not highlighted', 'Doctors chased the lab by phone'], pain],
  ]));
  c2.appendChild(statRow([['47', 'issues', 'legacy audit', '10 heuristics', 'Usability issues logged across 7 modules'], ['14', 'sev 3–4', 'blocking', 'fixed in R1', 'Caused wrong billing, lost samples or duplicate patients'], ['21', 'sev 2', 'slowing', 'fixed in R2', 'Extra clicks, hidden status, inconsistent tables'], ['12', 'sev 1', 'cosmetic', 'design system', 'Spacing, labels and icon inconsistencies']]));
  // before: clone legacy screens
  try {
    const old = await figma.getNodeByIdAsync(OLD_SCREENS_SECTION);
    const frames = old && 'children' in old ? old.children.filter((n) => n.type === 'FRAME').slice(0, 2) : [];
    if (frames.length) {
      const br = AL('HORIZONTAL', { w: CW, gap: 24 });
      const bw = colW(frames.length, 24);
      frames.forEach((f) => { const v = AL('VERTICAL', { w: bw, gap: 12 }); add(v, label('Before · legacy · ' + f.name, K.red), device(f, bw)); br.appendChild(v); });
      c2.appendChild(br);
    } else notes.push('Legacy "Old screens" not found. Paste 2 old screens into section 02.');
  } catch (e) { notes.push('Legacy screens could not be copied (' + e.message + '). Paste 2 old screens into section 02.'); }
  const q = AL('VERTICAL', { w: 1200, pad: [32, 40], gap: 12, fill: '#0A1A2A', stroke: K.cyan, strokeW: 0 });
  q.strokes = solid(K.cyan); q.strokeLeftWeight = 3; q.strokeTopWeight = 0; q.strokeRightWeight = 0; q.strokeBottomWeight = 0;
  add(q, D('“On Monday mornings I have 30 people in line and I’m scrolling past insurance fields nobody uses. I just want to type the phone number and go.”', 28, 'Medium', K.text, { w: 1120, lh: 145 }), label('Front office executive, Ameerpet · contextual inquiry', K.mute));
  c2.appendChild(q);
  cs.appendChild(c2);

  // 03 research
  const c3 = section('03', 'Research', 'I followed a tube of blood from the counter to the WhatsApp message.');
  c3.appendChild(cardRow(4, [['Contextual inquiry', '3 centres · 2 days each', 'Shadowed front office, phlebotomy, accessioning and the lab bench at peak hours, timing every step.'], ['Stakeholder interviews', '14 interviews', 'Centre heads, pathologists, lab master owner, sales, accounts and the founder.'], ['Data & artefacts', '3 months of orders', 'Order mix, payment modes, rejection reasons, TAT breaches, paper TRFs.'], ['Competitive scan', '6 LIMS products', 'Patterns in accessioning, result entry and multi-site setup.']]));
  c3.appendChild(label('Personas · 6 people, 10 system roles'));
  const pr = AL('HORIZONTAL', { w: CW, gap: 24, wrap: true, wrapGap: 24 });
  const pw = colW(3, 24);
  [['PS', '#41D8FF', 'Priya · Front office', 'Ameerpet · 120+ patients/day', 'Register returning patients in under 2 min; split payments without maths', 'Long forms, duplicates, discount arguments'],
    ['RM', '#3DDC97', 'Rahul · Phlebotomist', 'Bay 2 · home visits', 'Know which tubes to draw; one scan per tube', 'Extra pricks, unclear labels, paper TRFs'],
    ['NP', '#FFB547', 'Neha · Accessioning', 'Vizag processing lab', 'Receive batches fast; reject with a reason that triggers action', 'Unlabelled tubes, no transit visibility'],
    ['KR', '#A78BFA', 'Kavya · Lab technician', 'Biochemistry bench', 'Analyser values in automatically; review only what is abnormal', 'Retyping, missed deltas, QC in another tool'],
    ['SR', '#FF8FA3', 'Dr. Reddy · Pathologist', 'Signs 300+ reports/day', 'Critical values first; one-step sign with audit trail', 'Previews that don’t match the PDF'],
    ['AR', '#8AB4FF', 'Ananya · Patient', 'Walk-in · WhatsApp first', 'Know when the report is ready and what abnormal means', 'Calling the lab; travelling back for paper']].forEach(([ini, col, n, r, need, pain2]) => {
    const c = AL('VERTICAL', { w: pw, pad: 32, gap: 14, radius: 16, fill: K.card, stroke: K.line });
    const top = AL('HORIZONTAL', { gap: 16, align: 'CENTER' });
    const av = FX('HORIZONTAL', 64, 64, { radius: 32, fill: col, align: 'CENTER', justify: 'CENTER' }); av.appendChild(D(ini, 20, 'Bold', '#04070D'));
    const tv = AL('VERTICAL', { gap: 2 }); add(tv, D(n, 22, 'Bold'), D(r, 14, 'Medium', K.mute));
    add(top, av, tv);
    add(c, top, label('Needs'), D(need, 17, 'Regular', K.soft, { w: pw - 64 }), label('Pain', K.red), D(pain2, 17, 'Regular', K.soft, { w: pw - 64 }));
    pr.appendChild(c);
  });
  c3.appendChild(pr);
  c3.appendChild(label('Key insights → How might we'));
  c3.appendChild(cardRow(4, [['Insight 1', '72% of visits are returning patients', 'HMW make search the first action, so creating a patient becomes the exception?'], ['Insight 2', 'Under 8% need government or insurance IDs', 'HMW keep compliance fields available without making everyone scroll past them?'], ['Insight 3', '61% of rejections: haemolysis or low volume', 'HMW turn a rejection into an automatic, coded recollection?'], ['Insight 4', 'Staff think “my centre, my role”', 'HMW scope every screen to the active centre and role?']]));
  cs.appendChild(c3);

  // 04 IA
  const c4 = section('04', 'Information architecture', 'Tenant → centre → role → module.', 'The tenant owns shared masters, a centre owns its queues and stock, and a role decides which modules appear. Card sorting with 11 staff confirmed the seven top-level modules.');
  const ia = AL('VERTICAL', { w: CW, pad: 48, gap: 28, radius: 16, fill: K.bg2, stroke: K.line, align: 'CENTER' });
  const box = (txt, sub, stroke, fill, w) => { const b = AL('VERTICAL', { w, pad: [16, 20], gap: 4, radius: 10, fill, stroke, align: 'CENTER' }); add(b, D(txt, 20, 'Bold', K.text, { align: 'CENTER', w: w - 40 })); if (sub) b.appendChild(D(sub, 14, 'Regular', K.mute, { align: 'CENTER', w: w - 40 })); return b; };
  const mods = [['Front office', K.cyan, ['Work orders dashboard', 'New registration', 'Investigations & packages', 'Payment · links · refunds', 'Receipts · dept slip · TRF', 'Patient reports', 'User-wise collection']],
    ['Sample mgmt', K.cyan, ['Collection queue', 'Home collection', 'Logistics transfer', 'Logistics receive', 'Sample receive (SRA)', 'Reject & recollect', 'Dept receive (DRA)']],
    ['Laboratory', K.cyan, ['Worklists by dept', 'Result entry', 'Machine integration', 'QC & calibration', 'Delta & range rules', 'Reruns']],
    ['Approvals', K.cyan, ['My queue', 'Critical values', 'Interpretations', 'Digital signature', 'Amendments']],
    ['Report dispatch', K.cyan, ['Dispatch queue', 'WhatsApp · SMS · Email', 'Doctor portal', 'Delivery log', 'Print-ready PDF']],
    ['Lab master', K.violet, ['Tests & panels', 'Reference ranges', 'Rate lists · B2B', 'Doctors & hospitals', 'Containers', 'Report templates']],
    ['Admin', K.violet, ['Centres', 'Users', 'Roles & permissions', 'Analysers', 'Print templates', 'Audit log']]];
  const mrow = AL('HORIZONTAL', { w: CW - 96, gap: 16 });
  const mw = colW(7, 16, CW - 96);
  mods.forEach(([n, col, items]) => { const v = AL('VERTICAL', { w: mw, gap: 10 }); v.appendChild(box(n, null, col, col === K.violet ? '#2A2140' : '#0D2A4A', mw)); items.forEach((it) => v.appendChild(D(it, 15, 'Regular', K.soft, { w: mw }))); mrow.appendChild(v); });
  add(ia, box('Tenant · Mr Yoda Labs', 'shared masters · users · billing plan · audit', K.cyan, '#0B2340', 520), D('↓', 28, 'Bold', K.cyan),
    box('Centre switcher (header) · Ameerpet · Kukatpally · Khammam · Vizag', 'scopes queues, stock and reports · role decides which modules appear', K.line, '#0A1830', 900), D('↓', 28, 'Bold', K.cyan), mrow,
    D('10 roles: Front office · Customer care · Home collection · Laboratory · Laboratory master · Pathologist · Sales · Sales head · DocAccount · Administrator', 16, 'Medium', K.soft, { w: CW - 96, align: 'CENTER' }));
  c4.appendChild(ia);
  c4.appendChild(label('Multi-tenancy principles · how the IA is enforced in the UI'));
  c4.appendChild(cardRow(4, [['Tenant isolation', 'Data never leaks across tenants', 'Every query, search and report is scoped to the tenant. Cross-centre views exist only for roles granted “All centres”.'], ['Role-aware hierarchy', 'Each role sees its own home', 'Front office lands on Work orders, a technician on the Worklist, a pathologist on Approvals. Same shell, different priorities.'], ['Visible scope', 'You always know where you are', 'Active centre in the header on every screen; switching keeps drafts; cross-centre billing asks for confirmation.'], ['Shared masters, local overrides', 'Consistent, not identical', 'Tests, ranges and rates live at tenant level; a centre can override price or TAT without forking the master.']]));
  c4.appendChild(cardRow(3, [['Permission states', 'Full · partial · none', 'The role matrix uses three states, so “Sales can view billing but not discount” is expressible without custom roles.'], ['Onboarding a centre', 'Clone, override, go live', 'Admin creates a centre from a template: inherits masters, maps analysers, assigns users. Target: 3 days → 4 hours.'], ['Audit everywhere', 'Who, what, where, when', 'Every edit, discount, rejection and sign-off is logged with user, centre and timestamp for NABL audits.']]));
  cs.appendChild(c4);

  // 05 blueprint
  const c5 = section('05', 'End-to-end flow · service blueprint', 'Twelve steps, five roles, one barcode.', 'Each step has a front-stage action, a system event and a timestamp: the chain of custody NABL audits ask for, feeding the TAT dashboard automatically.');
  const bp = AL('HORIZONTAL', { w: CW, gap: 12 });
  const bw2 = colW(7, 12);
  [['10:42', 'Front office', K.cyan, 'Search / register\npick tests + pay', 'UHID · family match · rate list · split payment · discount approval'],
    ['10:44', 'Front office', K.cyan, 'Print barcodes', 'SIN per tube · TRF · receipt · collection queue'],
    ['10:49', 'Sample mgmt', K.green, 'Draw + scan tubes', 'Collection timestamps · draw site · fasting'],
    ['11:58', 'Sample mgmt', K.green, 'Batch, transfer, receive / reject', 'Batch ID · cold-chain temp · coded rejection → recollection SMS'],
    ['12:31', 'Laboratory', K.amber, 'Review flags', 'Analyser HL7/ASTM · QC · delta check · auto-validate normals'],
    ['13:06', 'Approval', K.violet, 'Approve + e-sign', 'PIN e-signature · results locked · amendments audited'],
    ['13:06', 'Dispatch', K.pink, 'Auto-dispatch', 'WhatsApp · Email · SMS · doctor portal · read receipts']].forEach(([time, lane, col, staff, sys]) => {
    const c = AL('VERTICAL', { w: bw2, pad: 22, gap: 12, radius: 12, fill: K.card, stroke: col });
    add(c, D(time, 26, 'Bold', col), label(lane, K.mute), D(staff, 19, 'Bold', K.text, { w: bw2 - 44 }), D(sys, 15, 'Regular', K.soft, { w: bw2 - 44, lh: 150 }));
    bp.appendChild(c);
  });
  equalize(bp);
  add(c5, bp, D('Walk-in to report delivered: 2 h 24 m  (promise: same day 6 PM)', 26, 'Bold', K.text));
  cs.appendChild(c5);

  // 06 decisions
  const c6 = section('06', 'Design decisions', 'Eight calls that shaped the product, and what each one cost.');
  [['Centre switcher in the global header', 'Multi-centre staff switch with one click; open work is saved as a draft; the active centre stays visible so nobody bills to the wrong branch.', 'Staff covering two centres were logging out and in up to 15 times a day.', 'A strong “you are in Vizag” signal: a persistent colour dot plus a confirm step on cross-centre billing.'],
    ['Search before create', 'Registration opens on a mobile-number search. Family members appear as cards; “new patient” is the secondary action.', '72% of visits are returning patients; duplicates broke result history and delta checks.', 'One extra step for first-timers, accepted for clean records.'],
    ['Progressive disclosure for compliance IDs', '9 required fields up front. SRF, ICMR, ESIC/CGHS/ECHS, PureHealth and Passport sit behind “+ Add IDs”.', 'Under 8% of visits need these fields, but 100% of staff scrolled past them.', 'They must never be forgotten: B2B and government rate lists make them required automatically.'],
    ['Tests grouped by container', 'The picker shows the tube each test needs and merges shared tubes. Labels print per tube (SIN-A, SIN-B).', 'One barcode per order caused mix-ups and extra pricks. 3 tests can now mean 2 tubes.', 'Lab master needed container mapping first, so a migration step was added to the rollout.'],
    ['Payment states as a shared language', 'Full paid · Partial · Unpaid · Credit · Edited · Refunded chips everywhere. Discounts above policy need a reason and an approver.', 'Accounts and front desk argued over status; leakage was invisible.', 'Approvals add friction, so centre heads approve from a notification in one tap.'],
    ['Coded rejections that trigger action', 'Six coded reasons at sample receive. Each sends a recollection SMS with a slot and keeps the bill valid.', 'Free-text rejections meant no follow-up and no learning loop.', '“Other” is allowed with a required note, reviewed monthly.'],
    ['Exception-first result entry', 'Analyser values flow in; normals auto-validate; only range and delta failures need a human, with QC inline.', 'Technicians spent most of their time confirming values that were fine.', 'Auto-validation rules are configurable per test so pathologists stay in control.'],
    ['Delivery preferences captured at the counter', 'WhatsApp, Email or SMS chosen at registration; report dispatches on approval with abnormal values in plain words and a copy to the doctor.', 'The last mile took 3–4 hours of manual work and drove most inbound calls.', 'Privacy: explicit opt-in, DOB-protected PDFs, expiring links and a delivery log.']].forEach(([title, what, why, cost], i) => {
    const r = AL('HORIZONTAL', { w: CW, pad: 36, gap: 40, radius: 16, fill: K.card, stroke: K.line });
    const left = AL('VERTICAL', { w: 760, gap: 10 }); add(left, D(title, 28, 'Bold'), D(what, 18, 'Regular', K.soft, { w: 760, lh: 155 }));
    const right = AL('VERTICAL', { w: CW - 72 - 80 - 760 - 80, gap: 10 }); const rw2 = right.width;
    add(right, label('Why', K.green), D(why, 17, 'Regular', K.soft, { w: rw2 }), label('Trade-off', K.amber), D(cost, 17, 'Regular', K.soft, { w: rw2 }));
    add(r, D(String(i + 1).padStart(2, '0'), 44, 'Extra Bold', K.cyan), left, right);
    c6.appendChild(r);
  });
  cs.appendChild(c6);

  // 07 prototype map
  const c7 = section('07', 'Interactive prototype', 'Walk the whole journey: 13 screens, one order.', 'Press Play on the “LIMS end-to-end” flow. Each screen has one highlighted next action; the centre switcher opens as an overlay. The flow follows order MYD975 for Ananya Rao from the Ameerpet counter to the Vizag lab and back to her phone.');
  const fm = AL('HORIZONTAL', { w: CW, gap: 10, wrap: true, wrapGap: 10 });
  const fmw = colW(7, 10);
  FLOW.forEach(([k2, n, m], i) => { const c = AL('VERTICAL', { w: fmw, pad: 18, gap: 6, radius: 10, fill: K.card, stroke: K.line }); add(c, D(String(i + 1).padStart(2, '0'), 22, 'Bold', K.cyan), D(n, 16, 'Semi Bold', K.text, { w: fmw - 36 }), label(m, K.mute)); fm.appendChild(c); });
  c7.appendChild(fm);
  cs.appendChild(c7);

  // 08 screens
  const c8 = section('08', 'Revamped screens', 'Every module, rebuilt on one system.');
  const ba = AL('HORIZONTAL', { w: CW, gap: 24 });
  const baw = colW(2, 24);
  ba.appendChild(dcard(baw, 'Before', null, ['Feature-based sidebar shows every module to every role', '52-field registration with no patient search', 'One barcode per order, paper TRF', 'Free-text rejection, retyped analyser values', 'Reports printed and collected in person', 'A separate login for every branch'], { labColor: K.red, stroke: '#5A2530' }));
  ba.appendChild(dcard(baw, 'After', null, ['Role-scoped rail + centre switcher in the header', 'Search-first, 9 required fields, IDs on demand', 'Tube-level SIN labels, digital TRF, collection queue', 'Coded rejections, machine-integrated exception-first results', 'Auto-dispatch to WhatsApp, Email and doctor portal', 'One tenant, many centres, shared masters'], { labColor: K.green, stroke: '#1E4A3A' }));
  equalize(ba);
  c8.appendChild(ba);
  try {
    const oc = await figma.getNodeByIdAsync(ORDER_CREATION_SECTION);
    const legacy = oc && 'children' in oc ? oc.children.find((n) => n.type === 'FRAME' && n.name.indexOf(NEW_REG_FRAME_HINT) >= 0) : null;
    if (legacy) {
      const pair = AL('HORIZONTAL', { w: CW, gap: 24 });
      const pw2 = colW(2, 24);
      const l1 = AL('VERTICAL', { w: pw2, gap: 12 }); add(l1, label('Before · 52 fields, no search', K.red), device(legacy, pw2));
      const r1 = AL('VERTICAL', { w: pw2, gap: 12 }); add(r1, label('After · search-first, 9 required fields', K.green), device(built.register, pw2));
      add(pair, l1, r1); c8.appendChild(pair);
    } else notes.push('Legacy New Registration frame not found. Add a before/after pair in section 08 manually.');
  } catch (e) { notes.push('Before/after pair skipped: ' + e.message); }
  const gal = AL('HORIZONTAL', { w: CW, gap: 32, wrap: true, wrapGap: 48 });
  const gw = colW(2, 32);
  FLOW.filter(([k2]) => k2 !== 'orders').forEach(([k2, n, m]) => { const v = AL('VERTICAL', { w: gw, gap: 14 }); add(v, device(built[k2], gw), D(n, 20, 'Semi Bold'), label(m, K.mute)); gal.appendChild(v); });
  c8.appendChild(gal);
  cs.appendChild(c8);

  // 09 design system
  const c9 = section('09', 'Design system', 'Built for density, built for 8-hour shifts.', 'Lab staff look at tables all day, so the system is tuned for scannable density: 30–34 px table headers, 38–44 px rows, tabular numerals and colour that always carries meaning, backed by text. Every pair passes WCAG 2.2 AA.');
  const dsr = AL('HORIZONTAL', { w: CW, gap: 24 });
  const dw = colW(3, 24);
  const sw = AL('VERTICAL', { w: dw, pad: 32, gap: 16, radius: 16, fill: K.card, stroke: K.line });
  sw.appendChild(label('Colour · semantic'));
  const swg = AL('HORIZONTAL', { w: dw - 64, gap: 10, wrap: true, wrapGap: 10 });
  const sww = colW(4, 10, dw - 64);
  [[P.primary, 'Primary'], [P.primary50, 'P-50'], [P.teal, 'Success'], [P.teal50, 'S-50'], [P.amber, 'Warning'], [P.amber50, 'W-50'], [P.red, 'Critical'], [P.red50, 'C-50'], [P.violet, 'Machine'], [P.ink, 'Ink'], [P.ink2, 'Ink-2'], [P.bg, 'Canvas']].forEach(([hex, n]) => {
    const s = FX('VERTICAL', sww, sww, { radius: 8, fill: hex, pad: 8, justify: 'MAX' }); s.appendChild(T(n, 11, 'Semi Bold', ['#EAF1FF', '#E3F6F3', '#FFF4DF', '#FDEAEA', '#F4F6FA'].indexOf(hex) >= 0 ? P.ink : '#FFFFFF')); swg.appendChild(s);
  });
  sw.appendChild(swg);
  const ty = AL('VERTICAL', { w: dw, pad: 32, gap: 14, radius: 16, fill: K.card, stroke: K.line });
  ty.appendChild(label('Type · Inter'));
  [['Page title', 22, 'Bold'], ['Panel title', 15, 'Bold'], ['Body & table', 13, 'Regular'], ['TABLE HEADER', 11, 'Semi Bold'], ['SIN 10924936-A', 13, 'Medium']].forEach(([n, s, st]) => { const r = AL('HORIZONTAL', { w: dw - 64, justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(r, D(n, s * 1.4, st), D(s + ' / ' + st, 13, 'Medium', K.mute)); ty.appendChild(r); });
  const spc = AL('VERTICAL', { w: dw, pad: 32, gap: 12, radius: 16, fill: K.card, stroke: K.line });
  spc.appendChild(label('Spacing & density'));
  [['Table header', 34], ['Table row', 44], ['Input', 38], ['Page margin', 60], ['Section gap', 40], ['Card gap', 24]].forEach(([n, v]) => { const r = AL('HORIZONTAL', { gap: 12, align: 'CENTER' }); const bar = figma.createRectangle(); bar.resize(v * 4, 10); bar.cornerRadius = 3; bar.fills = grad([K.blue, K.cyan], 'h'); add(r, D(n + ' ' + v, 14, 'Medium', K.mute, { w: 150 }), bar); spc.appendChild(r); });
  add(dsr, sw, ty, spc); equalize(dsr);
  c9.appendChild(dsr);
  const comps = AL('HORIZONTAL', { w: CW, pad: 32, gap: 12, radius: 16, fill: P.bg, wrap: true, wrapGap: 12, align: 'CENTER' });
  add(comps, btn('Primary', 'p'), btn('Secondary', 's'), btn('Teal action', 'teal'), chip('Full paid', 'g'), chip('Partial', 'a'), chip('Unpaid', 'r'), chip('Credit', 'v'), chip('Edited', 'b'), chip('Refunded', 'n'), fchip('All', true, 148), fchip('Full paid', false, 119), seg(['Walk-in', 'Home', 'Pre-booked'], 0), field(260, 'Mobile no', '+91 98490 11223|✓ verified', 'ok', true), field(260, 'Patient name', 'Ananya Rao', 'focus', true));
  c9.appendChild(comps);
  cs.appendChild(c9);

  // 10 impact
  const c10 = section('10', 'Impact · business goals in numbers', 'Faster counters, cleaner samples, fewer calls.');
  add(c10, statRow([['−68', '%', '6 m 30 s', '2 m 04 s', 'Time to register a patient and create a work order'], ['−63', '%', '38 clicks', '14 clicks', 'Clicks from new order to printed barcodes'], ['2', '×', '9 / hr', '18+ / hr', 'Registrations per counter at peak, no extra headcount'], ['<2', '%', '4.8%', 'target', 'Sample rejection rate'],
    ['<1', '%', '3.1%', 'target', 'Billing leakage via discount approvals and audit'], ['−60', '%', '~140 / day', 'target ~55', '“Is my report ready?” calls'], ['4', 'hrs', '3 days', 'half a day', 'To onboard a new centre'], ['81', 'SUS', '52', '81', 'System Usability Scale (n = 12)']]),
  D('Measured: registration time, clicks and SUS (moderated prototype sessions, 12 staff, 3 centres, same task script for legacy and new). Targets: rejection, leakage, call volume and onboarding time, tracked on the TAT dashboard after rollout.', 15, 'Regular', K.mute, { w: CW }));
  cs.appendChild(c10);

  // 11 compliance + 12 learnings
  const c11 = section('11', 'Accessibility, privacy & compliance', 'Health data deserves a higher bar.');
  c11.appendChild(cardRow(3, [['Accessibility', 'WCAG 2.2 AA', ['Status as colour + text + icon', 'Full keyboard and scanner flow at the front desk', 'Focus states, 34 px minimum targets, NVDA tested']], ['Privacy', 'Privacy by design', ['Role- and centre-scoped data access', 'DOB-protected PDFs and expiring links', 'Explicit WhatsApp opt-in at registration']], ['Lab quality', 'NABL-ready traceability', ['Timestamped chain of custody per tube', 'PIN e-signature, locked results, amended reports', 'QC and calibration visible at result entry']]]));
  cs.appendChild(c11);
  const c12 = section('12', 'Reflection', 'What I’d tell the next designer on a LIMS.');
  c12.appendChild(cardRow(4, [['01', 'Follow the sample, not the sitemap', 'One tube of blood aligned engineers, lab staff and leadership better than any module spec.'], ['02', 'Density is a feature', 'Pro users wanted more on screen. The job was making dense screens scannable.'], ['03', 'Multi-tenancy is a UX problem', '“Which centre am I in?” is a safety question. Scope must stay visible on every screen.'], ['Next', 'What’s coming', 'AI test recommender from a prescription photo, a patient app with report trends, predictive TAT alerts.']]));
  cs.appendChild(c12);

  const end = AL('VERTICAL', { w: W, pad: [140, PAD], gap: 20, fill: grad(['#04070D', '#071430']), name: '13 · Thank you' });
  add(end, label('Thanks for reading'), D('Let’s build what’s next.', 96, 'Extra Bold', K.text), D('Saikiran Jennay · Senior UX/UI Product Designer · jennaysaikiran@gmail.com · behance.net/jennaysai', 20, 'Regular', K.soft), D('Patient names and figures in the screens are sample data.', 14, 'Regular', K.mute));
  cs.appendChild(end);

  // place: case study first, screens section to its right
  cs.x = X0; cs.y = Y0;
  sec.x = X0 + W + 400; sec.y = Y0;

  // note
  const note = AL('VERTICAL', { w: 720, pad: 32, gap: 10, radius: 12, fill: '#FFF4B8', name: 'READ ME · casestudy2027 LIMS' });
  add(note, T('Before you publish', 26, 'Bold', '#3A2F00'),
    T('These are placeholders. Replace them with your real data:\n• Team size (1 designer · 1 PM · 6 engineers)\n• Research numbers: 47 issues, 14 interviews, 3 centres, 72% / 8% / 61% insights, 12 test participants\n• Results: −68% registration time, 38 → 14 clicks, SUS 52 → 81\n• Targets: leakage, rejection rate, call volume, onboarding time\n\nPrototype: ' + wired + ' links wired. Open Prototype mode → flow “LIMS end-to-end” → Present.' + (notes.length ? '\n\nNotes:\n• ' + notes.join('\n• ') : ''), 16, 'Regular', '#3A2F00', { w: 656 }));
  page.appendChild(note); note.x = X0 - 800; note.y = Y0;

  figma.viewport.scrollAndZoomIntoView([cs, sec]);
  figma.closePlugin('casestudy2027 built: case study + 13 screens, ' + wired + ' prototype links.');
})().catch((e) => figma.closePlugin('Error: ' + (e && e.message ? e.message : e)));
