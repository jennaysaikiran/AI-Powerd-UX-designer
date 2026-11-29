/* =========================================================
   Mr Yoda LIMS — revamped screens + end-to-end prototype.
   Every screen is rendered at 1280×800 and scaled to fit.
   An element with data-go="<step id>" advances the flow.
   ========================================================= */
(() => {
  const ICON = {
    dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    desk: '<path d="M4 7h16v12H4zM8 7V5h8v2M4 12h16"/>',
    tube: '<path d="M9 3h6M10 3v13a2 2 0 0 0 4 0V3M10 10h4"/>',
    lab: '<path d="M9 3v6L4 19a1 1 0 0 0 .9 1.5h14.2A1 1 0 0 0 20 19l-5-10V3M8 3h8M7 14h10"/>',
    check: '<path d="M9 12l2 2 4-4M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    master: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    admin: '<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    report: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  };
  const svg = (k, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

  const CENTERS = [
    ['Yoda Diagnostics · Ameerpet', 'Hyderabad · HQ lab'],
    ['Yoda Diagnostics · Khammam', 'Collection centre'],
    ['Yoda Diagnostics · Vizag', 'Processing lab'],
    ['Yoda Diagnostics · Kukatpally', 'Collection centre'],
  ];

  /* ---------- app shell ---------- */
  function shell({ nav, crumb, user = ['Priya S.', 'Front office'], center = 0, body, toast = '' }) {
    const rail = [['dash', 'Dashboard'], ['desk', 'Front office'], ['tube', 'Sample management'], ['lab', 'Laboratory'], ['check', 'Approvals'], ['send', 'Report dispatch'], ['master', 'Laboratory master']]
      .map(([k, t]) => `<a class="${nav === k ? 'on' : ''}" title="${t}" aria-label="${t}">${svg(k, 20)}</a>`).join('');
    const menu = CENTERS.map((c, i) => `<button class="${i === center ? 'cur' : ''}" data-center="${i}">${c[0].split(' · ')[1]}<small>${c[1]}</small></button>`).join('');
    return `<div class="app">
      <nav class="a-rail"><div class="a-logo">Y</div>${rail}<span class="sp"></span><a class="${nav === 'admin' ? 'on' : ''}" title="Admin" aria-label="Admin">${svg('admin', 20)}</a></nav>
      <header class="a-head">
        <p class="a-crumb">${crumb}</p>
        <div class="a-search">${svg('search', 14)} Search visit no, SIN, patient, mobile, UHID… <kbd>Ctrl K</kbd></div>
        <span style="flex:1"></span>
        <div class="a-tenant">
          <button data-tenant aria-haspopup="true"><span class="dot"></span>${CENTERS[center][0].split(' · ')[1]} <small>· Mr Yoda Labs</small> ▾</button>
          <div class="a-menu" role="menu"><h6>Tenant · Mr Yoda Labs</h6>${menu}<h6 style="margin-top:6px">Switching keeps your open work order as a draft</h6></div>
        </div>
        <span class="a-bell">${svg('bell')}<i></i></span>
        <span class="a-user"><span class="av">${user[0].split(' ').map((x) => x[0]).join('')}</span><span><b>${user[0]}</b><small>${user[1]}</small></span></span>
      </header>
      <main class="a-main">${body}</main>
      <footer class="a-foot"><span>© 2026 Mr Yoda Labs · LIMS v2.0</span><span>Support · Privacy · Terms</span></footer>
      ${toast}
    </div>`;
  }
  const toast = (t) => `<div class="toast"><i>✓</i>${t}</div>`;

  /* ---------- screens ---------- */
  const S = {};

  S.login = () => `<div class="login">
    <div class="login-art">
      <div style="display:flex;gap:10px;align-items:center"><div class="a-logo" style="margin:0">Y</div><b style="font-size:16px">Mr Yoda LIMS</b></div>
      <div><h2>One lab OS for every branch.</h2><p>Register patients, track every sample by barcode, validate results from analysers and deliver reports to patients on WhatsApp in minutes.</p></div>
      <ul><li><b>4</b><small>Centres on one tenant</small></li><li><b>10</b><small>Role-based workspaces</small></li><li><b>1</b><small>Patient record</small></li></ul>
    </div>
    <div class="login-form">
      <h1>Sign in</h1><p>Use your staff ID. Your workspace opens for your role and centre.</p>
      <div class="field"><label>Staff ID or email</label><div class="inp ok">priya.s@mryoda.in</div></div>
      <div class="field"><label>Password</label><div class="inp">•••••••••• <span class="end">Show</span></div></div>
      <div class="field"><label>Centre</label><div class="inp focus">Ameerpet · Hyderabad HQ <span class="end">▾</span></div></div>
      <div class="field"><label>Your role (auto-detected)</label><div class="roles"><span class="chip b nodot">Front office</span><span class="chip n nodot">Customer care</span><span class="chip n nodot">Home collection</span></div></div>
      <button class="btnp lg hot" data-go="orders" style="justify-content:center;margin-top:8px">Sign in to Front office →</button>
      <p style="font-size:11px;color:var(--p-ink3)">Protected by SSO + 2FA · Session locks after 15 min idle · All actions audited</p>
    </div>
  </div>`;

  const ORDERS = [
    ['MYD968', '10924929', 'Mr. Oliver Twist', '28Y · M', '98767 67676', '₹1,000', '₹0', 'g', 'Full paid', 'Report sent'],
    ['MYD969', '10924930', 'Ms. Ananya Rao', '34Y · F', '98490 11223', '₹2,450', '₹450', 'a', 'Partial', 'In lab'],
    ['MYD970', '10924931', 'Mr. Ravi Kumar', '52Y · M', '90000 44120', '₹3,800', '₹3,800', 'r', 'Unpaid', 'Collected'],
    ['MYD971', '10924932', 'Mrs. Lakshmi D.', '61Y · F', '97011 88990', '₹1,650', '₹0', 'v', 'Credit', 'Awaiting approval'],
    ['MYD972', '10924933', 'Mr. Arjun Mehta', '19Y · M', '99887 76655', '₹700', '₹0', 'g', 'Full paid', 'Registered'],
    ['MYD973', '10924934', 'Ms. Fatima Khan', '27Y · F', '91234 56780', '₹5,200', '₹0', 'b', 'Edited', 'In lab'],
    ['MYD974', '10924935', 'Mr. John Peter', '45Y · M', '93456 12345', '₹980', '₹0', 'n', 'Refunded', 'Cancelled'],
  ];
  const stageChip = (s) => ({ 'Report sent': 'g', 'In lab': 'b', Collected: 'v', 'Awaiting approval': 'a', Registered: 'n', Cancelled: 'r' }[s] || 'n');

  S.orders = () => shell({
    nav: 'desk', crumb: 'Front office / <b>Work orders</b>',
    body: `<div class="a-title"><div><h1>Work orders</h1><p>Today · 22 Jan 2026 · Ameerpet</p></div>
      <div class="a-actions"><button class="btns">Export</button><button class="btns">Bulk action ▾</button><button class="btnp hot" data-go="register">+ New work order</button></div></div>
      <div class="kpis">
        <div class="kpi"><p>Patients today <span>↗</span></p><b>148</b><small>+12% vs last Thu</small></div>
        <div class="kpi"><p>Net amount</p><b>₹2,84,500</b><small>+8.4%</small></div>
        <div class="kpi"><p>Pending payments</p><b>₹19,240</b><small class="dn">11 orders</small></div>
        <div class="kpi"><p>Samples in transit</p><b>36</b><small>2 runs to Vizag</small></div>
        <div class="kpi"><p>TAT on track</p><b>94%</b><div class="bar"><i style="width:94%"></i></div></div>
      </div>
      <div class="panel" style="flex:1;display:flex;flex-direction:column;min-height:0">
        <div class="panel-h"><div class="filters">
          <span class="fchip on">All <b>148</b></span><span class="fchip">Full paid <b>119</b></span><span class="fchip">Partial <b>9</b></span><span class="fchip">Unpaid <b>2</b></span><span class="fchip">Credit <b>14</b></span><span class="fchip">Edited <b>3</b></span><span class="fchip">Refund <b>1</b></span></div>
          <div class="filters"><span class="fchip">22/01/26 – 22/01/26 ▾</span><span class="fchip">All users ▾</span><span class="fchip">Panel ▾</span></div></div>
        <table class="t"><thead><tr><th>Visit</th><th>SIN no</th><th>Patient</th><th>Mobile</th><th class="num">Net</th><th class="num">Due</th><th>Payment</th><th>Stage</th><th>Doctor</th><th></th></tr></thead><tbody>
        ${ORDERS.map((o) => `<tr><td class="mono">${o[0]}</td><td class="mono">${o[1]}</td><td class="who"><b>${o[2]}</b><small>${o[3]}</small></td><td class="mono">${o[4]}</td><td class="num">${o[5]}</td><td class="num">${o[6]}</td><td><span class="chip ${o[7]}">${o[8]}</span></td><td><span class="chip ${stageChip(o[9])} nodot">${o[9]}</span></td><td>Dr. Mayuka</td><td style="color:var(--p-ink3)">⋯</td></tr>`).join('')}
        </tbody></table>
        <div style="margin-top:auto;padding:10px 14px;display:flex;justify-content:space-between;font-size:11px;color:var(--p-ink3)"><span>Showing 7 of 148 · row actions: View · Edit info · Receipt · Dept slip · Send</span><span>‹ 1 2 3 … 22 ›</span></div>
      </div>`,
  });

  S.register = () => shell({
    nav: 'desk', crumb: 'Front office / Work orders / <b>New work order</b>',
    body: `<div class="timeline-h"><div class="cur"><i></i>Patient</div><div><i></i>Investigations</div><div><i></i>Payment</div><div><i></i>Barcode &amp; TRF</div></div>
      <div class="grid2">
        <div class="panel" style="display:flex;flex-direction:column">
          <div class="panel-h"><div><h2>Find or register patient</h2><p>Search first — 7 in 10 visits are returning patients</p></div><div class="seg"><span class="on">Walk-in</span><span>Home collection</span><span>Pre-booked</span><span>B2B client</span></div></div>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:14px">
            <div class="banner b">${svg('search', 14)} <span>Mobile <b>98490 11223</b> matched <b>1 family · 3 patients</b>. Pick one or add a new member.</span></div>
            <div class="fgrid">
              <div class="field"><label>Mobile no <i>*</i></label><div class="inp ok">+91 98490 11223 <span class="end">✓ verified</span></div></div>
              <div class="field"><label>Patient name <i>*</i></label><div class="inp focus">Ananya Rao</div></div>
              <div class="field"><label>UHID</label><div class="inp">UH-2026-004812 <span class="end">auto</span></div></div>
              <div class="field"><label>DOB / Age <i>*</i></label><div class="inp">20/08/1992 · 34Y</div></div>
              <div class="field"><label>Gender <i>*</i></label><div class="seg"><span>Male</span><span class="on">Female</span><span>Other</span></div></div>
              <div class="field"><label>Referred doctor</label><div class="inp">Dr. Mayuka · Apollo Clinic <span class="end">▾</span></div></div>
              <div class="field"><label>Email (for report)</label><div class="inp">ananya.rao@mail.com</div></div>
              <div class="field"><label>Report dispatch</label><div class="inp">WhatsApp + Email <span class="end">▾</span></div></div>
              <div class="field"><label>Source</label><div class="inp">Google <span class="end">▾</span></div></div>
            </div>
            <div class="disclose"><span>Government &amp; insurance IDs — SRF, ICMR, ESIC / CGHS / ECHS, PureHealth ID, Passport</span><b>+ Add IDs (optional)</b></div>
            <div class="disclose"><span>Address, locality, pincode · used for home collection routing</span><b>+ Add address</b></div>
          </div>
        </div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Family on this mobile</h2></div><div class="panel-b" style="display:flex;flex-direction:column;gap:8px">
            <div class="tube" style="border-color:var(--p-primary);background:var(--p-primary-50)"><span class="a-user"><span class="av">AR</span></span><div><b>Ananya Rao</b><small>34Y · F · last visit 12 Nov · Thyroid profile</small></div><span class="end chip b nodot">Selected</span></div>
            <div class="tube"><span class="a-user"><span class="av" style="background:#e3f6f3;color:#0e9f8e">KR</span></span><div><b>Kiran Rao</b><small>38Y · M · last visit 02 Sep</small></div></div>
            <div class="tube"><span class="a-user"><span class="av" style="background:#fff4df;color:#c97a06">SR</span></span><div><b>Saanvi Rao</b><small>8Y · F · paediatric</small></div></div>
          </div></div>
          <div class="panel"><div class="panel-h"><h2>Patient photo &amp; ID</h2><p>Optional</p></div><div class="panel-b" style="display:flex;gap:10px;align-items:center"><div style="width:64px;height:64px;border-radius:10px;background:var(--p-bg);border:1px dashed var(--p-line);display:grid;place-items:center;color:var(--p-ink3);font-size:10px">Photo</div><button class="btns">Capture</button><button class="btns">Upload ID</button></div></div>
          <button class="btnp lg hot" data-go="tests" style="justify-content:center">Continue to investigations →</button>
          <p style="font-size:11px;color:var(--p-ink3);text-align:center">9 required fields · was 52 on one screen</p>
        </div>
      </div>`,
  });

  const TESTS = [
    ['THY03', 'Thyroid profile (T3, T4, TSH)', 'Serum', '#f5c518', '₹650', 'Same day 6 PM'],
    ['CBC01', 'Complete blood count', 'EDTA whole blood', '#7b3fe4', '₹350', 'Same day 4 PM'],
    ['HBA1C', 'HbA1c (glycated haemoglobin)', 'EDTA whole blood', '#7b3fe4', '₹550', 'Same day 6 PM'],
    ['VITD', 'Vitamin D (25-OH)', 'Serum', '#f5c518', '₹900', 'Next day 12 PM'],
  ];
  S.tests = () => shell({
    nav: 'desk', crumb: 'Front office / New work order / <b>Investigations</b>',
    body: `<div class="timeline-h"><div class="done"><i>✓</i>Patient</div><div class="cur"><i></i>Investigations</div><div><i></i>Payment</div><div><i></i>Barcode &amp; TRF</div></div>
      <div class="grid2">
        <div class="panel" style="display:flex;flex-direction:column">
          <div class="panel-h"><div class="a-search" style="max-width:none;flex:1;background:#fff">${svg('search', 14)} <span style="color:var(--p-ink)">thy</span><span class="end" style="margin-left:auto">Code, test, panel or package</span></div><span class="fchip">Rate list: Walk-in ▾</span></div>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="fchip on">Suggested for Ananya</span><span class="fchip">Packages</span><span class="fchip">Biochemistry</span><span class="fchip">Haematology</span><span class="fchip">Microbiology</span><span class="fchip">Serology</span></div>
            <table class="t"><thead><tr><th>Code</th><th>Investigation</th><th>Sample</th><th>Delivery</th><th class="num">Rate</th><th class="num">Disc</th><th>Urgent</th><th></th></tr></thead><tbody>
            ${TESTS.map((x, i) => `<tr class="${i < 3 ? 'sel' : ''}"><td class="mono">${x[0]}</td><td><b style="font-weight:600">${x[1]}</b></td><td><span style="display:inline-flex;align-items:center;gap:6px"><i style="width:8px;height:8px;border-radius:2px;background:${x[3]}"></i>${x[2]}</span></td><td>${x[5]}</td><td class="num">${x[4]}</td><td class="num">${i === 0 ? '10%' : '—'}</td><td>${i === 1 ? '<span class="chip r nodot">STAT</span>' : '<span style="color:var(--p-ink3)">—</span>'}</td><td>${i < 3 ? '<span style="color:var(--p-red)">Remove</span>' : '<span style="color:var(--p-primary);font-weight:600">+ Add</span>'}</td></tr>`).join('')}
            </tbody></table>
            <div class="banner a">⚠ <span><b>Smart check:</b> patient ate 2 h ago, so Glucose (fasting) is hidden from suggestions. HbA1c needs no fasting.</span></div>
          </div>
        </div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Containers to collect</h2><p>Auto-grouped</p></div><div class="panel-b" style="display:flex;flex-direction:column;gap:8px">
            <div class="tube"><span class="cap" style="background:#f5c518"></span><div><b>Gold top · Serum</b><small>Thyroid profile</small></div><span class="end mono">1 tube</span></div>
            <div class="tube"><span class="cap" style="background:#7b3fe4"></span><div><b>Lavender top · EDTA</b><small>CBC · HbA1c — shared tube</small></div><span class="end mono">1 tube</span></div>
            <p style="font-size:11px;color:var(--p-teal);font-weight:600">3 tests → 2 tubes (saved 1 prick)</p>
          </div></div>
          <div class="panel summary"><div class="panel-h"><h2>Bill summary</h2></div><div class="panel-b"><dl><dt>Gross</dt><dd>₹1,550</dd><dt>Discount (10% THY03)</dt><dd>− ₹65</dd><dt>Home collection</dt><dd>₹0</dd><dt class="tot">Net payable</dt><dd class="tot">₹1,485</dd></dl></div></div>
          <button class="btnp lg hot" data-go="payment" style="justify-content:center">Continue to payment →</button>
        </div>
      </div>`,
  });

  S.payment = () => shell({
    nav: 'desk', crumb: 'Front office / New work order / <b>Payment</b>',
    body: `<div class="timeline-h"><div class="done"><i>✓</i>Patient</div><div class="done"><i>✓</i>Investigations</div><div class="cur"><i></i>Payment</div><div><i></i>Barcode &amp; TRF</div></div>
      <div class="grid2">
        <div class="panel"><div class="panel-h"><div><h2>Collect payment</h2><p>Split across modes · amounts update live</p></div><span class="chip b nodot">Net ₹1,485</span></div>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:14px">
            <div style="display:flex;gap:8px"><span class="fchip on">UPI</span><span class="fchip on">Cash</span><span class="fchip">Card</span><span class="fchip">Cheque</span><span class="fchip">Send payment link</span><span class="fchip">Credit (B2B)</span></div>
            <div class="fgrid c4">
              <div class="field"><label>UPI amount</label><div class="inp ok">₹1,000</div></div>
              <div class="field span2"><label>Transaction ID</label><div class="inp ok">UPI/4093 8821 7765 <span class="end">✓ matched</span></div></div>
              <div class="field"><label>Currency</label><div class="inp">INR <span class="end">▾</span></div></div>
              <div class="field"><label>Cash amount</label><div class="inp focus">₹485</div></div>
              <div class="field"><label>Cash tendered</label><div class="inp">₹500</div></div>
              <div class="field"><label>Return to patient</label><div class="inp" style="font-weight:700;color:var(--p-teal)">₹15</div></div>
              <div class="field"><label>Round off</label><div class="inp">₹0.00</div></div>
            </div>
            <div class="disclose"><span>Discount above 10% needs a reason and approver (Centre head)</span><b>Request discount</b></div>
            <div class="banner g">✓ <span><b>Fully paid.</b> Receipt and department slip will print together. Report will be sent on WhatsApp + Email.</span></div>
          </div></div>
        <div class="stack">
          <div class="panel summary"><div class="panel-h"><h2>Summary</h2><span class="chip g">Full paid</span></div><div class="panel-b"><dl>
            <dt>Gross</dt><dd>₹1,550</dd><dt>Discount</dt><dd>− ₹65</dd><dt>Net</dt><dd>₹1,485</dd><dt>UPI</dt><dd>₹1,000</dd><dt>Cash</dt><dd>₹485</dd><dt class="tot">Balance</dt><dd class="tot" style="color:var(--p-teal)">₹0</dd></dl></div></div>
          <div class="panel"><div class="panel-b" style="font-size:12px;color:var(--p-ink2)"><b style="color:var(--p-ink)">Ananya Rao</b> · 34Y F · UH-2026-004812<br>3 tests · 2 tubes · Dr. Mayuka</div></div>
          <button class="btnp lg hot" data-go="barcode" style="justify-content:center">Confirm &amp; print barcodes</button>
        </div>
      </div>`,
  });

  S.barcode = () => shell({
    nav: 'desk', crumb: 'Front office / Work orders / <b>MYD975 created</b>',
    toast: toast('Work order MYD975 created · receipt sent to 98490 11223'),
    body: `<div class="timeline-h"><div class="done"><i>✓</i>Patient</div><div class="done"><i>✓</i>Investigations</div><div class="done"><i>✓</i>Payment</div><div class="cur"><i></i>Barcode &amp; TRF</div></div>
      <div class="grid2b">
        <div class="panel"><div class="panel-h"><div><h2>Work order MYD975</h2><p>Created 10:42 AM by Priya S. · 2 min 04 s</p></div><span class="chip g">Full paid</span></div>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
            <div class="tube"><span class="cap" style="background:#f5c518"></span><div><b>SIN 10924936-A · Serum</b><small>Thyroid profile</small></div><div class="end"><div class="barcode"></div></div></div>
            <div class="tube"><span class="cap" style="background:#7b3fe4"></span><div><b>SIN 10924936-B · EDTA</b><small>CBC · HbA1c</small></div><div class="end"><div class="barcode"></div></div></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btns">Print labels (2)</button><button class="btns">Print receipt</button><button class="btns">Dept slip</button><button class="btns">TRF (PDF)</button></div>
            <div class="banner b">→ <span>Patient is next in the <b>collection queue</b> (Token 32 · ~4 min). Phlebotomist sees this order now.</span></div>
          </div></div>
        <div class="panel"><div class="panel-h"><h2>Print-ready receipt</h2><p>A5 · thermal ready</p></div><div class="panel-b">
          <div class="pdf"><div class="ph"><div><b>Mr Yoda Labs</b><br><span style="color:var(--p-ink3)">Ameerpet, Hyderabad · NABL</span></div><div style="text-align:right">Receipt <b style="font-size:12px;color:var(--p-ink)">MYD975</b><br>22-Jan-2026 10:42</div></div>
          <div>Ananya Rao · 34Y F · UHID UH-2026-004812 · Ref. Dr. Mayuka</div>
          <table><thead><tr><th>Code</th><th>Test</th><th style="text-align:right">Amt</th></tr></thead><tbody><tr><td>THY03</td><td>Thyroid profile</td><td style="text-align:right">₹585</td></tr><tr><td>CBC01</td><td>Complete blood count</td><td style="text-align:right">₹350</td></tr><tr><td>HBA1C</td><td>HbA1c</td><td style="text-align:right">₹550</td></tr><tr><td></td><td><b>Paid · UPI ₹1,000 + Cash ₹485</b></td><td style="text-align:right"><b>₹1,485</b></td></tr></tbody></table>
          <p style="margin-top:8px;color:var(--p-ink3)">Reports by 6 PM today on WhatsApp &amp; email. Track: mryoda.in/r/MYD975</p></div>
          <button class="btnp lg hot" data-go="collect" style="justify-content:center;width:100%;margin-top:12px">Send to collection →</button>
        </div></div>
      </div>`,
  });

  S.collect = () => shell({
    nav: 'tube', crumb: 'Sample management / <b>Collection</b>', user: ['Rahul M.', 'Phlebotomist'],
    body: `<div class="a-title"><div><h1>Collection queue</h1><p>Ameerpet · Bay 2 · 6 waiting · avg wait 4 min</p></div><div class="a-actions"><span class="fchip on">Walk-in 6</span><span class="fchip">Home collection 11</span></div></div>
      <div class="grid2">
        <div class="panel" style="display:flex;flex-direction:column">
          <div class="panel-h"><div><h2>Token 32 · Ananya Rao</h2><p>34Y F · MYD975 · Thyroid, CBC, HbA1c</p></div><span class="chip a nodot">Collecting</span></div>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:12px">
            <div class="scanbox"><div class="barcode" style="width:70px"></div><div><b>Scan each tube after draw</b><div style="font-size:11px;color:var(--p-ink2)">Scanner ready · or type SIN</div></div></div>
            <div class="tube" style="border-color:var(--p-teal)"><span class="cap" style="background:#7b3fe4"></span><div><b>10924936-B · EDTA</b><small>Scanned 10:47:12 · 3 ml</small></div><span class="end chip g">Collected</span></div>
            <div class="tube" style="border-color:var(--p-primary);background:var(--p-primary-50)"><span class="cap" style="background:#f5c518"></span><div><b>10924936-A · Serum</b><small>Waiting for scan</small></div><span class="end chip b nodot">Scan now</span></div>
            <div class="fgrid"><div class="field"><label>Draw site</label><div class="inp">Left antecubital <span class="end">▾</span></div></div><div class="field"><label>Fasting</label><div class="seg"><span>Yes</span><span class="on">No</span></div></div><div class="field"><label>Notes</label><div class="inp ph">e.g. difficult draw</div></div></div>
          </div></div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Up next</h2></div><div class="panel-b" style="display:flex;flex-direction:column;gap:8px;font-size:12px">
            <div class="tube"><b class="mono">T33</b><div><b>Ravi Kumar</b><small>Lipid · LFT · 2 tubes</small></div><span class="end chip r nodot">Unpaid</span></div>
            <div class="tube"><b class="mono">T34</b><div><b>Arjun Mehta</b><small>CBC · 1 tube</small></div></div>
            <div class="tube"><b class="mono">T35</b><div><b>Fatima Khan</b><small>Culture · urine</small></div></div>
          </div></div>
          <div class="banner a">Unpaid orders are flagged, not blocked — the centre head can allow collection on credit.</div>
          <button class="btnp lg teal hot" data-go="receive" style="justify-content:center">Mark collected · dispatch to lab</button>
        </div>
      </div>`,
  });

  S.receive = () => shell({
    nav: 'tube', crumb: 'Sample management / <b>Sample receive area (SRA)</b>', user: ['Neha P.', 'Lab accessioning'], center: 2,
    body: `<div class="a-title"><div><h1>Sample receive area</h1><p>Vizag processing lab · Batch BT-0122-07 from Ameerpet · 24 tubes · cold chain 4.2 °C ✓</p></div><div class="a-actions"><button class="btns">Receive all scanned</button></div></div>
      <div class="grid2">
        <div class="panel" style="display:flex;flex-direction:column">
          <div class="panel-h"><div class="filters"><span class="fchip on">Pending 6</span><span class="fchip">Accepted 17</span><span class="fchip">Rejected 1</span></div><div class="scanbox" style="padding:6px 10px"><div class="barcode" style="width:50px;height:18px"></div><b style="font-size:12px">Scan to accept</b></div></div>
          <table class="t"><thead><tr><th>SIN</th><th>Patient</th><th>Sample</th><th>Tests</th><th>Collected</th><th>Status</th></tr></thead><tbody>
            <tr><td class="mono">10924936-B</td><td>Ananya Rao</td><td>EDTA</td><td>CBC, HbA1c</td><td>10:47 · 1h 20m</td><td><span class="chip g">Accepted</span></td></tr>
            <tr class="sel"><td class="mono">10924936-A</td><td>Ananya Rao</td><td>Serum</td><td>Thyroid profile</td><td>10:49 · 1h 18m</td><td><span class="chip g">Accepted</span></td></tr>
            <tr><td class="mono">10924931-A</td><td>Ravi Kumar</td><td>Serum</td><td>Lipid, LFT</td><td>10:58</td><td><span class="chip r">Rejected · haemolysed</span></td></tr>
            <tr><td class="mono">10924934-A</td><td>Fatima Khan</td><td>Urine</td><td>Culture</td><td>11:02</td><td><span class="chip n nodot">Pending</span></td></tr>
            <tr><td class="mono">10924933-A</td><td>Arjun Mehta</td><td>EDTA</td><td>CBC</td><td>11:05</td><td><span class="chip n nodot">Pending</span></td></tr>
          </tbody></table>
        </div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Reject 10924931-A</h2><span class="chip r nodot">Recollect</span></div><div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
            <div class="reason"><span class="on">Haemolysed</span><span>Insufficient volume</span><span>Clotted</span><span>Wrong container</span><span>Label mismatch</span><span>Leaked</span></div>
            <div class="banner r">Front office + patient get a recollection SMS with a free slot. The original bill stays valid.</div>
          </div></div>
          <button class="btnp lg hot" data-go="results" style="justify-content:center">Send accepted to analysers →</button>
        </div>
      </div>`,
  });

  S.results = () => shell({
    nav: 'lab', crumb: 'Laboratory / Biochemistry / <b>Result entry</b>', user: ['Dr. Kavya R.', 'Lab technician'], center: 2,
    body: `<div class="a-title"><div><h1>Result entry · Ananya Rao</h1><p>SIN 10924936-A · Thyroid profile · Run on Roche cobas e411 · 12:31 PM</p></div><div class="a-actions"><span class="chip v nodot">Machine-integrated · 3 / 3 values</span><button class="btns">Rerun</button></div></div>
      <div class="grid2">
        <div class="panel"><table class="t res"><thead><tr><th>Parameter</th><th class="num">Result</th><th>Unit</th><th>Reference range</th><th>Flag</th><th>Previous (12 Nov)</th><th>Δ</th><th>Source</th></tr></thead><tbody>
          <tr><td><b style="font-weight:600">T3, total</b></td><td class="num">1.12</td><td>ng/mL</td><td class="rng">0.80 – 2.00</td><td><span class="chip g nodot">Normal</span></td><td>1.05</td><td>+7%</td><td class="src">cobas e411</td></tr>
          <tr><td><b style="font-weight:600">T4, total</b></td><td class="num">7.9</td><td>µg/dL</td><td class="rng">5.1 – 14.1</td><td><span class="chip g nodot">Normal</span></td><td>8.2</td><td>−4%</td><td class="src">cobas e411</td></tr>
          <tr class="sel"><td><b style="font-weight:600">TSH</b></td><td class="num flag-h">6.84 ↑</td><td>µIU/mL</td><td class="rng">0.27 – 4.20</td><td><span class="chip r nodot">High</span></td><td>5.10</td><td style="color:var(--p-red);font-weight:600">+34%</td><td class="src">cobas e411</td></tr>
        </tbody></table>
          <div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
            <div class="banner a">⚠ <span><b>Delta check:</b> TSH rose 34% since last visit (rule: &gt;30%). Add a comment or rerun before sending for approval.</span></div>
            <div class="field"><label>Technician comment</label><div class="inp focus">Values verified against QC lot 2201 · no interference noted</div></div>
            <div style="display:flex;gap:8px"><span class="chip g nodot">QC passed · L1, L2</span><span class="chip b nodot">Calibration 21 Jan</span><span class="chip n nodot">Auto-validated: T3, T4</span></div>
          </div></div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Worklist · Biochemistry</h2><p>Vizag</p></div><div class="panel-b" style="display:flex;flex-direction:column;gap:8px;font-size:12px">
            <div class="tube"><div><b>Ananya Rao</b><small>Thyroid · 1 flag</small></div><span class="end chip a nodot">Review</span></div>
            <div class="tube"><div><b>Lakshmi D.</b><small>HbA1c · auto-validated</small></div><span class="end chip g nodot">Ready</span></div>
            <div class="tube"><div><b>Suresh N.</b><small>Lipid · running</small></div><span class="end chip b nodot">On analyser</span></div>
          </div></div>
          <button class="btnp lg hot" data-go="approve" style="justify-content:center">Submit for pathologist approval</button>
        </div>
      </div>`,
  });

  S.approve = () => shell({
    nav: 'check', crumb: 'Approvals / <b>Pathologist sign-off</b>', user: ['Dr. S. Reddy', 'Pathologist · MD'], center: 2,
    body: `<div class="a-title"><div><h1>Approvals</h1><p>12 reports waiting · 2 critical · oldest 38 min</p></div><div class="a-actions"><span class="fchip on">Mine 12</span><span class="fchip">Critical 2</span><span class="fchip">All centres</span></div></div>
      <div class="grid2b">
        <div class="panel"><div class="panel-h"><div><h2>Ananya Rao · 34Y F</h2><p>MYD975 · Thyroid profile · CBC · HbA1c</p></div><span class="chip a nodot">1 abnormal</span></div>
          <div class="panel-b"><div class="pdf" style="box-shadow:none">
            <div class="ph"><div><b>Laboratory report</b><br><span style="color:var(--p-ink3)">Mr Yoda Labs · Vizag · NABL MC-1234</span></div><div style="text-align:right">UHID UH-2026-004812<br>Collected 22-Jan 10:49</div></div>
            <table><thead><tr><th>Test</th><th>Result</th><th>Unit</th><th>Range</th></tr></thead><tbody>
              <tr><td>T3, total</td><td>1.12</td><td>ng/mL</td><td>0.80 – 2.00</td></tr>
              <tr><td>T4, total</td><td>7.9</td><td>µg/dL</td><td>5.1 – 14.1</td></tr>
              <tr><td><b>TSH</b></td><td style="color:var(--p-red);font-weight:700">6.84 H</td><td>µIU/mL</td><td>0.27 – 4.20</td></tr>
              <tr><td>Haemoglobin</td><td>12.6</td><td>g/dL</td><td>12.0 – 15.5</td></tr>
              <tr><td>HbA1c</td><td>5.4</td><td>%</td><td>&lt; 5.7</td></tr></tbody></table>
            <p style="margin-top:10px"><b>Interpretation:</b> Elevated TSH with normal T3/T4 — suggestive of subclinical hypothyroidism. Correlate clinically; repeat in 6–8 weeks.</p>
          </div></div></div>
        <div class="stack">
          <div class="panel"><div class="panel-h"><h2>Sign-off</h2></div><div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
            <div class="field"><label>Interpretation template</label><div class="inp">Subclinical hypothyroidism <span class="end">▾</span></div></div>
            <div class="field"><label>Digital signature</label><div class="inp" style="height:48px"><span class="sig">S. Reddy</span><span class="end">PIN verified</span></div></div>
            <div class="banner b">Signing locks results. Any later edit creates an amended report with full audit trail.</div>
            <div style="display:flex;gap:8px"><button class="btns" style="flex:1;justify-content:center">Send back</button><button class="btnp lg hot" data-go="dispatch" style="flex:2;justify-content:center">Approve &amp; release</button></div>
          </div></div>
        </div>
      </div>`,
  });

  S.dispatch = () => shell({
    nav: 'send', crumb: 'Report dispatch / <b>MYD975</b>', center: 0,
    toast: toast('Report released by Dr. S. Reddy · 1:06 PM'),
    body: `<div class="a-title"><div><h1>Deliver report · Ananya Rao</h1><p>Released 1:06 PM · TAT 2 h 24 m (promised 6 PM)</p></div><div class="a-actions"><button class="btns">Preview PDF</button><button class="btns">Print</button></div></div>
      <div class="grid2b">
        <div class="panel"><div class="panel-h"><h2>Channels</h2><p>From patient preference set at registration</p></div><div class="panel-b" style="display:flex;flex-direction:column;gap:10px">
          <div class="channel"><span class="ic" style="background:#25d366">WA</span><div><b>WhatsApp · +91 98490 11223</b><small>PDF + secure link · opt-in captured 22 Jan</small></div><span class="end tog"></span></div>
          <div class="channel"><span class="ic" style="background:var(--p-primary)">@</span><div><b>Email · ananya.rao@mail.com</b><small>Password-protected PDF (DOB)</small></div><span class="end tog"></span></div>
          <div class="channel"><span class="ic" style="background:var(--p-amber)">SMS</span><div><b>SMS · link only</b><small>Fallback if WhatsApp fails</small></div><span class="end tog off"></span></div>
          <div class="channel"><span class="ic" style="background:var(--p-violet)">Dr</span><div><b>Referring doctor · Dr. Mayuka</b><small>Doctor portal + WhatsApp</small></div><span class="end tog"></span></div>
          <button class="btnp lg hot" data-go="patient" style="justify-content:center">Send report now</button>
        </div></div>
        <div class="panel"><div class="panel-h"><h2>Delivery log</h2></div><div class="panel-b" style="display:flex;flex-direction:column;gap:10px;font-size:12px">
          <ol class="vlog">
            ${[['Registered', '10:42', 'Priya S. · Ameerpet'], ['Collected', '10:49', 'Rahul M. · 2 tubes'], ['Received at lab', '11:58', 'Vizag · cold chain ok'], ['Analysed', '12:31', 'cobas e411 · Sysmex XN'], ['Approved', '13:06', 'Dr. S. Reddy']].map((r) => `<li class="done"><i>✓</i><b>${r[0]}</b><span class="mono">${r[1]}</span><small>${r[2]}</small></li>`).join('')}
            <li class="cur"><i></i><b>Delivered</b><span class="mono">—</span><small>waiting to send</small></li>
          </ol></div></div>
      </div>`,
  });

  S.patient = () => `<div class="app" style="grid-template-columns:1fr;grid-template-rows:1fr;background:linear-gradient(135deg,#eaf1ff,#e3f6f3)">
    <div style="display:flex;gap:40px;align-items:center;justify-content:center;padding:30px">
      <div class="phone"><div class="phone-in"><div class="wa-h"><span class="av">Y</span><div><b>Mr Yoda Labs</b><small>Business account ✓</small></div></div>
        <div class="wa-b">
          <div class="bub">Hi Ananya, your sample was collected at Ameerpet at 10:49 AM. Reports expected by 6 PM.<time>10:50</time></div>
          <div class="bub"><div class="file"><i>PDF</i><div><b>MYD975_Report.pdf</b><br><span style="color:#888">2 pages · 184 KB</span></div></div>Your reports are ready ✅ 1 value needs attention: <b>TSH 6.84 (High)</b>. Dr. Mayuka has also received them.<br><span class="lnk">mryoda.in/r/MYD975</span><time>13:06 ✓✓</time></div>
          <div class="bub">Book a follow-up or a doctor call: reply <b>1</b> · Talk to us: reply <b>2</b><time>13:06</time></div>
        </div></div></div>
      <div style="max-width:420px;display:flex;flex-direction:column;gap:14px">
        <span class="chip g" style="align-self:flex-start">Delivered · read 1:09 PM</span>
        <h1 style="font-size:30px;line-height:1.15;font-weight:700;letter-spacing:-.02em">From walk-in to report on her phone in 2 h 24 min.</h1>
        <p style="color:var(--p-ink2);font-size:14px">No queue at the counter to collect paper. No calls asking "is my report ready?". The abnormal value is called out in plain words, and the doctor gets the same report at the same time.</p>
        <div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><p>Front desk</p><b>2:04</b><small>min to register</small></div><div class="kpi"><p>Pricks</p><b>1</b><small>2 tubes, 3 tests</small></div><div class="kpi"><p>Report TAT</p><b>2h 24m</b><small>vs 6 PM promise</small></div></div>
        <button class="btns hot" data-go="admin" style="align-self:flex-start">See how admins set this up →</button>
      </div>
    </div>
  </div>`;

  S.admin = () => shell({
    nav: 'admin', crumb: 'Admin / <b>Tenant &amp; centres</b>', user: ['Ashton', 'Tenant admin'],
    body: `<div class="a-title"><div><h1>Mr Yoda Labs · tenant settings</h1><p>4 centres · 86 users · 10 roles · plan: Enterprise</p></div><div class="a-actions"><button class="btns">Audit log</button><button class="btnp hot" data-go="login">+ Add centre</button></div></div>
      <div class="admin-c">
        ${[['Ameerpet', 'HQ lab · collection + processing', 'Live', 'g', 148, 32, '94%'], ['Vizag', 'Processing lab · machines 9', 'Live', 'g', 96, 21, '91%'], ['Khammam', 'Collection centre → Vizag', 'Live', 'g', 54, 14, '89%']].map((c) => `<div class="center"><h4>${c[0]} <span class="chip ${c[3]}">${c[2]}</span></h4><p>${c[1]}</p><div class="mini"><span><b>${c[4]}</b>orders today</span><span><b>${c[5]}</b>staff</span><span><b>${c[6]}</b>TAT on time</span></div></div>`).join('')}
      </div>
      <div class="panel" style="flex:1;min-height:0"><div class="panel-h"><div><h2>Role permissions</h2><p>Applied to every centre · override per centre where needed</p></div><span class="fchip">Copy from role ▾</span></div>
        <table class="t perm"><thead><tr><th>Role</th><th>Register</th><th>Billing &amp; discount</th><th>Collection</th><th>Accession</th><th>Result entry</th><th>Approve</th><th>Dispatch</th><th>Masters</th><th>All centres</th></tr></thead><tbody>
          ${[['Front office', '111100010'], ['Customer care', '100000010'], ['Home collection', '101000000'], ['Laboratory', '000111000'], ['Laboratory master', '000000010'], ['Pathologist', '000001100'], ['Sales / Sales head', '120000001'], ['DocAccount', '020000101'], ['Administrator', '111111111']].map(([r, p]) => `<tr><td><b style="font-weight:600">${r}</b></td>${[...p].map((v) => `<td><span class="ck ${v === '0' ? 'off' : v === '2' ? 'part' : ''}">${v === '1' ? '✓' : v === '2' ? '–' : ''}</span></td>`).join('')}</tr>`).join('')}
        </tbody></table></div>`,
  });

  /* ---------- flow definition ---------- */
  const FLOW = [
    ['login', 'Sign in by role & centre', 'Access', 'Staff land in a workspace built for their role. The centre is picked once, not per screen.'],
    ['orders', 'Work orders dashboard', 'Front office', 'Today at a glance: KPIs, payment status chips and stage per order. Click "+ New work order".'],
    ['register', 'Find or register patient', 'Front office', 'Search by mobile first. Family members surface instantly; rare IDs hide behind progressive disclosure.'],
    ['tests', 'Pick investigations', 'Front office', 'Type-ahead picker groups tests by container, so the phlebotomist draws 2 tubes, not 3.'],
    ['payment', 'Split payment', 'Front office', 'UPI + cash in one go, change auto-calculated, discounts above policy need a reason and approver.'],
    ['barcode', 'Barcode, receipt & TRF', 'Front office', 'One click prints tube labels, receipt and department slip. The order lands in the collection queue.'],
    ['collect', 'Sample collection', 'Sample mgmt', 'Phlebotomist scans each tube after the draw. Time-stamps feed TAT tracking.'],
    ['receive', 'Sample receive & reject', 'Sample mgmt', 'At the processing lab every tube is scanned in. Rejections need a coded reason and trigger recollection.'],
    ['results', 'Result entry from analyser', 'Laboratory', 'Values flow from the machine. Range and delta checks flag what a human must look at.'],
    ['approve', 'Pathologist approval', 'Approvals', 'Report preview, interpretation template, PIN-verified digital signature and audit trail.'],
    ['dispatch', 'Report dispatch', 'Dispatch', 'Channels come from the patient preference set at registration. The full chain of custody is visible.'],
    ['patient', 'Patient receives report', 'Patient', 'WhatsApp with the PDF, a secure link and plain-language callout of abnormal values.'],
    ['admin', 'Admin: tenant, centres, roles', 'Admin', 'One tenant, many centres. A permission matrix that maps to the 10 real job roles.'],
  ];

  /* ---------- rendering + scaling ---------- */
  function fit(screen) {
    const inner = screen.firstElementChild; if (!inner) return;
    inner.style.transform = `scale(${screen.clientWidth / 1280})`;
  }
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));

  function mount(screen, id, interactive, onGo) {
    screen.innerHTML = `<div class="screen-inner ${interactive ? '' : 'static'}">${S[id]()}</div>`;
    fit(screen); ro.observe(screen);
    if (!interactive) return;
    screen.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => onGo(b.dataset.go)));
    const tb = screen.querySelector('[data-tenant]');
    if (tb) {
      const m = tb.nextElementSibling;
      tb.addEventListener('click', (e) => { e.stopPropagation(); m.classList.toggle('open'); });
      m.querySelectorAll('[data-center]').forEach((c) => c.addEventListener('click', () => {
        m.classList.remove('open');
        tb.innerHTML = `<span class="dot"></span>${c.firstChild.textContent} <small>· Mr Yoda Labs</small> ▾`;
        m.querySelectorAll('button').forEach((x) => x.classList.toggle('cur', x === c));
      }));
      screen.addEventListener('click', () => m.classList.remove('open'));
    }
  }

  /* ---------- prototype ---------- */
  const steps = document.getElementById('steps');
  const stage = document.getElementById('stage');
  if (steps && stage) {
    let cur = 0; const seen = new Set();
    const title = document.getElementById('stageTitle'), desc = document.getElementById('stageDesc'), url = document.getElementById('stageUrl');
    FLOW.forEach((f, i) => {
      const b = document.createElement('button');
      b.innerHTML = `<span>${String(i + 1).padStart(2, '0')}</span><div>${f[1]}<small>${f[2]}</small></div>`;
      b.addEventListener('click', () => go(i));
      steps.append(b);
    });
    function go(i) {
      seen.add(cur); cur = (i + FLOW.length) % FLOW.length;
      const f = FLOW[cur];
      mount(stage, f[0], true, (id) => go(FLOW.findIndex((x) => x[0] === id)));
      title.textContent = `${String(cur + 1).padStart(2, '0')} · ${f[1]}`;
      desc.textContent = f[3];
      url.textContent = `lims.mryoda.in/${f[2].toLowerCase().replace(/[^a-z]+/g, '-')}/${f[0]}`;
      [...steps.children].forEach((b, k) => { b.classList.toggle('on', k === cur); b.classList.toggle('done', seen.has(k) && k !== cur); });
    }
    document.getElementById('prevStep').addEventListener('click', () => go(cur - 1));
    document.getElementById('nextStep').addEventListener('click', () => go(cur + 1));
    document.addEventListener('keydown', (e) => {
      const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1);
    });
    go(0);
  }

  /* ---------- static gallery + lightbox ---------- */
  const lb = document.getElementById('lb'), lbScreen = document.getElementById('lbScreen');
  document.querySelectorAll('[data-screen]').forEach((el) => {
    mount(el, el.dataset.screen, false);
    const dev = el.closest('.device');
    if (dev && lb) dev.addEventListener('click', () => { mount(lbScreen, el.dataset.screen, false); lb.classList.add('open'); });
  });
  if (lb) {
    const close = () => lb.classList.remove('open');
    document.getElementById('lbClose').addEventListener('click', close);
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }
})();
