// Wastora interactive demo. SAMPLE DATA ONLY: runs entirely in the browser.
import {
  PRODUCE, SITES, STORAGE, CONDITION, BATCHES, BUYERS, STATUS,
  estimate, suggestedDiscount, valueAtRisk, buyersFor, formatNaira, formatDays, rankBatches
} from './model.js';

const KEY = 'wastora-demo-v1';
const app = document.getElementById('demo-app');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SENSOR_DEFAULT = { NCR: 14, PFA: 12 };
const SENSOR_NAME = { NCR: 'CR-2', PFA: 'CH-1' };

/* ---------------- State ---------------- */
const fresh = () => ({ edits: {}, added: [], rescues: {}, events: [], nextId: 121 });
let state = load();
const ui = { produce: '', site: '', status: '', q: '' };

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && typeof s === 'object' && s.edits) return { ...fresh(), ...s };
  } catch (e) { /* storage unavailable */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
function logEvent(text) { state.events.unshift({ at: new Date().toISOString(), text }); state.events = state.events.slice(0, 40); }

function allBatches() {
  return BATCHES.map((b) => ({ ...b, ...(state.edits[b.id] || {}) })).concat(state.added);
}
function getBatch(id) { return allBatches().find((b) => b.id === id); }
function editBatch(id, patch) {
  if (state.added.some((b) => b.id === id)) {
    state.added = state.added.map((b) => (b.id === id ? { ...b, ...patch } : b));
  } else {
    state.edits[id] = { ...(state.edits[id] || {}), ...patch };
  }
  save();
}
function savedTotal() { return Object.values(state.rescues).reduce((a, r) => a + r.amount, 0); }

/* ---------------- Helpers ---------------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const chip = (s, label) => `<span class="status status-${s}">${label || { today: 'Sell today', week: 'This week', safe: 'Safe', na: 'Unavailable', rescued: 'Rescued' }[s]}</span>`;
const pct = (e) => (e.daysLeft === null ? 0 : Math.max(4, Math.min(100, Math.round((e.daysLeft / e.totalDays) * 100))));
const time = (iso) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}
function rankedActive() { return rankBatches(allBatches().filter((b) => !state.rescues[b.id])); }

/* ---------------- Shell ---------------- */
function shell(route, inner) {
  const tab = (href, label, key) => `<a href="${href}"${route === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<div class="app-top">
      <span class="app-badge">Demo · Sample data</span>
      <nav class="app-tabs" aria-label="Demo sections">${tab('#/', 'Stock list', 'stock')}${tab('#/log', 'Log a batch', 'log')}${tab('#/dashboard', 'Loss dashboard', 'dashboard')}</nav>
      <div class="app-saved"><span>Naira saved <b id="saved-total">${formatNaira(savedTotal())}</b></span><button class="app-reset" type="button" data-reset>Reset demo data</button></div>
    </div>
    <div class="app-body">${inner}</div>`;
}

/* ---------------- Stock list ---------------- */
function stockView() {
  const all = allBatches();
  const enriched = all.map((b) => ({ b, e: estimate(b), r: state.rescues[b.id] }));
  const counts = { today: 0, week: 0, safe: 0, na: 0 };
  enriched.forEach(({ e, r }) => { if (!r) counts[e.status]++; });
  const order = rankedActive().map(({ b }) => b.id);
  const rows = enriched
    .filter(({ b, e, r }) =>
      (!ui.produce || b.produce === ui.produce) &&
      (!ui.site || b.site === ui.site) &&
      (!ui.status || (ui.status === 'rescued' ? r : !r && e.status === ui.status)) &&
      (!ui.q || (b.id + ' ' + PRODUCE[b.produce].name).toLowerCase().includes(ui.q.toLowerCase())))
    .sort((x, y) => {
      if (!!x.r !== !!y.r) return x.r ? 1 : -1;
      return order.indexOf(x.b.id) - order.indexOf(y.b.id);
    });

  const opt = (obj, sel, labelKey = 'name') => Object.entries(obj).map(([k, v]) => `<option value="${k}"${sel === k ? ' selected' : ''}>${esc(v[labelKey])}</option>`).join('');
  const tile = (k, label) => `<button type="button" class="status-tile t-${k}" data-status="${k}" aria-pressed="${ui.status === k}"><b>${counts[k]}</b><span>${label}</span></button>`;

  const body = rows.length ? rows.map(({ b, e, r }) => {
    const p = PRODUCE[b.produce];
    const pos = order.indexOf(b.id);
    return `<tr class="${r ? 'rescued' : ''}">
      <td class="c-rank"><span class="rank">${r ? '–' : '#' + (pos + 1)}</span></td>
      <td class="c-what"><span class="id">${b.id}</span><br><b>${esc(p.name)}</b> · ${b.qty} ${p.unit}<br><span class="small muted">${esc(SITES[b.site].name)}</span></td>
      <td class="c-days">${r ? '<span class="small muted">Sold to ' + esc(r.buyerName) + '</span>' : `<span class="small">${formatDays(e.daysLeft)}</span><div class="life" aria-hidden="true"><i class="f-${e.status}" style="width:${pct(e)}%"></i></div>`}</td>
      <td class="c-status">${r ? chip('rescued') : chip(e.status)}</td>
      <td class="c-open"><a class="open text-link" href="#/batch/${b.id}">Open<span class="sr-only"> ${b.id}</span></a></td>
    </tr>`;
  }).join('') : `<tr><td colspan="5"><div class="empty">No batches match these filters.</div></td></tr>`;

  return `<div class="app-h"><h2 tabindex="-1" data-focus>Stock list · all sites</h2><span class="small muted">Ranked by status, then fewest days left</span></div>
    <div class="status-tiles" role="group" aria-label="Filter by status">${tile('today', 'Sell today')}${tile('week', 'Sell this week')}${tile('safe', 'Safe')}${tile('na', 'Estimate unavailable')}</div>
    <div class="filters">
      <label>Produce<select data-filter="produce"><option value="">All produce</option>${opt(PRODUCE, ui.produce)}</select></label>
      <label>Site<select data-filter="site"><option value="">All sites</option>${opt(SITES, ui.site)}</select></label>
      <label>Status<select data-filter="status"><option value="">All statuses</option>${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${ui.status === k ? ' selected' : ''}>${v.label}</option>`).join('')}<option value="rescued"${ui.status === 'rescued' ? ' selected' : ''}>Rescued</option></select></label>
      <label>Search<input type="search" data-filter="q" value="${esc(ui.q)}" placeholder="ID or produce"></label>
    </div>
    <div class="table-wrap"><table class="stock-table">
      <caption class="sr-only">Sample batches ranked by estimated days left</caption>
      <thead><tr><th scope="col">Rank</th><th scope="col">Batch</th><th scope="col">Days left</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${body}</tbody></table></div>
    <p class="small muted mt-1">${all.length} sample batches across ${Object.keys(SITES).length} fictional sites. Open a batch to change its inputs.</p>`;
}

/* ---------------- Batch view ---------------- */
function explain(b, e) {
  const p = PRODUCE[b.produce], s = SITES[b.site];
  if (e.status === 'na') {
    return `No estimate for ${b.id}: ${e.missing.join(' and ')}.\nWastora won't guess a missing value. Add the ${e.missing.some((m) => m.startsWith('arrival')) ? 'arrival date' : 'temperature or storage type'} and the estimate appears.`;
  }
  let t = `${b.id} · ${p.name} · ${b.qty} ${p.unit} at ${s.name}.\n${e.reasons[0]}. `;
  t += e.tempSource === 'sensor' ? `The room sensor reads ${b.temp}°C. ` : `There is no sensor reading, so I used the storage type staff chose: ${STORAGE[b.storage].label.toLowerCase()}, typically ${e.temp}°C. `;
  t += `Photo: ${CONDITION[b.cond].label.toLowerCase()}.`;
  if (e.reasons[3]) t += ` ${e.reasons[3]}, which shortens shelf life.`;
  t += `\nAbout ${formatDays(e.daysLeft).replace('~', '')} left${e.daysLeft <= 0 ? ' (past the estimate: inspect now)' : ''}, so it is in "${STATUS[e.status].label}".`;
  if (e.status === 'today') t += ` Suggested rescue discount: ${suggestedDiscount(e.daysLeft)}%. A manager decides whether to offer it.`;
  return t;
}

function batchView(id) {
  const b = getBatch(id);
  if (!b) return `<div class="empty"><h2 tabindex="-1" data-focus>Batch not found</h2><p>There is no sample batch called ${esc(id)}. It may have been removed when the demo was reset.</p><p><a class="text-link" href="#/">Back to the stock list</a></p></div>`;
  const p = PRODUCE[b.produce], s = SITES[b.site];
  const mode = b.temp !== null && b.temp !== undefined ? 'sensor' : b.storage ? 'storage' : 'none';
  const ageNull = b.age === null || b.age === undefined;
  return `<p class="mt-0"><a class="text-link" href="#/">← Stock list</a></p>
  <div class="app-h"><h2 tabindex="-1" data-focus><span class="mono muted" style="font-size:.7em">${b.id}</span><br>${esc(p.name)} · ${b.qty} ${p.unit}</h2><span class="small muted">${esc(s.name)} · ${esc(s.kind)}</span></div>
  <div class="batch-grid">
    <div>
      <div class="panel" id="est-panel"></div>
      <div class="panel"><h3>Why it's here <span class="badge badge-sample">Sample explanation</span></h3><div class="explain" id="explain"></div><p class="explain-note">Generated in your browser from the calculated values above. Not live AI output.</p></div>
    </div>
    <div>
      <div class="panel">
        <h3>Change the inputs</h3>
        <div class="ctrl" id="age-ctrl">
          <label for="age">Days since arrival <output id="age-out">${ageNull ? 'not recorded' : b.age}</output></label>
          <input type="range" id="age" min="0" max="14" step="1" value="${ageNull ? 2 : b.age}"${ageNull ? ' disabled' : ''}>
          <label class="check-inline"><input type="checkbox" id="age-null"${ageNull ? ' checked' : ''}> Arrival date not recorded</label>
        </div>
        <div class="ctrl"><fieldset><legend>Temperature source</legend>
          <div class="seg">
            <label><input type="radio" name="tmode" value="sensor"${mode === 'sensor' ? ' checked' : ''}> Sensor reading</label>
            <label><input type="radio" name="tmode" value="storage"${mode === 'storage' ? ' checked' : ''}> Storage type only</label>
            <label><input type="radio" name="tmode" value="none"${mode === 'none' ? ' checked' : ''}> Not recorded</label>
          </div></fieldset>
        </div>
        <div class="ctrl" id="temp-ctrl"${mode === 'sensor' ? '' : ' hidden'}>
          <label for="temp">Storage temperature <output id="temp-out">${mode === 'sensor' ? b.temp : 14}°C</output></label>
          <input type="range" id="temp" min="2" max="35" step="1" value="${mode === 'sensor' ? b.temp : 14}">
        </div>
        <div class="ctrl" id="storage-ctrl"${mode === 'storage' ? '' : ' hidden'}>
          <label for="storage">Storage type</label>
          <select id="storage">${Object.entries(STORAGE).map(([k, v]) => `<option value="${k}"${b.storage === k ? ' selected' : ''}>${v.label} (typical ${v.typical}°C)</option>`).join('')}</select>
        </div>
        <div class="ctrl"><label for="cond">Photo reading</label>
          <select id="cond">${Object.entries(CONDITION).map(([k, v]) => `<option value="${k}"${b.cond === k ? ' selected' : ''}>${v.label}</option>`).join('')}</select>
        </div>
        <button type="button" class="app-reset" data-reset-batch>Restore this batch's sample values</button>
      </div>
      <div class="panel" id="rescue-panel"></div>
    </div>
  </div>`;
}

function renderBatchResults(id) {
  const b = getBatch(id); if (!b) return;
  const e = estimate(b), p = PRODUCE[b.produce];
  const r = state.rescues[id];
  const order = rankedActive().map((x) => x.b.id);
  const pos = order.indexOf(id);
  const est = document.getElementById('est-panel');
  if (e.status === 'na') {
    est.innerHTML = `<h3>Spoilage estimate ${chip('na')}</h3><div class="estimate-big na"><b>Unavailable</b></div>
      <div class="missing"><b>Missing input</b><ul>${e.missing.map((m) => `<li>${esc(m[0].toUpperCase() + m.slice(1))}</li>`).join('')}</ul></div>
      <p class="small muted" style="margin:10px 0 0">Wastora never fills in a missing temperature or arrival date. Add it on the right to see an estimate.</p>`;
  } else {
    est.innerHTML = `<h3>Spoilage estimate ${r ? chip('rescued') : chip(e.status, STATUS[e.status].label)}</h3>
      <div class="estimate-big"><b>${formatDays(e.daysLeft)}</b><span class="muted">${e.daysLeft <= 0 ? 'past estimate · inspect now' : 'left'}</span></div>
      <div class="life" aria-hidden="true" style="height:8px"><i class="f-${e.status}" style="width:${pct(e)}%"></i></div>
      <div class="chips" style="margin-top:14px">${e.reasons.map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
      <p class="small muted" style="margin:12px 0 0">Confidence: ${e.confidence}${r ? '' : ` · Position <b>#${pos + 1}</b> of ${order.length} in the sell-first list`}</p>`;
  }
  document.getElementById('explain').textContent = explain(b, e);

  const rp = document.getElementById('rescue-panel');
  if (r) {
    rp.innerHTML = `<h3>Rescue offer ${chip('rescued', 'Accepted')}</h3>
      <div class="rescue-summary"><div><b>${r.discount}%</b><span>discount approved</span></div><div><b>${formatNaira(r.amount)}</b><span>naira saved (sample)</span></div><div><b>${esc(r.buyerName)}</b><span>accepted first</span></div></div>
      <p class="small muted">Approved at ${time(r.at)}. Sample buyer, sample sale.</p>
      <button type="button" class="app-reset" data-undo>Undo this rescue</button>`;
    return;
  }
  if (e.status !== 'today') {
    rp.innerHTML = `<h3>Rescue offer</h3><p class="muted mb-0">Rescue offers open when a batch moves into <b>sell today</b>. Try raising the temperature or the days since arrival${e.status === 'na' ? ', after adding the missing input' : ''}.</p>`;
    return;
  }
  const buyers = buyersFor(b);
  const d = rp.dataset.discount ? Number(rp.dataset.discount) : suggestedDiscount(e.daysLeft);
  const atRisk = valueAtRisk(b);
  const offer = atRisk * (1 - d / 100);
  rp.innerHTML = `<h3>Rescue offer <span class="badge badge-sample">Sample buyers</span></h3>
    <div class="rescue-summary"><div><b>${formatNaira(atRisk)}</b><span>value at risk (sample)</span></div><div><b id="offer-val">${formatNaira(offer)}</b><span>offer value</span></div><div><b>${buyers.length}</b><span>matching buyers</span></div></div>
    <div class="ctrl"><label for="disc">Discount <output id="disc-out">${d}%</output></label><input type="range" id="disc" min="10" max="50" step="5" value="${d}"><span class="small muted">Suggested: ${suggestedDiscount(e.daysLeft)}%. The AI suggests; you decide.</span></div>
    <ul class="buyer-list">${buyers.map((x) => `<li><b>${esc(x.name)}</b><span>${esc(x.kind)} · sample</span></li>`).join('')}</ul>
    <button type="button" class="btn btn-primary" data-approve>Approve rescue offer</button>
    <div class="sim-chat" id="sim-chat"></div>`;
}

async function approve(id) {
  const b = getBatch(id), e = estimate(b), p = PRODUCE[b.produce];
  const rp = document.getElementById('rescue-panel');
  const d = Number(document.getElementById('disc').value);
  const amount = valueAtRisk(b) * (1 - d / 100);
  const buyers = buyersFor(b);
  rp.querySelector('[data-approve]').disabled = true;
  rp.querySelector('#disc').disabled = true;
  const box = document.getElementById('sim-chat');
  box.innerHTML = `<div class="mock"><div class="chat-head"><span>Simulated WhatsApp messages<small>to sample buyers · nothing is sent</small></span></div><div class="chat" id="sim-thread"></div></div>`;
  const thread = document.getElementById('sim-thread');
  const add = (html, me) => { const el = document.createElement('div'); el.className = 'bubble' + (me ? ' me' : ''); el.innerHTML = html; thread.appendChild(el); thread.scrollTop = thread.scrollHeight; return el; };
  for (const x of buyers) {
    await wait(350);
    add(`<b>To ${esc(x.name)}</b>\nRescue offer · ${b.id}\n${esc(p.name)} · ${b.qty} ${p.unit}\n${esc(SITES[b.site].name)}\n${d}% off · ${formatNaira(amount)}\nReply ACCEPT to take it.<span class="meta">sent</span>`, true);
  }
  const typing = add('<span class="typing" aria-label="Buyer is typing"><i></i><i></i><i></i></span>');
  await wait(1100);
  typing.innerHTML = `<b>${esc(buyers[0].name)}</b>\nACCEPT<span class="meta">replied</span>`;
  await wait(500);
  state.rescues[id] = { discount: d, amount, buyer: buyers[0].id, buyerName: buyers[0].name, at: new Date().toISOString() };
  logEvent(`${b.id} rescued: ${b.qty} ${p.unit} ${p.name} to ${buyers[0].name} at ${d}% off (${formatNaira(amount)})`);
  save();
  document.getElementById('saved-total').textContent = formatNaira(savedTotal());
  toast(`${formatNaira(amount)} added to naira saved (sample).`);
  const threadHtml = box.innerHTML;
  renderBatchResults(id);
  const keep = document.createElement('div'); keep.className = 'sim-chat'; keep.innerHTML = threadHtml;
  rp.appendChild(keep);
}

function bindBatch(id) {
  const q = (s) => app.querySelector(s);
  const upd = (patch) => { editBatch(id, patch); renderBatchResults(id); };
  q('#age').addEventListener('input', (ev) => { q('#age-out').textContent = ev.target.value; upd({ age: Number(ev.target.value) }); });
  q('#age-null').addEventListener('change', (ev) => {
    const off = ev.target.checked; q('#age').disabled = off;
    q('#age-out').textContent = off ? 'not recorded' : q('#age').value;
    upd({ age: off ? null : Number(q('#age').value) });
  });
  app.querySelectorAll('input[name="tmode"]').forEach((r) => r.addEventListener('change', (ev) => {
    const m = ev.target.value;
    q('#temp-ctrl').hidden = m !== 'sensor'; q('#storage-ctrl').hidden = m !== 'storage';
    if (m === 'sensor') upd({ temp: Number(q('#temp').value), storage: null });
    else if (m === 'storage') upd({ temp: null, storage: q('#storage').value });
    else upd({ temp: null, storage: null });
  }));
  q('#temp').addEventListener('input', (ev) => { q('#temp-out').textContent = ev.target.value + '°C'; upd({ temp: Number(ev.target.value), storage: null }); });
  q('#storage').addEventListener('change', (ev) => upd({ storage: ev.target.value, temp: null }));
  q('#cond').addEventListener('change', (ev) => upd({ cond: ev.target.value }));
  q('[data-reset-batch]').addEventListener('click', () => {
    delete state.edits[id];
    const orig = state.added.find((b) => b.id === id);
    if (orig && orig._orig) state.added = state.added.map((b) => (b.id === id ? { ...b._orig, _orig: b._orig } : b));
    save(); render(); toast(`${id} restored to its sample values.`);
  });
  const rp = q('#rescue-panel');
  rp.addEventListener('input', (ev) => {
    if (ev.target.id !== 'disc') return;
    const b = getBatch(id); const d = Number(ev.target.value);
    rp.dataset.discount = d;
    q('#disc-out').textContent = d + '%';
    q('#offer-val').textContent = formatNaira(valueAtRisk(b) * (1 - d / 100));
  });
  rp.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-approve]')) approve(id);
    if (ev.target.closest('[data-undo]')) {
      delete state.rescues[id]; delete rp.dataset.discount;
      logEvent(`${id} rescue undone`); save();
      document.getElementById('saved-total').textContent = formatNaira(savedTotal());
      renderBatchResults(id);
    }
  });
  renderBatchResults(id);
}

/* ---------------- Log a batch ---------------- */
function logView() {
  const opt = (obj, key = 'name') => Object.entries(obj).map(([k, v]) => `<option value="${k}">${esc(v[key])}</option>`).join('');
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Log a batch</h2><span class="small muted">How staff log a batch over WhatsApp, simulated</span></div>
  <div class="log-grid">
    <form class="panel" id="log-form">
      <div class="ctrl"><label for="l-produce">Produce</label><select id="l-produce">${opt(PRODUCE)}</select></div>
      <div class="ctrl"><label for="l-qty">Quantity <output id="l-unit">crates</output></label><input id="l-qty" type="number" min="1" max="999" value="20" inputmode="numeric" style="font:inherit;padding:9px 12px;border:1.5px solid var(--line-2);border-radius:10px;width:100%;min-height:44px"></div>
      <div class="ctrl"><label for="l-site">Site</label><select id="l-site">${opt(SITES)}</select></div>
      <div class="ctrl" id="l-storage-ctrl" hidden><label for="l-storage">No sensor at this site. Storage type?</label><select id="l-storage">${Object.entries(STORAGE).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select></div>
      <p class="small muted" id="l-sensor-note"></p>
      <div class="ctrl"><fieldset><legend>Photo (choose a sample)</legend><div class="seg">${Object.entries(CONDITION).map(([k, v], i) => `<label><input type="radio" name="l-cond" value="${k}"${i === 0 ? ' checked' : ''}> ${v.label}</label>`).join('')}</div></fieldset></div>
      <button class="btn btn-primary" type="submit">Send to Wastora</button>
    </form>
    <div class="mock"><div class="chat-head"><span>Wastora · batch log<small>simulated chat · sample data</small></span></div><div class="chat" id="log-chat"><div class="bubble">Send <b>log</b> to start a new batch. Fill in the form to simulate the conversation.</div></div></div>
  </div>`;
}

function bindLog() {
  const q = (s) => app.querySelector(s);
  const sync = () => {
    q('#l-unit').textContent = PRODUCE[q('#l-produce').value].unit;
    const site = q('#l-site').value;
    const sensor = SITES[site].sensor;
    q('#l-storage-ctrl').hidden = sensor;
    q('#l-sensor-note').textContent = sensor ? `This site has sample sensor ${SENSOR_NAME[site]}, currently reading ${SENSOR_DEFAULT[site]}°C. The reading attaches automatically.` : '';
  };
  ['#l-produce', '#l-site'].forEach((s) => q(s).addEventListener('change', sync));
  sync();
  q('#log-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const btn = ev.target.querySelector('button'); btn.disabled = true;
    const produce = q('#l-produce').value, p = PRODUCE[produce];
    const qty = Math.max(1, Math.min(999, parseInt(q('#l-qty').value, 10) || 1));
    const site = q('#l-site').value, sensor = SITES[site].sensor;
    const cond = app.querySelector('input[name="l-cond"]:checked').value;
    const keys = Object.keys(PRODUCE);
    const chat = q('#log-chat'); chat.innerHTML = '';
    const add = (t, me) => { const el = document.createElement('div'); el.className = 'bubble' + (me ? ' me' : ''); el.innerHTML = t; chat.appendChild(el); chat.scrollTop = chat.scrollHeight; };
    add('log', true); await wait(400);
    add('Which produce?\n' + keys.map((k, i) => `${i + 1} ${PRODUCE[k].short}`).join('  ')); await wait(500);
    add(String(keys.indexOf(produce) + 1), true); await wait(400);
    add('Quantity? Reply in crates or kg.'); await wait(500);
    add(`${qty} ${p.unit}`, true); await wait(400);
    if (!sensor) { add('No sensor at this site. Storage? 1 Cold room  2 Shaded store  3 Open market'); await wait(500); add(String(Object.keys(STORAGE).indexOf(q('#l-storage').value) + 1), true); await wait(400); }
    add('Send one photo of the batch.'); await wait(500);
    add(`[sample photo: ${CONDITION[cond].label.toLowerCase()}]`, true); await wait(600);
    const id = `DEMO-B${state.nextId++}`;
    const batch = { id, produce, qty, site, age: 0, temp: sensor ? SENSOR_DEFAULT[site] : null, storage: sensor ? null : q('#l-storage').value, cond };
    batch._orig = { ...batch };
    state.added.push(batch);
    const e = estimate(batch);
    logEvent(`${id} logged: ${qty} ${p.unit} ${p.name} at ${SITES[site].name}`);
    save();
    add(`Logged <b>${id}</b> · ${qty} ${p.unit} ${esc(p.name)} · ${esc(SITES[site].name)}.${sensor ? ` Sensor ${SENSOR_NAME[site]} reads ${SENSOR_DEFAULT[site]}°C.` : ''}\nEstimate: ${formatDays(e.daysLeft)} left (${STATUS[e.status].label.toLowerCase()}).`);
    const link = document.createElement('p'); link.className = 'mt-1';
    link.innerHTML = `<a class="text-link" href="#/batch/${id}">Open ${id}</a> · <a class="text-link" href="#/">See it in the stock list</a>`;
    q('#log-form').appendChild(link);
    btn.disabled = false;
    toast(`${id} added to the sample stock list.`);
  });
}

/* ---------------- Dashboard ---------------- */
function dashboardView() {
  const all = allBatches().map((b) => ({ b, e: estimate(b), r: state.rescues[b.id] }));
  const atRisk = all.filter(({ e, r }) => !r && e.status === 'today').reduce((a, { b }) => a + valueAtRisk(b), 0);
  const na = all.filter(({ e, r }) => !r && e.status === 'na').length;
  const rescued = Object.keys(state.rescues).length;
  const bySite = Object.entries(SITES).map(([k, s]) => {
    const list = all.filter(({ b }) => b.site === k);
    return {
      s, n: list.length,
      today: list.filter(({ e, r }) => !r && e.status === 'today').length,
      risk: list.filter(({ e, r }) => !r && e.status === 'today').reduce((a, { b }) => a + valueAtRisk(b), 0),
      saved: list.filter(({ r }) => r).reduce((a, { r }) => a + r.amount, 0)
    };
  });
  const maxRisk = Math.max(1, ...bySite.map((x) => x.risk));
  return `<div class="app-h"><h2 tabindex="-1" data-focus>Loss dashboard</h2><span class="small muted">Live from this demo session · sample values</span></div>
    <div class="dash-kpis">
      <div><b style="color:var(--today)">${formatNaira(atRisk)}</b><span>Value at risk in sell-today stock</span></div>
      <div><b style="color:var(--safe)">${formatNaira(savedTotal())}</b><span>Naira saved through rescue</span></div>
      <div><b>${rescued}</b><span>Batches rescued</span></div>
      <div><b>${na}</b><span>Estimates unavailable (missing input)</span></div>
    </div>
    <div class="table-wrap"><table>
      <caption class="sr-only">Value at risk and saved by sample site</caption>
      <thead><tr><th scope="col">Site</th><th scope="col">Batches</th><th scope="col">Sell today</th><th scope="col">Value at risk</th><th scope="col">Saved</th></tr></thead>
      <tbody>${bySite.map((x) => `<tr><th scope="row">${esc(x.s.name)}<br><span class="small muted">${esc(x.s.kind)}</span></th><td>${x.n}</td><td>${x.today}</td><td>${formatNaira(x.risk)}<div class="hbar" aria-hidden="true"><i style="width:${(x.risk / maxRisk) * 100}%"></i></div></td><td>${formatNaira(x.saved)}</td></tr>`).join('')}</tbody>
    </table></div>
    <h3 class="mt-3" style="font-size:1.15rem">Activity in this session</h3>
    ${state.events.length ? `<ul class="events">${state.events.map((ev) => `<li><time datetime="${ev.at}">${time(ev.at)}</time><span>${esc(ev.text)}</span></li>`).join('')}</ul>` : `<p class="muted">Nothing yet. <a class="text-link" href="#/">Open a sell-today batch</a> and approve a rescue offer, or <a class="text-link" href="#/log">log a batch</a>.</p>`}
    <p class="small muted mt-2">In the product, every figure links to the batch history behind it. Here, values come from fictional sample prices per unit.</p>`;
}

/* ---------------- Router ---------------- */
let first = true;
function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  if (h.startsWith('/batch/')) return { name: 'batch', id: decodeURIComponent(h.slice(7)) };
  if (h === '/log') return { name: 'log' };
  if (h === '/dashboard') return { name: 'dashboard' };
  return { name: 'stock' };
}
function render() {
  const r = route();
  const tabKey = r.name === 'batch' ? 'stock' : r.name;
  const inner = r.name === 'batch' ? batchView(r.id) : r.name === 'log' ? logView() : r.name === 'dashboard' ? dashboardView() : stockView();
  app.innerHTML = shell(tabKey, inner);
  if (r.name === 'batch' && getBatch(r.id)) bindBatch(r.id);
  if (r.name === 'log') bindLog();
  if (!first || location.hash) {
    const f = app.querySelector('[data-focus]');
    if (f) f.focus({ preventScroll: true });
    if (first || r.name === 'batch') app.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }
  first = false;
}

app.addEventListener('change', (ev) => {
  const f = ev.target.getAttribute('data-filter');
  if (f && f !== 'q') { ui[f] = ev.target.value; render(); }
});
app.addEventListener('input', (ev) => {
  if (ev.target.getAttribute('data-filter') === 'q') {
    ui.q = ev.target.value;
    const pos = ev.target.selectionStart;
    render();
    const s = app.querySelector('[data-filter="q"]'); s.focus(); s.setSelectionRange(pos, pos);
  }
});
app.addEventListener('click', (ev) => {
  const t = ev.target.closest('[data-status]');
  if (t) { const k = t.getAttribute('data-status'); ui.status = ui.status === k ? '' : k; render(); return; }
  if (ev.target.closest('[data-reset]')) {
    if (!window.confirm('Reset the demo? This clears your changes, logged batches and rescues in this browser.')) return;
    state = fresh(); save(); Object.assign(ui, { produce: '', site: '', status: '', q: '' });
    if (location.hash && location.hash !== '#/') location.hash = '#/'; else render();
    toast('Demo data reset.');
  }
});
window.addEventListener('hashchange', render);
render();
