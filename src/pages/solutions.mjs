import { icon, ctaBand, stockMock, reasonMock, alertMock, offerMock, chartMock } from '../lib.mjs';

const seg = ({ id, ic, title, who, problem, use, benefit, visual }) => `
<section class="segment" id="${id}" aria-labelledby="${id}-h">
  <div>
    <div class="icon">${icon(ic)}</div>
    <h2 id="${id}-h" style="font-size:clamp(1.7rem,3vw,2.4rem)">${title}</h2>
    <dl class="mt-2">
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they would use ${'Wastora'}</dt><dd>${use}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
  </div>
  <div class="reveal">${visual}</div>
</section>`;

export default (c) => ({
  path: '/solutions/',
  title: 'Solutions for cold rooms, aggregators, supermarkets and traders',
  crumb: 'Solutions',
  description: `How ${c.name} helps cold-room operators, produce aggregators, supermarket fresh sections and market traders spot produce at risk of spoiling, and how rescue buyers join free.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Solutions</span>
    <h1>Different businesses, the same rotting crate.</h1>
    <p class="lede">${c.name} is being built first for four kinds of fresh-produce business in Lagos, plus the buyers who can use produce that is close to its end.</p>
    <div class="btn-row">
      <a class="btn btn-secondary btn-sm" href="#cold-rooms">Cold rooms</a>
      <a class="btn btn-secondary btn-sm" href="#aggregators">Aggregators</a>
      <a class="btn btn-secondary btn-sm" href="#supermarkets">Supermarkets</a>
      <a class="btn btn-secondary btn-sm" href="#traders">Market traders</a>
      <a class="btn btn-secondary btn-sm" href="#rescue-buyers">Rescue buyers</a>
    </div>
  </div>
</section>

<div class="container">
  ${seg({
    id: 'cold-rooms', ic: 'snow', title: 'Cold-room operators',
    who: 'Businesses that store other people\'s produce in refrigerated rooms for a fee.',
    problem: 'When a client\'s produce spoils in storage, the operator loses that client. With many owners\' batches in one room, nobody tracks which ones are close to turning.',
    use: 'Staff log each batch as it comes in. Room sensors feed temperatures automatically. The manager sees every client\'s batches ranked by days left and gets an alert when one moves into sell today, in time to warn the owner.',
    benefit: 'Fewer surprises for clients, a record of storage conditions for every batch, and a reason for clients to stay.',
    visual: stockMock({ rows: 5, title: 'Northfield Cold Room · ranked by days left' })
  })}
  ${seg({
    id: 'aggregators', ic: 'truck', title: 'Produce aggregators',
    who: 'Traders who buy from farms in bulk and resell to markets, retailers and processors.',
    problem: 'Margins are thin, and they vanish when a truckload turns before it is sold. Depots often have no sensors, and stock moves in arrival order.',
    use: 'Batches are logged on arrival with a storage type (shaded store, open market) when there is no sensor. The forecast shows which load to move first, and Rescue Market (roadmap) offers what can\'t be moved in time to processors and feed mills.',
    benefit: 'Sell in the order that protects margin, and recover value from stock that would otherwise be written off.',
    visual: alertMock('DEMO-B104')
  })}
  ${seg({
    id: 'supermarkets', ic: 'basket', title: 'Supermarket fresh sections',
    who: 'Fresh-produce teams in supermarkets and grocery chains.',
    problem: 'They need to know what to mark down and when. Mark down too early and margin is lost; too late and it becomes waste.',
    use: 'Each delivery is logged with a photo; chiller sensors supply temperatures. The sell-today list becomes the daily markdown list, and the Loss Dashboard shows naira lost and saved by product and branch.',
    benefit: 'Markdowns at the right time, and a weekly number for fresh-section waste that can be managed.',
    visual: chartMock()
  })}
  ${seg({
    id: 'traders', ic: 'store', title: 'Large market traders and traders\' associations',
    who: 'High-volume sellers of tomatoes, peppers and leafy greens in Lagos markets.',
    problem: 'Stock sits in open or shaded stalls in heat. Records, if any, are in a notebook, and leafy greens can turn in a day or two.',
    use: 'Two taps and a photo per batch over WhatsApp, with the storage type picked from a menu. The manager or association lead sees which stock to sell first and gets alerts for anything that can\'t wait.',
    benefit: 'Sell the right stock first, without new hardware or a new app.',
    visual: reasonMock('DEMO-B115')
  })}
  ${seg({
    id: 'rescue-buyers', ic: 'factory', title: 'Rescue buyers',
    who: 'Food processors, restaurants, juice makers and feed mills that can use produce close to the end of its shelf life.',
    problem: 'Discounted produce is out there, but finding it depends on knowing the right trader and hearing in time.',
    use: 'Buyers register free and say which produce they take. When a site manager approves an offer, matching buyers receive it on WhatsApp and the first to accept gets it. Rescue Market is on our roadmap.',
    benefit: 'A steady source of discounted produce, offered while it is still usable.',
    visual: offerMock()
  })}
</div>

<section class="section-tight">
  <div class="container"><p class="notice neutral">${icon('info')}<span>${c.name} is in development. These descriptions show how each kind of business is expected to use the product during pilots. Rescue buyers can <a class="text-link" href="/contact/?plan=buyer">register interest now</a>.</span></p></div>
</section>

${ctaBand()}
`
});
