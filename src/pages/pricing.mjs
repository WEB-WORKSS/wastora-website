import { icon, ctaBand, yes, no } from '../lib.mjs';

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: proposed plans per site',
  crumb: 'Pricing',
  description: `${c.name}'s proposed pricing: Starter at $59 per site per month, Growth at $199 per month for up to 5 sites, and custom Enterprise plans. Rescue buyers join free. Not yet confirmed.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Pricing</span>
    <h1>Pay per site. Buyers join free.</h1>
    <p class="lede">Sites that hold fresh stock pay a monthly fee. Buyers who take rescued produce never pay to join.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="notice">${icon('info')}<p><b>Proposed pricing, not yet confirmed.</b> Prices are in US dollars and exclude taxes. ${c.name} is in development and is not yet sold; terms for pilot sites are agreed directly with each site.</p></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="plans">
      <div class="plan"><h3>Starter</h3><p class="muted mb-0">A single cold room, depot or fresh section.</p><div class="price"><b>$59</b><span>/ month per site</span></div><ul>
        <li>${icon('check')}1 site</li><li>${icon('check')}Up to 300 batches a month</li><li>${icon('check')}WhatsApp batch logging</li><li>${icon('check')}Spoilage Forecast and WhatsApp alerts</li><li>${icon('check')}Dashboard</li></ul>
        <a class="btn btn-secondary" href="/contact/?plan=starter">Ask about Starter</a></div>
      <div class="plan featured"><span class="tag">For multi-site</span><h3>Growth</h3><p class="muted mb-0">Operators running several sites.</p><div class="price"><b>$199</b><span>/ month</span></div><ul>
        <li>${icon('check')}Up to 5 sites</li><li>${icon('check')}Everything in Starter</li><li>${icon('check')}Temperature sensor connection</li><li>${icon('check')}Rescue Market access (roadmap)</li><li>${icon('check')}Exports</li></ul>
        <a class="btn btn-primary" href="/contact/?plan=growth">Ask about Growth</a></div>
      <div class="plan"><h3>Enterprise</h3><p class="muted mb-0">Chains and large aggregators.</p><div class="price"><b>Custom</b></div><ul>
        <li>${icon('check')}More than 5 sites</li><li>${icon('check')}Everything in Growth</li><li>${icon('check')}Custom reports</li><li>${icon('check')}Links to your own systems</li></ul>
        <a class="btn btn-secondary" href="/contact/?plan=enterprise">Talk to us</a></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Compare plans</span><h2>What each plan includes.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Plan comparison</caption>
        <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Growth</th><th scope="col">Enterprise</th></tr></thead>
        <tbody>
          <tr><th scope="row">Price (proposed)</th><td>$59 / month per site</td><td>$199 / month</td><td>Custom</td></tr>
          <tr><th scope="row">Sites</th><td>1</td><td>Up to 5</td><td>More than 5</td></tr>
          <tr><th scope="row">Batches per month</th><td>Up to 300</td><td>Discussed per customer</td><td>Discussed per customer</td></tr>
          <tr><th scope="row">WhatsApp batch logging</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Spoilage Forecast and ranked list</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">WhatsApp sell-today alerts</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Dashboard and Loss Dashboard</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Temperature sensor connection</th><td>${no()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Rescue Market access (roadmap)</th><td>${no()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Exports</th><td>${no()}</td><td>${yes()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Custom reports</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
          <tr><th scope="row">Links to your own systems</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">The Growth batch allowance is not yet set and would be agreed with each customer. All features are in development unless marked roadmap.</p>
  </div>
</section>

<section class="section section-alt">
  <div class="container split" style="align-items:start">
    <div>
      <span class="eyebrow">Rescue buyers</span>
      <h2>Free for buyers.</h2>
      <p class="lede">Food processors, restaurants, juice makers and feed mills join Rescue Market free and receive offers for the produce they take. Rescue Market is on our roadmap.</p>
      <a class="btn btn-secondary" href="/contact/?plan=buyer">Register interest as a buyer</a>
    </div>
    <div>
      <span class="eyebrow">Questions</span>
      <div class="card mt-1"><h3 style="font-size:1.1rem">Can we use it now?</h3><p class="muted">Not yet. ${c.name} is in development. We are looking for pilot sites in Lagos; <a class="text-link" href="/contact/?plan=pilot">ask about a pilot</a>.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.1rem">Do we need sensors?</h3><p class="muted">No. Staff can pick a storage type instead. Sensors make estimates more precise and are connected on Growth and Enterprise.</p></div>
      <div class="card mt-1"><h3 style="font-size:1.1rem">Are these prices final?</h3><p class="muted mb-0">No. They are proposed prices and may change before launch. Anything agreed for a pilot is set out in writing with that site.</p></div>
    </div>
  </div>
</section>

${ctaBand()}
`
});
