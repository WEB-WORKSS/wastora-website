import { icon, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security and safeguards',
  crumb: 'Security',
  description: `How ${c.name} plans to handle data, access roles, audit trails and AI safeguards, and an honest list of what is and isn't built yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Security &amp; safeguards</span>
    <h1>Safeguards you can check, stated plainly.</h1>
    <p class="lede">${c.name} will hold stock records, photos and sales decisions for businesses whose margins depend on them. Here is how we are designing for that, and exactly what exists today.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="notice">${icon('info')}<p><b>Where things stand.</b> ${c.name} is in development. No customer data is processed by the product yet. The only personal data this website collects is what you choose to send through the contact form. The demo stores its sample data only in your own browser. The safeguards below are the design commitments for the pilot build.</p></div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Data handling</span><h2>What we collect, and what we don't.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Collected from pilot sites</h3><ul class="list-check mt-1">
        <li>${icon('check')}<span>Batch details: produce, quantity, source, arrival date</span></li>
        <li>${icon('check')}<span>One photo per batch, of the produce</span></li>
        <li>${icon('check')}<span>Sensor temperatures, where sensors exist</span></li>
        <li>${icon('check')}<span>The WhatsApp numbers and names of staff who log batches and managers who get alerts</span></li>
        <li>${icon('check')}<span>Offers, approvals and accepted sales</span></li>
      </ul></div>
      <div class="card"><h3>Commitments</h3><ul class="list-check mt-1">
        <li>${icon('lock')}<span>Encrypted in transit (HTTPS/TLS) and at rest (AWS KMS-managed keys)</span></li>
        <li>${icon('lock')}<span>Each site's data separated from every other site's</span></li>
        <li>${icon('lock')}<span>Photos deleted after a fixed retention period agreed with each pilot site</span></li>
        <li>${icon('lock')}<span>Data used to run and improve the service for that customer, never sold</span></li>
        <li>${icon('lock')}<span>Export or deletion of a site's data on request</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Access roles</span><h2>People see what their job needs.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned access roles</caption>
        <thead><tr><th scope="col">Role</th><th scope="col">Can</th><th scope="col">Cannot</th></tr></thead>
        <tbody>
          <tr><th scope="row">Owner</th><td>See all sites, the Loss Dashboard and exports; add and remove people</td><td>Change the audit trail</td></tr>
          <tr><th scope="row">Manager</th><td>See their site's ranked stock; receive alerts; approve or decline rescue offers</td><td>See other sites unless granted; change past records without a logged edit</td></tr>
          <tr><th scope="row">Staff</th><td>Log batches over WhatsApp from a registered number</td><td>Approve offers; see the dashboard</td></tr>
          <tr><th scope="row">Rescue buyer</th><td>Receive offers sent to them; accept or ignore</td><td>See a site's stock list, other buyers or prices paid by others</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Planned for the pilot build. Dashboard sign-in will use Amazon Cognito; WhatsApp logging only accepts messages from numbers a site has registered.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <span class="eyebrow">Audit trail</span>
      <h2>Every change leaves a record.</h2>
      <p class="lede">Each log, edit, forecast, approval and deletion is written as an audit event with who did it, when and what changed. Edits never overwrite history: the old value stays visible.</p>
      <p>Every naira figure on the Loss Dashboard links back to the batches and events behind it, so totals can be checked line by line.</p>
    </div>
    <div>
      <span class="eyebrow">How the AI is constrained</span>
      <h2>Narrow jobs, hard limits.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span>Reads photos for ripeness and visible damage, and writes explanations from calculated values. Nothing else.</span></li>
        <li>${icon('check')}<span>Never fills in a missing temperature or arrival date: the estimate shows as unavailable, with the reason.</span></li>
        <li>${icon('check')}<span>Never sets prices or sells stock. Discounts are suggestions; a person approves every offer.</span></li>
        <li>${icon('check')}<span>Every estimate is shown with its inputs, so it can be challenged.</span></li>
        <li>${icon('check')}<span>Early estimates lean conservative, and are corrected from real pilot outcomes.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section section-card">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Honest status</span><h2>What is and isn't built yet.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of security and product components</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">Status</th></tr></thead>
        <tbody>
          <tr><td>This website and its contact form</td><td>${badge('now', 'Live')}</td></tr>
          <tr><td>In-browser demo on sample data (no data leaves your browser)</td><td>${badge('now')}</td></tr>
          <tr><td>Batch Log, Spoilage Forecast, alerts, Loss Dashboard</td><td>${badge('dev')}</td></tr>
          <tr><td>Encryption, access roles, audit trail, retention rules</td><td>${badge('dev', 'Designed, in development')}</td></tr>
          <tr><td>Rescue Market and buyer accounts</td><td>${badge('roadmap')}</td></tr>
          <tr><td>Independent security audit or certification</td><td>${badge('proposed', 'None yet')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${c.name} holds no security certifications and makes no compliance claims at this stage. Questions or a security concern: <a href="mailto:${c.email}">${c.email}</a>.</p>
  </div>
</section>

${ctaBand()}
`
});
