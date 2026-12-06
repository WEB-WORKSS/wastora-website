import { icon, badge, ctaBand } from '../lib.mjs';

function archSvg() {
  const W = 158, H = 64, X = [140, 320, 500, 680];
  const lanes = [
    { y: 40, label: 'Log', sub: 'batch intake', boxes: [['WhatsApp', 'staff messages (Meta)', 1], ['Amazon API Gateway', 'webhook endpoint'], ['AWS Lambda', 'intake, log batch'], ['Amazon S3', 'photos, encrypted']] },
    { y: 170, label: 'Forecast', sub: 'days left', boxes: [['AWS IoT Core', 'sensor readings'], ['Amazon SQS', 'forecast jobs'], ['Amazon Bedrock', 'reads batch photo'], ['AWS Lambda', 'forecast rules']] },
    { y: 300, label: 'Act', sub: 'alerts & offers', boxes: [['Amazon EventBridge', 'hourly re-run'], ['AWS Lambda', 'alerts & offers'], ['Amazon SQS', 'outbound queue'], ['WhatsApp', 'managers, buyers (Meta)', 1]] },
    { y: 430, label: 'View', sub: 'dashboard', boxes: [['Browser', 'manager dashboard', 1], ['Amazon CloudFront', 'dashboard delivery'], ['Amazon Cognito', 'sign-in, roles'], ['API Gateway', '+ Lambda: dashboard API']] }
  ];
  let s = `<svg viewBox="0 0 1000 640" role="img" aria-labelledby="arch-t arch-d">
  <title id="arch-t">Wastora proposed AWS architecture</title>
  <desc id="arch-d">Four lanes. Log: WhatsApp Business Platform to Amazon API Gateway to AWS Lambda intake to Amazon S3. Forecast: AWS IoT Core to Amazon SQS to Amazon Bedrock to AWS Lambda forecast. Act: Amazon EventBridge Scheduler to AWS Lambda alerts to Amazon SQS to WhatsApp. View: browser to Amazon CloudFront to Amazon Cognito to API Gateway and Lambda. All lanes read and write Amazon DynamoDB. AWS IAM, KMS, CloudTrail and CloudWatch apply across all lanes.</desc>
  <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#10231c"/></marker></defs>`;
  for (const lane of lanes) {
    s += `<rect x="10" y="${lane.y - 14}" width="980" height="${H + 28}" rx="16" fill="#f7f4ec"/>`;
    s += `<text x="24" y="${lane.y + 28}" font-size="17" font-weight="700" fill="#10231c">${lane.label}</text><text x="26" y="${lane.y + 48}" font-size="12.5" fill="#5d6b64">${lane.sub}</text>`;
    lane.boxes.forEach(([t, d, ext], i) => {
      const x = X[i];
      s += `<rect x="${x}" y="${lane.y}" width="${W}" height="${H}" rx="10" fill="#fff" stroke="${ext ? '#a9a294' : '#10231c'}" stroke-width="1.5"${ext ? ' stroke-dasharray="5 4"' : ''}/>`;
      s += `<text x="${x + 12}" y="${lane.y + 27}" font-size="13" font-weight="700" fill="#10231c">${t}</text><text x="${x + 12}" y="${lane.y + 46}" font-size="11.5" fill="#5d6b64">${d}</text>`;
      if (i < 3) s += `<line x1="${x + W + 2}" y1="${lane.y + H / 2}" x2="${X[i + 1] - 4}" y2="${lane.y + H / 2}" stroke="#10231c" stroke-width="1.6" marker-end="url(#ah)"/>`;
    });
    s += `<line x1="${X[3] + W + 4}" y1="${lane.y + H / 2}" x2="864" y2="${lane.y + H / 2}" stroke="#10231c" stroke-width="1.6" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  }
  s += `<rect x="868" y="40" width="114" height="454" rx="12" fill="#10231c"/>
  <text x="880" y="250" font-size="15" font-weight="700" fill="#fff">Amazon</text><text x="880" y="270" font-size="15" font-weight="700" fill="#fff">DynamoDB</text>
  <text x="880" y="296" font-size="11.5" fill="#cdea6c">sites, batches,</text><text x="880" y="312" font-size="11.5" fill="#cdea6c">readings, offers,</text><text x="880" y="328" font-size="11.5" fill="#cdea6c">audit events</text>
  <rect x="10" y="540" width="980" height="56" rx="14" fill="#fff" stroke="#cfc6b2"/>
  <text x="28" y="573" font-size="13.5" fill="#10231c"><tspan font-weight="700">Across every lane:</tspan> AWS IAM least-privilege roles · AWS KMS encryption keys · AWS CloudTrail audit logs · Amazon CloudWatch monitoring and alarms</text>
  <text x="10" y="626" font-size="12.5" fill="#5d6b64">Dashed boxes are outside AWS. Proposed design for the pilot build; not yet deployed.</text>
  </svg>`;
  return s;
}

const SERVICES = [
  ['Amazon API Gateway', 'Receives incoming WhatsApp messages (webhook) and serves the dashboard API.'],
  ['AWS Lambda', 'Runs batch intake, the forecast engine, alerts and rescue offers, and the dashboard API.'],
  ['Amazon S3', 'Stores batch photos, encrypted, with lifecycle rules to delete them after a set period. Also hosts the dashboard files.'],
  ['Amazon DynamoDB', 'Stores sites, batches, sensor readings, forecasts, offers and audit events.'],
  ['Amazon Bedrock', 'Gives access to a vision-capable foundation model that reads batch photos and writes plain-language explanations from calculated values.'],
  ['AWS IoT Core', 'Receives temperature readings from cold-room and chiller sensors.'],
  ['Amazon SQS', 'Queues forecast jobs and outgoing WhatsApp messages so spikes don\'t drop work.'],
  ['Amazon EventBridge Scheduler', 'Re-runs forecasts hourly and sends daily logging reminders.'],
  ['Amazon Cognito', 'Dashboard sign-in and roles (owner, manager, staff) for pilot sites.'],
  ['Amazon CloudFront', 'Delivers the dashboard over HTTPS.'],
  ['AWS KMS', 'Manages the keys used to encrypt photos and records.'],
  ['AWS CloudTrail and Amazon CloudWatch', 'Audit logs of account activity, and application logs, metrics and alarms.']
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed AWS architecture',
  crumb: 'Technology',
  description: `${c.name}'s proposed serverless architecture on AWS: Amazon API Gateway, AWS Lambda, Amazon S3, Amazon DynamoDB, Amazon Bedrock and AWS IoT Core, and how the spoilage forecast is calculated.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Technology</span>
    <h1>A serverless design on AWS, sized for pilots.</h1>
    <p class="lede">${c.name}'s architecture uses Amazon API Gateway and AWS Lambda to receive WhatsApp messages, Amazon S3 for batch photos, Amazon DynamoDB for batch records, Amazon Bedrock to read photos, and AWS IoT Core for sensor readings.</p>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted">None yet. ${c.name} is in development and no part of this architecture is running for customers.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted">Every service on this page. This is the design we plan to build for the Lagos pilots, and it may change as we build.</p></div>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Architecture</span><h2>Four lanes, one shared record.</h2><p class="lede">Batches come in over WhatsApp, are forecast on a schedule and whenever readings change, trigger alerts and offers, and are viewed in a web dashboard. Every lane reads and writes the same batch record.</p></div>
    <figure class="arch reveal" style="margin:0">${archSvg()}</figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Services</span><h2>What each service would do.</h2></div>
    <div class="table-wrap">
      <table class="svc-table">
        <caption class="sr-only">Proposed AWS services and their roles</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Role in ${c.name}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, r]) => `<tr><td>${s}</td><td>${r}</td><td>${badge('proposed')}</td></tr>`).join('')}
          <tr><td>WhatsApp Business Platform</td><td>Not an AWS service. Meta's platform for sending and receiving the WhatsApp messages; ${c.name} connects to it through API Gateway.</td><td>${badge('proposed')}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-alt" id="forecast-engine">
  <div class="container split" style="align-items:start">
    <div>
      <span class="eyebrow">Forecast engine</span>
      <h2>Rules do the maths. The model reads the photo.</h2>
      <p class="lede">The days-left estimate is calculated, not generated. That keeps it explainable and stops the model from inventing inputs.</p>
      <ol class="mt-2" style="padding-left:1.2em;color:var(--ink-2)">
        <li style="margin-bottom:10px"><b>Check inputs.</b> Produce type, arrival date and either a sensor temperature or a storage type. If the date or temperature input is missing, stop: the estimate is <em>unavailable</em>, with the reason.</li>
        <li style="margin-bottom:10px"><b>Base shelf life.</b> Each produce type has a rule for expected life at a given temperature, including chilling damage for produce like tomatoes kept too cold.</li>
        <li style="margin-bottom:10px"><b>Photo reading.</b> A vision model on Amazon Bedrock rates ripeness and visible damage from the batch photo. That rating adjusts the base estimate.</li>
        <li style="margin-bottom:10px"><b>Rank and explain.</b> Days left sets the status: sell today, sell this week or safe. The model then writes a short explanation using only the calculated values.</li>
        <li><b>Correct over time.</b> During pilots, actual outcomes per site are compared with forecasts to tune the rules.</li>
      </ol>
    </div>
    <div class="card reveal">
      <h3>Choices behind the design</h3>
      <ul class="list-check mt-1">
        <li>${icon('check')}<span><b>Serverless and pay-per-use.</b> Pilot volumes are small and spiky (deliveries arrive in the morning), so nothing runs idle.</span></li>
        <li>${icon('check')}<span><b>WhatsApp first.</b> Staff already use it; there is no app to install or update.</span></li>
        <li>${icon('check')}<span><b>Model access inside AWS.</b> Amazon Bedrock keeps photo reading within our AWS account. AWS states that Bedrock does not use customer prompts or outputs to train models.</span></li>
        <li>${icon('check')}<span><b>Region chosen for Lagos.</b> The AWS Region will be chosen for latency to Lagos and for availability of the services above.</span></li>
        <li>${icon('check')}<span><b>Queues between steps.</b> SQS keeps photos and alerts from being lost if a step slows down.</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><span class="eyebrow">Data model</span><h2>What gets stored.</h2></div>
    <div class="grid g-3">
      ${[['Site', 'Name, type (cold room, depot, supermarket), sensors, people who get alerts.'], ['Batch', 'Produce, quantity, unit, source, arrival date, photo reference, storage type or sensor.'], ['Reading', 'Sensor ID, temperature, time.'], ['Forecast', 'Days left, status, reasons, confidence, inputs used, time calculated.'], ['Offer', 'Batch, approved discount, approver, buyers sent to, acceptance (roadmap).'], ['Audit event', 'Who did what and when: logs, edits, approvals, deletions.']].map(([t, d]) => `<div class="card"><h3 style="font-size:1.1rem">${t}</h3><p class="muted mb-0">${d}</p></div>`).join('')}
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">How this data is protected</a></p>
  </div>
</section>

${ctaBand('Talk to us about a pilot', 'If you run a cold room, depot or fresh section in Lagos, we would like to hear how you track stock today.')}
`
});
