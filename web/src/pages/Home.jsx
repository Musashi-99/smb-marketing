import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Btn, Fit, Film, Head, Reveal, Words, useStep } from '../ui/ui.jsx';
import { HeroCanvas, Loop3D, Procurement, StockMath, MoneyFromSale, Pipeline, Tiers, Fulfilment } from '../graphics/graphics.jsx';
import { Dashboard, POS, Receipt, Inventory, VendorUpload, Inbox, Parser, Storefront, FulfilBoard, Customer, DailyReport, Accounts, Icon } from '../mocks/mocks.jsx';
import { REPORTS, INDUSTRIES } from '../data.js';
import { PlanCards } from './Other.jsx';

function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const p = useSpring(useTransform(scrollY, [0, 520], [0, 1]), { stiffness: 90, damping: 24 });
  const rotateX = useTransform(p, [0, 1], [22, 0]), scale = useTransform(p, [0, 1], [.93, 1]);
  const l = useTransform(p, [0, 1], [30, -60]), r = useTransform(p, [0, 1], [60, -90]);
  return <section className="hero" ref={ref}>
    <HeroCanvas />
    <div className="wrap center">
      <Reveal><span className="pill"><span className="dotpulse" />Counter · Stock · Vendors · Books</span></Reveal>
      <Words as="h1" className="h1" text="Run the counter, the stockroom, and the books in one place." d={.15} />
      <Reveal d={.6}><p className="lead">One live system for a shop with a till, a storeroom, and vendors.</p></Reveal>
      <Reveal d={.75}><div className="cta"><Btn /><button className="btn light" onClick={() => document.getElementById('film').scrollIntoView({ behavior: 'smooth' })}>See it work<span><Icon n="play" s={12} /></span></button></div></Reveal>
    </div>
    <div className="stage3d wrap">
      <motion.div style={{ rotateX, scale, transformOrigin: '50% 0' }}><Fit w={1060}><Dashboard /></Fit></motion.div>
      <motion.div className="float f1" style={{ y: l }}><span className="ic green"><Icon n="check" /></span><div><b>Payment recorded</b><small>UPI · ₹393.75</small></div></motion.div>
      <motion.div className="float f2" style={{ y: r }}><span className="ic amber"><Icon n="bell" /></span><div><b>Low stock</b><small>Milk bread · 2 left</small></div></motion.div>
    </div>
  </section>;
}

function FilmSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [.74, 1]), radius = useTransform(scrollYProgress, [0, 1], [48, 20]);
  return <section className="section" id="film" ref={ref}><Head eyebrow="See it work" title="Open to close, in one minute." />
    <motion.div className="film-grow wrap" style={{ scale, borderRadius: radius }}><Film name="a" label="Open to close: a day at Northline Stores" /></motion.div></section>;
}

function Counter() {
  const stages = [[0, 'cart'], [1, 'cart'], [2, 'cart'], [2, 'upi'], [2, 'paid']];
  const [i, ref] = useStep(5, 1500);
  return <section className="section" ref={ref}><div className="wrap"><Head eyebrow="Sell" title="Ring it up. Stock and drawer move with it." />
    <div className="split pos"><Reveal><Fit w={880} narrow={400}>{(small) => <POS items={stages[i][0]} stage={stages[i][1]} narrow={small} />}</Fit></Reveal>
      <Reveal d={.2} className="receipt-col"><motion.div animate={{ y: i === 4 ? -6 : 18, rotate: i === 4 ? 0 : 3 }}><Receipt /></motion.div></Reveal></div>
    <div className="cta"><Btn to="/pos" kind="dark">Try the counter</Btn><Link className="textlink" to="/start">Try SMB Ops</Link></div></div></section>;
}

function Online() {
  const [s, ref] = useStep(5, 1500);
  return <section className="section sky" ref={ref}><div className="wrap"><Head eyebrow="Online" title="Same catalog. Your website too." />
    <div className="split web"><Reveal><Fit w={420}><Storefront ordered /></Fit></Reveal><Reveal d={.15}><Fit w={720}><FulfilBoard step={s} /></Fit></Reveal></div>
    <Reveal><Fulfilment /></Reveal><div className="cta"><Btn to="/online-store" kind="dark">See the online store</Btn></div></div></section>;
}

function Bills() {
  const [s, ref] = useStep(5, 1300);
  return <section className="section" ref={ref}><div className="wrap"><Head eyebrow="Vendor bills" title="They upload. You check. Nobody retypes." />
    <div className="bills"><Reveal className="center-flex"><VendorUpload p={Math.min(1, s / 2)} /></Reveal><div className="stack"><Reveal d={.15}><Fit w={760}><Inbox step={[0, 1, 2, 2, 4][s]} /></Fit></Reveal><Reveal d={.25}><Fit w={680}><Parser n={[0, 1, 3, 5, 5][s]} converted={s === 4} /></Fit></Reveal></div></div></div></section>;
}

export function ReportWall() {
  const [i, ref] = useStep(REPORTS.length, 700);
  return <div ref={ref}><div className="reportwall">{REPORTS.map((r, x) => <Link key={r} to="/reports" className={x === i ? 'on' : ''}>{r}</Link>)}</div><Reveal><Fit w={900}><DailyReport /></Fit></Reveal></div>;
}

export function IndustryRail() {
  return <div className="marquee"><div>{[...INDUSTRIES, ...INDUSTRIES].map((x, i) => <Link key={i} to={`/industries/${x.slug}`} className="ind" style={{ '--a': x.accent }} tabIndex={i >= INDUSTRIES.length ? -1 : 0}><span>{x.emoji}</span><b>{x.tpl}</b><small>{x.line}</small></Link>)}</div></div>;
}

export default function Home() {
  return <>
    <Hero />
    <FilmSection />
    <section className="night"><div className="wrap"><Head eyebrow="One loop" title="Seven moves. One set of numbers." /><Loop3D /></div></section>
    <Counter />
    <section className="section tint"><div className="wrap"><Head eyebrow="Stock" title="What the shelf says. What the screen says." /><StockMath /><Reveal><Fit w={940}><Inventory /></Fit></Reveal></div></section>
    <section className="section"><div className="wrap"><Head eyebrow="Buy" title="Buying without a group chat." /><Pipeline /><div style={{ marginTop: 56 }}><Procurement /></div><div className="cta"><Btn to="/purchasing" kind="dark">See purchasing</Btn></div></div></section>
    <Online />
    <Bills />
    <section className="section sky"><div className="wrap"><Head eyebrow="Customers" title="Visits become tiers." /><div className="split even"><Reveal><Fit w={620}><Customer /></Fit></Reveal><Reveal d={.15}><Tiers /></Reveal></div></div></section>
    <section className="section"><div className="wrap"><Head eyebrow="Reports" title="The day, the tax, the drawer." /><ReportWall /></div></section>
    <section className="section tint"><div className="wrap"><Head eyebrow="Books" title="One sale writes five things." /><MoneyFromSale /><div className="split even" style={{ marginTop: 48 }}><Reveal><Fit w={680}><Accounts /></Fit></Reveal><Reveal d={.15}><h3 className="h3">Posted from the sale.<br /><span className="grad">Not typed in later.</span></h3></Reveal></div></div></section>
    <section className="section"><div className="wrap"><Head eyebrow="Your kind of shop" title="The bill looks like your shop." /></div><IndustryRail /></section>
    <section className="section tint"><div className="wrap"><Head eyebrow="Plans" title="Start free. Grow into Pro." /><PlanCards /></div></section>
  </>;
}
