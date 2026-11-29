(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const qs = new URLSearchParams(location.search);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ---------- the film's chapters (seconds) ----------
     t: chapter start · on/off: title on screen · panel shows from `off` to the end */
  const CH = [
    { t: 0, on: .7, off: 999, label: '00 · Intro' },
    { t: 8, on: 8.4, off: 10.8, label: '01 · About' },
    { t: 21, on: 21.4, off: 23.6, label: '02 · Skills' },
    { t: 34, on: 34.4, off: 36.6, label: '03 · Process' },
    { t: 51, on: 51.4, off: 53.6, label: '04 · Work' },
    { t: 69, on: 69.4, off: 71.6, label: '05 · Contact' },
  ];
  let DUR = 82;
  let ends = CH.map((c, i) => (CH[i + 1] ? CH[i + 1].t : DUR));
  CH[0].off = ends[0] - .3;

  /* ---------- process stages ---------- */
  let PSTART = CH[3].off, PLEN = (ends[3] - .4 - PSTART) / 6;

  /* stretch the intro to fit a hero video, pushing every later chapter back */
  function setIntroLength(len) {
    const shift = len - CH[1].t;
    if (Math.abs(shift) < .05) return;
    CH.forEach((c, i) => { if (i > 0) { c.t += shift; c.on += shift; c.off += shift; } });
    DUR += shift;
    ends = CH.map((c, i) => (CH[i + 1] ? CH[i + 1].t : DUR));
    CH[0].off = Math.min(9.5, ends[0] - .3); // title over the opening shot, then the film plays clean
    PSTART = CH[3].off; PLEN = (ends[3] - .4 - PSTART) / 6;
  }
  const STAGES = [
    { n: 'Discover', d: 'Research & empathy. Stakeholder and user interviews, heuristic audits and analytics to see the real problem, not the reported one.', del: ['Research plan', 'Personas', 'Heuristic report'], ai: 'Claude & ChatGPT synthesise interview transcripts into affinity themes in hours, not days.' },
    { n: 'Define', d: 'Frame the problem. Journey maps, jobs-to-be-done and success metrics, plus a HIPAA / GDPR compliance map before a single pixel.', del: ['Journey maps', 'Problem statements', 'KPIs'], ai: 'AI clusters pain points and drafts How-Might-We statements for the team to refine.' },
    { n: 'Ideate', d: 'Shape the structure. Information architecture, task flows and rapid sketching across multiple directions.', del: ['IA & sitemaps', 'Task flows', 'Concept sketches'], ai: 'UX Pilot and Visily generate layout explorations so we compare 10 ideas instead of 2.' },
    { n: 'Prototype', d: 'Make it real. Wireframes to hi-fi UI in Figma, built on a design system, with micro-interactions and SVG / Lottie motion.', del: ['Hi-fi UI', 'Design system', 'Motion specs'], ai: 'Firefly for imagery and Copilot for code-ready specs speed up hand-off by days.' },
    { n: 'Test', d: 'Prove it works. Usability testing plus accessibility audits: NVDA / JAWS, keyboard paths and contrast against WCAG 2.2 AA/AAA.', del: ['Usability report', 'A11y audit', 'Iteration log'], ai: 'AI pre-checks heuristics and copy before real users, so sessions focus on what matters.' },
    { n: 'Launch', d: 'Ship and measure. Dev hand-off in Figma Dev Mode, Jira and Zeplin, design QA, then KPIs. Past results: +18% engagement, ~15% CTR.', del: ['Dev hand-off', 'Design QA', 'KPI dashboard'], ai: 'Agentic workflows track releases and summarise analytics into the next iteration.' },
  ];

  /* ---------- projects ---------- */
  const IMG = 'assets/img/projects/';
  const FILM = (t, k, id, d, tags) => ({ t, k, cat: "Motion", yr: "2026", img: "../films/" + id + ".jpg", video: "assets/video/films/" + id + ".mp4", role: "Concept · Script · Storyboard · Motion · Sound", d: d + " Original 60-second concept film: the product, data and people are fictional.", tags });
  const PROJECTS = [
    FILM("Relayo", "SaaS film · AI workflow automation", "relayo", "Type a sentence, get a running workflow. A light, playful launch film built around a live node-graph UI demo.", ["Motion design", "UI animation", "Storyboard"]),
    FILM("Tallix", "SaaS film · AI finance copilot", "tallix", "Month-end close in hours, not weeks. A dark, confident product launch with reconciliation, forecasting and an ask-your-ledger chat.", ["Product launch", "Data viz", "Kinetic type"]),
    FILM("Polymind", "SaaS film · Multi-model AI workspace", "polymind", "One prompt, three models, side by side. A promo film that makes comparing AI models visible.", ["AI product", "UI animation", "Sound design"]),
    FILM("Helixa", "SaaS film · Life-science intelligence", "helixa", "From a plain-language search to an expert network to live alerts, in a calm clinical style.", ["Healthcare", "Explainer", "Storyboard"]),
    FILM("Pulsera", "SaaS film · Pharma commercial analytics", "pulsera", "Real-time prescribing shifts on a live territory map, an AI forecast and a next best action for every rep.", ["Healthcare", "Data viz", "Explainer"]),
    { t: 'LIS Enterprise', k: 'Lab Information System', cat: 'Healthcare', yr: '2025–26', img: 'lis.jpg', cs: 'case-study/lims/', role: 'Sr. UX/UI Designer · Tekreant', d: 'B2B lab information system with a client portal and admin control panel: sample tracking, data entry, reporting and payments. Designed for data clarity and lower cognitive load, with HIPAA privacy-by-design and role-based access.', tags: ['HIPAA', 'Dashboards', 'Design system', 'B2B'] },
    { t: 'Mr Yoda', k: 'Healthcare AI eCommerce', cat: 'AI', yr: '2025', img: 'mryoda.jpg', url: 'https://www.mryoda.com/', role: 'Sr. UX/UI Designer · Tekreant', d: 'iOS and Android app combining an AI chatbot with medicine ordering. Conversational flows guide users from symptoms to checkout across multiple touchpoints.', tags: ['Chatbot UX', 'Mobile', 'eCommerce', 'B2C'] },
    { t: 'T2X Accelerator', k: 'AI-driven SaaS migration', cat: 'AI', yr: '2024–25', img: 'dataskate.jpg', url: 'https://dataskate.ai/', role: 'UI/UX Designer · DataSkate', d: 'Simplified legacy-to-modern data migration for enterprise clients: data-heavy flows, automation sequences and error-reducing UI that significantly improved task success.', tags: ['Enterprise', 'Automation', 'Data UX'] },
    { t: 'Ceipal ATS', k: 'HRTech enterprise SaaS', cat: 'Enterprise', yr: '2022–24', img: 'ceipal.jpg', url: 'https://www.ceipal.com/', role: 'UI/UX Designer · Ceipal', d: 'Led the ATS redesign across web and mobile and built the organisation-wide design system. SVG animations and micro-interactions lifted engagement by 18%.', tags: ['Design system', 'SVG motion', 'Web + mobile'] },
    { t: 'SecuFusion', k: 'Enterprise browser platform', cat: 'Enterprise', yr: '2025', img: 'secufusion.jpg', url: 'https://www.secufusion.ai/', role: 'Sr. UX/UI Designer · Tekreant', d: 'Secure enterprise browser with multi-tenancy, privacy and policy controls, designed for enterprise usability without compromising security.', tags: ['Security', 'Multi-tenant', 'B2B'] },
    { t: 'ShopJapan', k: 'Healthcare eCommerce · iOS', cat: 'Healthcare', yr: '2025', img: 'shopjapan.jpg', url: 'https://www.shopjapan.co.jp/', role: 'Sr. UX/UI Designer · Tekreant', d: 'Healthcare eCommerce iOS app for the Japanese market, with clear product discovery and a frictionless checkout.', tags: ['iOS', 'eCommerce', 'Healthcare'] },
    { t: 'Sampathi', k: 'Agentic AI health monitor', cat: 'AI', yr: '2025', gen: 'AI', role: 'Product Designer', d: 'iOS health companion powered by agentic AI: real-time alerts, vitals tracking and gamified health progress with streaks, scores and achievements.', tags: ['Agentic AI', 'Gamification', 'iOS'] },
    { t: 'Dabbawala', k: 'Map-based food delivery', cat: 'Mobile', yr: '2024', gen: 'MAP', role: 'Product Designer', d: 'Real-time map-based delivery tracking, route optimisation and agent allocation flows, with geo-interactions designed for riders and customers.', tags: ['Map UX', 'Live tracking', 'Mobile'] },
    { t: 'Yodaara', k: 'eCommerce application', cat: 'Mobile', yr: '2025', img: 'yodaara.jpg', url: 'https://www.yodaara.com/', role: 'UX/UI Designer', d: 'Consumer eCommerce experience with clean browsing, product detail and cart flows.', tags: ['eCommerce', 'Mobile', 'UI'] },
    { t: 'Labsquire', k: 'Lab operations SaaS', cat: 'Healthcare', yr: '2024', img: 'labsquire.jpg', url: 'https://www.labsquire.com/', role: 'UX/UI Designer', d: 'Website and product UX for a laboratory software company: clear service storytelling and conversion paths.', tags: ['Healthcare', 'Web', 'SaaS'] },
    { t: 'Enterprise Admin', k: 'Admin control panel', cat: 'Enterprise', yr: '2025', img: 'admin.jpg', role: 'Sr. UX/UI Designer', d: 'Admin dashboard patterns for multi-tenant B2B platforms: roles, permissions, audit trails and dense data tables made scannable.', tags: ['Dashboards', 'Multi-tenant', 'A11y'] },
    { t: 'Testgo', k: 'Website & application', cat: 'Enterprise', yr: '2024', img: 'testgo.jpg', url: 'https://www.testgo.com/', role: 'UX/UI Designer', d: 'Marketing website and application UI for a testing platform, from landing pages to in-product flows.', tags: ['Web', 'SaaS', 'Landing pages'] },
    { t: 'Projam', k: 'Brand & web experience', cat: 'Mobile', yr: '2024', img: 'projam.jpg', url: 'https://projam.in/', role: 'UX/UI Designer', d: 'Responsive web experience with a bold visual system and clear service structure.', tags: ['Web', 'Visual design'] },
  ];
  const CATS = ['All', 'Motion', 'AI', 'Healthcare', 'Enterprise', 'Mobile'];

  /* ---------- build: titles into letters ---------- */
  $$('.word').forEach((w) => {
    const txt = w.textContent; w.textContent = ''; w.setAttribute('aria-label', txt);
    [...txt].forEach((ch, i) => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); w.append(s); });
  });
  $$('.chips').forEach((ul) => $$('li', ul).forEach((li, i) => li.style.setProperty('--i', i)));
  const names = CH.map((_, i) => $('#n' + i));
  const panels = CH.map((_, i) => $('#p' + i));
  /* ---------- build: chapter ticks ---------- */
  const bar = $('#chapters');
  let ticks = [];
  function buildTicks() {
    bar.innerHTML = '';
    CH.forEach((c, i) => { const s = document.createElement('span'); s.style.flex = String(ends[i] - c.t); s.innerHTML = '<i></i>'; s.addEventListener('click', () => go(i)); bar.append(s); });
    ticks = $$('#chapters i');
    $('#tcDur').textContent = mmss(DUR);
  }
  buildTicks();

  /* ---------- hero video (optional): plays under the intro titles ---------- */
  const hv = $('#heroVideo');
  let hvReady = false;
  const hvProbe = new Promise((done) => {
    const finish = () => { done(); };
    hv.addEventListener('loadedmetadata', () => {
      if (isFinite(hv.duration) && hv.duration > 1) {
        hvReady = true;
        setIntroLength(Math.max(8, Math.min(120, hv.duration)));
        buildTicks();
      }
      finish();
    }, { once: true });
    hv.addEventListener('error', finish, { once: true });
    setTimeout(finish, 3500);
    hv.src = hv.dataset.src;
  });
  function syncHero(k, run) {
    if (!hvReady) return;
    const show = k === 0;
    hv.classList.toggle('on', show);
    if (!show) { if (!hv.paused) hv.pause(); return; }
    const target = t % hv.duration; // short clips loop under the intro
    if (Math.abs(hv.currentTime - target) > .35) hv.currentTime = target;
    if (run && hv.paused) playHero();
    if (!run && !hv.paused) hv.pause();
  }

  /* ---------- sound: try to play with audio; browsers may block it until the visitor interacts ---------- */
  const soundBtn = $('#soundBtn');
  let soundOn = true, soundBlocked = false;
  function renderSound() {
    const audible = soundOn && !soundBlocked;
    soundBtn.classList.toggle('muted', !audible);
    soundBtn.setAttribute('aria-pressed', String(audible));
    soundBtn.setAttribute('aria-label', audible ? 'Turn sound off' : 'Turn sound on');
    $('span', soundBtn).textContent = audible ? 'Sound on' : 'Sound off';
  }
  function playHero() {
    hv.muted = !soundOn || soundBlocked;
    hv.play().catch(() => {
      if (!hv.muted) { soundBlocked = true; hv.muted = true; renderSound(); hv.play().catch(() => {}); }
    });
  }
  function unblock() {
    if (!soundBlocked) return;
    soundBlocked = false; hv.muted = !soundOn; renderSound();
  }
  soundBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (soundBlocked) { soundBlocked = false; soundOn = true; }
    else soundOn = !soundOn;
    hv.muted = !soundOn;
    renderSound();
  });
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => addEventListener(ev, (e) => { if (!e.target.closest || !e.target.closest('#soundBtn')) unblock(); }, { passive: true }));
  renderSound();

  /* ---------- build: process tabs ---------- */
  const ptabs = $('#ptabs'), pstage = $('#pstage');
  STAGES.forEach((s, i) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab'); b.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b><span>${s.n}</span><i></i>`;
    b.addEventListener('click', () => { t = PSTART + i * PLEN + .02; });
    ptabs.append(b);
  });
  const ptabBtns = $$('button', ptabs);
  let shownStage = -1;
  function showStage(i) {
    if (i === shownStage) return; shownStage = i;
    const s = STAGES[i];
    pstage.innerHTML = `<div class="num">${String(i + 1).padStart(2, '0')}</div>
      <div><h3>${s.n.toUpperCase()}</h3><p>${s.d}</p></div>
      <div class="deliv"><h5>Deliverables</h5><ul>${s.del.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="aibox"><h5>✦ AI assist</h5><p>${s.ai}</p></div>`;
  }

  /* ---------- build: project reel + filters ---------- */
  const reel = $('#reel'), filters = $('#filters');
  PROJECTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = p.video ? 'card film-card' : 'card'; b.dataset.cat = p.cat; b.style.setProperty('--i', i);
    b.innerHTML = `<div class="cimg">${p.img ? `<img src="${IMG + p.img}" alt="" loading="lazy">` : `<div class="gen">${p.gen}</div>`}</div>
      <div class="cbody"><p class="label">${p.cat} · ${p.yr}</p><h4>${p.t}</h4><p>${p.k}</p></div>`;
    b.setAttribute('aria-label', `${p.t}, ${p.k}. Open details`);
    b.addEventListener('click', () => openModal(p));
    reel.append(b);
  });
  CATS.forEach((c, i) => {
    const b = document.createElement('button'); b.textContent = c; if (!i) b.classList.add('on');
    b.addEventListener('click', () => {
      $$('button', filters).forEach((x) => x.classList.toggle('on', x === b));
      $$('.card', reel).forEach((card) => card.classList.toggle('hide', c !== 'All' && card.dataset.cat !== c));
      reel.scrollLeft = 0;
    });
    filters.append(b);
  });
  const step = () => (($('.card:not(.hide)', reel) || {}).offsetWidth || 260) + 14;
  $('#prevW').addEventListener('click', () => reel.scrollBy({ left: -step() * 2 }));
  $('#nextW').addEventListener('click', () => reel.scrollBy({ left: step() * 2 }));
  reel.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = reel.scrollWidth - reel.clientWidth;
    if ((e.deltaY > 0 && reel.scrollLeft < max - 2) || (e.deltaY < 0 && reel.scrollLeft > 2)) {
      e.preventDefault(); e.stopPropagation();
      reel.style.scrollBehavior = 'auto'; reel.scrollLeft += e.deltaY; reel.style.scrollBehavior = '';
    }
  }, { passive: false });

  /* ---------- modal ---------- */
  const modal = $('#modal');
  let lastFocus = null;
  function openModal(p) {
    lastFocus = document.activeElement;
    $('#mImg').innerHTML = p.video ? `<video src="${p.video}" poster="${IMG + p.img}" controls autoplay playsinline preload="metadata"></video>` : p.img ? `<img src="${IMG + p.img}" alt="${p.t} screens">` : `<div class="gen" style="min-height:260px">${p.gen}</div>`;
    $('.mbox', modal).classList.toggle('has-video', !!p.video);
    $('#mTag').textContent = `${p.cat} · ${p.yr}`;
    $('#mTitle').textContent = p.t;
    $('#mDesc').textContent = p.d;
    $('#mMeta').innerHTML = `<dt>Project</dt><dd>${p.k}</dd><dt>Role</dt><dd>${p.role}</dd>`;
    $('#mTags').innerHTML = p.tags.map((x) => `<li>${x}</li>`).join('');
    const l = $('#mLink'); if (p.url) { l.href = p.url; l.style.display = ''; } else l.style.display = 'none';
    const c = $('#mCase'); if (p.cs) { c.href = p.cs; c.style.display = ''; } else c.style.display = 'none';
    modal.classList.add('open');
    setTimeout(() => $('#mClose').focus(), 50);
  }
  function closeModal() { if (!modal.classList.contains('open')) return; modal.classList.remove('open'); const v = $('#mImg video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } if (lastFocus) lastFocus.focus(); }
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  /* ---------- the clock ---------- */
  let t = qs.get('t') ? +qs.get('t') : 0;
  let userPaused = qs.has('pause'), hoverHold = false, touchHoldUntil = 0, started = false;
  const menu = $('#menu');
  const playing = () => started && !userPaused && !hoverHold && performance.now() > touchHoldUntil && !modal.classList.contains('open') && !menu.classList.contains('open') && !document.hidden;

  panels.forEach((p) => {
    if (!p) return;
    p.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hoverHold = true; });
    p.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hoverHold = false; });
    p.addEventListener('touchstart', () => { touchHoldUntil = performance.now() + 9000; }, { passive: true });
    p.addEventListener('scroll', () => { touchHoldUntil = performance.now() + 9000; }, { passive: true, capture: true });
  });

  const tcNow = $('#tcNow'), tcDur = $('#tcDur'), pauseBtn = $('#pauseBtn'), chLabel = $('#chLabel'), holdLabel = $('#holdLabel'), hint = $('#hint');
  const navBtns = $$('.nav [data-ch]'), menuBtns = $$('.menu [data-ch]');
  let cur = -1, last = performance.now();

  function chapterAt(time) { let k = 0; CH.forEach((c, i) => { if (time >= c.t) k = i; }); return k; }
  function processInfo(time) {
    const p = Math.max(0, Math.min(1, (time - PSTART) / (PLEN * 6)));
    return { p, stage: Math.min(5, Math.floor(p * 6)) };
  }

  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    const run = playing();
    if (run) { t += dt; if (t >= DUR) t = 0; }
    const info = processInfo(t);
    Film.render(t, CH, DUR, info);

    const k = chapterAt(t);
    syncHero(k, run);
    // the counter follows the hero film on the first screen, then the chapters on their own clock
    const filmMode = hvReady && k === 0;
    const base = filmMode || !hvReady ? 0 : CH[1].t;
    tcNow.textContent = mmss(t - base);
    const durText = mmss(filmMode ? ends[0] : DUR - base);
    if (tcDur.textContent !== durText) tcDur.textContent = durText;
    bar.classList.toggle('film', filmMode);
    if (k !== cur) {
      cur = k;
      navBtns.forEach((b) => b.classList.toggle('on', +b.dataset.ch === k));
      menuBtns.forEach((b) => b.classList.toggle('on', +b.dataset.ch === k));
      chLabel.textContent = CH[k].label;
      hoverHold = false;
    }
    ticks.forEach((tk, i) => { tk.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - CH[i].t) / (ends[i] - CH[i].t)))})`; });
    names.forEach((n, i) => {
      const show = t >= CH[i].on && t < CH[i].off;
      if (show && !n.classList.contains('on')) { n.classList.remove('off'); n.classList.add('on'); }
      else if (!show && n.classList.contains('on')) { n.classList.remove('on'); n.classList.add('off'); }
    });
    panels.forEach((p, i) => { if (p) p.classList.toggle('on', i === k && t >= CH[i].off); });
    hint.classList.toggle('on', k === 0 && t > 2.5);
    holdLabel.classList.toggle('on', started && !userPaused && !run && (hoverHold || performance.now() < touchHoldUntil));
    pauseBtn.classList.toggle('paused', userPaused);

    if (k === 3) {
      showStage(info.stage);
      ptabBtns.forEach((b, i) => {
        const sp = Math.max(0, Math.min(1, info.p * 6 - i));
        b.style.setProperty('--p', sp);
        b.classList.toggle('on', i === info.stage);
        b.classList.toggle('done', i < info.stage);
      });
    }
    requestAnimationFrame(frame);
  }

  /* ---------- navigation ---------- */
  function go(k, toPanel = reduce) {
    k = (k + CH.length) % CH.length;
    names.forEach((n) => n.classList.remove('on', 'off'));
    t = toPanel && k > 0 ? CH[k].off + .01 : CH[k].t + .01;
    hoverHold = false; touchHoldUntil = 0;
    closeMenu();
  }
  $$('[data-ch]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.ch)));
  pauseBtn.addEventListener('click', () => { userPaused = !userPaused; pauseBtn.setAttribute('aria-label', userPaused ? 'Play the film' : 'Pause the film'); });

  // wheel: one notch = one chapter (ignored while a panel can still scroll that way)
  let wheelLock = 0, wheelAcc = 0;
  function canScroll(el, dy) {
    while (el && el !== document.body) {
      if (el.scrollHeight > el.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) {
        if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) || (dy < 0 && el.scrollTop > 2)) return true;
      }
      el = el.parentElement;
    }
    return false;
  }
  addEventListener('wheel', (e) => {
    if (menu.classList.contains('open') || modal.classList.contains('open')) return;
    if (canScroll(e.target, e.deltaY)) return;
    const now = performance.now();
    if (now < wheelLock) return;
    wheelAcc += e.deltaY;
    if (Math.abs(wheelAcc) > 40) { go(cur + (wheelAcc > 0 ? 1 : -1)); wheelAcc = 0; wheelLock = now + 1100; }
  }, { passive: true });

  // swipe on the film itself
  let ty = null;
  addEventListener('touchstart', (e) => { ty = e.target.closest('.panel, .menu, .modal, header') ? null : e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (ty === null) return;
    const dy = ty - e.changedTouches[0].clientY; ty = null;
    if (Math.abs(dy) > 50) go(cur + (dy > 0 ? 1 : -1));
  }, { passive: true });

  // keys
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeModal(); closeMenu(); return; }
    if (menu.classList.contains('open') || modal.classList.contains('open')) return;
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); userPaused = !userPaused; }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
  });

  /* ---------- menu ---------- */
  const menuBtn = $('#menuBtn'), preview = $('#preview');
  function openMenu() { menu.classList.add('open'); menuBtn.setAttribute('aria-expanded', 'true'); setTimeout(() => $('#closeBtn').focus(), 60); }
  function closeMenu() { if (!menu.classList.contains('open')) return; menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', openMenu);
  $('#closeBtn').addEventListener('click', closeMenu);
  function buildPreviews() {
    const mids = CH.map((c, i) => (i === 0 ? 6.5 : c.t + (ends[i] - c.t) * .55));
    preview.innerHTML = mids.map((m, i) => `<img alt="" ${i === 0 ? 'class="on"' : ''} src="${Film.snapshot(m, CH, DUR, processInfo(m))}">`).join('');
    const pv = $$('img', preview);
    $$('.menu [data-pv]').forEach((b) => {
      const show = () => pv.forEach((im, i) => im.classList.toggle('on', i === +b.dataset.pv));
      b.addEventListener('mouseenter', show); b.addEventListener('focus', show);
    });
  }

  /* ---------- loader ---------- */
  const loader = $('#loader'), boot = $('#boot'), bootbar = $('#bootbar');
  const WORD = 'SAIKIRAN';
  const skip = qs.has('nointro') || qs.has('t');
  const t0 = performance.now();
  let fontsReady = false, probed = false;
  hvProbe.then(() => { probed = true; });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { fontsReady = true; });
  (function loading(now) {
    const p = Math.min(1, (now - t0) / 1600);
    boot.textContent = WORD.slice(0, Math.ceil(p * WORD.length));
    bootbar.style.transform = `scaleX(${p})`;
    if (skip) { startFilm(); return; }
    if (p >= 1 && fontsReady && probed) { showEnter(); return; }
    requestAnimationFrame(loading);
  })(t0);

  // the visitor's click on ENTER is what lets the browser play the film with sound
  function showEnter() {
    const btn = $('#enterBtn');
    loader.classList.add('ready');
    btn.addEventListener('click', () => {
      soundOn = true; soundBlocked = false; renderSound();
      if (hvReady) { hv.muted = false; hv.currentTime = 0; hv.play().catch(() => {}); }
      startFilm();
    }, { once: true });
    setTimeout(() => btn.focus(), 50);
  }
  function startFilm() {
    try { buildPreviews(); } catch (err) { /* previews are optional */ }
    loader.classList.add('out'); setTimeout(() => loader.remove(), 1000);
    started = true; last = performance.now();
    requestAnimationFrame(frame);
  }
  if (skip) loader.style.transition = 'none';
})();
