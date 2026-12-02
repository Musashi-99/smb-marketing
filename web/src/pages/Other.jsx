import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { APP_SIGNUP_URL, Btn, Fit, Head, Reveal, Words } from '../ui/ui.jsx';
import * as G from '../graphics/graphics.jsx';
import * as M from '../mocks/mocks.jsx';
import { FEATURES, INDUSTRIES } from '../data.js';

function PHero({ pill, title, sub, cta = true }) {
  return <section className="phero"><G.HeroCanvas /><div className="wrap center"><Reveal><span className="pill">{pill}</span></Reveal><Words as="h1" className="h1 sm" text={title} />{sub && <Reveal d={.4}><p className="lead">{sub}</p></Reveal>}{cta && <Reveal d={.5}><div className="cta"><Btn /></div></Reveal>}</div></section>;
}

export function Product() {
  return <><PHero pill="The whole loop" title="Sell, stock, buy, bill, book. Connected." />
    <section className="night"><div className="wrap"><G.Loop3D /></div></section>
    <section className="section"><div className="wrap tiles">{FEATURES.map((f, i) => <Reveal key={f.slug} d={(i % 3) * .08}><Link to={`/${f.slug}`} className="tilecard"><span><M.Icon n={f.icon} s={24} /></span><b>{f.name}</b><small>{f.job}</small></Link></Reveal>)}</div></section>
    <section className="section tint"><div className="wrap"><Head eyebrow="Setup" title="Set up the shop once." /><Reveal><div className="m card setup"><div className="grid g3">{[['Business name', 'Northline Stores'], ['Tax ID', '[sample]'], ['Branch', 'Indiranagar'], ['Currency', 'INR · AED · USD'], ['Timezone', 'Per branch'], ['Invoice prefix', 'INV-'], ['Tax pricing', 'Inclusive ◉'], ['Security', 'Password · MFA · SSO'], ['Plan', 'Trial']].map(([l, v]) => <div className="field" key={l}><small>{l}</small><b>{v}</b></div>)}</div></div></Reveal></div></section>
    <section className="section"><div className="wrap"><Head eyebrow="Multi-currency" title="A branch abroad keeps its own money." /><div className="currencies">{[['Indiranagar', 'INR', '₹48,230', 'GST'], ['Dubai branch', 'AED', 'AED 6,415', 'VAT · TRN'], ['US branch', 'USD', '$1,904', 'Sales tax']].map(([b, c, v, t], i) => <Reveal key={c} d={i * .1}><div className="cur"><small>{b} · sample</small><b>{v}</b><span>{c} · {t}</span></div></Reveal>)}</div></div></section>
    <section className="section tint"><div className="wrap"><Head eyebrow="Coming next" title="Not live yet." /><div className="chiprow soon">{['Business Setup wizard', 'Automation Center', 'Advanced Analytics', 'Orders inbox', 'Customer Insights', 'Customer Service', 'AI Phone Agent', 'Receipts archive', 'Analytics board', 'Forecasting'].map((x) => <span key={x}>{x}</span>)}</div></div></section></>;
}

export function PlanCards() {
  const rows = [['Branches', '1', 'Unlimited'], ['SKUs', '20', 'Unlimited'], ['Users', '3', 'Unlimited'], ['Transactions / month', '500', 'Unlimited'], ['OCR pages / month', '50', 'Unlimited'], ['Invoice parsing', true, true], ['Vendor savings', false, true], ['Multi-location', false, true]];
  /* Free limits are the current seeded plan limits; ops can change them. */
  return <div className="plans">{[['Free', 1], ['Pro', 2]].map(([n, c], k) => <Reveal key={n} d={k * .12}><div className={`plan ${k ? 'pro' : ''}`}><h3 className="h3">{n}</h3><ul>{rows.map((r) => <li key={r[0]} className={r[c] === false ? 'off' : ''}><i>{r[c] === false ? '–' : <M.Icon n="check" s={13} />}</i>{r[0]}<b>{typeof r[c] === 'string' ? r[c] : r[c] ? 'On' : '—'}</b></li>)}</ul><Btn kind={k ? 'white' : ''} /></div></Reveal>)}</div>;
}
export function Pricing() {
  return <><PHero pill="Plans" title="Start on Free. Move to Pro when you have more than one branch." cta={false} />
    <section className="section"><div className="wrap"><PlanCards /><Reveal><div className="trial"><b>Start a trial · 30 days</b><div className="bar-t"><motion.i initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }} transition={{ duration: 2 }} />{[['7 days left', 76], ['3', 90], ['1', 97]].map(([l, x]) => <span key={l} style={{ left: `${x}%` }}>{l}</span>)}</div><small>Reminders at 7, 3 and 1 days left. When a trial ends, the account runs as Free until you upgrade.</small></div></Reveal></div></section></>;
}

export function Security() {
  const blocks = [
    ['user', 'People see their job.', 'Cashiers land on the till.', <G.Ladder />],
    ['till', 'The drawer is a session.', 'Opening cash, movements, a count at close.', <Fit w={900}><M.Staff /></Fit>],
    ['link', 'Vendor links are not accounts.', 'Signed, revocable, rotatable. Files scanned. Status checks never reveal whether a PO exists.', <div className="center-flex"><M.VendorUpload /></div>],
    ['shield', 'The audit log remembers.', 'Who did what, and when. Price overrides and untaxed sales get their own report.', <div className="m card audit">{[['09:02', 'Meera', 'Opened session · ₹2,000'], ['11:47', 'Meera', 'Manual discount · reason given'], ['13:15', 'Arun', 'Approved PO-1047'], ['18:30', 'Arun', 'Price override flagged'], ['21:04', 'Meera', 'Closed session · matched']].map(([t, w, a]) => <div className="li" key={t}><span className="mono">{t}</span><span className="chip blue">{w}</span><span>{a}</span></div>)}</div>],
  ];
  return <><PHero pill="Security" title="Access follows the job. The log follows the action." sub="Email and password, email verification, MFA, SSO." />
    {blocks.map(([ic, t, s, g], i) => <section key={t} className={`section ${i % 2 ? '' : 'tint'}`}><div className="wrap"><div className="head"><span className="bigic"><M.Icon n={ic} s={28} /></span><Words text={t} className="h2" /><p className="lead">{s}</p></div><Reveal>{g}</Reveal></div></section>)}</>;
}

export function Industries() {
  return <><PHero pill="Industries" title="The bill looks like your shop. The system underneath does not change." />
    <section className="section"><div className="wrap receipts">{INDUSTRIES.map((x, i) => <Reveal key={x.slug} d={(i % 5) * .08}><Link to={`/industries/${x.slug}`} style={{ '--a': x.accent }}><M.Receipt accent={x.accent} title={x.tpl.split(' /')[0]} lines={x.lines} style={{ width: 210 }} /><b>{x.emoji} {x.tpl}</b></Link></Reveal>)}</div></section></>;
}
export function Industry() {
  const { slug } = useParams(); const x = INDUSTRIES.find((i) => i.slug === slug) || INDUSTRIES[8];
  return <><section className="phero" key={x.slug}><div className="wrap split even"><div><Reveal><span className="pill">{x.emoji} {x.tpl}</span></Reveal><Words as="h1" className="h1 sm" text={`SMB Ops for a ${x.name}`} /><Reveal d={.4}><p className="lead">{x.line}.</p><div className="cta left"><Btn /></div></Reveal></div>
    <motion.div className="center-flex halo" style={{ '--a': x.accent }} initial={{ rotate: -8, y: 60, opacity: 0 }} animate={{ rotate: 2, y: 0, opacity: 1 }} transition={{ type: 'spring', damping: 14 }}><div style={{ zoom: 1.25, margin: '24px 0' }}><M.Receipt accent={x.accent} title={x.tpl.split(' /')[0]} lines={x.lines} /></div></motion.div></div></section>
    <section className="section"><div className="wrap tiles">{x.features.map((s, i) => { const f = FEATURES.find((q) => q.slug === s); return <Reveal key={s} d={i * .1}><Link to={`/${s}`} className="tilecard"><span style={{ background: x.accent }}><M.Icon n={f.icon} s={24} /></span><b>{f.name}</b><small>{f.job}</small></Link></Reveal>; })}</div></section></>;
}

export function Start() {
  const ready = APP_SIGNUP_URL.startsWith('http');
  return <section className="phero start"><G.HeroCanvas /><div className="wrap center"><Words as="h1" className="h1 sm" text="Open your shop on SMB Ops." /><div className="tiles">{[['till', 'The counter', 'Sell and close the drawer'], ['box', 'The stock', 'True at every branch'], ['user', 'The vendors', 'Order, receive, match bills']].map(([i, t, s], x) => <Reveal key={t} d={.3 + x * .1}><div className="tilecard"><span><M.Icon n={i} s={24} /></span><b>{t}</b><small>{s}</small></div></Reveal>)}</div><p className="lead">Start a trial: 30 days.</p><div className="cta">{ready ? <a className="btn" href={APP_SIGNUP_URL}>Create your shop<span><M.Icon n="arrow" s={14} /></span></a> : <span className="btn disabled">Signup link: [OWNER FILLS THIS]</span>}</div><p className="small">Free plan: 1 branch · 20 SKUs · 3 users · 500 transactions and 50 OCR pages a month.</p></div></section>;
}
