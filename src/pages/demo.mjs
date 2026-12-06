import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on fictional sample data: filter a ranked stock list, change a batch's temperature or age and watch the forecast recalculate, and approve a rescue offer.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="eyebrow">Live demo</span>
    <h1>Run the whole flow on sample data.</h1>
    <p class="lede">Filter the stock list, open a batch, change its temperature or age and watch the estimate and ranking recalculate. Approve a rescue offer for a sell-today batch and see the naira-saved total update.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-disclaimer" role="note">
      ${icon('info')}
      <p><b>Demo · Sample data.</b> Every site, batch, buyer and naira value is fictional. The forecast uses simplified rules written for this demo, and explanations are generated from the calculated values in your browser, not by a live AI model. ${c.name} itself is in development. Your changes are saved only in this browser until you reset.</p>
    </div>

    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run the interactive demo, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta-band">
      <div><h2>Want this for your stock?</h2><p>We are looking for pilot sites in Lagos: cold rooms, aggregators and supermarket fresh sections.</p></div>
      <div class="btn-row"><a class="btn btn-lime" href="/contact/?plan=pilot">Request early access ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/how-it-works/">How it works</a></div>
    </div>
  </div>
</section>
`
});
