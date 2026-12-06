import { icon, ctaBand, chatLogMock, sensorMock, reasonMock, alertMock, offerMock } from '../lib.mjs';

const step = (n, title, intro, bullets, visual) => `
<div class="flow-step reveal">
  <div class="flow-num">${n}</div>
  <div><h3>${title}</h3><p>${intro}</p><ul>${bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>
  <div class="flow-visual">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from arrival to sale or rescue in five steps',
  crumb: 'How it works',
  description: `How ${c.name} works: log a produce batch over WhatsApp, add sensor or storage data, get a days-left forecast with reasons, receive a sell-today alert, and approve a rescue offer.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">How it works</span>
    <h1>Five steps, all inside WhatsApp and one dashboard.</h1>
    <p class="lede">Each batch moves from arrival to sale or rescue the same way. Staff only ever send a short message and a photo. Managers only ever approve or ignore an alert.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Walk through it in the demo ${icon('arrow')}</a></div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <figure class="arch reveal" style="margin:0">
      <svg viewBox="0 0 1000 170" role="img" aria-labelledby="flow-t">
        <title id="flow-t">Workflow: log on arrival, add storage data, forecast, alert, then rescue or sell</title>
        ${['Log on arrival|WhatsApp + photo', 'Storage data|Sensor or storage type', 'Forecast|Days left + reasons', 'Alert|WhatsApp to manager', 'Rescue or sell|Manager approves'].map((t, i) => {
          const [a, b] = t.split('|'); const x = 10 + i * 198; const fill = i === 4 ? '#10231c' : '#ffffff'; const txt = i === 4 ? '#ffffff' : '#10231c';
          return `<g><rect x="${x}" y="40" width="172" height="90" rx="14" fill="${fill}" stroke="#cfc6b2" stroke-width="1.5"/><text x="${x + 20}" y="30" font-size="13" fill="#5d6b64" font-family="JetBrains Mono, monospace">0${i + 1}</text><text x="${x + 20}" y="80" font-size="17" font-weight="700" fill="${txt}">${a}</text><text x="${x + 20}" y="106" font-size="13.5" fill="${i === 4 ? '#cdea6c' : '#5d6b64'}">${b}</text>${i < 4 ? `<path d="M${x + 176} 85h18" stroke="#10231c" stroke-width="2"/><path d="M${x + 188} 79l7 6-7 6" fill="none" stroke="#10231c" stroke-width="2"/>` : ''}</g>`;
        }).join('')}
        <text x="10" y="160" font-size="13" fill="#5d6b64">Steps 1–4 are in development. Step 5's buyer matching (Rescue Market) is on the roadmap.</text>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Log on arrival', `When a batch arrives, a staff member messages the ${c.name} WhatsApp number.`, [
      'Choose the produce from a short numbered menu.',
      'Enter the quantity in crates or kg.',
      'Send one photo of the batch.',
      `${c.name} records the site, arrival date and source, and replies with a batch ID such as DEMO-B101.`
    ], chatLogMock())}
    ${step(2, 'Add storage data', 'Temperature is the biggest factor in how long produce lasts, so every batch needs it, one way or another.', [
      'If the cold room has a temperature sensor, readings arrive automatically and attach to every batch in that room.',
      'If not, staff pick the storage type: cold room, shaded store or open market.',
      'Storage-type estimates are marked lower confidence. If neither is given, there is no estimate.'
    ], sensorMock())}
    ${step(3, 'Forecast', `${c.name} estimates days left and places the batch in the dashboard's ranked list, with the reasons.`, [
      'Rules for each produce type set the expected shelf life at a given temperature.',
      'The AI reads the photo for ripeness and visible damage, which adjusts the estimate.',
      'Reasons are shown in plain words, for example “day 4 of about 6, stored at 14°C, soft spots in photo”.',
      'Estimates are re-run as sensor readings change and as each day passes.'
    ], reasonMock('DEMO-B101'))}
    ${step(4, 'Alert', 'When a batch moves into sell today, the site manager gets a WhatsApp message.', [
      'The alert shows the batch ID, quantity, reasons and a suggested rescue discount.',
      'The manager can approve the rescue offer, sell the stock through their usual customers, or do nothing.',
      'Alerts go only to the people a site chooses.'
    ], alertMock())}
    ${step(5, 'Rescue or sell', 'An approved offer goes to buyers who can still use the produce.', [
      'Matching registered buyers (processors, restaurants, juice makers, feed mills) receive the offer on WhatsApp.',
      'The first to accept is recorded, and the dashboard counts the naira saved.',
      'Nothing is offered without a person approving it.'
    ], offerMock())}
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div>
      <span class="eyebrow">Getting better over time</span>
      <h2>Learning from each pilot site.</h2>
      <p class="lede">The first estimates will be deliberately conservative. During pilots, each site's real outcomes (when a batch was actually sold, rescued or thrown away) will be compared with the forecast and used to correct the rules for that produce and site.</p>
      <p class="muted">Forecast rules are being written first for six produce types common in Lagos markets.</p>
    </div>
    <div class="card reveal">
      <h3>What a site needs to start</h3>
      <ul class="list-check mt-1">
        <li>${icon('check')}<span>Staff with WhatsApp on a phone with a camera</span></li>
        <li>${icon('check')}<span>A manager who receives alerts</span></li>
        <li>${icon('check')}<span>Optional: temperature sensors in cold rooms or chillers</span></li>
        <li>${icon('check')}<span>Optional: a list of buyers you already sell to, so they can be invited</span></li>
      </ul>
    </div>
  </div>
</section>

${ctaBand()}
`
});
