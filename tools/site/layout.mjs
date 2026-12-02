import { disclaimer } from './content.mjs';

const paths = {
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  cart: '<path d="M3 4h2l2.4 11h10.8L21 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.500-5.5s5.700 2 6.500 5.500M16 5a3.500 3.500 0 0 1 0 6.500M18 15c2 .7 3.2 2.4 3.500 5"/>',
  tax: '<path d="M6 18 18 6"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M13 16V8M18 16v-9"/>',
  store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM10 20v-5h4v5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.600-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
  branch: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.500V12M5 16.500V12h14v4.500"/>',
  browser: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.500h.01M10 6.500h.01"/>',
  cup: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  truck: '<path d="M2 6h12v11H2V6ZM14 10h4l4 4v3h-8"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>',
  log: '<path d="M8 6h13M8 12h13M8 18h13M3.500 6h.01M3.500 12h.01M3.500 18h.01"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

export const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[n]}</svg>`;
export const list = (items) => `<ul class="ticks">${items.map((p) => `<li>${p}</li>`).join('')}</ul>`;
export const head = (eyebrow, title, text = '') => `<header class="head reveal"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${text ? `<p class="lead">${text}</p>` : ''}</header>`;

const nav = [
  ['features.html', 'Features'],
  ['industries.html', 'Industries'],
  ['how-it-works.html', 'How it works'],
  ['security.html', 'Security'],
];

const brand = '<a class="brand" href="index.html"><span class="mark" aria-hidden="true">S</span><span><strong>SMB Ops</strong><small>by Spiral Compute</small></span></a>';

export const pageHero = (eyebrow, title, text) => `<section class="hero hero-page"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${text}</p></div></section>`;

export const cta = () => `<section class="section"><div class="wrap"><div class="cta reveal">
<h2>See SMB Ops running your kind of business</h2>
<p>Spiral Compute builds SMB Ops for owners who want clear numbers and fewer headaches. Ask for a live walkthrough using your own products, branches and workflow, and see how much of your week it can give back.</p>
<a class="btn btn-primary" href="demo.html">Talk to Spiral Compute for a demo ${icon('arrow')}</a>
</div></div></section>`;

export const layout = ({ file, title, description, body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#0f172a">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/styles.css">
<script>document.documentElement.classList.add('js')</script>
<script src="assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
${brand}
<button class="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}</button>
<nav id="nav" aria-label="Main">${nav.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<a class="btn btn-primary" href="demo.html">Book a demo</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-grid">
<div>${brand}<p>Stock, purchasing, sales, customers, accounts and your online store, connected in one simple system.</p></div>
<div><h3>Product</h3>${nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="demo.html">Book a demo</a></div>
<div><h3>Industries</h3><a href="industries.html#retail">Retail and grocery</a><a href="industries.html#food">Cafes and bakeries</a><a href="industries.html#wholesale">Wholesale</a><a href="industries.html#multi-branch">Multi-branch teams</a></div>
</div>
<p class="fine">${disclaimer}</p>
<p class="fine">SMB Ops | Spiral Compute</p>
</div></footer>
</body>
</html>
`;
