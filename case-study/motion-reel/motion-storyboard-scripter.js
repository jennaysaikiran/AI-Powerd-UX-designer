// SaaS Motion Reel · Storyboard case study (Behance) for the Scripter plugin
// 1. Open any Figma file you can edit (a new "Motion case study" file is best).
// 2. Paste each YouTube link into the `url` field of its video in VIDEOS below.
// 3. Plugins > Scripter > New script, delete the sample code, paste ALL of this, press Run (Ctrl+Enter).
// It adds a page "motion2027" with one 1920 px frame. Every section inside it is its own frame,
// so you can export each one as PNG and stack them as Behance modules.
//
// Real stills: for any scene, put a frame anywhere in this file named  <video id>-s<scene number>
// (e.g. "lims-s3"). The script exports it and drops it into that storyboard panel.
// Without one, the panel gets a drawn storyboard sketch. The hero uses the YouTube thumbnail,
// and the "Frames from the cut" strip uses YouTube's auto frames at 25 / 50 / 75 %.

const W = 1920, PAD = 160, CW = W - PAD * 2;

// =====================================================================================
// EDIT HERE — one entry per video. Scene copy is generated from these fields; rewrite
// any scene by adding a `scenes` array (see the shape in makeScenes below).
// =====================================================================================
const VIDEOS = [
  {
    id: 'lims', url: '', title: 'Mr Yoda LIMS', kind: 'Product explainer', client: 'Laboratory information system',
    duration: 60, accent: '#41D8FF', accent2: '#2F7BFF', palette: ['#04070D', '#0B1628', '#41D8FF', '#2F7BFF', '#3DDC97', '#EEF3FA'],
    tagline: 'From front desk to final report — one connected lab.',
    challenge: 'Labs juggle paper requisitions, re-typed results and machine printouts. The film had to make a dense, technical product feel calm and obvious in one minute.',
    goal: 'Show the sample journey end to end so lab owners see where time is saved.',
    audience: 'Diagnostic lab owners, lab managers and front-desk teams',
    tone: ['Clinical', 'Precise', 'Calm confidence'],
    hook: 'One sample. Twelve hand-offs. Zero room for error.',
    pain: 'lost tubes, re-typed results and late reports',
    oldWay: 'paper forms, sticky labels and machine printouts piling up',
    features: [
      ['Front desk in 60 seconds', 'Patient registration form auto-fills; test panel chips snap into a bill', 'Register a patient and bill the tests in under a minute.'],
      ['Barcode sample tracking', 'Tube gets a barcode; a glowing path follows it through each station', 'Every tube is tracked from collection to analyser.'],
      ['Machine integration', 'Analyser icons stream results straight into the report table', 'Results flow in from the machines — nobody re-types a value.'],
    ],
    proof: [['3×', 'faster registration'], ['0', 're-typed results'], ['< 2 h', 'report turnaround']],
    cta: 'Run your lab on Mr Yoda LIMS.',
  },
  {
    id: 'sampatee', url: '', title: 'SAMpatee', kind: 'App launch film', client: 'Voice-first AI wellness agent',
    duration: 60, accent: '#22D3EE', accent2: '#5B3DF5', palette: ['#0B0A24', '#15114A', '#5B3DF5', '#8B5CF6', '#22D3EE', '#FACC15'],
    tagline: 'Meet SAM — the wellness agent you just talk to.',
    challenge: 'Health apps feel like spreadsheets. The film had to sell a voice-first agent, so the UI needed to feel like a conversation, not a dashboard.',
    goal: 'Make SAM feel like a friendly character and show the daily loop: ask, track, reward.',
    audience: 'Health-curious families and smart-device owners',
    tone: ['Warm', 'Playful', 'Optimistic'],
    hook: '“Hey SAM, how did I sleep?”',
    pain: 'five apps, three wearables and no clear answer',
    oldWay: 'switching between fitness, sleep and device apps that never talk',
    features: [
      ['Today’s Health rings', 'Voice waveform morphs into three health rings that fill up', 'Ask SAM and your day comes together in three rings.'],
      ['Sleep bot', 'Night-sky transition; sleep stages draw themselves as a soft graph', 'SAM reads your night and tells you what to change.'],
      ['Rewards & device hub', 'Coins pop from completed goals into a rewards store; devices orbit the phone', 'Healthy days earn credits — and every device lives in one hub.'],
    ],
    proof: [['1', 'voice for every device'], ['3', 'rings, one daily view'], ['24/7', 'friendly coach']],
    cta: 'Just say “Hey SAM”.',
  },
  {
    id: 'sjlife', url: '', title: 'SJ Life · ShopJapan', kind: 'Feature promo', client: 'Health-commerce app',
    duration: 60, accent: '#FF5858', accent2: '#FF0000', palette: ['#221E1F', '#FFFFFF', '#FF0000', '#FF5858', '#F4EFF3', '#8A8487'],
    tagline: 'Shop, check and consult — your health in one app.',
    challenge: 'SJ Life mixes shopping, health screening, a GLP-1 programme and doctor consults. The film had to connect four services without feeling like an ad break.',
    goal: 'Show one user journey that moves naturally from product to programme to doctor.',
    audience: 'Shop Japan customers in Japan, 30–60',
    tone: ['Trustworthy', 'Bright', 'Caring'],
    hook: 'Your health shouldn’t need four apps.',
    pain: 'a TV-shop order, a clinic visit and a forgotten warranty card',
    oldWay: 'phone orders, paper warranty cards and clinic queues',
    features: [
      ['BMI & health check', 'Body silhouette scans; BMI gauge needle swings into the green', 'Check your BMI and health score in seconds.'],
      ['GLP-1 weight programme', 'Calendar tiles flip; a weight line trends gently down', 'Join a doctor-led programme and watch your progress.'],
      ['Video consults & warranty', 'Phone flips to a video call; a product box stamps “Registered”', 'See a doctor from home and register warranties in one tap.'],
    ],
    proof: [['4-in-1', 'shop · check · programme · consult'], ['1 tap', 'warranty registration'], ['日本語 / EN', 'bilingual']],
    cta: 'Download SJ Life today.',
  },
  {
    id: 'secufusion', url: '', title: 'Secufusion MSSP Console', kind: 'B2B product film', client: 'Unified AIDR security platform',
    duration: 60, accent: '#D86DFA', accent2: '#6044D0', palette: ['#1C1633', '#282046', '#5D3FD3', '#6044D0', '#D86DFA', '#EBEBEB'],
    tagline: 'Every tenant. Every AI workflow. One console.',
    challenge: 'Security consoles look the same and invisible threats are hard to film. The film had to show tenancy and AI risk as something you can see and control.',
    goal: 'Show an MSSP onboarding a tenant, enforcing SSO and catching an AI-data leak live.',
    audience: 'MSSP owners, SOC leads and enterprise CISOs',
    tone: ['Bold', 'Technical', 'In control'],
    hook: 'Your clients are pasting secrets into AI. Can you see it?',
    pain: 'shadow AI, scattered tenants and alert fatigue',
    oldWay: 'one tool per client, spreadsheets of tenants and noisy alerts',
    features: [
      ['Tenant creation', 'Master MSSP node branches into MSSP and enterprise tenants like a living tree', 'Spin up a tenant with features and packages in minutes.'],
      ['Identity & SSO', 'Lock icon clicks shut; users stream through an SSO gate', 'Self-serve SSO keeps every user verified.'],
      ['Events & alerts', 'A prompt with a secret glows red, gets blocked, and lands in the alert feed', 'Catch prompt leaks and risky browsing the moment they happen.'],
    ],
    proof: [['1', 'console for every tenant'], ['Real-time', 'AI interaction alerts'], ['SSO', 'self-serve setup']],
    cta: 'Secure every AI workflow with Secufusion.',
  },
  {
    id: 'motivity', url: '', title: 'LMS Motivity', kind: 'Explainer animation', client: 'Skills & learning platform',
    duration: 60, accent: '#00BFA5', accent2: '#1976D2', palette: ['#0D1B2A', '#1976D2', '#00BFA5', '#FFB300', '#F5F7FA', '#5F6B7A'],
    tagline: 'Skills mapped. Content approved. Learners moving.',
    challenge: 'An LMS has four roles with four different jobs. The film had to explain admins, skill masters, authorisers and learners without a single org chart.',
    goal: 'Follow one course from creation to approval to a learner finishing it.',
    audience: 'L&D heads and HR teams in mid-size companies',
    tone: ['Clear', 'Motivating', 'Friendly'],
    hook: 'Training everyone the same way trains no one.',
    pain: 'one-size courses, slow approvals and no view of real skills',
    oldWay: 'email chains for approvals and spreadsheets of who learned what',
    features: [
      ['Skill-master mapping', 'Skill nodes connect into a glowing competency map', 'Map the skills each role needs.'],
      ['Content authoriser', 'Course card slides into review; a check stamps it live', 'Authors build, authorisers approve — no email chains.'],
      ['Learner journey', 'Progress bar fills; a badge flips onto the learner profile', 'Learners get the right course and see their progress grow.'],
    ],
    proof: [['4', 'roles, one platform'], ['Days → hours', 'course approval'], ['100%', 'skill visibility']],
    cta: 'Get your teams moving with Motivity.',
  },
];

const DESIGNER = { name: 'Saikiran Jennay', role: 'Motion & Product Designer', year: '2027' };
const TOOLKIT = ['Figma', 'After Effects', 'Jitter', 'Premiere Pro', 'Audition'];

// scene shape: { t: [startSec, endSec], act, name, visual, vo, motion, transition }
function makeScenes(v) {
  if (v.scenes && v.scenes.length) return v.scenes;
  const f = v.features;
  return [
    { t: [0, 5], act: 'Problem', name: 'Hook', visual: 'Black screen. Kinetic type: “' + v.hook + '”', vo: v.hook, motion: 'Words slam in on the beat, 2-frame hold, ease-out 300 ms', transition: 'Hard cut on the kick' },
    { t: [5, 12], act: 'Problem', name: 'The old way', visual: 'Flat illustration of ' + v.oldWay + ', tilting into chaos', vo: 'Today that means ' + v.pain + '.', motion: 'Elements jitter and overlap, camera push-in 110 %', transition: 'Whip-pan to brand colour' },
    { t: [12, 18], act: 'Solution', name: 'Product reveal', visual: 'Logo builds from a single line; dashboard slides up in 3D perspective', vo: 'Meet ' + v.title + '.', motion: 'Logo stroke draw 600 ms, UI rises 24° → 0° with ease-in-out', transition: 'Zoom into the UI' },
    { t: [18, 27], act: 'Solution', name: f[0][0], visual: f[0][1], vo: f[0][2], motion: 'Cursor-led UI demo, fields fill on a 120 ms stagger', transition: 'Card flip to next screen' },
    { t: [27, 36], act: 'Solution', name: f[1][0], visual: f[1][1], vo: f[1][2], motion: 'Path animation with trim-paths, highlight glow pulses', transition: 'Match-cut on shape' },
    { t: [36, 45], act: 'Solution', name: f[2][0], visual: f[2][1], vo: f[2][2], motion: 'Data streams in, numbers tick, soft overshoot on cards', transition: 'Pull-back to full product' },
    { t: [45, 53], act: 'Proof', name: 'Proof', visual: 'Three stat cards count up: ' + v.proof.map((p) => p[0] + ' ' + p[1]).join(' · '), vo: 'Teams see the difference in week one.', motion: 'Count-up 800 ms, cards stagger 150 ms, spring settle', transition: 'Cards collapse into logo' },
    { t: [53, 60], act: 'CTA', name: 'Call to action', visual: 'Logo lockup, tagline and URL on brand gradient', vo: v.cta, motion: 'Lockup scales 96 → 100 %, tagline fades up 12 px', transition: 'Fade to black · sound logo' },
  ];
}

// =====================================================================================
// Theme + helpers
// =====================================================================================
const K = {
  bg: '#07070C', bg2: '#0D0D15', card: '#13131D', card2: '#1B1B28', line: '#2A2A3B',
  text: '#F4F4F8', soft: '#B9B9CC', mute: '#7C7C93', white: '#FFFFFF',
};
const ACT_TONE = { Problem: '#FF6B6B', Solution: null, Proof: '#3DDC97', CTA: '#FFB547' };

const C = (hex) => { const h = hex.replace('#', ''); return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 }; };
const solid = (hex, opacity = 1) => [{ type: 'SOLID', color: C(hex), opacity }];
const grad = (stops, dir = 'v') => [{
  type: 'GRADIENT_LINEAR',
  gradientTransform: dir === 'v' ? [[0, 1, 0], [-1, 0, 1]] : (dir === 'd' ? [[0.7, 0.7, 0], [-0.7, 0.7, 0.5]] : [[1, 0, 0], [0, 1, 0]]),
  gradientStops: stops.map((h, i) => ({ position: i / (stops.length - 1), color: Object.assign(C(h), { a: 1 }) })),
}];
const shadow = (a = 0.4, y = 24, r = 64) => [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a }, offset: { x: 0, y }, radius: r, spread: 0, visible: true, blendMode: 'NORMAL' }];

const FONT = {};
async function loadFonts() {
  for (const style of ['Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold']) {
    const f = { family: 'Inter', style };
    try { await figma.loadFontAsync(f); FONT[style] = f; } catch (e) { FONT[style] = FONT['Regular'] || f; }
  }
}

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
  t.fontName = FONT[style || 'Regular'];
  t.characters = String(str);
  t.fontSize = size || 18;
  t.fills = solid(color || K.text, o.opacity == null ? 1 : o.opacity);
  t.lineHeight = { unit: 'PERCENT', value: o.lh || (size >= 40 ? 108 : 150) };
  if (size >= 32) t.letterSpacing = { unit: 'PERCENT', value: -2.5 };
  if (o.ls != null) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.upper) t.textCase = 'UPPER';
  if (o.align) t.textAlignHorizontal = o.align;
  if (o.w) { t.resize(o.w, Math.max(1, t.height)); t.textAutoResize = 'HEIGHT'; }
  if (o.link) { try { t.hyperlink = { type: 'URL', value: o.link }; t.textDecoration = 'UNDERLINE'; } catch (e) { /* ignore */ } }
  return t;
}
function add(parent) { for (let i = 1; i < arguments.length; i++) parent.appendChild(arguments[i]); return parent; }
function pill(txt, fill, color, o) {
  o = o || {};
  const p = AL('HORIZONTAL', { pad: [o.py || 8, o.px || 16], radius: 999, fill, opacity: o.opacity, align: 'CENTER', stroke: o.stroke, strokeOpacity: o.strokeOpacity });
  p.appendChild(T(txt, o.size || 14, o.style || 'Semi Bold', color, { ls: o.ls, upper: o.upper }));
  return p;
}
function card(w, o) {
  o = o || {};
  return AL('VERTICAL', { w, pad: o.pad == null ? 40 : o.pad, gap: o.gap == null ? 16 : o.gap, radius: o.radius == null ? 24 : o.radius, fill: o.fill || K.card, stroke: o.stroke || K.line, shadow: o.shadow, name: o.name });
}
function equalize(row) {
  let h = 0;
  row.children.forEach((c) => { h = Math.max(h, c.height); });
  row.children.forEach((c) => { if (c.type === 'FRAME' && c.layoutMode === 'VERTICAL') { c.primaryAxisSizingMode = 'FIXED'; c.resize(c.width, h); } });
}
function glow(parent, size, color, x, y, opacity, blur) {
  const g = figma.createEllipse(); g.resize(size, size); g.fills = solid(color, opacity);
  g.effects = [{ type: 'LAYER_BLUR', radius: blur || 300, visible: true }];
  parent.insertChild(0, g); g.layoutPositioning = 'ABSOLUTE'; g.x = x; g.y = y;
  return g;
}
function absolute(parent, node, x, y) { parent.appendChild(node); node.layoutPositioning = 'ABSOLUTE'; node.x = x; node.y = y; return node; }
function rect(w, h, fill, r, opacity) { const n = figma.createRectangle(); n.resize(w, h); n.fills = typeof fill === 'string' ? solid(fill, opacity == null ? 1 : opacity) : fill; if (r) n.cornerRadius = r; return n; }
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

// ---------- YouTube ----------
function ytId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}
const IMG_CACHE = {};
async function imageFill(urls) {
  for (const u of urls) {
    if (!u) continue;
    if (IMG_CACHE[u] === false) continue;
    try {
      if (!IMG_CACHE[u]) IMG_CACHE[u] = await figma.createImageAsync(u);
      return [{ type: 'IMAGE', imageHash: IMG_CACHE[u].hash, scaleMode: 'FILL' }];
    } catch (e) { IMG_CACHE[u] = false; }
  }
  return null;
}
const thumbUrls = (id) => id ? ['https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg', 'https://i.ytimg.com/vi/' + id + '/sddefault.jpg', 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'] : [];
const autoFrameUrls = (id, n) => id ? ['https://i.ytimg.com/vi/' + id + '/hq' + n + '.jpg', 'https://i.ytimg.com/vi/' + id + '/mq' + n + '.jpg'] : [];

// ---------- user stills named "<id>-s<n>" anywhere in the file ----------
const STILLS = {};
async function indexStills() {
  try { if (figma.loadAllPagesAsync) await figma.loadAllPagesAsync(); } catch (e) { /* single page */ }
  for (const page of figma.root.children) {
    if (page.name === 'motion2027') continue;
    const hits = page.findAll((n) => /^[a-z0-9_]+-s\d+$/i.test(n.name || '') && 'exportAsync' in n);
    hits.forEach((n) => { STILLS[n.name.toLowerCase()] = n; });
  }
}
async function stillFill(key) {
  const n = STILLS[key];
  if (!n) return null;
  try {
    const bytes = await n.exportAsync({ format: 'PNG', constraint: { type: 'WIDTH', value: 1280 } });
    return [{ type: 'IMAGE', imageHash: figma.createImage(bytes).hash, scaleMode: 'FILL' }];
  } catch (e) { return null; }
}

// ---------- media boxes ----------
function playButton(size) {
  const f = figma.createFrame(); f.resize(size, size); f.cornerRadius = size / 2; f.fills = solid(K.white, 0.92); f.effects = shadow(0.35, 12, 40); f.name = 'Play';
  const v = figma.createVector(); const s = size;
  v.vectorPaths = [{ windingRule: 'NONZERO', data: 'M ' + s * 0.41 + ' ' + s * 0.3 + ' L ' + s * 0.72 + ' ' + s * 0.5 + ' L ' + s * 0.41 + ' ' + s * 0.7 + ' Z' }];
  v.fills = solid(K.bg); f.appendChild(v);
  return f;
}
// drawn storyboard sketch: browser chrome + blocks, tinted with the video accent
function sketch(frame, w, h, v, i) {
  const a = v.accent, b = v.accent2;
  frame.fills = grad([K.card2, K.bg2], 'd');
  const bar = rect(w, Math.round(h * 0.08), K.white, 0, 0.05); frame.appendChild(bar);
  [0, 1, 2].forEach((k) => { const d = figma.createEllipse(); d.resize(h * 0.03, h * 0.03); d.fills = solid(K.white, 0.25); frame.appendChild(d); d.x = h * 0.03 + k * h * 0.05; d.y = h * 0.025; });
  const layouts = [
    () => { const t = rect(w * 0.6, h * 0.12, a, 6, 0.9); frame.appendChild(t); t.x = w * 0.2; t.y = h * 0.4; const t2 = rect(w * 0.4, h * 0.06, K.white, 4, 0.4); frame.appendChild(t2); t2.x = w * 0.3; t2.y = h * 0.58; },
    () => { for (let k = 0; k < 6; k++) { const r = rect(w * 0.22, h * 0.2, K.white, 8, 0.08 + k * 0.03); frame.appendChild(r); r.x = w * (0.08 + (k % 3) * 0.29) + (k % 2) * 10; r.y = h * (0.22 + Math.floor(k / 3) * 0.32) + (k % 3) * 8; r.rotation = (k % 2 ? -6 : 5); } },
    () => { const c = figma.createEllipse(); c.resize(h * 0.32, h * 0.32); c.fills = grad([a, b], 'h'); frame.appendChild(c); c.x = (w - h * 0.32) / 2; c.y = h * 0.28; },
    () => { const side = rect(w * 0.18, h * 0.82, K.white, 0, 0.06); frame.appendChild(side); side.y = h * 0.08; for (let k = 0; k < 3; k++) { const r = rect(w * 0.7, h * 0.12, k === 1 ? a : K.white, 6, k === 1 ? 0.8 : 0.12); frame.appendChild(r); r.x = w * 0.24; r.y = h * (0.2 + k * 0.2); } },
    () => { const p = figma.createVector(); p.vectorPaths = [{ windingRule: 'NONE', data: 'M ' + w * 0.1 + ' ' + h * 0.7 + ' C ' + w * 0.35 + ' ' + h * 0.2 + ' ' + w * 0.6 + ' ' + h * 0.9 + ' ' + w * 0.9 + ' ' + h * 0.3 }]; p.strokes = solid(a); p.strokeWeight = 4; p.fills = []; frame.appendChild(p); },
    () => { for (let k = 0; k < 5; k++) { const r = rect(w * 0.1, h * (0.15 + k * 0.1), k === 4 ? a : b, 4, 0.4 + k * 0.12); frame.appendChild(r); r.x = w * (0.2 + k * 0.13); r.y = h * 0.82 - r.height; } },
    () => { for (let k = 0; k < 3; k++) { const r = rect(w * 0.24, h * 0.36, K.white, 10, 0.1); frame.appendChild(r); r.x = w * (0.1 + k * 0.29); r.y = h * 0.32; const n = rect(w * 0.12, h * 0.08, a, 4, 0.9); frame.appendChild(n); n.x = r.x + w * 0.03; n.y = r.y + h * 0.06; } },
    () => { frame.fills = grad([b, a], 'd'); const t = rect(w * 0.3, h * 0.1, K.white, 6, 0.95); frame.appendChild(t); t.x = w * 0.35; t.y = h * 0.42; },
  ];
  layouts[i % layouts.length]();
}
// 16:9 box: image if we have one, otherwise a sketch or a gradient placeholder
async function mediaBox(w, h, fills, o) {
  o = o || {};
  const f = figma.createFrame(); f.resize(w, h); f.cornerRadius = o.radius == null ? 16 : o.radius; f.clipsContent = true; f.name = o.name || 'Media';
  if (fills) f.fills = fills;
  else if (o.sketch) sketch(f, w, h, o.sketch.v, o.sketch.i);
  else {
    f.fills = grad([o.v ? o.v.accent2 : K.card2, K.bg], 'd');
    if (o.label) { const t = T(o.label, Math.max(14, Math.round(w / 40)), 'Medium', K.white, { opacity: 0.7, align: 'CENTER', w: w - 40 }); f.appendChild(t); t.x = 20; t.y = h - t.height - 24; }
  }
  if (o.play) { const p = playButton(Math.round(Math.min(w, h) * 0.16)); f.appendChild(p); p.x = (w - p.width) / 2; p.y = (h - p.height) / 2; }
  return f;
}

// ---------- section scaffolding ----------
function section(name, fill, o) {
  o = o || {};
  const s = AL('VERTICAL', { w: W, pad: [o.pt == null ? 140 : o.pt, PAD, o.pb == null ? 140 : o.pb, PAD], gap: o.gap == null ? 56 : o.gap, fill: fill || K.bg, clip: o.clip, name });
  ROOT.appendChild(s);
  return s;
}
function header(s, eyebrow, title, intro, accent) {
  const h = AL('VERTICAL', { w: CW, gap: 20 });
  h.appendChild(T(eyebrow, 15, 'Semi Bold', accent || K.mute, { upper: true, ls: 14 }));
  h.appendChild(T(title, 60, 'Bold', K.text, { w: 1300 }));
  if (intro) h.appendChild(T(intro, 22, 'Regular', K.soft, { w: 1100 }));
  s.appendChild(h);
}
function meta(items, w, accent) {
  const row = AL('HORIZONTAL', { w, gap: 0, pad: [28, 0] });
  row.strokes = solid(K.white, 0.12); row.strokeTopWeight = 1; row.strokeBottomWeight = 1; row.strokeLeftWeight = 0; row.strokeRightWeight = 0;
  items.forEach(([k, val]) => { const c = AL('VERTICAL', { w: Math.floor(w / items.length), gap: 8 }); add(c, T(k, 13, 'Semi Bold', accent || K.mute, { upper: true, ls: 12 }), T(val, 19, 'Semi Bold', K.text, { w: Math.floor(w / items.length) - 24 })); row.appendChild(c); });
  return row;
}
// easing curve drawn from a cubic-bezier (y can overshoot)
function easeCard(w, name, cb, use, accent) {
  const c = card(w, { pad: 32, gap: 14, fill: K.card });
  const box = 200, gw = w - 64;
  const g = figma.createFrame(); g.resize(gw, box + 40); g.fills = []; g.clipsContent = false; g.name = 'Curve';
  const base = rect(gw, 1, K.white, 0, 0.15); g.appendChild(base); base.y = box + 20;
  const top = rect(gw, 1, K.white, 0, 0.08); g.appendChild(top); top.y = 20;
  const X = (x) => x * gw, Y = (y) => 20 + box - y * box;
  const v = figma.createVector();
  v.vectorPaths = [{ windingRule: 'NONE', data: 'M ' + X(0) + ' ' + Y(0) + ' C ' + X(cb[0]) + ' ' + Y(cb[1]) + ' ' + X(cb[2]) + ' ' + Y(cb[3]) + ' ' + X(1) + ' ' + Y(1) }];
  v.strokes = solid(accent); v.strokeWeight = 4; v.strokeCap = 'ROUND'; v.fills = [];
  g.appendChild(v);
  [[cb[0], cb[1]], [cb[2], cb[3]]].forEach(([x, y]) => { const d = figma.createEllipse(); d.resize(12, 12); d.fills = solid(K.white); g.appendChild(d); d.x = X(x) - 6; d.y = Y(y) - 6; });
  add(c, g, T(name, 22, 'Bold', K.text), T('cubic-bezier(' + cb.join(', ') + ')', 14, 'Medium', accent), T(use, 16, 'Regular', K.soft, { w: gw }));
  return c;
}

// =====================================================================================
// Build
// =====================================================================================
let ROOT;
const notesLog = [];

async function build() {
  await loadFonts();
  await indexStills();

  let page = figma.root.children.find((p) => p.name === 'motion2027');
  if (!page) { page = figma.createPage(); page.name = 'motion2027'; }
  await figma.setCurrentPageAsync(page);
  const old = page.findOne((n) => n.name === 'SaaS Motion Reel · Storyboard case study');
  const x0 = old ? old.x + old.width + 400 : 0;

  ROOT = AL('VERTICAL', { w: W, fill: K.bg, name: 'SaaS Motion Reel · Storyboard case study' });
  page.appendChild(ROOT); ROOT.x = x0; ROOT.y = 0;

  const vids = VIDEOS.map((v) => Object.assign({}, v, { yt: ytId(v.url), sc: makeScenes(v) }));
  vids.forEach((v) => { if (!v.yt) notesLog.push(v.title + ': no YouTube link yet (placeholder used)'); });
  const heroFills = [];
  for (const v of vids) heroFills.push(await imageFill(thumbUrls(v.yt)));

  // ------------------------------------------------------------- 01 COVER
  {
    const s = section('01 · Cover', grad([K.bg, '#10101C']), { pt: 160, pb: 140, gap: 40, clip: true });
    glow(s, 900, vids[0].accent2, -200, -200, 0.35, 340);
    glow(s, 800, vids[3].accent, 1200, 300, 0.25, 340);
    s.appendChild(pill('Motion design · Storyboards · ' + DESIGNER.year, K.white, K.text, { opacity: 0.08, stroke: K.white, strokeOpacity: 0.16 }));
    s.appendChild(T('SaaS Motion Reel', 150, 'Extra Bold', K.text, { lh: 96, ls: -4 }));
    s.appendChild(T(vids.length + ' product films — from script and storyboard to the final cut.', 30, 'Regular', K.soft, { w: 1200 }));
    const strip = AL('HORIZONTAL', { w: CW, gap: 20, pad: [40, 0, 0, 0] });
    const tw = colW(vids.length, 20);
    for (let i = 0; i < vids.length; i++) {
      const col = AL('VERTICAL', { w: tw, gap: 12 });
      col.appendChild(await mediaBox(tw, Math.round(tw * 9 / 16), heroFills[i], { radius: 14, v: vids[i], label: vids[i].title, name: vids[i].title + ' thumb' }));
      add(col, T(String(i + 1).padStart(2, '0') + '  ' + vids[i].title, 17, 'Semi Bold', K.text), T(vids[i].kind + ' · ' + mmss(vids[i].duration), 14, 'Regular', K.mute));
      strip.appendChild(col);
    }
    s.appendChild(strip);
    s.appendChild(meta([['Role', DESIGNER.role], ['Deliverables', 'Script · Storyboard · Styleframes · Animation'], ['Tools', TOOLKIT.slice(0, 3).join(' · ')], ['Year', DESIGNER.year]], CW));
  }

  // ------------------------------------------------------------- 02 PROCESS
  {
    const s = section('02 · Process', K.bg2);
    header(s, 'How every film was made', 'One pipeline, five products', 'Each film starts with the product’s real screens and a single sentence the viewer should remember. Everything after that serves that sentence.');
    const steps = [['01', 'Brief', 'Audience, one key message, length'], ['02', 'Script & VO', '60 s script, ~140 words'], ['03', 'Storyboard', '8 panels with timing'], ['04', 'Styleframes', 'Brand colour, type, UI kit'], ['05', 'Animatic', 'Timed boards with temp VO'], ['06', 'Animation', 'UI motion, kinetic type'], ['07', 'Sound & export', 'Music, SFX, 1080p / 4K']];
    const row = AL('HORIZONTAL', { w: CW, gap: 16 });
    const w = colW(steps.length, 16);
    steps.forEach(([n, t, d], i) => {
      const c = card(w, { pad: 24, gap: 10, fill: i === 2 ? K.card2 : K.card, stroke: i === 2 ? vids[0].accent : K.line });
      add(c, T(n, 34, 'Bold', i === 2 ? vids[0].accent : K.mute), T(t, 20, 'Bold', K.text, { w: w - 48 }), T(d, 15, 'Regular', K.soft, { w: w - 48 }));
      row.appendChild(c);
    });
    s.appendChild(row); equalize(row);
    const arc = AL('HORIZONTAL', { w: CW, gap: 16 });
    [['Problem', '0–12 s', 'Name the pain the viewer already feels', ACT_TONE.Problem], ['Solution', '12–45 s', 'Reveal the product, then three features', vids[0].accent], ['Proof', '45–53 s', 'Numbers that make it believable', ACT_TONE.Proof], ['CTA', '53–60 s', 'One clear next step', ACT_TONE.CTA]]
      .forEach(([a, t, d, col]) => { const c = card(colW(4, 16), { pad: 28, gap: 8 }); const bar = rect(48, 6, col, 3); add(c, bar, T(a, 24, 'Bold', K.text), T(t, 15, 'Semi Bold', col), T(d, 16, 'Regular', K.soft, { w: colW(4, 16) - 56 })); arc.appendChild(c); });
    s.appendChild(T('The 4-act structure every board follows', 26, 'Bold', K.text));
    s.appendChild(arc); equalize(arc);
  }

  // ------------------------------------------------------------- PER VIDEO
  for (let vi = 0; vi < vids.length; vi++) {
    const v = vids[vi];
    const num = String(vi + 1).padStart(2, '0');
    const A = v.accent;

    // ---- chapter / hero
    {
      const s = section(num + 'a · ' + v.title + ' · Hero', grad([K.bg, K.bg2]), { pt: 160, pb: 120, gap: 40, clip: true });
      glow(s, 1000, v.accent2, 900, -300, 0.3, 360);
      const top = AL('HORIZONTAL', { w: CW, gap: 24, align: 'CENTER' });
      add(top, T('Film ' + num, 18, 'Semi Bold', A, { upper: true, ls: 14 }), pill(v.kind, A, K.bg, { size: 13 }));
      s.appendChild(top);
      s.appendChild(T(v.title, 120, 'Extra Bold', K.text, { lh: 96, ls: -4, w: CW }));
      s.appendChild(T(v.tagline, 30, 'Regular', K.soft, { w: 1300 }));
      const hero = await mediaBox(CW, Math.round(CW * 9 / 16), heroFills[vi], { radius: 24, play: true, v, label: 'Paste the YouTube link into VIDEOS → url, or drop a still here', name: v.title + ' · Hero frame' });
      hero.effects = shadow(0.55, 40, 120);
      s.appendChild(hero);
      s.appendChild(meta([['Client', v.client], ['Length', mmss(v.duration) + ' · 16:9 · 1080p'], ['Role', 'Script · Storyboard · Animation'], ['Tools', TOOLKIT.slice(0, 3).join(' · ')]], CW, A));
      if (v.url) s.appendChild(T('▶  Watch the full film on YouTube', 22, 'Semi Bold', A, { link: v.url }));
    }

    // ---- brief
    {
      const s = section(num + 'b · ' + v.title + ' · Brief', K.bg2);
      header(s, 'Film ' + num + ' · The brief', 'One minute to make it click', null, A);
      const row = AL('HORIZONTAL', { w: CW, gap: 24 });
      const w = colW(3, 24);
      [['Challenge', v.challenge], ['Goal', v.goal], ['Audience', v.audience]].forEach(([k, t], i) => {
        const c = card(w, { pad: 40, gap: 16, fill: i === 1 ? K.card2 : K.card, stroke: i === 1 ? A : K.line });
        add(c, T(k, 14, 'Semi Bold', A, { upper: true, ls: 12 }), T(t, 21, 'Regular', K.text, { w: w - 80 }));
        row.appendChild(c);
      });
      s.appendChild(row); equalize(row);
      const tone = AL('HORIZONTAL', { gap: 12, align: 'CENTER' });
      tone.appendChild(T('Tone of voice', 16, 'Semi Bold', K.mute, { upper: true, ls: 10 }));
      v.tone.forEach((t) => tone.appendChild(pill(t, A, A, { opacity: 0.14, stroke: A, strokeOpacity: 0.5 })));
      s.appendChild(tone);
      const q = AL('VERTICAL', { w: CW, gap: 10, pad: [40, 48], radius: 24, fill: grad([v.accent2, A], 'h') });
      add(q, T('Opening line', 14, 'Semi Bold', K.white, { upper: true, ls: 12, opacity: 0.8 }), T('“' + v.hook + '”', 48, 'Bold', K.white, { w: CW - 96 }));
      s.appendChild(q);
    }

    // ---- script & timeline
    {
      const s = section(num + 'c · ' + v.title + ' · Script & timeline', K.bg);
      header(s, 'Film ' + num + ' · Script & animatic timing', 'The story in ' + v.sc.length + ' beats', 'Timings were locked in the animatic before any animation started, so the VO and music could be cut to picture.', A);
      const bar = AL('HORIZONTAL', { w: CW, gap: 4, name: 'Timeline' });
      const total = v.duration;
      v.sc.forEach((sc, i) => {
        const col = ACT_TONE[sc.act] || A;
        const w = Math.max(60, Math.floor((sc.t[1] - sc.t[0]) / total * (CW - 4 * (v.sc.length - 1))));
        const seg = AL('VERTICAL', { w, gap: 6, pad: [18, 14], radius: 10, fill: col, opacity: 0.18, stroke: col, strokeOpacity: 0.6 });
        add(seg, T(String(i + 1).padStart(2, '0'), 20, 'Bold', col), T(sc.name, 14, 'Semi Bold', K.text, { w: w - 28 }), T(mmss(sc.t[0]) + '–' + mmss(sc.t[1]), 12, 'Medium', K.soft));
        bar.appendChild(seg);
      });
      s.appendChild(bar); equalize(bar);
      const ruler = AL('HORIZONTAL', { w: CW, justify: 'SPACE_BETWEEN' });
      for (let t = 0; t <= total; t += Math.max(5, Math.round(total / 6 / 5) * 5)) ruler.appendChild(T(mmss(t), 13, 'Medium', K.mute));
      s.appendChild(ruler);
      const scr = card(CW, { pad: 48, gap: 18 });
      scr.appendChild(T('Voice-over script', 14, 'Semi Bold', A, { upper: true, ls: 12 }));
      v.sc.forEach((sc) => {
        const r = AL('HORIZONTAL', { w: CW - 96, gap: 32, align: 'MIN' });
        add(r, T(mmss(sc.t[0]), 18, 'Semi Bold', K.mute, { w: 80 }), T(sc.vo, 24, 'Medium', K.text, { w: CW - 96 - 112 }));
        scr.appendChild(r);
      });
      s.appendChild(scr);
    }

    // ---- storyboard
    {
      const s = section(num + 'd · ' + v.title + ' · Storyboard', K.bg2, { gap: 48 });
      header(s, 'Film ' + num + ' · Storyboard', 'Frame by frame', 'Each panel: what we see, what we hear, how it moves and how it leaves.', A);
      const cols = 4, gap = 24, pw = colW(cols, gap), ph = Math.round((pw - 40) * 9 / 16);
      const grid = AL('HORIZONTAL', { w: CW, gap, wrap: true, wrapGap: 32 });
      for (let i = 0; i < v.sc.length; i++) {
        const sc = v.sc[i];
        const col = ACT_TONE[sc.act] || A;
        const p = card(pw, { pad: 20, gap: 14, radius: 20, name: 'Scene ' + (i + 1) });
        const head = AL('HORIZONTAL', { w: pw - 40, justify: 'SPACE_BETWEEN', align: 'CENTER' });
        add(head, T('SC ' + String(i + 1).padStart(2, '0'), 15, 'Bold', K.text, { ls: 6 }), pill(mmss(sc.t[0]) + ' – ' + mmss(sc.t[1]), col, col, { size: 12, py: 5, px: 10, opacity: 0.15 }));
        p.appendChild(head);
        const still = await stillFill(v.id + '-s' + (i + 1));
        if (!still) notesLog.push(v.id + '-s' + (i + 1));
        p.appendChild(await mediaBox(pw - 40, ph, still, { radius: 12, sketch: { v, i }, name: v.id + '-s' + (i + 1) + ' frame' }));
        add(p, pill(sc.act, col, K.bg, { size: 11, py: 4, px: 10, upper: true, ls: 8 }), T(sc.name, 21, 'Bold', K.text, { w: pw - 40 }));
        [['Visual', sc.visual], ['VO', sc.vo], ['Motion', sc.motion], ['Transition', sc.transition]].forEach(([k, t]) => {
          const r = AL('VERTICAL', { w: pw - 40, gap: 2 });
          add(r, T(k, 11, 'Semi Bold', K.mute, { upper: true, ls: 10 }), T(t, 14, 'Regular', k === 'VO' ? K.text : K.soft, { w: pw - 40 }));
          p.appendChild(r);
        });
        grid.appendChild(p);
      }
      s.appendChild(grid);
      // equalize per row of 4
      const kids = grid.children;
      for (let r = 0; r < kids.length; r += cols) {
        let h = 0; for (let k = r; k < Math.min(r + cols, kids.length); k++) h = Math.max(h, kids[k].height);
        for (let k = r; k < Math.min(r + cols, kids.length); k++) { kids[k].primaryAxisSizingMode = 'FIXED'; kids[k].resize(kids[k].width, h); }
      }
    }

    // ---- styleframes & motion language
    {
      const s = section(num + 'e · ' + v.title + ' · Styleframes & motion', K.bg);
      header(s, 'Film ' + num + ' · Styleframes & motion language', 'Built from the product’s own brand', null, A);
      const pal = AL('HORIZONTAL', { w: CW, gap: 16 });
      const sw = colW(v.palette.length, 16);
      v.palette.forEach((hex) => { const c = AL('VERTICAL', { w: sw, gap: 12 }); const r = rect(sw, 160, hex, 16); r.strokes = solid(K.white, 0.1); r.strokeWeight = 1; add(c, r, T(hex.toUpperCase(), 16, 'Semi Bold', K.text)); pal.appendChild(c); });
      s.appendChild(pal);
      const two = AL('HORIZONTAL', { w: CW, gap: 24 });
      const tw = colW(2, 24);
      const type = card(tw, { pad: 40, gap: 12 });
      add(type, T('Type on screen', 14, 'Semi Bold', A, { upper: true, ls: 12 }), T('Aa', 120, 'Extra Bold', K.text, { lh: 100 }), T('Headline · Extra Bold 96 / 100', 18, 'Medium', K.soft), T('Caption · Medium 36 / 120', 18, 'Medium', K.soft), T('Kinetic words max 5 per card, 12 frames per word.', 16, 'Regular', K.mute, { w: tw - 80 }));
      const rules = card(tw, { pad: 40, gap: 14 });
      rules.appendChild(T('Motion rules', 14, 'Semi Bold', A, { upper: true, ls: 12 }));
      [['Duration', 'UI moves 300–600 ms; scene beats every 4–9 s'], ['Stagger', '80–150 ms between list items and cards'], ['Camera', 'Slow push-ins (105–110 %), never static for more than 2 s'], ['Cursor', 'Follows a curved path, clicks on the beat'], ['Sound', 'UI ticks and whooshes sit under the VO, −18 LUFS']].forEach(([k, t]) => {
        const r = AL('HORIZONTAL', { w: tw - 80, gap: 16 }); add(r, T(k, 16, 'Bold', K.text, { w: 110 }), T(t, 16, 'Regular', K.soft, { w: tw - 80 - 126 })); rules.appendChild(r);
      });
      add(two, type, rules); s.appendChild(two); equalize(two);
      const eases = AL('HORIZONTAL', { w: CW, gap: 24 });
      const ew = colW(3, 24);
      add(eases, easeCard(ew, 'Ease-out · enter', [0.16, 1, 0.3, 1], 'Screens and cards arriving — fast start, soft landing.', A), easeCard(ew, 'Ease-in-out · move', [0.65, 0, 0.35, 1], 'Camera moves and UI travelling across the frame.', A), easeCard(ew, 'Overshoot · emphasis', [0.34, 1.56, 0.64, 1], 'Stats, badges and buttons that need a little pop.', A));
      s.appendChild(eases); equalize(eases);
    }

    // ---- frames from the cut + results
    {
      const s = section(num + 'f · ' + v.title + ' · Final cut', K.bg2);
      header(s, 'Film ' + num + ' · Final cut', 'Frames from the film', v.yt ? 'Frames at 25 %, 50 % and 75 % of the cut. Swap in your own 4K exports for the final Behance upload.' : 'Add the YouTube link and run again to pull frames, or paste your exported stills here.', A);
      const row = AL('HORIZONTAL', { w: CW, gap: 24 });
      const fw = colW(3, 24);
      for (let k = 1; k <= 3; k++) {
        const fill = await imageFill(autoFrameUrls(v.yt, k));
        const col = AL('VERTICAL', { w: fw, gap: 12 });
        col.appendChild(await mediaBox(fw, Math.round(fw * 9 / 16), fill, { radius: 16, v, label: 'Frame at ' + (k * 25) + ' %', name: v.id + ' frame ' + (k * 25) + '%' }));
        col.appendChild(T(mmss(Math.round(v.duration * k / 4)), 14, 'Medium', K.mute));
        row.appendChild(col);
      }
      s.appendChild(row);
      const stats = AL('HORIZONTAL', { w: CW, gap: 24 });
      const stw = colW(v.proof.length, 24);
      v.proof.forEach(([n, l]) => { const c = card(stw, { pad: 40, gap: 8 }); add(c, T(n, 56, 'Extra Bold', A), T(l, 18, 'Medium', K.soft, { w: stw - 80 })); stats.appendChild(c); });
      s.appendChild(T('What the film says in numbers', 26, 'Bold', K.text));
      s.appendChild(stats); equalize(stats);
      if (v.url) s.appendChild(T('▶  ' + v.url, 20, 'Semi Bold', A, { link: v.url }));
    }
  }

  // ------------------------------------------------------------- TOOLKIT + THANK YOU
  {
    const s = section('99 · Thank you', grad([K.bg2, K.bg]), { pt: 180, pb: 140, gap: 32, clip: true });
    glow(s, 900, vids[1].accent2, 500, 100, 0.3, 340);
    s.counterAxisAlignItems = 'CENTER';
    s.appendChild(T('Thanks for watching', 96, 'Extra Bold', K.text, { align: 'CENTER', w: CW }));
    s.appendChild(T('Script, storyboard, design and animation by ' + DESIGNER.name + '.', 26, 'Regular', K.soft, { align: 'CENTER', w: CW }));
    const tools = AL('HORIZONTAL', { gap: 12 });
    TOOLKIT.forEach((t) => tools.appendChild(pill(t, K.white, K.text, { opacity: 0.08, stroke: K.white, strokeOpacity: 0.16 })));
    s.appendChild(tools);
    const links = AL('VERTICAL', { gap: 10, align: 'CENTER', pad: [24, 0, 0, 0] });
    vids.forEach((v, i) => links.appendChild(T(String(i + 1).padStart(2, '0') + '  ' + v.title + (v.url ? '  ▶' : '  (link coming)'), 20, 'Semi Bold', v.url ? v.accent : K.mute, { link: v.url || null })));
    s.appendChild(links);
  }
  return ROOT;
}

function notesCard(m) {
  const missingStills = notesLog.filter((x) => /-s\d+$/.test(x));
  const other = notesLog.filter((x) => !/-s\d+$/.test(x));
  const n = AL('VERTICAL', { w: 520, pad: 32, gap: 12, radius: 16, fill: '#FFF7CC', name: '_motion2027 edit notes (delete before publishing)' });
  n.appendChild(T('Before you publish', 22, 'Bold', '#3B2F00', { w: 456 }));
  n.appendChild(T('Scene copy, stats and tools are drafts written from each product. Rewrite them to match what is really in your films (or add a `scenes` array per video). Export each section frame at 1× or 2× PNG and upload them in order on Behance; embed the YouTube links as Behance video modules between sections.', 16, 'Regular', '#3B2F00', { w: 456 }));
  if (other.length) n.appendChild(T('• ' + other.join('\n• '), 15, 'Medium', '#7A1F00', { w: 456 }));
  n.appendChild(T(missingStills.length ? missingStills.length + ' storyboard panels use a drawn sketch. To use real stills, name frames like: ' + missingStills.slice(0, 4).join(', ') + '…' : 'Every storyboard panel uses your own stills.', 15, 'Medium', '#3B2F00', { w: 456 }));
  figma.currentPage.appendChild(n); n.x = m.x - 600; n.y = m.y;
}

await build()
  .then((m) => {
    notesCard(m);
    figma.currentPage.selection = [m];
    figma.viewport.scrollAndZoomIntoView([m]);
    print('motion2027 storyboard case study created (' + VIDEOS.length + ' films)');
  })
  .catch((e) => { print('motion2027 failed: ' + (e && e.message ? e.message : e)); });
