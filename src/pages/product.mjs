import { icon, badge, ctaBand, chatLogMock, reasonMock, alertMock, offerMock, chartMock, sensorMock, photoReadMock, stockMock } from '../lib.mjs';

const feature = ({ id, status, step, title, does, benefit, users, visual }) => `
<article class="feature" id="${id}">
  <div class="feature-copy">
    <div class="feature-meta">${badge(status)}<span class="feature-step">${step}</span></div>
    <h3>${title}</h3>
    ${does}
    <p class="small muted"><b>Used by:</b> ${users}</p>
    <div class="benefit"><b>What it changes:</b> ${benefit}</div>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: Batch Log, Spoilage Forecast, Rescue Market and Loss Dashboard',
  crumb: 'Product',
  description: `Every part of ${c.name}: WhatsApp batch logging, per-batch spoilage forecasts with reasons, sell-today alerts, sensor readings, Rescue Market and the Loss Dashboard, each labelled with its stage.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Platform overview</span>
    <h1>One product, from arrival to sale or rescue.</h1>
    <p class="lede">${c.name} turns a photo and a few details about each batch into a ranked sell-first list, and a buyer for whatever is running out of time. Here is every part, what it does and where it stands.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/contact/">Request early access ${icon('arrow')}</a><a class="btn btn-secondary" href="/demo/">Explore the live demo</a></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Wastora modules and their stage</caption>
        <thead><tr><th scope="col">Module</th><th scope="col">What it does</th><th scope="col">Who uses it</th><th scope="col">Stage</th></tr></thead>
        <tbody>
          <tr><th scope="row"><a href="#batch-log">Batch Log</a></th><td>Logs each batch over WhatsApp: produce type, quantity, source, arrival date and a photo. Reads sensor temperatures where a cold room has them.</td><td>Traders, aggregators, cold-room staff</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#forecast">Spoilage Forecast</a></th><td>Estimates days left per batch and ranks stock as sell today, sell this week or safe. Sends a WhatsApp alert when a batch moves into sell today.</td><td>Cold-room and store managers</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="#rescue">Rescue Market</a></th><td>Lists sell-today batches to registered buyers with a suggested discount, and tracks offers and accepted sales.</td><td>Processors, restaurants, juice makers, feed mills</td><td>${badge('roadmap')}</td></tr>
          <tr><th scope="row"><a href="#dashboard">Loss Dashboard</a></th><td>Weekly naira lost and saved by product and location, with the batch history behind each figure.</td><td>Owners, operations leads</td><td>${badge('dev')}</td></tr>
          <tr><th scope="row"><a href="/demo/">Interactive demo</a></th><td>Runs the whole flow in your browser on fictional sample data.</td><td>Anyone evaluating ${c.name}</td><td>${badge('now')}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${feature({
      id: 'batch-log', status: 'dev', step: 'Step 1 · Log on arrival', title: 'WhatsApp Batch Log',
      does: `<p>Staff message the ${c.name} number, choose the produce from a menu, enter the quantity in crates or kg and send one photo. ${c.name} records the source, arrival date and site, and gives the batch an ID.</p><p>There is no app to install and nothing new to learn. If a log is missed, a daily reminder goes to the site.</p>`,
      users: 'Traders, aggregators, cold-room and store staff',
      benefit: 'Every batch has an age, a quantity and a photo on record, written by the people already handling the stock.',
      visual: chatLogMock()
    })}
    ${feature({
      id: 'sensors', status: 'dev', step: 'Step 2 · Storage data', title: 'Sensor readings, or storage type',
      does: `<p>Where a cold room has a temperature sensor, readings arrive automatically and are attached to every batch in that room. Where there is no sensor, staff pick the storage type: cold room, shaded store or open market.</p><p>Estimates made from storage type alone are marked as lower confidence. A sensor helps, but it isn't required.</p>`,
      users: 'Cold-room operators, supermarkets with chillers',
      benefit: 'Temperature, the biggest driver of shelf life, is part of every estimate, without forcing anyone to buy hardware first.',
      visual: sensorMock()
    })}
    ${feature({
      id: 'photo', status: 'dev', step: 'Step 3 · Forecast', title: 'Photo reading',
      does: `<p>The AI reads each batch photo for ripeness, soft spots and visible damage. That reading adjusts the estimate from produce type, age and temperature.</p><p>It never replaces a missing temperature or arrival date. If either is missing, the estimate shows as unavailable, with the reason.</p>`,
      users: 'Runs automatically on every logged batch',
      benefit: 'Two crates that arrived on the same day are treated differently when one is visibly further gone.',
      visual: photoReadMock()
    })}
    ${feature({
      id: 'forecast', status: 'dev', step: 'Step 3 · Forecast', title: 'Spoilage Forecast and sell-first list',
      does: `<p>${c.name} estimates how many days each batch has left and ranks all stock into <em>sell today</em>, <em>sell this week</em> and <em>safe</em>. The estimate uses rules for each produce type plus the photo reading.</p><p>Every estimate shows its reasons, for example “day 4 of about 6, stored at 14°C, soft spots in photo”, so a manager can check it, and each pilot site's real outcomes are used to correct the rules over time (roadmap).</p>`,
      users: 'Cold-room managers, store managers',
      benefit: 'Stock goes out by how long it has left, not by when it arrived.',
      visual: reasonMock('DEMO-B101')
    })}
    ${feature({
      id: 'alerts', status: 'dev', step: 'Step 4 · Alert', title: 'Sell-today alerts on WhatsApp',
      does: `<p>When a batch moves into sell today, the manager gets a WhatsApp message with the batch ID, quantity, the reasons and a suggested rescue discount. Replying approves the offer; ignoring it changes nothing.</p>`,
      users: 'Site managers, owners',
      benefit: 'The warning arrives while there is still time to sell, on the phone the manager already carries.',
      visual: alertMock()
    })}
    ${feature({
      id: 'stock', status: 'dev', step: 'Dashboard', title: 'Ranked stock dashboard',
      does: `<p>A simple web dashboard shows every batch across sites, filtered by produce, site and status, with days left and reasons. It is the same list the WhatsApp alerts come from.</p>`,
      users: 'Managers, operations leads',
      benefit: 'One view of every crate at risk across all your sites.',
      visual: stockMock({ rows: 5 })
    })}
    ${feature({
      id: 'rescue', status: 'roadmap', step: 'Step 5 · Rescue or sell', title: 'Rescue Market',
      does: `<p>After a manager approves an offer, ${c.name} sends it on WhatsApp to registered buyers who can use that produce: food processors, restaurants, juice makers and feed mills. The first to accept is recorded and the sale is counted.</p><p>Buyers join free and see only the offers sent to them, never a site's full stock.</p>`,
      users: 'Processors, restaurants, juice makers, feed mills',
      benefit: 'Stock that would have been dumped becomes a sale, and the naira saved is counted.',
      visual: offerMock()
    })}
    ${feature({
      id: 'dashboard', status: 'dev', step: 'Every week · Measure', title: 'Loss Dashboard',
      does: `<p>Weekly naira lost and saved, by product and by location. Every figure opens to the batches behind it, so the totals can be checked line by line.</p>`,
      users: 'Owners, operations leads',
      benefit: 'Spoilage becomes a number you can track and reduce, not a feeling.',
      visual: chartMock()
    })}
  </div>
</section>

${ctaBand('See it working on sample data', 'The demo lets you change a batch\'s temperature or age, watch the ranking recalculate, and approve a rescue offer to sample buyers.')}
`
});
