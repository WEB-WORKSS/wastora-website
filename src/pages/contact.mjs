import { icon, esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Request early access',
  crumb: 'Contact',
  description: `Request early access to ${c.name}, ask about a pilot at your Lagos cold room, depot or supermarket, or register interest as a rescue buyer.`,
  body: `
<section class="page-hero" style="padding-bottom:24px">
  <div class="container">
    <span class="eyebrow">Contact</span>
    <h1>Request early access.</h1>
    <p class="lede">Tell us about your site and how you track fresh stock today. We are looking for pilot sites in Lagos and buyers who can use rescued produce.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:24px">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Full name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Work email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">Company *</label><input id="f-company" name="company" autocomplete="organization" required data-err="Please enter your company name."><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-role">Your role</label><input id="f-role" name="role" autocomplete="organization-title"></div>
        <div class="field"><label for="f-segment">Type of business</label>
          <select id="f-segment" name="segment">
            <option value="">Choose one</option>
            <option>Cold-room operator</option>
            <option>Produce aggregator</option>
            <option>Supermarket fresh section</option>
            <option>Market trader or association</option>
            <option>Rescue buyer (processor, restaurant, juice maker, feed mill)</option>
            <option>Investor or partner</option>
            <option>Other</option>
          </select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan">
            <option value="pilot">A pilot at my site</option>
            <option value="starter">Starter plan (proposed)</option>
            <option value="growth">Growth plan (proposed)</option>
            <option value="enterprise">Enterprise</option>
            <option value="buyer">Joining as a rescue buyer</option>
            <option value="other">Something else</option>
          </select></div>
        <div class="field"><label for="f-sites">Number of sites</label><input id="f-sites" name="sites" inputmode="numeric" placeholder="e.g. 2"></div>
        <div class="field full"><label for="f-message">How do you track stock today? <span class="hint">Optional: produce types, volumes, sensors, biggest losses</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>

    <aside>
      <div class="card">
        <h2 style="font-size:1.35rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.companyLinkedin ? `<p class="small muted" style="margin-top:10px">Company page: <a class="text-link" href="${esc(c.companyLinkedin)}" rel="noopener" target="_blank">${esc(c.name)} on LinkedIn</a></p>` : ''}
        ${c.address ? `<p class="muted">${icon('pin', '')}${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.05rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email to arrange a short call.</li>
          <li style="margin-bottom:8px">We ask how batches arrive, how they are stored and where losses happen.</li>
          <li>If it's a fit, we agree pilot terms directly with you.</li>
        </ol>
      </div>
      <div class="card mt-2">
        <h3 style="font-size:1.05rem">Not ready to talk?</h3>
        <p class="muted">Run the whole flow on sample data first.</p>
        <a class="arrow-link" href="/demo/">Explore the live demo</a>
      </div>
    </aside>
  </div>
</section>
`
});
