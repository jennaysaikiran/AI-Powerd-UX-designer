/* =========================================================
   FILM — a cinematic sequence rendered live on <canvas>.
   Six scenes, one per chapter. app.js owns the clock and
   calls Film.render(t, chapters, duration) every frame.
   ========================================================= */
(() => {
  const TAU = Math.PI * 2;
  const cv = document.getElementById('film');
  const ctx = cv.getContext('2d');
  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  let W = 0, H = 0, DPR = 1, phone = false;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight; phone = W < 760;
    for (const [c, x] of [[cv, ctx], [off, octx]]) {
      c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
      x.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
  }
  resize();
  addEventListener('resize', resize);

  /* seeded random so the film is identical every time */
  let seed = 20271994;
  const R = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const mod = (a, n) => ((a % n) + n) % n;
  const CY = '65,216,255', BL = '47,123,255', AM = '255,181,71';

  const stars = Array.from({ length: 180 }, () => ({ x: R(), y: R(), r: .3 + R() * 1.1, tw: R() * TAU }));
  function starfield(c, a, maxY = 1) {
    for (const s of stars) {
      if (s.y > maxY) continue;
      const al = a * (.35 + .65 * (.5 + .5 * Math.sin(s.tw + performance.now() * .0012)));
      c.fillStyle = `rgba(200,230,255,${al})`;
      c.fillRect(s.x * W, s.y * H, s.r, s.r);
    }
  }

  /* ---------------------------------------------------------
     00 · INTRO — the dive into a neon city of data towers
     --------------------------------------------------------- */
  const towers = Array.from({ length: 96 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const tall = R() < .22;
    return {
      x: side * (1.5 + R() * 8), z: R() * 72, w: .7 + R() * 1.5, d: .8 + R() * 1.6,
      h: tall ? 9 + R() * 12 : 1.6 + R() * 6,
      cols: 2 + Math.floor(R() * 4), rows: 5 + Math.floor(R() * 12),
      lit: Array.from({ length: 64 }, () => R() < .32), tint: R() < .28 ? AM : CY,
      holo: R() < .14, hp: R() * TAU,
    };
  });
  const cars = Array.from({ length: 30 }, () => ({ lane: R() < .5 ? -1 : 1, z: R() * 70, v: 5 + R() * 9, o: (R() - .5) * .3 }));
  const rain = Array.from({ length: 150 }, () => ({ x: R(), y: R(), l: .015 + R() * .04, v: .5 + R() * .7 }));

  function city(c, lt) {
    c.save();
    const hz = H * (phone ? .44 : .47);
    const dive = ease(clamp(lt / 3.4));
    const camY = lerp(10, 1.35, dive);
    const f = Math.max(W, H) * .78;
    const cam = lt * 4.5 + lt * lt * .55;
    const cx = W / 2 + Math.sin(lt * .45) * W * .025;

    let g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, '#01030a'); g.addColorStop(.7, '#061428'); g.addColorStop(1, '#0d2c4f');
    c.fillStyle = g; c.fillRect(0, 0, W, hz + 1);
    g = c.createLinearGradient(0, hz, 0, H);
    g.addColorStop(0, '#071528'); g.addColorStop(1, '#010205');
    c.fillStyle = g; c.fillRect(0, hz, W, H - hz);
    starfield(c, .8, .45);

    g = c.createRadialGradient(cx, hz, 0, cx, hz, W * .55);
    g.addColorStop(0, 'rgba(65,216,255,.32)'); g.addColorStop(.4, 'rgba(47,123,255,.1)'); g.addColorStop(1, 'rgba(47,123,255,0)');
    c.fillStyle = g; c.fillRect(0, hz - W * .3, W, W * .6);

    c.translate(W / 2, hz); c.rotate(Math.sin(lt * .5) * .03); c.translate(-W / 2, -hz);
    const P = (x, y, z) => [cx + (x * f) / z, hz + ((camY - y) * f) / z];

    // road edges + lane dashes
    c.strokeStyle = 'rgba(65,216,255,.35)'; c.lineWidth = 1;
    for (const x of [-1.2, 1.2]) { const a = P(x, 0, .6), b = P(x, 0, 90); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    for (let k = 0; k < 44; k++) {
      const z = .6 + k * 2 - mod(cam, 2);
      if (z < .6) continue;
      const a = P(0, 0, z), b = P(0, 0, z + .9);
      c.strokeStyle = `rgba(200,235,255,${.55 * (1 - z / 90)})`; c.lineWidth = Math.max(.6, (.07 * f) / z);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }
    // traffic light trails
    for (const car of cars) {
      const z = mod(car.z - lt * car.v * (car.lane < 0 ? 2.4 : .35), 70) + 3;
      const x = car.lane * .6 + car.o;
      const a = P(x, .3, z), b = P(x, .3, z + 2.2);
      const al = clamp(1 - z / 73) * clamp((z - 3) / 3) * .9;
      const col = car.lane < 0 ? `rgba(230,245,255,${al})` : `rgba(255,70,90,${al})`;
      c.strokeStyle = col; c.lineWidth = clamp((.05 * f) / z, .6, 4);
      c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    }

    // towers, far to near
    const list = towers.map((t) => ({ t, z: mod(t.z - cam, 72) })).filter((o) => o.z > .5).sort((a, b) => b.z - a.z);
    for (const { t, z } of list) {
      const fog = clamp(z / 72); const vis = 1 - Math.pow(fog, 1.4);
      const inner = t.x > 0 ? t.x - t.w / 2 : t.x + t.w / 2;
      const s1 = P(inner, 0, z), s2 = P(inner, t.h, z), s3 = P(inner, t.h, z + t.d), s4 = P(inner, 0, z + t.d);
      c.fillStyle = `rgba(9,22,42,${vis})`;
      c.beginPath(); c.moveTo(s1[0], s1[1]); c.lineTo(s2[0], s2[1]); c.lineTo(s3[0], s3[1]); c.lineTo(s4[0], s4[1]); c.closePath(); c.fill();
      const a = P(t.x - t.w / 2, 0, z), b = P(t.x + t.w / 2, t.h, z);
      const fx = a[0], fw = b[0] - a[0], fy = b[1], fh = a[1] - b[1];
      c.fillStyle = `rgba(3,8,18,${vis})`; c.fillRect(fx, fy, fw, fh);
      c.strokeStyle = `rgba(${t.tint},${.55 * vis})`; c.lineWidth = 1;
      c.beginPath(); c.moveTo(fx, fy + fh); c.lineTo(fx, fy); c.lineTo(fx + fw, fy); c.stroke();
      if (fw > 9) {
        const cols = t.cols, rows = Math.min(t.rows, 16);
        for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
          const idx = (r * cols + q) % 64;
          if (!t.lit[idx]) continue;
          const flick = idx % 11 === 0 ? .5 + .5 * Math.sin(lt * 6 + idx) : 1;
          c.fillStyle = `rgba(${t.tint},${.6 * vis * flick})`;
          c.fillRect(fx + (fw * (q + .3)) / cols, fy + (fh * (r + .3)) / rows, (fw * .42) / cols, (fh * .38) / rows);
        }
      }
      if (t.holo && fw > 18) {
        const fl = .55 + .45 * Math.sin(lt * 9 + t.hp) * Math.sin(lt * 2.3 + t.hp);
        const hh = fh * .14, hy = fy + fh * .12;
        const hg = c.createLinearGradient(fx, hy, fx + fw, hy);
        hg.addColorStop(0, `rgba(${CY},${.55 * fl * vis})`); hg.addColorStop(1, `rgba(${AM},${.45 * fl * vis})`);
        c.fillStyle = hg; c.fillRect(fx + fw * .1, hy, fw * .8, hh);
      }
    }
    c.restore();

    // rain + horizon haze
    c.strokeStyle = 'rgba(170,215,255,.16)'; c.lineWidth = 1;
    c.beginPath();
    for (const d of rain) {
      const y = mod(d.y + lt * d.v, 1) * H, x = mod(d.x - lt * .04, 1) * W;
      c.moveTo(x, y); c.lineTo(x - 3, y + d.l * H);
    }
    c.stroke();
    // fade in from black
    if (lt < 1) { c.fillStyle = `rgba(0,0,0,${1 - ease(lt)})`; c.fillRect(0, 0, W, H); }
  }

  /* ---------------------------------------------------------
     01 · ABOUT — the neural core
     --------------------------------------------------------- */
  const sph = [];
  { const N = 640; for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; sph.push([Math.cos(th) * r, y, Math.sin(th) * r]); } }
  const hexes = Array.from({ length: 8 }, () => Math.floor(R() * 0xffffff).toString(16).padStart(6, '0').toUpperCase());

  function orb(c, lt) {
    c.save();
    const cx = phone ? W * .5 : W * .3, cy = phone ? H * .28 : H * .52;
    const R0 = (phone ? Math.min(W * .28, H * .16) : Math.min(W * .14, H * .25)) * (1 + lt * .014);
    let g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .8);
    g.addColorStop(0, '#071a33'); g.addColorStop(.45, '#020814'); g.addColorStop(1, '#000');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    starfield(c, .5);

    // HUD rings
    c.lineWidth = 1;
    for (let k = 0; k < 4; k++) {
      c.setLineDash(k % 2 ? [2, 9] : [24, 12, 2, 12]);
      c.lineDashOffset = lt * 22 * (k % 2 ? 1 : -1);
      c.strokeStyle = `rgba(${CY},${.22 - k * .04})`;
      c.beginPath(); c.arc(cx, cy, R0 * (1.38 + k * .2), 0, TAU); c.stroke();
    }
    c.setLineDash([]);
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * TAU + lt * .1, r1 = R0 * 1.95, r2 = r1 + (i % 5 === 0 ? 10 : 4);
      c.strokeStyle = `rgba(${CY},${i % 5 === 0 ? .45 : .18})`;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); c.stroke();
    }

    // core glow
    const pulse = .8 + .2 * Math.sin(lt * 2.2);
    g = c.createRadialGradient(cx, cy, 0, cx, cy, R0 * 1.1);
    g.addColorStop(0, `rgba(${CY},${.5 * pulse})`); g.addColorStop(.35, `rgba(${BL},${.22 * pulse})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R0 * 1.1, 0, TAU); c.fill();

    // point sphere
    const a = lt * .38, b = .38 + Math.sin(lt * .3) * .1;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const scanY = Math.sin(lt * 1.3);
    for (const p of sph) {
      const x1 = p[0] * ca - p[2] * sa, z1 = p[0] * sa + p[2] * ca;
      const y2 = p[1] * cb - z1 * sb, z2 = p[1] * sb + z1 * cb;
      const dep = (z2 + 1) / 2;
      const hit = Math.abs(y2 - scanY) < .045;
      const sz = .6 + dep * 1.9 + (hit ? 1.2 : 0);
      c.fillStyle = hit ? `rgba(${AM},${.5 + dep * .5})` : `rgba(${CY},${.12 + dep * .85})`;
      c.fillRect(cx + x1 * R0 - sz / 2, cy + y2 * R0 - sz / 2, sz, sz);
    }

    // orbit rings with satellites
    for (let k = 0; k < 3; k++) {
      c.save(); c.translate(cx, cy); c.rotate(k * 1.05 + lt * .05 * (k + 1));
      c.strokeStyle = `rgba(${k === 1 ? AM : CY},.35)`;
      c.beginPath(); c.ellipse(0, 0, R0 * (1.22 + k * .1), R0 * (.3 + k * .06), 0, 0, TAU); c.stroke();
      const sa2 = lt * (.8 + k * .35);
      const sx = Math.cos(sa2) * R0 * (1.22 + k * .1), sy = Math.sin(sa2) * R0 * (.3 + k * .06);
      c.fillStyle = k === 1 ? `rgb(${AM})` : '#fff';
      c.beginPath(); c.arc(sx, sy, 2.4, 0, TAU); c.fill();
      c.restore();
    }

    // readouts
    if (phone) { c.restore(); return; }
    c.font = '600 10px "JetBrains Mono", monospace'; c.fillStyle = `rgba(${CY},.75)`;
    const lx = cx - R0 * 1.9, ly = cy - R0 * 1.6;
    c.fillText('NEURAL CORE · UX.OS', lx, ly);
    c.fillStyle = 'rgba(238,243,250,.5)';
    c.fillText(`EMPATHY ${(92 + Math.sin(lt) * 4).toFixed(1)}%   CRAFT ${(96 + Math.cos(lt * .7) * 2).toFixed(1)}%`, lx, ly + 16);
    c.fillText(`0x${hexes[Math.floor(lt * 3) % 8]} · 7Y · HYD 17.38N 78.48E`, cx - R0 * 1.9, cy + R0 * 1.75);
    c.restore();
  }

  /* ---------------------------------------------------------
     02 · SKILLS — a constellation of tools and methods
     --------------------------------------------------------- */
  const SKL = ['Figma', 'Claude', 'ChatGPT', 'UX Research', 'Info Architecture', 'Prototyping', 'Design Systems', 'WCAG 2.2', 'HIPAA', 'GDPR', 'Lottie', 'SVGator', 'After Effects', 'UX Pilot', 'Visily', 'Firefly', 'Copilot', 'Miro', 'Journey Maps', 'Usability Tests', 'Heuristics', 'Webflow', 'HTML / CSS', 'Data Viz', 'Gamification', 'Agent UX'];
  const nodes = Array.from({ length: 70 }, (_, i) => {
    const u = R() * 2 - 1, th = R() * TAU, r = .35 + Math.cbrt(R()) * .65, q = Math.sqrt(1 - u * u);
    return { p: [q * Math.cos(th) * r, u * r * .82, q * Math.sin(th) * r], label: SKL[i] || null, ai: [1, 2, 13, 14, 15, 16, 25].includes(i) };
  });
  const edges = [];
  nodes.forEach((n, i) => {
    const ds = nodes.map((m, j) => [j, Math.hypot(n.p[0] - m.p[0], n.p[1] - m.p[1], n.p[2] - m.p[2])]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]);
    for (let k = 0; k < 3; k++) { const j = ds[k][0]; if (!edges.some((e) => (e.a === j && e.b === i))) edges.push({ a: i, b: j, o: R(), s: .25 + R() * .5 }); }
  });

  function constellation(c, lt) {
    c.save();
    const cx = phone ? W * .5 : W * .68, cy = phone ? H * .3 : H * .5;
    const S = Math.min(W, H) * (phone ? .4 : .44);
    let g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .75);
    g.addColorStop(0, '#08203d'); g.addColorStop(.5, '#020914'); g.addColorStop(1, '#000');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    starfield(c, .6);
    const a = lt * .2 + .4, ca = Math.cos(a), sa = Math.sin(a), tilt = .25, ct = Math.cos(tilt), st = Math.sin(tilt);
    const zoom = 1 + lt * .02;
    const pr = nodes.map((n) => {
      const x1 = n.p[0] * ca - n.p[2] * sa, z1 = n.p[0] * sa + n.p[2] * ca;
      const y2 = n.p[1] * ct - z1 * st, z2 = n.p[1] * st + z1 * ct;
      const k = (2.4 / (2.4 + z2)) * zoom;
      return { x: cx + x1 * S * k, y: cy + y2 * S * k, d: clamp((1 - z2) / 2), k };
    });
    const reveal = clamp(lt / 2.5);
    for (const e of edges) {
      const A = pr[e.a], B = pr[e.b], d = (A.d + B.d) / 2;
      c.strokeStyle = `rgba(${CY},${(.06 + d * .26) * reveal})`; c.lineWidth = 1;
      c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); c.stroke();
      const t = mod(lt * e.s + e.o, 1);
      c.fillStyle = `rgba(${nodes[e.a].ai ? AM : CY},${d * .9 * reveal})`;
      c.fillRect(lerp(A.x, B.x, t) - 1, lerp(A.y, B.y, t) - 1, 2, 2);
    }
    const order = pr.map((p, i) => i).sort((i, j) => pr[i].d - pr[j].d);
    c.font = '600 11px "JetBrains Mono", monospace';
    for (const i of order) {
      const p = pr[i], n = nodes[i];
      const col = n.ai ? AM : CY;
      const r = (n.label ? 2.6 : 1.4) + p.d * 2.4;
      if (n.label) {
        g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
        g.addColorStop(0, `rgba(${col},${.35 * p.d})`); g.addColorStop(1, `rgba(${col},0)`);
        c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r * 5, 0, TAU); c.fill();
      }
      c.fillStyle = `rgba(${col},${.35 + p.d * .65})`;
      c.beginPath(); c.arc(p.x, p.y, r, 0, TAU); c.fill();
      if (n.label && (!phone || p.d > .45)) {
        const la = clamp((lt - .8 - (i % 9) * .12) * 1.5) * (.25 + p.d * .75);
        c.fillStyle = `rgba(238,243,250,${la})`;
        c.fillText(n.label.toUpperCase(), p.x + r + 6, p.y + 4);
      }
    }
    c.restore();
  }

  /* ---------------------------------------------------------
     03 · PROCESS — the double diamond, drawn live
     --------------------------------------------------------- */
  const STAGES = ['DISCOVER', 'DEFINE', 'IDEATE', 'PROTOTYPE', 'TEST', 'LAUNCH'];
  function polyLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
  function polyAt(pts, f) {
    const L = polyLen(pts) * f; let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const s = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (acc + s >= L) { const t = (L - acc) / s; return [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t), i]; }
      acc += s;
    }
    return [...pts[pts.length - 1], pts.length];
  }
  function polyDraw(c, pts, f) {
    if (f <= 0) return;
    const end = polyAt(pts, clamp(f));
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < end[2]; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.lineTo(end[0], end[1]); c.stroke();
    return end;
  }

  function process(c, lt, dur, info) {
    c.save();
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#010409'); g.addColorStop(.6, '#04101f'); g.addColorStop(1, '#000');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    starfield(c, .35, .4);

    // perspective floor
    const fz = H * (phone ? .5 : .6), cx = W / 2;
    c.lineWidth = 1;
    for (let i = -24; i <= 24; i++) {
      c.strokeStyle = `rgba(${BL},${.16 - Math.abs(i) * .005})`;
      c.beginPath(); c.moveTo(cx + i * W * .012, fz); c.lineTo(cx + i * W * .16, H); c.stroke();
    }
    for (let k = 0; k < 14; k++) {
      const z = 1 + k - mod(lt * .9, 1);
      const y = fz + (H - fz) / z;
      c.strokeStyle = `rgba(${BL},${.22 / z})`;
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    }
    g = c.createLinearGradient(0, fz - 40, 0, fz + 60);
    g.addColorStop(0, 'rgba(65,216,255,0)'); g.addColorStop(.5, 'rgba(65,216,255,.1)'); g.addColorStop(1, 'rgba(65,216,255,0)');
    c.fillStyle = g; c.fillRect(0, fz - 40, W, 100);

    // diamonds
    const x0 = W * (phone ? .06 : .08), x4 = W * (phone ? .94 : .92), xm = (x0 + x4) / 2;
    const x1 = (x0 + xm) / 2, x3 = (xm + x4) / 2;
    const cy = phone ? H * .23 : H * .33, hd = phone ? H * .085 : H * .155;
    const top = [[x0, cy], [x1, cy - hd], [xm, cy], [x3, cy - hd], [x4, cy]];
    const bot = [[x0, cy], [x1, cy + hd], [xm, cy], [x3, cy + hd], [x4, cy]];
    const draw0 = ease(clamp(lt / 2.2));
    c.strokeStyle = `rgba(${CY},.16)`; c.lineWidth = 1;
    polyDraw(c, top, draw0); polyDraw(c, bot, draw0);
    c.setLineDash([3, 6]); c.beginPath(); c.moveTo(x0, cy); c.lineTo(lerp(x0, x4, draw0), cy); c.stroke(); c.setLineDash([]);

    const pr = info.p;
    c.lineCap = 'round';
    for (const [lw, al] of [[8, .08], [3, .25], [1.4, 1]]) {
      c.lineWidth = lw; c.strokeStyle = `rgba(${CY},${al})`;
      polyDraw(c, top, pr); polyDraw(c, bot, pr);
    }
    c.lineCap = 'butt';
    if (pr > 0 && pr < 1) {
      for (const pts of [top, bot]) {
        const e = polyAt(pts, pr);
        g = c.createRadialGradient(e[0], e[1], 0, e[0], e[1], 26);
        g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.2, `rgba(${CY},.6)`); g.addColorStop(1, `rgba(${CY},0)`);
        c.fillStyle = g; c.beginPath(); c.arc(e[0], e[1], 26, 0, TAU); c.fill();
      }
    }

    // zone labels
    c.font = `600 ${phone ? 9 : 10}px "JetBrains Mono", monospace`; c.textAlign = 'center';
    c.fillStyle = `rgba(139,152,173,${draw0})`;
    c.fillText(phone ? 'PROBLEM SPACE' : 'PROBLEM SPACE · DIVERGE → CONVERGE', x1, cy - hd - 16);
    c.fillText(phone ? 'SOLUTION SPACE' : 'SOLUTION SPACE · DIVERGE → CONVERGE', x3, cy - hd - 16);

    // stage nodes along the spine
    const cur = info.stage;
    STAGES.forEach((s, i) => {
      const x = lerp(x0, x4, (i + .5) / 6);
      const reached = i < cur || (i === cur && pr > 0);
      const isCur = i === cur && pr > 0 && pr < 1;
      if (isCur) {
        for (let r = 0; r < 2; r++) {
          const ph = mod(lt * 1.1 + r * .5, 1);
          c.strokeStyle = `rgba(${AM},${(1 - ph) * .7})`; c.lineWidth = 1.2;
          c.beginPath(); c.arc(x, cy, 8 + ph * 34, 0, TAU); c.stroke();
        }
      }
      c.fillStyle = reached ? (isCur ? `rgb(${AM})` : `rgb(${CY})`) : '#02060e';
      c.strokeStyle = reached ? 'transparent' : `rgba(${CY},.5)`; c.lineWidth = 1.2;
      c.beginPath(); c.arc(x, cy, isCur ? 7 : 5, 0, TAU); c.fill(); c.stroke();
      c.fillStyle = `rgba(${isCur ? AM : CY},${(reached ? 1 : .45) * draw0})`;
      c.font = `600 ${phone ? 9 : 11}px "JetBrains Mono", monospace`;
      c.fillText(String(i + 1).padStart(2, '0'), x, cy + hd + (phone ? 20 : 30));
      if (!phone) {
        c.fillStyle = `rgba(238,243,250,${(reached ? .95 : .4) * draw0})`;
        c.font = '700 12px "Tektur", sans-serif';
        c.fillText(s, x, cy + hd + 48);
      }
    });
    c.textAlign = 'left';
    c.restore();
  }

  /* ---------------------------------------------------------
     04 · WORK — a tunnel of screens
     --------------------------------------------------------- */
  const screens = Array.from({ length: 30 }, () => ({ ang: R() * TAU, rad: .95 + R() * .7, z: R() * 30, w: .45 + R() * .5, col: R() < .3 ? AM : CY, ui: Math.floor(R() * 3) }));
  const streaks = Array.from({ length: 70 }, () => ({ a: R() * TAU, z: R() * 30, l: .5 + R() * 2 }));

  function tunnel(c, lt) {
    c.save();
    const cx = W / 2 + Math.sin(lt * .3) * W * .05, cy = (phone ? H * .28 : H * .34) + Math.cos(lt * .27) * H * .025;
    const f = Math.min(W, H) * .62, sp = 3.2 + Math.sin(lt * .4) * .8;
    const travel = lt * sp;
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    let g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .7);
    g.addColorStop(0, 'rgba(65,216,255,.25)'); g.addColorStop(.12, 'rgba(47,123,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    for (let k = 30; k >= 0; k--) {
      const z = k + 1 - mod(travel, 1) + .25;
      const s = f * 1.25 / z, al = clamp(1 - z / 30) * .55;
      c.strokeStyle = `rgba(${k % 4 === 0 ? AM : (k % 2 ? BL : CY)},${al})`;
      c.lineWidth = clamp(3 / z, .5, 2.5);
      c.beginPath();
      if (c.roundRect) c.roundRect(cx - s * 1.6, cy - s, s * 3.2, s * 2, s * .12); else c.rect(cx - s * 1.6, cy - s, s * 3.2, s * 2);
      c.stroke();
    }
    c.strokeStyle = `rgba(${CY},.25)`; c.lineWidth = 1;
    c.beginPath();
    for (const s of streaks) {
      const z = mod(s.z - travel * 2, 30) + .3, z2 = z + s.l;
      const dx = Math.cos(s.a) * 1.7, dy = Math.sin(s.a);
      c.moveTo(cx + dx * f / z, cy + dy * f / z); c.lineTo(cx + dx * f / z2, cy + dy * f / z2);
    }
    c.stroke();

    const list = screens.map((s) => ({ s, z: mod(s.z - travel, 30) + .35 })).sort((a, b) => b.z - a.z);
    for (const { s, z } of list) {
      if (z < .6) continue;
      const al = clamp(1 - z / 30) * clamp((z - .6) * 2);
      const x = cx + Math.cos(s.ang) * s.rad * 1.6 * f / z, y = cy + Math.sin(s.ang) * s.rad * f / z;
      const w = s.w * f / z, h = w * .62;
      c.fillStyle = `rgba(6,16,34,${al * .9})`; c.fillRect(x - w / 2, y - h / 2, w, h);
      c.strokeStyle = `rgba(${s.col},${al})`; c.lineWidth = 1; c.strokeRect(x - w / 2, y - h / 2, w, h);
      if (w > 30) {
        c.fillStyle = `rgba(${s.col},${al * .5})`;
        c.fillRect(x - w / 2, y - h / 2, w, h * .1);
        if (s.ui === 0) { for (let i = 0; i < 3; i++) c.fillRect(x - w * .44 + i * w * .3, y - h * .25, w * .26, h * .5); }
        else if (s.ui === 1) { c.beginPath(); c.moveTo(x - w * .42, y + h * .3); for (let i = 1; i <= 8; i++) c.lineTo(x - w * .42 + i * w * .105, y + h * .3 - Math.abs(Math.sin(i * 1.7 + s.ang)) * h * .5); c.strokeStyle = `rgba(${s.col},${al})`; c.stroke(); }
        else { c.fillRect(x - w * .44, y - h * .28, w * .28, h * .62); for (let i = 0; i < 4; i++) c.fillRect(x - w * .1, y - h * .26 + i * h * .16, w * .5, h * .07); }
      }
    }
    c.restore();
  }

  /* ---------------------------------------------------------
     05 · CONTACT — dawn over the skyline
     --------------------------------------------------------- */
  const layers = [0, 1, 2].map((L) => {
    const arr = []; let x = -.1;
    while (x < 2.3) {
      const w = .018 + R() * .05;
      arr.push({ x, w, h: (.04 + R() * .16) * (1 + L * .35) * (R() < .1 ? 1.9 : 1), lit: Array.from({ length: 40 }, () => R() < .28), ant: R() < .2 });
      x += w + R() * .008;
    }
    return arr;
  });
  const drones = Array.from({ length: 7 }, () => ({ y: .12 + R() * .35, s: .01 + R() * .02, o: R(), b: R() * TAU }));

  function dawn(c, lt, dur) {
    c.save();
    const p = clamp(lt / dur);
    const hz = H * (phone ? .66 : .72);
    let g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, '#01040c');
    g.addColorStop(.55, `rgb(${Math.round(lerp(8, 22, p))},${Math.round(lerp(24, 44, p))},${Math.round(lerp(48, 78, p))})`);
    g.addColorStop(1, `rgb(${Math.round(lerp(60, 255, p * .8))},${Math.round(lerp(60, 140, p * .8))},${Math.round(lerp(90, 80, p))})`);
    c.fillStyle = g; c.fillRect(0, 0, W, hz + 2);
    starfield(c, .8 * (1 - p), .6);

    const sx = W * .5, sy = hz + H * .05 - ease(p) * H * .16;
    g = c.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * .55);
    g.addColorStop(0, 'rgba(255,214,150,.75)'); g.addColorStop(.1, 'rgba(255,160,80,.35)'); g.addColorStop(.4, 'rgba(255,120,60,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,236,200,.95)'; c.beginPath(); c.arc(sx, sy, Math.min(W, H) * .045, 0, TAU); c.fill();

    for (const d of drones) {
      const x = mod(d.o + lt * d.s, 1.2) * W - W * .1, y = d.y * hz + Math.sin(lt + d.b) * 6;
      const bl = Math.sin(lt * 5 + d.b) > .6;
      c.fillStyle = bl ? 'rgba(255,90,90,.9)' : 'rgba(255,255,255,.55)'; c.fillRect(x, y, 2, 2);
    }

    const cols = ['#11263f', '#081628', '#02060d'];
    layers.forEach((arr, L) => {
      const drift = lt * (.003 + L * .007), base = hz + L * H * .05;
      c.fillStyle = cols[L];
      for (const b of arr) {
        const x = (b.x - drift) * W, w = b.w * W, top = base - b.h * H;
        if (x + w < 0 || x > W) continue;
        c.fillRect(x, top, w + 1, H - top);
        if (b.ant) { c.fillRect(x + w / 2, top - 18, 1.5, 18); if (Math.sin(lt * 3 + b.x * 40) > .3) { c.fillStyle = 'rgba(255,80,80,.9)'; c.fillRect(x + w / 2 - 1, top - 20, 3, 3); c.fillStyle = cols[L]; } }
        if (L > 0 && w > 10) {
          for (let i = 0; i < 40; i++) {
            if (!b.lit[i]) continue;
            const q = i % 4, r = Math.floor(i / 4), wy = top + 8 + r * 9;
            if (wy > H) break;
            c.fillStyle = `rgba(${L === 2 ? AM : CY},${.25 + .3 * Math.sin(lt * .8 + i + b.x * 30) ** 2})`;
            c.fillRect(x + 3 + q * (w - 6) / 4, wy, Math.max(1.5, (w - 6) / 8), 3);
          }
          c.fillStyle = cols[L];
        }
      }
    });
    g = c.createLinearGradient(0, hz - 20, 0, H);
    g.addColorStop(0, 'rgba(255,170,110,0)'); g.addColorStop(.3, `rgba(255,150,90,${.06 + p * .08})`); g.addColorStop(1, 'rgba(0,0,0,.6)');
    c.fillStyle = g; c.fillRect(0, hz - 20, W, H);
    c.restore();
  }

  const SCENES = [city, orb, constellation, process, tunnel, dawn];
  const XF = .9; // cross-fade seconds

  function glitch(since) {
    if (since > .38) return;
    const k = 1 - since / .38;
    ctx.save();
    ctx.fillStyle = `rgba(170,235,255,${.2 * k * k})`; ctx.fillRect(0, 0, W, H);
    const n = 7;
    for (let i = 0; i < n; i++) {
      const y = Math.random() * H, h = 4 + Math.random() * 36, dx = (Math.random() - .5) * 60 * k;
      ctx.drawImage(cv, 0, y * DPR, cv.width, h * DPR, dx, y, W, h);
    }
    ctx.restore();
  }

  function render(t, CH, DUR, info = { p: 0, stage: 0 }) {
    let k = 0; CH.forEach((c, i) => { if (t >= c.t) k = i; });
    const end = (i) => (CH[i + 1] ? CH[i + 1].t : DUR);
    const lt = t - CH[k].t, d = end(k) - CH[k].t;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (k > 0 && lt < XF) {
      const pk = k - 1;
      SCENES[pk](ctx, t - CH[pk].t, end(pk) - CH[pk].t, info);
      octx.setTransform(DPR, 0, 0, DPR, 0, 0);
      octx.clearRect(0, 0, W, H);
      SCENES[k](octx, lt, d, info);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = ease(lt / XF); ctx.drawImage(off, 0, 0); ctx.restore();
    } else {
      SCENES[k](ctx, lt, d, info);
    }
    if (k > 0) glitch(lt);
  }

  function snapshot(t, CH, DUR, info) {
    render(t, CH, DUR, info);
    const s = document.createElement('canvas'); s.width = 640; s.height = 360;
    const sc = s.getContext('2d');
    const r = Math.max(640 / cv.width, 360 / cv.height);
    const w = cv.width * r, h = cv.height * r;
    sc.drawImage(cv, (640 - w) / 2, (360 - h) / 2, w, h);
    return s.toDataURL('image/jpeg', .72);
  }

  window.Film = { render, snapshot, STAGES };
})();
