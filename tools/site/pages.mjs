import * as c from './content.mjs';
import { icon, list, head, pageHero, cta } from './layout.mjs';

const section = (inner, cls = '') => `<section class="section ${cls}"><div class="wrap">${inner}</div></section>`;
const sample = '<p class="sample">Illustration with sample data</p>';

const dashboard = `<figure class="shot reveal">
<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>SMB Ops · Dashboard</span></div>
<div class="win-body">
<div class="kpis"><div><small>Yesterday’s sales</small><b>₹48,250</b></div><div><small>Low stock</small><b class="warn">6 items</b></div><div><small>Payments due</small><b>₹21,400</b></div></div>
<div class="panel"><small>Sales, last 7 days</small><div class="bars" aria-hidden="true">${[46, 62, 55, 78, 66, 92, 84].map((h) => `<span style="--h:${h}%"></span>`).join('')}</div></div>
<div class="panel rows"><div><span>PO-0142 · Fresh Farm Supplies</span><em class="chip chip-warn">Needs approval</em></div><div><span>Basmati rice 5 kg · Main branch</span><em class="chip chip-bad">Reorder</em></div><div><span>Vendor bill · matched to PO-0139</span><em class="chip chip-ok">Matched</em></div></div>
</div></div>
<figcaption>Illustration with sample data</figcaption></figure>`;

const flowBlock = () => `<div class="flow reveal" data-tabs>
<div class="flow-row" role="tablist" aria-label="Purchase to profit">${c.flow.map(([n, s], i) => `<button type="button" role="tab" id="flow-t${i}" aria-controls="flow-p${i}" aria-selected="${i === 0}"><strong>${n}</strong><small>${s}</small></button>`).join('')}</div>
${c.flow.map(([n, , d], i) => `<div class="flow-panel" role="tabpanel" id="flow-p${i}" aria-labelledby="flow-t${i}"><span class="num">${i + 1}</span><p><strong>${n}.</strong> ${d}</p></div>`).join('')}
</div>`;

const compareBlock = () => `<div class="table-wrap reveal"><table class="compare"><thead><tr><th scope="col">Without one system</th><th scope="col">With SMB Ops</th></tr></thead><tbody>${c.compare.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>`;

const band = (items, cols = 'four') => `<div class="band ${cols} reveal">${items.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;

const numbered = (items) => `<ol class="numbered">${items.map(([t, d], i) => `<li class="reveal"><span class="num">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>`;

const dayBlock = () => `<div class="grid three">${c.day.map(([t, s, p]) => `<article class="plain reveal"><h3 class="accent">${t}</h3><p class="sub">${s}</p>${list(p)}</article>`).join('')}</div>`;

const art = {
  invoices: `<div class="demo"><div class="demo-head"><b>Review vendor bill</b><em class="chip chip-warn">Waiting for review</em></div><table><tr><th>Item read</th><th>Qty</th><th>Total</th></tr><tr><td>Sunflower oil 1 L</td><td>24</td><td>₹3,360</td></tr><tr><td>Wheat flour 10 kg</td><td>10</td><td>₹4,200</td></tr><tr><td>Sugar 1 kg</td><td>50</td><td>₹2,250</td></tr></table><div class="demo-foot"><span>Total read: <b>₹9,810</b></span><span class="fake-btn">Review and save</span></div></div>`,
  'vendor-link': `<div class="demo"><div class="demo-head"><b>Invoice Inbox</b><em class="chip">PO-0142</em></div><div class="linkbox">your-vendor-upload-link / po-0142</div><div class="rows"><div><span>invoice-march.pdf · Fresh Farm Supplies</span><em class="chip chip-ok">Tied to order</em></div><div><span>bill-photo.jpg · City Wholesale</span><em class="chip chip-warn">To review</em></div></div></div>`,
  match: `<div class="demo" data-match><div class="demo-head"><b>Three-way match</b><em class="chip chip-ok" data-status aria-live="polite">Matched</em></div><table><tr><th>Document</th><th>Qty</th><th>Amount</th></tr><tr><td>Purchase order</td><td>24</td><td>₹3,360</td></tr><tr><td>Goods received</td><td data-received>24</td><td data-value>₹3,360</td></tr><tr><td>Vendor invoice</td><td>24</td><td>₹3,360</td></tr></table><p class="note" data-note>Order, delivery and invoice agree.</p><label class="switch"><input type="checkbox"> Try it: 4 units did not arrive</label></div>`,
  'same-stock': `<div class="demo"><div class="demo-head"><b>Sunflower oil 1 L</b><em class="chip chip-ok">One stock figure</em></div><div class="rows"><div><span>Counter sale · Main branch</span><b>−2</b></div><div><span>Web order · cash on delivery</span><b>−1</b></div><div><span>Vendor delivery received</span><b>+24</b></div></div><div class="demo-foot"><span>Shop and online store both show</span><b>63 units</b></div></div>`,
};

const featureCard = (f) => `<a class="card link reveal" href="features.html#${f.id}"><span class="tile">${icon(f.icon)}</span><h3>${f.title}</h3><p>${f.lead}</p><span class="more">See details ${icon('arrow')}</span></a>`;

export const pages = [
  { file: 'index.html', title: 'SMB Ops: run your whole business from one place', description: 'Stock, purchasing, sales, customers, accounts and your online store in one system for small and growing businesses.', body: `
<section class="hero"><div class="wrap hero-grid">
<div><p class="eyebrow">Business operations for SMBs</p><h1>Run your whole business <span>from one place.</span></h1>
<p class="lead">Stock, purchasing, sales, customers, accounts and your online store, connected in one simple system built for small and growing businesses.</p>
<div class="actions"><a class="btn btn-primary" href="demo.html">Book a demo ${icon('arrow')}</a><a class="btn btn-ghost" href="features.html">Explore features</a></div></div>
${dashboard}
</div></section>
<div class="strip"><ul class="wrap">${c.highlights.map(([i, t]) => `<li>${icon(i)}<span>${t}</span></li>`).join('')}</ul></div>
${section(`${head('The challenge', 'Running a business shouldn’t mean juggling five tools', 'Most small and mid-sized businesses run on a mix of spreadsheets, paper bills, billing software and messages. Stock is never quite right, vendor bills take hours to enter, and the owner can’t see what’s really happening until the month ends.')}
<div class="grid two">${c.challenges.map(([t, d]) => `<article class="card reveal"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
<div class="callout reveal"><h3>SMB Ops brings all of it together.</h3><p>Buy, stock, sell, collect and account in one system. Everyone on your team sees the same live numbers, and every action is recorded, so you stay in control whether you have one shop or many.</p></div>`)}
${section(`${head('How it connects', 'One flow, from purchase to profit', 'Select a stage to see what happens there.')}${flowBlock()}`, 'tint')}
${section(`${head('Why every business needs it', 'Seven reasons owners switch to one connected system')}${numbered(c.reasons)}`)}
${section(`${head('Core business features', 'Everything a growing business needs, in one place')}<div class="grid four">${c.features.map(featureCard).join('')}</div>`, 'tint')}
${section(`${head('Before and after', 'What changes when everything is connected')}${compareBlock()}`)}
${section(`${head('What makes SMB Ops different', 'Smart where it saves you time, strict where it protects your money')}<div class="grid two">${c.different.map((d) => `<article class="card reveal"><h3>${d.title}</h3>${list(d.points)}<a class="more" href="features.html#${d.id}">See it ${icon('arrow')}</a></article>`).join('')}</div>`, 'tint')}
${section(`${head('Industries', 'Built for businesses like yours')}<div class="grid four">${c.industries.map((i) => `<a class="card link reveal" href="industries.html#${i.id}"><span class="tile">${icon(i.icon)}</span><h3>${i.title}</h3>${list(i.points)}</a>`).join('')}</div>`)}
${section(`${head('Getting started', 'Up and running in four steps')}${numbered(c.steps)}`, 'tint')}
${cta()}` },

  { file: 'features.html', title: 'Features | SMB Ops', description: 'Inventory, purchasing, point of sale, loyalty, accounting, reports, online store, branches and security.', body: `
${pageHero('Core business features', 'Everything a growing business needs, in one place', 'Eight connected areas that share the same stock, the same books and the same live numbers.')}
<nav class="jump" aria-label="Feature areas"><div class="wrap">${c.features.map((f) => `<a href="#${f.id}">${f.title}</a>`).join('')}</div></nav>
${section(`<div class="grid two">${c.features.map((f) => `<article class="card feature reveal" id="${f.id}"><span class="tile">${icon(f.icon)}</span><h2>${f.title}</h2><p>${f.lead}</p>${list(f.points)}</article>`).join('')}</div>`)}
${section(`${head('What makes SMB Ops different', 'Smart where it saves you time, strict where it protects your money')}
${c.different.map((d) => `<div class="split reveal" id="${d.id}"><div><h3>${d.title}</h3>${list(d.points)}</div><div>${art[d.id]}${sample}</div></div>`).join('')}`, 'tint')}
${section(`${head('No re-typing', 'Everything is connected', 'No re-typing between tools, no end-of-month reconciling, and no second set of numbers to argue about. Whoever opens SMB Ops, the owner, the manager or the accountant, sees the same live picture of the business.')}${band(c.connected)}`)}
${cta()}` },

  { file: 'industries.html', title: 'Industries | SMB Ops', description: 'SMB Ops for retail and grocery, cafes, restaurants and bakeries, wholesale, and multi-branch teams.', body: `
${pageHero('Industries', 'Built for businesses like yours', 'Whether you run one shop or many, SMB Ops fits the way your business buys, stocks and sells.')}
${c.industries.map((i, n) => section(`<div class="split reveal"><div><span class="tile">${icon(i.icon)}</span><h2>${i.title}</h2>${list(i.points)}</div>
<div class="uses"><p class="eyebrow">Features you will lean on</p>${i.uses.map((id) => { const f = c.features.find((x) => x.id === id); return `<a class="card link" href="features.html#${f.id}"><h3>${f.title}</h3><p>${f.lead}</p></a>`; }).join('')}</div></div>`, n % 2 ? 'tint' : '').replace('<section ', `<section id="${i.id}" `)).join('')}
${cta()}` },

  { file: 'how-it-works.html', title: 'How it works | SMB Ops', description: 'Set up in four steps and run your day, from the morning dashboard to closing the cash session.', body: `
${pageHero('Getting started', 'Up and running in four steps', 'Set up your business, bring in your catalogue, start trading, and open online when you are ready.')}
${section(numbered(c.steps))}
${section(`${head('A day with SMB Ops', 'From opening to closing')}${dayBlock()}`, 'tint')}
${section(`${head('How it connects', 'One flow, from purchase to profit', 'Select a stage to see what happens there.')}${flowBlock()}`)}
${section(`${head('Before and after', 'What changes when everything is connected')}${compareBlock()}`, 'tint')}
${section(`${head('The result', 'What you gain')}${band(c.gains)}`)}
${cta()}` },

  { file: 'security.html', title: 'Security and control | SMB Ops', description: 'Multi-factor sign-in, fine-grained permissions, approvals and a complete audit trail.', body: `
${pageHero('Trusted foundations', 'Strict where it protects your money', 'Cash sessions, refunds, discounts and price changes need the right permission and are logged with who did what and when.')}
${section(`<div class="grid two">${c.foundations.map(([i, t, p]) => `<article class="card reveal"><span class="tile">${icon(i)}</span><h2 class="h3">${t}</h2>${list(p)}</article>`).join('')}</div>`)}
${section(`<div class="split reveal"><div><p class="eyebrow">Branches, roles and security</p><h2>The right access for every person</h2>${list(c.features.find((f) => f.id === 'branches').points)}</div>
<div><div class="demo"><div class="demo-head"><b>Audit trail</b><em class="chip">Today</em></div><div class="rows"><div><span>10:12 · Cashier requested a refund</span><em class="chip chip-warn">Pending</em></div><div><span>10:15 · Manager approved the refund</span><em class="chip chip-ok">Approved</em></div><div><span>14:40 · Price changed on 1 item</span><em class="chip">Logged</em></div><div><span>20:05 · Cash session closed</span><em class="chip chip-bad">₹50 short</em></div></div></div>${sample}</div></div>`, 'tint')}
${cta()}` },

  { file: 'demo.html', title: 'Book a demo | SMB Ops', description: 'Ask Spiral Compute for a live walkthrough of SMB Ops using your own products, branches and workflow.', body: `
${pageHero('Book a demo', 'See SMB Ops running your kind of business', 'Ask for a live walkthrough using your own products, branches and workflow, and see how much of your week it can give back.')}
${section(`<div class="split top-align">
<form class="form" id="demo-form" data-email="${c.CONTACT_EMAIL}">
<label>Your name<input name="Name" required autocomplete="name"></label>
<label>Business name<input name="Business" required autocomplete="organization"></label>
<label>Email<input name="Email" type="email" required autocomplete="email"></label>
<label>Phone (optional)<input name="Phone" type="tel" autocomplete="tel"></label>
<label>Type of business<select name="Type" required><option value="">Choose one</option>${c.industries.map((i) => `<option>${i.title}</option>`).join('')}<option>Something else</option></select></label>
<label>Number of branches<select name="Branches"><option>1</option><option>2 to 5</option><option>6 or more</option></select></label>
<label class="full">What would you like to see?<textarea name="Message" rows="4"></textarea></label>
<div class="full actions"><button class="btn btn-primary" type="submit">Prepare my request ${icon('arrow')}</button></div>
<p class="full note" role="status" aria-live="polite" data-form-status>This opens a draft in your email app. Nothing is sent until you send it.</p>
</form>
<aside><h2 class="h3">In the walkthrough</h2>${list(['Your own products, branches and workflow', 'Buying, receiving and paying vendors', 'Selling at the counter and online', 'Profit, tax and exception reports'])}</aside>
</div>`)}
${section(`${head('Questions', 'Before you ask')}<div class="faq">${c.faq.map(([q, a]) => `<details class="reveal"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`, 'tint')}` },
];
