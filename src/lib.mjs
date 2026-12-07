// Shared layout, icons and product visuals for the Wastora site build.
import { BATCHES, PRODUCE, SITES, estimate, rankBatches, formatDays, formatNaira, suggestedDiscount, buyersFor } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons (24px stroke set) ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  camera: '<path d="M14.5 4h-5L7.5 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.5z"/><circle cx="12" cy="13" r="3.5"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.5 8.5 0 1 1 21 11.5z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a3.8 3.8 0 0 1 5.4 0l2.4 2.4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2M4 9l2 3-2 3M20 9l-2 3 2 3"/>',
  thermo: '<path d="M14 14.8V4a2 2 0 0 0-4 0v10.8a4 4 0 1 0 4 0z"/>',
  truck: '<path d="M1 5h14v11H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  store: '<path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
  basket: '<path d="M5 11 9 4M19 11l-4-7M2 11h20l-2 9H4z"/><path d="M9 15v2M15 15v2"/>',
  factory: '<path d="M2 21V10l6 4V10l6 4V4h4l2 17z"/><path d="M6 17h1M11 17h1M16 17h1"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13c0-6 5-10 16-10 0 11-4 17-9 17z"/><path d="M4 21c4-6 8-9 12-11"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  wifi: '<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M2 8.8a15 15 0 0 1 20 0"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  play: '<path d="M6 4l14 8-14 8z"/>'
};
export const icon = (name, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;

/* ---------------- Logo ---------------- */
// Mark: a countdown dial. Three arcs (safe / this week / sell today) around a core.
export function logoMark(size = 30) {
  const C = 2 * Math.PI * 12; // 75.4
  const seg = (len, offset, color) =>
    `<circle cx="16" cy="16" r="12" fill="none" stroke="${color}" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 16 16)"/>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${seg(38, 0, '#23744a')}${seg(12, 45, '#e8a237')}${seg(5, 63.5, '#c93a22')}<circle cx="16" cy="16" r="4.6" fill="currentColor"/></svg>`;
}

/* ---------------- Badges ---------------- */
const BADGE = {
  now: ['badge-now', 'Available now'],
  dev: ['badge-dev', 'In development'],
  roadmap: ['badge-roadmap', 'Roadmap'],
  proposed: ['badge-proposed', 'Proposed'],
  sample: ['badge-sample', 'Sample data']
};
export const badge = (k, text) => `<span class="badge ${BADGE[k][0]}">${text || BADGE[k][1]}</span>`;
export const statusChip = (s, label) => {
  const L = { today: 'Sell today', week: 'This week', safe: 'Safe', na: 'Unavailable', rescued: 'Rescued' };
  return `<span class="status status-${s}">${label || L[s]}</span>`;
};

/* ---------------- Navigation ---------------- */
export const NAV = [
  ['/product/', 'Product'],
  ['/how-it-works/', 'How it works'],
  ['/solutions/', 'Solutions'],
  ['/technology/', 'Technology'],
  ['/security/', 'Security'],
  ['/pricing/', 'Pricing'],
  ['/about/', 'About']
];

export function header(c, p) {
  const links = NAV.map(([href, label]) =>
    `<li><a href="${href}"${p.path === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  return `<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name.toLowerCase())}</span></a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">
        ${icon('menu', 'i-open')}${icon('x', 'i-close')}
      </button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${links}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}><span class="live-dot" aria-hidden="true"></span>Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Request early access</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer on-dark">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}<span class="wordmark">${esc(c.name.toLowerCase())}</span></a>
        <p>Spoilage forecasting and rescue sales for fresh-produce cold rooms, aggregators and supermarkets. First market: ${esc(c.firstMarket)}.</p>
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}
      </div>
      <div>
        <h2>Product</h2>
        <ul>
          <li><a href="/product/">Platform overview</a></li>
          <li><a href="/how-it-works/">How it works</a></li>
          <li><a href="/demo/">Live demo</a></li>
          <li><a href="/pricing/">Pricing</a></li>
        </ul>
      </div>
      <div>
        <h2>Solutions</h2>
        <ul>
          <li><a href="/solutions/#cold-rooms">Cold rooms</a></li>
          <li><a href="/solutions/#aggregators">Aggregators</a></li>
          <li><a href="/solutions/#supermarkets">Supermarkets</a></li>
          <li><a href="/solutions/#traders">Market traders</a></li>
          <li><a href="/solutions/#rescue-buyers">Rescue buyers</a></li>
        </ul>
      </div>
      <div>
        <h2>Company</h2>
        <ul>
          <li><a href="/about/">About</a></li>
          <li><a href="/about/#team">Team</a></li>
          <li><a href="/technology/">Technology</a></li>
          <li><a href="/security/">Security</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development. Features are labelled <em>in development</em> or <em>roadmap</em> where they are not yet available to customers. The demo runs on fictional sample data.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/',
    logo: site + '/assets/img/logo-mark.svg',
    email: c.email,
    foundingDate: String(c.foundedYear),
    description: 'Wastora is building spoilage forecasting and rescue sales for fresh-produce cold rooms, aggregators and supermarket fresh sections, starting in Lagos, Nigeria.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) {
    ld.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' },
        { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }
      ]
    });
  }
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#10231c">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

/* ---------------- Shared blocks ---------------- */
export function ctaBand(title = 'Run a pilot at your site', text = 'We are looking for a small number of Lagos cold rooms, aggregators and supermarket fresh sections to pilot Wastora. Tell us about your stock and we will be in touch.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta-band reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row">
      <a class="btn btn-lime" href="/contact/">Request early access ${icon('arrow')}</a>
      <a class="btn btn-ghost-dark" href="/demo/">Explore the live demo</a>
    </div>
  </div>
</div></section>`;
}

export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Product visuals (computed from the demo model) ---------------- */
const ranked = rankBatches(BATCHES);
export const getBatch = (id) => {
  const b = BATCHES.find((x) => x.id === id);
  return { b, e: estimate(b), p: PRODUCE[b.produce], s: SITES[b.site] };
};
export const counts = ranked.reduce((a, { e }) => { a[e.status] = (a[e.status] || 0) + 1; return a; }, {});

function lifePct(e) {
  if (e.daysLeft === null) return 0;
  return Math.max(4, Math.min(100, Math.round((e.daysLeft / e.totalDays) * 100)));
}

export function stockMock({ rows = 6, title = 'Stock · all sites · ranked by days left', label = 'Demo data' } = {}) {
  const list = ranked.slice(0, rows).map(({ b, e }) => {
    const p = PRODUCE[b.produce];
    return `<div class="row">
      <span class="id">${b.id}</span>
      <div class="what"><b>${p.name} · ${b.qty} ${p.unit}</b><span>${SITES[b.site].name}</span>
        <div class="life" aria-hidden="true"><i class="f-${e.status}" style="width:${lifePct(e)}%"></i></div></div>
      <div class="left">${statusChip(e.status)}<div class="small muted" style="margin-top:4px">${formatDays(e.daysLeft)}</div></div>
    </div>`;
  }).join('');
  return `<div class="mock" role="img" aria-label="Sample Wastora stock list, demo data: ${counts.today} batches to sell today, ${counts.week} this week, ${counts.safe} safe.">
    <div class="mock-bar"><div class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="mock-title">${title}</span><span class="mock-label">${label}</span></div>
    <div class="mock-body">
      <div class="kpis">
        <div class="kpi k-today"><b>${counts.today}</b><span>Sell today</span></div>
        <div class="kpi k-week"><b>${counts.week}</b><span>Sell this week</span></div>
        <div class="kpi k-safe"><b>${counts.safe}</b><span>Safe</span></div>
      </div>
      <div class="rows">${list}</div>
    </div>
  </div>`;
}

const crateSvg = `<svg viewBox="0 0 168 104" class="photo-thumb" aria-hidden="true"><rect width="168" height="104" fill="#e9d9b8"/><rect x="10" y="30" width="148" height="66" rx="4" fill="#b98a4e"/><rect x="10" y="30" width="148" height="10" fill="#a2763f"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${22 + (i % 7) * 21}" cy="${i < 7 ? 22 : 36}" r="11" fill="${i === 4 || i === 10 ? '#9c3a1c' : '#d2452a'}"/>`).join('')}<circle cx="106" cy="20" r="3" fill="#6d2a12" opacity=".7"/><circle cx="94" cy="36" r="2.6" fill="#6d2a12" opacity=".7"/></svg>`;

export function chatLogMock() {
  const { b, e } = getBatch('DEMO-B101');
  return `<div class="mock" role="img" aria-label="Concept illustration of logging batch DEMO-B101 over a WhatsApp chat, sample data.">
    <div class="chat-head"><span class="avatar" style="color:var(--ink)">${logoMark(18)}</span><span>Wastora<small>Batch log · concept</small></span><span class="mock-label">Sample data</span></div>
    <div class="chat">
      <div class="bubble me">log<span class="meta">07:42</span></div>
      <div class="bubble">Which produce?\n1 Roma tomatoes  2 Scotch bonnet\n3 Tatashe  4 Ugwu  5 Pineapples  6 Watermelons</div>
      <div class="bubble me">1<span class="meta">07:42</span></div>
      <div class="bubble">Quantity? Reply in crates or kg.</div>
      <div class="bubble me">${b.qty} crates<span class="meta">07:43</span></div>
      <div class="bubble">Send one photo of the batch.</div>
      <div class="bubble me" style="padding:5px">${crateSvg}<span class="meta">07:43</span></div>
      <div class="bubble">Logged <b>${b.id}</b> · ${b.qty} crates Roma tomatoes · Northfield Cold Room. Sensor CR-2 reads ${b.temp}°C.</div>
    </div>
  </div>`;
}

export function reasonMock(id = 'DEMO-B101') {
  const { b, e, p, s } = getBatch(id);
  return `<div class="mock reason-card" role="img" aria-label="Sample forecast for ${b.id}: ${formatDays(e.daysLeft)} left, ${e.reasons.join(', ')}.">
    <span class="mock-label">Demo data</span>
    <div class="mock-body">
      <span class="mono muted small">${b.id} · ${s.name}</span>
      <h4 style="margin:6px 0 0">${p.name} · ${b.qty} ${p.unit}</h4>
      <div class="big"><b>${formatDays(e.daysLeft)}</b>${statusChip(e.status, e.status === 'week' ? 'Sell this week' : undefined)}</div>
      <div class="life" aria-hidden="true" style="height:8px;margin-bottom:14px"><i class="f-${e.status}" style="width:${lifePct(e)}%"></i></div>
      <div class="small muted" style="margin-bottom:8px">Why it is here</div>
      <div class="chips">${e.reasons.map((r) => `<span class="chip">${r}</span>`).join('')}</div>
      <div class="small muted" style="margin-top:12px">Confidence: ${e.confidence}</div>
    </div>
  </div>`;
}

export function alertMock(id = 'DEMO-B104') {
  const { b, e, p, s } = getBatch(id);
  const d = suggestedDiscount(e.daysLeft);
  const n = buyersFor(b).length;
  return `<div class="mock" role="img" aria-label="Sample WhatsApp alert: ${b.id} moved into sell today, suggested discount ${d}%.">
    <div class="chat-head"><span class="avatar" style="color:var(--ink)">${logoMark(18)}</span><span>Wastora<small>Alert · concept</small></span><span class="mock-label">Sample data</span></div>
    <div class="chat">
      <div class="bubble alert"><b>Sell today: ${b.id}</b>\n${p.name} · ${b.qty} ${p.unit}\n${s.name}\nAbout ${e.daysLeft} day left. ${e.reasons.slice(1).join('. ')}.\nSuggested rescue discount: ${d}%\nReply APPROVE to offer it to ${n} matching buyers.<span class="meta">09:15</span></div>
      <div class="bubble me">APPROVE<span class="meta">09:17</span></div>
    </div>
  </div>`;
}

export function chartMock() {
  // Fictional weekly figures, for illustration only.
  const weeks = [['W1', 9, 0], ['W2', 8, 2], ['W3', 7, 3], ['W4', 7, 4], ['W5', 5, 4], ['W6', 4, 5]];
  const max = 10;
  return `<div class="mock" role="img" aria-label="Illustrative Loss Dashboard chart with fictional weekly naira lost and saved.">
    <div class="mock-bar"><div class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="mock-title">Loss Dashboard · naira lost vs saved per week</span><span class="mock-label">Sample data</span></div>
    <div class="mock-body">
      <div class="bars">${weeks.map(([, l, s]) => `<div class="bar-pair"><i class="lost" style="height:${(l / max) * 100}%"></i><i class="saved" style="height:${(s / max) * 100}%"></i></div>`).join('')}</div>
      <div class="bar-labels">${weeks.map(([w]) => `<span>${w}</span>`).join('')}</div>
      <div class="legend"><span><i style="background:var(--today)"></i>Lost to spoilage</span><span><i style="background:var(--safe)"></i>Saved through rescue</span></div>
      <p class="small muted" style="margin:10px 0 0">Every figure links back to the batches behind it. Values here are illustrative.</p>
    </div>
  </div>`;
}

export function offerMock(id = 'DEMO-B104') {
  const { b, e, p } = getBatch(id);
  const d = suggestedDiscount(e.daysLeft);
  const buyers = buyersFor(b);
  const price = b.qty * p.value * (1 - d / 100);
  return `<div class="mock" role="img" aria-label="Concept of a rescue offer for ${b.id} sent to sample buyers.">
    <div class="mock-bar"><div class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="mock-title">Rescue offer · ${b.id}</span><span class="mock-label">Sample data</span></div>
    <div class="mock-body">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap">
        <div><b>${p.name} · ${b.qty} ${p.unit}</b><div class="small muted">Approved by site manager · ${d}% off</div></div>
        <div style="text-align:right"><b style="font:700 22px/1 var(--font-display)">${formatNaira(price)}</b><div class="small muted">offer value</div></div>
      </div>
      <div class="offer-list">${buyers.map((x, i) => `<div class="offer-item"><div><b>${x.name}</b> <span>· ${x.kind} (sample)</span></div>${i === 0 ? statusChip('rescued', 'Accepted first') : '<span>Sent</span>'}</div>`).join('')}</div>
    </div>
  </div>`;
}

export function sensorMock() {
  // 24 fictional hourly readings for sensor CR-2.
  const pts = [14.2, 14.0, 13.9, 13.8, 13.8, 13.9, 14.1, 14.6, 15.2, 15.0, 14.7, 14.5, 14.4, 14.6, 15.4, 15.9, 15.3, 14.8, 14.4, 14.2, 14.1, 14.0, 14.0, 14.1];
  const W = 320, H = 110, min = 13, max = 16.5;
  const xy = pts.map((v, i) => `${(i / (pts.length - 1)) * W},${H - ((v - min) / (max - min)) * H}`).join(' ');
  return `<div class="mock" role="img" aria-label="Illustrative 24-hour temperature readings from sample sensor CR-2, between 13.8 and 15.9 degrees Celsius.">
    <div class="mock-bar"><div class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="mock-title">Northfield Cold Room · sensor CR-2 · last 24 h</span><span class="mock-label">Sample data</span></div>
    <div class="mock-body">
      <div style="display:flex;gap:18px;margin-bottom:10px;flex-wrap:wrap"><div><b style="font:700 24px/1 var(--font-display)">14.1°C</b><div class="small muted">latest reading</div></div><div><b style="font:700 24px/1 var(--font-display)">15.9°C</b><div class="small muted">24 h high (door open)</div></div></div>
      <svg viewBox="0 0 ${W} ${H + 6}" style="width:100%;height:auto" aria-hidden="true"><line x1="0" x2="${W}" y1="${H - ((15 - min) / (max - min)) * H}" y2="${H - ((15 - min) / (max - min)) * H}" stroke="#e8a237" stroke-dasharray="4 4"/><polyline points="${xy}" fill="none" stroke="#10231c" stroke-width="2.2" stroke-linejoin="round"/></svg>
      <p class="small muted" style="margin:6px 0 0">Dashed line: 15°C target set for the room. Readings feed each batch's estimate.</p>
    </div>
  </div>`;
}

export function photoReadMock() {
  return `<div class="mock" role="img" aria-label="Concept of the AI reading a batch photo for ripeness and visible damage, sample data.">
    <div class="mock-bar"><div class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></div><span class="mock-title">Photo check · DEMO-B101</span><span class="mock-label">Sample data</span></div>
    <div class="mock-body" style="display:grid;grid-template-columns:170px 1fr;gap:16px;align-items:center">
      <div style="position:relative">${crateSvg}<span style="position:absolute;left:84px;top:6px;width:34px;height:40px;border:2px solid #c93a22;border-radius:6px"></span></div>
      <div>
        <div class="small muted">Photo reading</div>
        <div class="chips" style="margin-top:6px"><span class="chip">Ripeness: fully red</span><span class="chip">Soft spots: 2 visible</span><span class="chip">Mould: none seen</span></div>
        <p class="small muted" style="margin:10px 0 0">The reading adjusts the estimate. It never replaces a missing temperature or date.</p>
      </div>
    </div>
  </div>`;
}

export { PRODUCE, SITES, BATCHES, estimate, formatDays, formatNaira, suggestedDiscount, buyersFor };
