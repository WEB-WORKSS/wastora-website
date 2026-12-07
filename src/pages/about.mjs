import { icon, esc, ctaBand } from '../lib.mjs';

function team(c) {
  if (!c.founders.length) {
    return `<p class="lede">${esc(c.name)} is a founder-led company at an early stage. To speak with the team about a pilot, partnership or anything else, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>${c.companyLinkedin ? `<p><a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a></p>` : ''}`;
  }
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="88" height="88" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(f.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>
  <div class="mt-2" style="display:flex;flex-wrap:wrap;gap:10px 24px;align-items:center">
    ${c.companyLinkedin ? `<a class="arrow-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} company page on LinkedIn</a>` : ''}
    <p class="muted mb-0">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>
  </div>`;
}

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} to help fresh-produce sellers see which stock will spoil first and find a buyer before it does, starting in Lagos, Nigeria.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">About</span>
    <h1>Fresh produce shouldn't spoil unseen.</h1>
    <p class="lede">${c.name} tells fresh-produce sellers which stock will spoil first, and helps them find a buyer before it does. We are starting with tomatoes, peppers, leafy vegetables and fruit in Lagos.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Industry estimates put Nigeria's 2025 post-harvest food losses at tens of millions of tonnes, worth trillions of naira (<a class="text-link" href="https://nairametrics.com/2026/02/23/otaccwa-nigeria-recorded-n5-trillion-post-harvest-losses-in-2025/" rel="noopener" target="_blank">Nairametrics</a>). The causes cited are storage and cold chains, not a shortage of food grown (<a class="text-link" href="https://dailytrust.com/40-food-lost-during-post-harvest-nesg/" rel="noopener" target="_blank">Daily Trust</a>).</p>
      <p>Cold chains take years and large investment to build. But a lot of produce that spoils today was already in a cold room, a depot or a supermarket, and was simply sold in the wrong order or too late. Nobody could see which crate would turn first, and there was no quick way to find a buyer once it started to.</p>
      <p>That part can be fixed with tools sellers already have: a phone camera and WhatsApp. Waste-tracking tools have shown the idea works in commercial kitchens abroad, but they measure food after it is thrown away. ${c.name} is built to act before produce spoils, for the traders and cold rooms that handle most of it.</p>
    </div>
    <div class="card reveal">
      <h3>Mission</h3>
      <p class="lede" style="font-size:1.15rem">Help fresh-produce sellers in Nigeria, and then across West Africa, sell what they hold before it spoils.</p>
      <hr class="rule" style="margin:22px 0">
      <dl class="facts" style="border:0">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Building initial product</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
        ${c.companyLinkedin ? `<div><dt>Company page</dt><dd><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></dd></div>` : ''}
      </dl>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Roadmap</span><h2>Where we are, and what comes next.</h2><p class="lede">This order is our plan and may change based on what pilots teach us.</p></div>
    <div class="roadmap reveal">
      <div class="rm"><span class="when">Now</span><h3>Build</h3><p>Research, forecasting rules for the first six produce types, architecture design and the in-browser demo.</p></div>
      <div class="rm"><span class="when">Next</span><h3>Pilot</h3><p>Pilots at three Lagos sites (a cold room, an aggregator and a supermarket) with the live WhatsApp number and sensor connection.</p></div>
      <div class="rm"><span class="when">Then</span><h3>Launch</h3><p>General availability of Batch Log, Spoilage Forecast and the Loss Dashboard, with Rescue Market open to registered buyers.</p></div>
      <div class="rm"><span class="when">Later</span><h3>Expand</h3><p>More produce types, more Nigerian states and other West African markets.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt" id="team">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${team(c)}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">How we work</span><h2>What we hold ourselves to.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="icon">${icon('eye')}</div><h3>Say what's real</h3><p>We label what is built, in development and planned, on this site and in every conversation.</p></div>
      <div class="card reveal"><div class="icon">${icon('chat')}</div><h3>Fit how people work</h3><p>WhatsApp and one photo, not a new app and a training course. If staff won't use it, it doesn't work.</p></div>
      <div class="card reveal"><div class="icon">${icon('handshake')}</div><h3>Learn on site</h3><p>Our forecasts get better from what actually happens to each batch at each pilot site.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for pilot sites, rescue buyers and partners who know Lagos fresh produce.')}
`
});
