import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import Lenis from 'lenis';
import './fonts.css';
import './tokens.css';
import './mocks/mocks.css';
import './site.css';
import Home from './pages/Home.jsx';
import Feature from './pages/Feature.jsx';
import { Product, Pricing, Security, Industries, Industry, Start } from './pages/Other.jsx';
import { FEATURES } from './data.js';
import { APP_LOGIN_URL, Btn, Words } from './ui/ui.jsx';
import { Icon } from './mocks/mocks.jsx';

const Mark = () => <span className="logo"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0663fc" /><path d="M9 20.5c4 4 14 3 13-2s-12-1-12-6 9-5 12-2" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>SMB <em>Ops</em></span>;
const Login = () => (APP_LOGIN_URL.startsWith('http') ? <a href={APP_LOGIN_URL} className="login">Log in</a> : <span className="login" title="Login link: [OWNER FILLS THIS]">Log in</span>);

function Header() {
  const [menu, setMenu] = useState(false), [mob, setMob] = useState(false); const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  useEffect(() => { setMenu(false); setMob(false); }, [pathname]);
  return <header onMouseLeave={() => setMenu(false)}><nav>
    <Link to="/" aria-label="SMB Ops home"><Mark /></Link>
    <div className={`links ${mob ? 'open' : ''}`}><button aria-expanded={menu} onClick={() => setMenu(!menu)} onMouseEnter={() => setMenu(true)}>Product ▾</button><NavLink to="/industries">Industries</NavLink><NavLink to="/pricing">Pricing</NavLink><NavLink to="/security">Security</NavLink></div>
    <div className="acts"><Login /><Btn /><button className="burger" aria-label="Menu" onClick={() => setMob(!mob)}><Icon n="menu" s={20} /></button></div>
    <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
  </nav>
    <AnimatePresence>{menu && <motion.div className="mega" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}><Link to="/product"><span><Icon n="swap" s={18} /></span>The whole loop</Link>{FEATURES.map((f) => <Link key={f.slug} to={`/${f.slug}`}><span><Icon n={f.icon} s={18} /></span>{f.name}</Link>)}</motion.div>}</AnimatePresence>
  </header>;
}
function Footer() {
  return <><section className="close"><div className="wrap center"><Words text="Open the shop on SMB Ops." className="h1 sm" /><div className="cta"><Btn kind="white" /><Login /></div></div></section>
    <footer className="wrap"><div><Mark /><p>The till, the stock, vendor bills and the books for a multi-branch shop.</p></div><div className="cols">{FEATURES.map((f) => <Link key={f.slug} to={`/${f.slug}`}>{f.name}</Link>)}<Link to="/industries">Industries</Link><Link to="/pricing">Pricing</Link><Link to="/security">Security</Link></div><p className="legal">© {new Date().getFullYear()} SMB Ops Suite · Screens are illustrations with sample data.</p></footer></>;
}

let lenis;
function Shell() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    lenis = new Lenis({ lerp: .1 }); let id; const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null; };
  }, []);
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0);
    const f = FEATURES.find((x) => `/${x.slug}` === pathname);
    const name = f?.name || pathname.split('/').filter(Boolean).map((s) => s[0].toUpperCase() + s.slice(1)).join(' · ');
    document.title = pathname === '/' ? 'SMB Ops Suite — counter, stock, and books' : `${name} · SMB Ops Suite`;
  }, [pathname]);
  return <><Header /><motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .5 }}><Routes>
    <Route path="/" element={<Home />} /><Route path="/product" element={<Product />} />
    {FEATURES.map((f) => <Route key={f.slug} path={`/${f.slug}`} element={<Feature key={f.slug} slug={f.slug} />} />)}
    <Route path="/industries" element={<Industries />} /><Route path="/industries/:slug" element={<Industry />} />
    <Route path="/pricing" element={<Pricing />} /><Route path="/security" element={<Security />} /><Route path="/start" element={<Start />} />
    <Route path="*" element={<Home />} />
  </Routes></motion.main><Footer /></>;
}
createRoot(document.getElementById('root')).render(<StrictMode><HashRouter><MotionConfig reducedMotion="user"><Shell /></MotionConfig></HashRouter></StrictMode>);
