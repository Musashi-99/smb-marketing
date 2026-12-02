import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Icon } from '../mocks/mocks.jsx';

export const APP_SIGNUP_URL = '[OWNER FILLS THIS]';
export const APP_LOGIN_URL = '[OWNER FILLS THIS]';
const ease = [.16, 1, .3, 1];

export function Reveal({ children, d = 0, y = 36, className, style }) {
  return <motion.div className={className} style={style} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 1, delay: d, ease }}>{children}</motion.div>;
}
export function Words({ text, as = 'h2', className, d = 0 }) {
  const Tag = motion[as];
  return <Tag className={className} aria-label={text} initial="a" whileInView="b" viewport={{ once: true }} transition={{ staggerChildren: .055, delayChildren: d }}>
    {text.split(' ').map((w, i) => <span key={i} aria-hidden="true"><span className="wm"><motion.span style={{ display: 'inline-block' }} variants={{ a: { y: '110%' }, b: { y: 0, transition: { duration: 1, ease } } }}>{w}</motion.span></span>{' '}</span>)}
  </Tag>;
}
export function Head({ eyebrow, title }) {
  return <div className="head"><Reveal><span className="eyebrow">{eyebrow}</span></Reveal><Words text={title} className="h2" /></div>;
}
export function Btn({ to = '/start', children = 'Try SMB Ops', kind = '' }) {
  return <Link to={to} className={`btn ${kind}`}>{children}<span><Icon n="arrow" s={14} /></span></Link>;
}

/* Scales a fixed-width product screen to its container; swaps to a narrow layout on phones. */
export function Fit({ w = 900, narrow, children }) {
  const outer = useRef(null), inner = useRef(null);
  const [s, setS] = useState({ k: 1, h: undefined, small: false });
  useEffect(() => {
    const run = () => {
      if (!outer.current || !inner.current) return;
      const cw = outer.current.clientWidth, small = !!narrow && cw < 520;
      const k = Math.min(1, cw / (small ? narrow : w));
      setS({ k, h: inner.current.offsetHeight * k, small });
    };
    const ro = new ResizeObserver(run); ro.observe(outer.current); ro.observe(inner.current); run();
    return () => ro.disconnect();
  }, [w, narrow]);
  const base = s.small ? narrow : w;
  return <div ref={outer} style={{ width: '100%', maxWidth: w, height: s.h, marginInline: 'auto' }}><div ref={inner} style={{ width: base, transform: `scale(${s.k})`, transformOrigin: '0 0' }}>{typeof children === 'function' ? children(s.small) : children}</div></div>;
}

/* Steps 0..n-1 while on screen. */
export function useStep(n, ms = 1600, paused = false) {
  const ref = useRef(null), seen = useInView(ref, { margin: '-80px' }), calm = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => { if (!seen || paused || calm) return; const t = setInterval(() => setI((v) => (v + 1) % n), ms); return () => clearInterval(t); }, [seen, paused, calm, n, ms]);
  return [i, ref, setI];
}

export function Film({ name, label }) {
  const v = useRef(null); const [on, setOn] = useState(false);
  const auto = name === 'a';
  useEffect(() => {
    if (!auto || !v.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => { if (!v.current) return; if (e.isIntersecting) v.current.play().catch(() => {}); else v.current.pause(); }, { threshold: .35 });
    io.observe(v.current); return () => io.disconnect();
  }, [auto]);
  const toggle = () => (v.current.paused ? v.current.play() : v.current.pause());
  return <div className="film">
    <video ref={v} src={`./media/video-${name}.mp4`} poster={`./media/video-${name}.jpg`} muted playsInline loop={auto} preload="metadata" aria-label={label} onPlay={() => setOn(true)} onPause={() => setOn(false)} onClick={toggle} />
    <div className="film-ui"><button onClick={toggle}><Icon n={on ? 'pause' : 'play'} s={15} />{on ? 'Pause' : 'Play'}</button><button onClick={() => v.current.requestFullscreen?.()}>Full screen</button></div>
  </div>;
}
