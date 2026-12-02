import { Link } from 'react-router-dom';
import { Btn, Film, Fit, Head, Reveal, Words, useStep } from '../ui/ui.jsx';
import * as G from '../graphics/graphics.jsx';
import * as M from '../mocks/mocks.jsx';
import { FEATURES, TEMPLATES } from '../data.js';
import { ReportWall } from './Home.jsx';

const Stage = ({ w, children }) => <Reveal><Fit w={w}>{children}</Fit></Reveal>;
const Sec = ({ eyebrow, title, children, tone = '' }) => <section className={`section ${tone}`}><div className="wrap"><Head eyebrow={eyebrow} title={title} />{children}</div></section>;

function PosHero() { const [i, ref] = useStep(4, 1800); const s = [[1, 'cart'], [2, 'cart'], [2, 'upi'], [2, 'paid']][i]; return <div ref={ref}><Fit w={880} narrow={400}>{(n) => <M.POS items={s[0]} stage={s[1]} narrow={n} />}</Fit></div>; }
function ShopHero() { const [s, ref] = useStep(5, 1500); return <div ref={ref}><Fit w={820}><M.FulfilBoard step={s} /></Fit></div>; }

const VIEW = {
  pos: () => [<PosHero />, <><Sec eyebrow="The session" title="Open with cash. Close with a count." tone="tint"><Stage w={900}><M.OpenSession /></Stage><div style={{ height: 28 }} /><Stage w={900}><M.Staff /></Stage></Sec><Sec eyebrow="The receipt" title="80mm, with tax and UPI."><Reveal className="center-flex"><M.Receipt /></Reveal></Sec></>],
  catalog: () => [<Fit w={860}><M.Catalog /></Fit>, <Sec eyebrow="Sells twice" title="Counter and website read the same record." tone="tint"><div className="split web"><Stage w={420}><M.Storefront /></Stage><Stage w={880}><M.POS /></Stage></div></Sec>],
  inventory: () => [<Fit w={940}><M.Inventory /></Fit>, <><Sec eyebrow="Stock math" title="Online orders hold stock first." tone="tint"><G.StockMath /></Sec><Sec eyebrow="The loop" title="Low stock turns into a buy."><G.Pipeline /></Sec></>],
  purchasing: () => [<Fit w={880}><M.PurchaseOrder sent /></Fit>, <><Sec eyebrow="The chain" title="Every step leaves a document." tone="tint"><G.Pipeline /><div style={{ marginTop: 56 }}><G.Procurement /></div></Sec><Sec eyebrow="Payables" title="What you owe, and when."><Stage w={820}><M.Payables /></Stage></Sec></>],
  invoices: () => [<Film name="c" label="Vendor bill: from link to payables" />, <><Sec eyebrow="Invoice Inbox" title="A link, not an account." tone="tint"><div className="bills"><Reveal className="center-flex"><M.VendorUpload /></Reveal><div className="stack"><Stage w={760}><M.Inbox /></Stage></div></div></Sec><Sec eyebrow="Parser" title="Bill left. Fields right. You decide."><Stage w={760}><M.Parser /></Stage><div className="chiprow">{TEMPLATES.map((t) => <Link key={t} to="/industries">{t}</Link>)}</div></Sec></>],
  customers: () => [<Fit w={740}><M.Customer /></Fit>, <Sec eyebrow="Loyalty" title="Bronze to VIP." tone="tint"><G.Tiers /><div className="chiprow">{['Visit streak', 'Order count', 'Lifetime spend', 'Points balance', 'Tier reached', '→', 'Bonus points', 'Percent coupon', 'Fixed coupon', 'Free product', 'Coupon', 'Special offer'].map((t) => <span key={t}>{t}</span>)}</div></Sec>],
  'online-store': () => [<Film name="b" label="The website sells the same stock" />, <><Sec eyebrow="Your site" title="Our catalog, stock, tax, and order." tone="tint"><div className="split web"><Stage w={420}><M.Storefront ordered /></Stage><Reveal><ShopHero /></Reveal></div></Sec><Sec eyebrow="Fulfilment" title="Every order has a line to walk."><G.Fulfilment /><pre className="code">{'<script src="https://<api-host>/v1/storefront/sdk.js"></script>'}</pre></Sec></>],
  staff: () => [<Fit w={900}><M.Staff /></Fit>, <Sec eyebrow="Roles" title="Five rungs. Each sees its job." tone="tint"><G.Ladder /></Sec>],
  reports: () => [<Fit w={860}><M.DailyReport /></Fit>, <><Sec eyebrow="Directory" title="Every report, one tap." tone="tint"><ReportWall /></Sec><Sec eyebrow="Top sellers" title="What moved this week."><Reveal><div className="m card bigchart"><M.TopList /></div></Reveal></Sec></>],
  accounting: () => [<Fit w={820}><M.Accounts /></Fit>, <Sec eyebrow="Source" title="One sale writes five things." tone="tint"><G.MoneyFromSale /></Sec>],
};

export default function Feature({ slug }) {
  const i = FEATURES.findIndex((f) => f.slug === slug), f = FEATURES[i];
  const prev = FEATURES[(i + FEATURES.length - 1) % FEATURES.length], next = FEATURES[(i + 1) % FEATURES.length];
  const [hero, body] = VIEW[slug]();
  return <>
    <section className="phero"><G.HeroCanvas /><div className="wrap center"><Reveal><span className="pill"><M.Icon n={f.icon} s={14} />{f.name}</span></Reveal><Words as="h1" className="h1 sm" text={f.h1} /><Reveal d={.4}><p className="lead">{f.job}</p></Reveal><Reveal d={.5}><div className="cta"><Btn /></div></Reveal></div>
      <div className="wrap"><Reveal d={.35}>{hero}</Reveal></div></section>
    <section className="section"><div className="wrap bento">{f.caps.map(([ic, t, s], x) => <Reveal key={t} d={x * .07}><div className="cap"><span><M.Icon n={ic} s={22} /></span><b>{t}</b><small>{s}</small></div></Reveal>)}</div></section>
    {body}
    <section className="section"><div className="wrap"><div className="where"><Link to={`/${prev.slug}`}><small>Before</small><b><M.Icon n={prev.icon} />{prev.name}</b></Link><i /><div className="here"><small>You are here</small><b><M.Icon n={f.icon} />{f.name}</b></div><i /><Link to={`/${next.slug}`}><small>Next</small><b><M.Icon n={next.icon} />{next.name}</b></Link></div><div className="cta"><Btn /><Link className="textlink" to={`/${next.slug}`}>Next: {next.name} →</Link></div></div></section>
  </>;
}
