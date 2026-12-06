import { esc } from '../lib.mjs';
import { LEGAL_UPDATED } from './privacy.mjs';

export default (c) => {
  const who = c.legalName ? `${esc(c.legalName)} (“${esc(c.name)}”, “we”, “us”)` : `${esc(c.name)} (“we”, “us”)`;
  let n = 0;
  const h = (id, t) => `<h2 id="${id}">${++n}. ${t}</h2>`;
  return {
    path: '/terms/',
    title: 'Terms of Service',
    crumb: 'Terms of Service',
    description: `Terms for using the ${c.name} website and its in-browser demo at www.${c.domain}.`,
    body: `
<section class="page-hero" style="padding-bottom:24px">
  <div class="container narrow">
    <span class="eyebrow">Legal</span>
    <h1>Terms of Service</h1>
    <p class="muted">Last updated ${LEGAL_UPDATED}</p>
  </div>
</section>
<section class="section-tight" style="padding-top:0">
  <div class="container narrow prose">
    ${h('about', 'About these terms')}
    <p>These terms govern your use of the website at www.${esc(c.domain)}, including its interactive demo, operated by ${who}. By using the website you agree to them. If you do not agree, please do not use the website.</p>
    <p>The ${esc(c.name)} product is in development and is not offered for sale through this website. Any pilot or paid use will be covered by a separate written agreement, which will take precedence over these terms for that use.</p>

    ${h('use', 'Using the website')}
    <p>You may browse the website and use the demo for your own information and to evaluate ${esc(c.name)}. You agree not to:</p>
    <ul>
      <li>use the website in a way that breaks the law or infringes anyone's rights;</li>
      <li>try to gain unauthorised access to the website or the systems behind it, or disrupt them;</li>
      <li>send spam, malicious code or false information through the contact form;</li>
      <li>copy, scrape or republish substantial parts of the website without our permission.</li>
    </ul>

    ${h('demo', 'The demo')}
    <p>The demo at <a href="/demo/">/demo</a> runs in your browser on fictional sample data. Its sites, batches, buyers, prices and results are invented for demonstration. Its forecasts use simplified rules written for the demo and do not represent the accuracy of the ${esc(c.name)} product. Do not rely on the demo to make decisions about real stock.</p>

    ${h('info', 'Information on the website')}
    <p>We work to keep the website accurate. Product descriptions show the stage of each feature (available, in development or roadmap), and features in development or on the roadmap may change or may not be released. Prices shown are proposed, are not an offer, and may change. Industry figures are published estimates by third parties and are linked to their sources.</p>
    <p>The website is provided “as is”. To the extent the law allows, we make no warranties that it will be uninterrupted, error-free or fit for a particular purpose.</p>

    ${h('ip', 'Intellectual property')}
    <p>The website, including its text, design, logo, illustrations and code, belongs to ${esc(c.legalName || c.name)} or its licensors. “${esc(c.name)}” and the ${esc(c.name)} logo are our brand. Nothing in these terms gives you a right to use them without our written permission.</p>
    <p>Other names mentioned on the website, including Amazon Web Services product names and WhatsApp, belong to their respective owners. Mentioning them does not imply any partnership with or endorsement by those companies.</p>

    ${h('links', 'Links to other websites')}
    <p>The website links to third-party websites, such as news sources for industry figures. We are not responsible for their content or practices.</p>

    ${h('liability', 'Limitation of liability')}
    <p>To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of profit, revenue, stock or data, arising from your use of the website or the demo. Nothing in these terms limits liability that cannot be limited by law.</p>

    ${h('privacy', 'Privacy')}
    <p>Our <a href="/privacy/">Privacy Policy</a> explains how we handle personal data you send us through the website.</p>

    ${h('changes', 'Changes to these terms')}
    <p>We may update these terms. The date at the top shows the latest version. Continuing to use the website after a change means you accept the updated terms.</p>

    ${c.registrationCountry ? `${h('law', 'Governing law')}<p>These terms are governed by the laws of ${esc(c.registrationCountry)}, and its courts have jurisdiction over any dispute arising from them.</p>` : ''}

    ${h('contact', 'Contact')}
    <p>Questions about these terms: <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>.${c.address ? ` Post: ${esc(c.legalName || c.name)}, ${esc(c.address)}.` : ''}</p>
  </div>
</section>
`
  };
};
