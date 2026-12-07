import { esc, icon, badge, ctaBand, yes, no, part, stockMock, alertMock, reasonMock, chatLogMock, chartMock, offerMock, sensorMock } from '../lib.mjs';
import { STATS, SOURCE_NOTE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: know which produce will spoil first, and sell it before it does`,
  description: 'Wastora is building spoilage forecasting for fresh-produce cold rooms, aggregators and supermarkets in Lagos. Log a batch over WhatsApp, see days left, and route at-risk stock to buyers.',
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="pulse" aria-hidden="true"></span>In development · pilot sites wanted in Lagos</span>
      <h1>Know which crate turns first. <span class="hl">Sell it before it does.</span></h1>
      <p class="lede">${c.name} is building a WhatsApp-first tool for fresh-produce sellers. Staff log each batch with one photo, ${c.name} estimates how many days it has left, ranks your stock into <em>sell today</em>, <em>sell this week</em> and <em>safe</em>, and routes produce that is running out of time to buyers who can still use it.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a>
        <a class="btn btn-secondary" href="/demo/">${icon('play')} Explore the live demo</a>
      </div>
      <p class="hero-note">Batch Log, Spoilage Forecast and the Loss Dashboard are in development. Rescue Market is on the roadmap. The demo runs in your browser on fictional sample data.</p>
    </div>
    <div class="hero-visual reveal">
      ${stockMock()}
      <div class="float-card">${alertMock()}</div>
    </div>
  </div>
</section>

<section class="strip" aria-label="Who Wastora is built for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('snow')}Cold-room operators</li>
      <li>${icon('truck')}Produce aggregators</li>
      <li>${icon('basket')}Supermarket fresh sections</li>
      <li>${icon('store')}Market traders &amp; associations</li>
      <li>${icon('factory')}Processors, restaurants, juice makers &amp; feed mills</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="highlights reveal">
      <div class="highlight"><b>One photo, two taps</b><p>Batches are logged in a WhatsApp chat your staff already use. No app to install.</p></div>
      <div class="highlight"><b>Days left, per batch</b><p>An estimate for every batch, from produce type, age, storage temperature and the photo.</p></div>
      <div class="highlight"><b>Sensor optional</b><p>Reads cold-room temperature sensors where they exist. Works from storage type where they don't.</p></div>
      <div class="highlight"><b>Every alert, a way out</b><p>Sell-today stock is matched with buyers who can still use it. Rescue Market is on our roadmap.</p></div>
    </div>
  </div>
</section>

<section class="section" id="problem">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">The problem</span>
      <h2>Produce spoils because nobody can see it coming.</h2>
      <p class="lede">Nigeria loses a large share of its fresh food after harvest. Sellers rarely know which stock is about to turn until it already has, and by then the only options are dumping it or selling it too cheap, too late.</p>
    </div>
    <div class="stats reveal">
      ${STATS.map((s) => `<div class="stat"><b>${s.figure}</b><p>${s.text}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${s.source}</a></span></div>`).join('')}
    </div>
    <p class="source-note">${SOURCE_NOTE}</p>

    <div class="split mt-4">
      <div>
        <h3>Why the way it's done today breaks down</h3>
        <p>Traders and cold rooms track stock in notebooks or from memory. Nobody knows which crate will turn first, so produce goes out first in, first out, not by how long it has left.</p>
        <p>When stock starts to go off, there is no quick way to find someone who could still use it. Phone calls and WhatsApp groups depend on who you know, and they are slow. Generic inventory apps count quantities but know nothing about shelf life.</p>
        <p class="mb-0">The cost lands on the seller: a cold room loses customers whose produce spoiled in its care, an aggregator's margin vanishes when a truckload turns, a supermarket marks down too late. None of this gets better by adding more people to watch the stock.</p>
      </div>
      <div class="versus reveal" style="grid-template-columns:1fr">
        <div class="before">
          <h3>${icon('x')} Today</h3>
          <ul>
            <li>${icon('x')}<span>Batch age and storage conditions live in someone's head or a notebook.</span></li>
            <li>${icon('x')}<span>Stock is sold in arrival order, whatever its condition.</span></li>
            <li>${icon('x')}<span>Spoilage is discovered when it's visible, and too late to act.</span></li>
            <li>${icon('x')}<span>Rescue sales depend on phone calls to whoever picks up.</span></li>
          </ul>
        </div>
        <div class="after on-dark">
          <h3>${icon('check')} With ${c.name}</h3>
          <ul>
            <li>${icon('check')}<span>Every batch is logged with a photo, quantity, arrival date and storage temperature.</span></li>
            <li>${icon('check')}<span>Stock is ranked by estimated days left, with the reasons shown.</span></li>
            <li>${icon('check')}<span>Managers get a WhatsApp alert when a batch moves into <em>sell today</em>.</span></li>
            <li>${icon('check')}<span>Approved offers go to registered buyers, and the naira saved is counted (roadmap).</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt" id="features">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">The product</span>
      <h2>A photo goes in. A sell-first list comes out.</h2>
      <p class="lede">${c.name} is one product with connected parts, from the moment a batch arrives to the moment it is sold or rescued. Each part is labelled with where it stands today.</p>
    </div>
    <div class="fgrid">
      <article class="fcard reveal">
        <div class="feature-meta">${badge('dev')}<span class="feature-step">Step 1 · Log</span></div>
        <h3>WhatsApp Batch Log</h3>
        <p>Staff message the ${c.name} number, pick the produce, enter crates or kg and send one photo. No new app, no training day.</p>
        <div class="mini">${chatLogMock()}</div>
      </article>
      <article class="fcard wide reveal">
        <div class="feature-meta">${badge('dev')}<span class="feature-step">Step 3 · Forecast</span></div>
        <h3>Spoilage Forecast with reasons</h3>
        <p>Days left for every batch, ranked into sell today, sell this week and safe. Each estimate says why, for example “day 4 of about 6, stored at 14°C, soft spots in photo”.</p>
        <div class="mini mini-2">${reasonMock('DEMO-B101')}${sensorMock()}</div>
      </article>
      <article class="fcard reveal">
        <div class="feature-meta">${badge('dev')}<span class="feature-step">Step 4 · Alert</span></div>
        <h3>Sell-today alerts</h3>
        <p>When a batch crosses into sell today, the manager gets a WhatsApp message with the batch ID, quantity and a suggested discount.</p>
        <div class="mini">${alertMock()}</div>
      </article>
      <article class="fcard reveal">
        <div class="feature-meta">${badge('roadmap')}<span class="feature-step">Step 5 · Rescue</span></div>
        <h3>Rescue Market</h3>
        <p>Approved offers go to registered processors, restaurants, juice makers and feed mills. The first to accept is recorded.</p>
        <div class="mini">${offerMock()}</div>
      </article>
      <article class="fcard reveal">
        <div class="feature-meta">${badge('dev')}<span class="feature-step">Every week · Measure</span></div>
        <h3>Loss Dashboard</h3>
        <p>Naira lost and saved by product and location each week, with the batch history behind every figure.</p>
        <div class="mini">${chartMock()}</div>
      </article>
    </div>
    <p class="mt-3"><a class="arrow-link" href="/product/">See every feature in detail</a></p>
  </div>
</section>

<section class="section on-dark" id="how">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">How it works</span>
      <h2>From arrival to sale or rescue, in five steps.</h2>
      <p class="lede">All inside WhatsApp and a simple web dashboard.</p>
    </div>
    <ol class="steps reveal">
      <li><h3>Log on arrival</h3><p>Pick the produce, enter the quantity, send one photo.</p></li>
      <li><h3>Add storage data</h3><p>Sensor readings arrive automatically, or staff pick cold room, shaded store or open market.</p></li>
      <li><h3>Forecast</h3><p>Days left and the reasons appear in the ranked list.</p></li>
      <li><h3>Alert</h3><p>A WhatsApp message when a batch moves into sell today.</p></li>
      <li><h3>Rescue or sell</h3><p>The manager approves an offer; the first buyer to accept is recorded.</p></li>
    </ol>
    <div class="btn-row mt-3">
      <a class="btn btn-lime" href="/how-it-works/">See the full workflow ${icon('arrow')}</a>
      <a class="btn btn-ghost-dark" href="/demo/">Try it on sample data</a>
    </div>
  </div>
</section>

<section class="section" id="who">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Who it's for</span>
      <h2>For anyone holding fresh stock that can't wait.</h2>
    </div>
    <div class="grid g-4">
      <a class="card card-link reveal" href="/solutions/#cold-rooms"><div class="icon">${icon('snow')}</div><h3>Cold-room operators</h3><p>You store other people's produce and lose customers when it spoils. See which clients' batches are at risk and warn them early.</p><span class="arrow-link">Cold rooms</span></a>
      <a class="card card-link reveal" href="/solutions/#aggregators"><div class="icon">${icon('truck')}</div><h3>Produce aggregators</h3><p>You buy from farms and resell. Know which truckload to move first, and have a buyer ready when one turns.</p><span class="arrow-link">Aggregators</span></a>
      <a class="card card-link reveal" href="/solutions/#supermarkets"><div class="icon">${icon('basket')}</div><h3>Supermarket fresh sections</h3><p>Know what to mark down and when, before it becomes waste on the shelf.</p><span class="arrow-link">Supermarkets</span></a>
      <a class="card card-link reveal" href="/solutions/#traders"><div class="icon">${icon('store')}</div><h3>Market traders</h3><p>High volumes of tomatoes, peppers and leafy greens. Log in two taps and sell in the right order.</p><span class="arrow-link">Market traders</span></a>
    </div>
  </div>
</section>

<section class="section section-card" id="compare">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Compared with today</span>
      <h2>What changes, capability by capability.</h2>
    </div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How Wastora compares with notebooks, WhatsApp groups and generic inventory software</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Notebooks &amp; memory</th><th scope="col">Phone calls &amp; WhatsApp groups</th><th scope="col">Generic inventory apps</th><th scope="col" class="col-us">${c.name}</th></tr></thead>
        <tbody>
          <tr><th scope="row">Record of each batch's age</th><td>${part('Sometimes')}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Storage temperature per batch</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes('Sensor or storage type')}</td></tr>
          <tr><th scope="row">Estimated days left</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Sell-first ranking</th><td>${no('Arrival order')}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Warning before produce turns</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes('WhatsApp alert')}</td></tr>
          <tr><th scope="row">Route to a buyer</th><td>${no()}</td><td>${part('Slow, who you know')}</td><td>${no()}</td><td class="col-us">${part('Rescue Market (roadmap)')}</td></tr>
          <tr><th scope="row">Naira lost and saved</th><td>${no()}</td><td>${no()}</td><td>${part('Stock value only')}</td><td class="col-us">${yes('Loss Dashboard')}</td></tr>
          <tr><th scope="row">Works without new hardware</th><td>${yes()}</td><td>${yes()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${c.name} capabilities are in development unless marked roadmap. The comparison is with ways of working, not named products.</p>
  </div>
</section>

<section class="section" id="ai">
  <div class="container ai-grid">
    <div>
      <span class="eyebrow">How the AI is used</span>
      <h2>It reads photos and explains. It doesn't guess.</h2>
      <p class="lede">AI has two narrow jobs in ${c.name}: reading batch photos for ripeness and visible damage, and explaining in plain words why a batch moved up the list. Rules for each produce type do the arithmetic.</p>
      <div class="do-dont mt-2">
        <div class="card"><h3>${icon('check')} What it does</h3><ul><li>Reads each batch photo for ripeness, soft spots and visible damage.</li><li>Combines that reading with produce type, age and storage temperature to estimate days left.</li><li>Explains why a batch moved up the list.</li></ul></div>
        <div class="card"><h3>${icon('x')} What it never does</h3><ul><li>Makes up a missing temperature or arrival date. The estimate shows as <em>unavailable</em>, with the reason.</li><li>Sets prices or sells stock on its own. A person approves every rescue offer.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/demo/#/batch/DEMO-B110">See an “unavailable” estimate in the demo</a></p>
    </div>
    <div class="reveal">
      <div class="mock" role="img" aria-label="Sample WhatsApp exchange: a manager asks why a batch is in sell today and Wastora explains; another batch has no temperature so no estimate is given.">
        <div class="chat-head"><span class="avatar" style="color:var(--ink)">${icon('chat')}</span><span>Wastora<small>Sample exchange</small></span><span class="mock-label">Sample data</span></div>
        <div class="chat">
          <div class="bubble me">Why is DEMO-B104 in sell today?<span class="meta">09:20</span></div>
          <div class="bubble">DEMO-B104 · Roma tomatoes · 25 crates at Harbourline Produce Depot.\nDay 2 of about 3. No sensor here, so I used the storage type staff chose: shaded store, typically 26°C. Today's photo shows soft spots.\nAbout 1 day left. Suggested rescue discount: 25%. You decide whether to offer it.</div>
          <div class="bubble me">And DEMO-B110?<span class="meta">09:21</span></div>
          <div class="bubble"><b>No estimate for DEMO-B110.</b> There is no temperature reading or storage type for this batch, and I won't guess one.\nReply 1 cold room, 2 shaded store or 3 open market to add it.</div>
        </div>
      </div>
      <p class="mock-caption">Illustrative exchange on fictional sample data, not live AI output.</p>
    </div>
  </div>
</section>

<section class="section section-alt" id="safeguards">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Safeguards</span>
      <h2>Built to be checked, not just trusted.</h2>
      <p class="lede">The principles the product is being designed around.</p>
    </div>
    <div class="grid g-3">
      <div class="card reveal"><div class="icon">${icon('eye')}</div><h3>Every estimate shows its reasons</h3><p>Age, temperature source and photo reading sit next to each number, so a manager can disagree with it.</p></div>
      <div class="card reveal"><div class="icon">${icon('alert')}</div><h3>Missing data stays missing</h3><p>No temperature or arrival date means no estimate, shown as unavailable with the reason.</p></div>
      <div class="card reveal"><div class="icon">${icon('user')}</div><h3>A person approves every offer</h3><p>The AI suggests a discount. It never sets a price or sells stock by itself.</p></div>
      <div class="card reveal"><div class="icon">${icon('history')}</div><h3>Figures trace back to batches</h3><p>Every naira on the Loss Dashboard links to the batch history behind it.</p></div>
      <div class="card reveal"><div class="icon">${icon('users')}</div><h3>Buyers see offers, not your stock</h3><p>Rescue buyers receive only the offers a manager approves, never the full stock list.</p></div>
      <div class="card reveal"><div class="icon">${icon('thermo')}</div><h3>Conservative at the start</h3><p>Early estimates lean cautious and are corrected using each pilot site's real outcomes.</p></div>
    </div>
    <p class="mt-3"><a class="arrow-link" href="/security/">How we handle data and access</a></p>
  </div>
</section>

<section class="section" id="architecture">
  <div class="container split">
    <div>
      <span class="eyebrow">Technology</span>
      <h2>Designed on AWS, serverless from the start.</h2>
      <p class="lede">Our proposed architecture receives WhatsApp messages through Amazon API Gateway and AWS Lambda, stores batch photos in Amazon S3 and batch records in Amazon DynamoDB, reads photos with a vision model on Amazon Bedrock, and takes sensor readings through AWS IoT Core.</p>
      <p class="muted">This is our design for the pilot build. Nothing here is a claim that these services are live today.</p>
      <a class="arrow-link" href="/technology/">See the full architecture</a>
    </div>
    <div class="grid g-2 reveal">
      ${[['chat', 'Amazon API Gateway + AWS Lambda', 'WhatsApp webhook, forecasting and alerts'], ['camera', 'Amazon S3', 'Encrypted batch photos'], ['database', 'Amazon DynamoDB', 'Batches, readings, offers'], ['cpu', 'Amazon Bedrock', 'Photo reading and explanations'], ['wifi', 'AWS IoT Core', 'Cold-room sensor readings'], ['clock', 'Amazon EventBridge', 'Scheduled re-forecasts and reminders']].map(([i, t, d]) => `<div class="card" style="padding:18px"><div class="icon" style="margin-bottom:12px">${icon(i)}</div><h4 style="margin-bottom:4px">${t}</h4><p class="small muted">${d}</p>${badge('proposed')}</div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-alt" id="pricing">
  <div class="container">
    <div class="section-head center">
      <span class="eyebrow">Pricing</span>
      <h2>A monthly fee per site. Rescue buyers join free.</h2>
      <p class="lede">Proposed prices in USD, excluding taxes. Not yet confirmed.</p>
    </div>
    <div class="plans">
      <div class="plan reveal"><h3>Starter</h3><p class="muted mb-0">One site getting started.</p><div class="price"><b>$59</b><span>/ month per site</span></div><span class="badge badge-proposed" style="align-self:flex-start">Proposed</span><ul><li>${icon('check')}1 site</li><li>${icon('check')}Up to 300 batches a month</li><li>${icon('check')}WhatsApp alerts</li><li>${icon('check')}Dashboard</li></ul><a class="btn btn-secondary" href="/contact/?plan=starter">Ask about Starter</a></div>
      <div class="plan featured reveal"><span class="tag">For multi-site</span><h3>Growth</h3><p class="muted mb-0">Several sites and sensors.</p><div class="price"><b>$199</b><span>/ month</span></div><span class="badge badge-proposed" style="align-self:flex-start">Proposed</span><ul><li>${icon('check')}Up to 5 sites</li><li>${icon('check')}Sensor connection</li><li>${icon('check')}Rescue Market access</li><li>${icon('check')}Exports</li></ul><a class="btn btn-primary" href="/contact/?plan=growth">Ask about Growth</a></div>
      <div class="plan reveal"><h3>Enterprise</h3><p class="muted mb-0">Chains and large aggregators.</p><div class="price"><b>Custom</b></div><span class="badge badge-proposed" style="align-self:flex-start">Proposed</span><ul><li>${icon('check')}Many sites</li><li>${icon('check')}Custom reports</li><li>${icon('check')}Links to your own systems</li></ul><a class="btn btn-secondary" href="/contact/?plan=enterprise">Talk to us</a></div>
    </div>
    <p class="center mt-2"><a class="arrow-link" href="/pricing/">Compare plans</a></p>
  </div>
</section>

<section class="section" id="company">
  <div class="container split">
    <div>
      <span class="eyebrow">Company</span>
      <h2>Starting where the loss is: fresh produce in Lagos.</h2>
      <p class="lede">${c.name} was founded in ${c.foundedYear} to give fresh-produce sellers the warning they don't have today. We are building our first version and looking for pilot sites: one cold room, one aggregator and one supermarket fresh section in Lagos.</p>
      <div class="btn-row"><a class="btn btn-secondary" href="/about/">About ${c.name}</a><a class="arrow-link" href="/about/#team">Meet the team</a></div>
    </div>
    <dl class="facts reveal">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${c.firstMarket}</dd></div>
      <div><dt>Stage</dt><dd>Building initial product</dd></div>
      <div><dt>Looking for</dt><dd>Pilot sites &amp; rescue buyers</dd></div>
      <div><dt>Contact</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      ${c.companyLinkedin ? `<div><dt>Company page</dt><dd><a href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></dd></div>` : ''}
    </dl>
  </div>
</section>

${ctaBand()}
`
});
