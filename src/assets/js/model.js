// Wastora demo model. SAMPLE DATA ONLY.
// Every site, batch, buyer and naira value here is fictional and exists only to
// demonstrate the workflow. The shelf-life rules are simplified illustrative
// rules for the demo, not Wastora's production forecasting model.
// Shared by the in-browser demo (/demo) and the build script (product visuals).

export const REF_TEMP = 25; // °C, reference temperature for base shelf life

// base = days of saleable life for a freshly arrived batch at 25°C
// q10  = how much longer it lasts for every 10°C cooler
// chill = below this temperature, chilling injury shortens life instead
export const PRODUCE = {
  tomato:     { name: 'Roma tomatoes',          short: 'Tomatoes',      unit: 'crates',  base: 4,   q10: 1.8, chill: 10, value: 42000 },
  scotch:     { name: 'Scotch bonnet peppers',  short: 'Scotch bonnet', unit: 'bags',    base: 5,   q10: 1.9, chill: 7,  value: 55000 },
  tatashe:    { name: 'Tatashe (red peppers)',  short: 'Tatashe',       unit: 'bags',    base: 6,   q10: 1.9, chill: 7,  value: 48000 },
  ugwu:       { name: 'Ugwu leaves',            short: 'Ugwu',          unit: 'bundles', base: 1.5, q10: 2.2, chill: 4,  value: 3500 },
  pineapple:  { name: 'Pineapples',             short: 'Pineapples',    unit: 'pieces',  base: 5,   q10: 1.8, chill: 8,  value: 1200 },
  watermelon: { name: 'Watermelons',            short: 'Watermelons',   unit: 'pieces',  base: 12,  q10: 1.6, chill: 10, value: 2500 }
};

export const SITES = {
  NCR: { name: 'Northfield Cold Room',      kind: 'Cold room',           sensor: true },
  HPD: { name: 'Harbourline Produce Depot', kind: 'Aggregator depot',    sensor: false },
  PFA: { name: 'Palmgrove Fresh Aisle',     kind: 'Supermarket fresh section', sensor: true }
};

// Used only when no sensor exists and staff chose a storage type.
export const STORAGE = {
  cold:   { label: 'Cold room',    typical: 12 },
  shaded: { label: 'Shaded store', typical: 26 },
  open:   { label: 'Open market',  typical: 31 }
};

export const CONDITION = {
  good:    { label: 'Firm, no visible damage', factor: 1.0 },
  soft:    { label: 'Soft spots in photo',     factor: 0.8 },
  damaged: { label: 'Visible damage in photo', factor: 0.6 }
};

// age = days since arrival (null = arrival date missing)
// temp = sensor reading in °C (null = no sensor reading)
// storage = storage type chosen by staff when there is no sensor (null = not given)
export const BATCHES = [
  { id: 'DEMO-B101', produce: 'tomato',     qty: 40,  site: 'NCR', age: 4,    temp: 14,   storage: null,     cond: 'soft' },
  { id: 'DEMO-B102', produce: 'scotch',     qty: 12,  site: 'NCR', age: 2,    temp: 12,   storage: null,     cond: 'good' },
  { id: 'DEMO-B103', produce: 'ugwu',       qty: 60,  site: 'NCR', age: 4,    temp: 10,   storage: null,     cond: 'good' },
  { id: 'DEMO-B104', produce: 'tomato',     qty: 25,  site: 'HPD', age: 2,    temp: null, storage: 'shaded', cond: 'soft' },
  { id: 'DEMO-B105', produce: 'tatashe',    qty: 18,  site: 'HPD', age: 1,    temp: null, storage: 'shaded', cond: 'good' },
  { id: 'DEMO-B106', produce: 'pineapple',  qty: 300, site: 'HPD', age: 2,    temp: null, storage: 'open',   cond: 'soft' },
  { id: 'DEMO-B107', produce: 'watermelon', qty: 120, site: 'HPD', age: 4,    temp: null, storage: 'shaded', cond: 'good' },
  { id: 'DEMO-B108', produce: 'tomato',     qty: 30,  site: 'PFA', age: 1,    temp: 13,   storage: null,     cond: 'good' },
  { id: 'DEMO-B109', produce: 'scotch',     qty: 8,   site: 'PFA', age: 5,    temp: 16,   storage: null,     cond: 'soft' },
  { id: 'DEMO-B110', produce: 'ugwu',       qty: 40,  site: 'PFA', age: 1,    temp: null, storage: null,     cond: 'good' },
  { id: 'DEMO-B111', produce: 'pineapple',  qty: 150, site: 'PFA', age: 3,    temp: 11,   storage: null,     cond: 'good' },
  { id: 'DEMO-B112', produce: 'tatashe',    qty: 22,  site: 'NCR', age: 6,    temp: 12,   storage: null,     cond: 'soft' },
  { id: 'DEMO-B113', produce: 'tomato',     qty: 50,  site: 'NCR', age: 2,    temp: 8,    storage: null,     cond: 'good' },
  { id: 'DEMO-B114', produce: 'watermelon', qty: 80,  site: 'NCR', age: 10,   temp: 15,   storage: null,     cond: 'damaged' },
  { id: 'DEMO-B115', produce: 'scotch',     qty: 15,  site: 'HPD', age: 3,    temp: null, storage: 'open',   cond: 'good' },
  { id: 'DEMO-B116', produce: 'ugwu',       qty: 90,  site: 'HPD', age: 1,    temp: null, storage: 'cold',   cond: 'good' },
  { id: 'DEMO-B117', produce: 'tomato',     qty: 35,  site: 'HPD', age: null, temp: null, storage: 'shaded', cond: 'good' },
  { id: 'DEMO-B118', produce: 'pineapple',  qty: 200, site: 'NCR', age: 5,    temp: 12,   storage: null,     cond: 'good' },
  { id: 'DEMO-B119', produce: 'tatashe',    qty: 10,  site: 'PFA', age: 2,    temp: 10,   storage: null,     cond: 'good' },
  { id: 'DEMO-B120', produce: 'watermelon', qty: 60,  site: 'PFA', age: 6,    temp: 18,   storage: null,     cond: 'soft' }
];

export const BUYERS = [
  { id: 'eastgate',  name: 'Eastgate Juice Co.',  kind: 'Juice maker',     takes: ['pineapple', 'watermelon', 'tomato'] },
  { id: 'bluewater', name: 'Bluewater Kitchen',   kind: 'Restaurant',      takes: ['tomato', 'scotch', 'tatashe', 'ugwu'] },
  { id: 'sunfold',   name: 'Sunfold Foods',       kind: 'Food processor',  takes: ['tomato', 'scotch', 'tatashe'] },
  { id: 'riverbend', name: 'Riverbend Feeds',     kind: 'Feed mill',       takes: ['tomato', 'scotch', 'tatashe', 'ugwu', 'pineapple', 'watermelon'] }
];

export const STATUS = {
  today: { label: 'Sell today',     rank: 0 },
  week:  { label: 'Sell this week', rank: 1 },
  safe:  { label: 'Safe',           rank: 2 },
  na:    { label: 'Unavailable',    rank: 3 }
};

const round1 = (n) => Math.round(n * 10) / 10;
const roundHalf = (n) => Math.round(n * 2) / 2;

/** Estimate days left for one batch. Never fills in a missing input. */
export function estimate(b) {
  const p = PRODUCE[b.produce];
  const reasons = [];
  const missing = [];

  if (b.age === null || b.age === undefined) missing.push('arrival date not recorded');

  let temp = null;
  let tempSource = null;
  if (b.temp !== null && b.temp !== undefined) {
    temp = b.temp; tempSource = 'sensor';
  } else if (b.storage && STORAGE[b.storage]) {
    temp = STORAGE[b.storage].typical; tempSource = 'storage';
  } else {
    missing.push('no temperature reading or storage type recorded');
  }

  if (missing.length) {
    return { status: 'na', daysLeft: null, totalDays: null, reasons: [], missing, confidence: null, temp, tempSource };
  }

  let factor;
  let chillNote = null;
  if (temp < p.chill) {
    factor = Math.pow(p.q10, (REF_TEMP - p.chill) / 10) * Math.max(0.5, 1 - 0.06 * (p.chill - temp));
    chillNote = `Below ${p.chill}°C, the chilling-injury range for ${p.short.toLowerCase()}`;
  } else {
    factor = Math.pow(p.q10, (REF_TEMP - temp) / 10);
  }
  const cond = CONDITION[b.cond] || CONDITION.good;
  const totalDays = p.base * factor * cond.factor;
  const daysLeft = roundHalf(totalDays - b.age);

  reasons.push(`Day ${b.age} of about ${Math.round(totalDays)}`);
  if (tempSource === 'sensor') reasons.push(`Stored at ${round1(temp)}°C (sensor)`);
  else reasons.push(`${STORAGE[b.storage].label}, typical ${temp}°C (no sensor)`);
  reasons.push(cond.label);
  if (chillNote) reasons.push(chillNote);

  let status = 'safe';
  if (daysLeft <= 1.5) status = 'today';
  else if (daysLeft <= 5) status = 'week';

  return {
    status, daysLeft, totalDays: round1(totalDays), reasons, missing,
    confidence: tempSource === 'sensor' ? 'Normal' : 'Lower: storage type only, no sensor',
    temp, tempSource
  };
}

/** Suggested rescue discount for a sell-today batch. A person always approves it. */
export function suggestedDiscount(daysLeft) {
  if (daysLeft === null) return null;
  if (daysLeft <= 0.5) return 35;
  if (daysLeft <= 1) return 25;
  return 20;
}

export function valueAtRisk(b) {
  return b.qty * PRODUCE[b.produce].value;
}

export function buyersFor(b) {
  return BUYERS.filter((x) => x.takes.includes(b.produce));
}

export function formatNaira(n) {
  return '₦' + Math.round(n).toLocaleString('en-NG');
}

export function formatDays(d) {
  if (d === null) return 'Unavailable';
  if (d <= 0) return 'Past estimate';
  if (d === 1) return '~1 day';
  return `~${d} days`;
}

/** Sort: status rank first, then fewest days left. */
export function rankBatches(list) {
  return list
    .map((b) => ({ b, e: estimate(b) }))
    .sort((x, y) => {
      const r = STATUS[x.e.status].rank - STATUS[y.e.status].rank;
      if (r !== 0) return r;
      return (x.e.daysLeft ?? 99) - (y.e.daysLeft ?? 99);
    });
}
