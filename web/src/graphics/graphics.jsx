import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { loopScene, heroScene } from '../three/scenes.js';
import { Icon, TIERS, FLOW } from '../mocks/mocks.jsx';
import { useStep } from '../ui/ui.jsx';

function useScene(make) {
  const ref = useRef(null);
  useEffect(() => { try { return make(ref.current); } catch { return undefined; } }, []);
  return ref;
}
export function HeroCanvas() { return <div className="hero-canvas" ref={useScene(heroScene)} aria-hidden="true" />; }

export const LOOP = [['Catalog', 'tag', 'Products, variants, tax, photos'], ['Sell', 'till', 'Counter and website, same price'], ['Stock', 'box', 'On hand, reserved, moving, counted'], ['Buy', 'cart', 'Ask, quote, order, receive'], ['Bill', 'doc', 'Vendor invoice, inbox, OCR'], ['Books', 'book', 'Ledger posted from the work'], ['Report', 'chart', 'The day, the tax, the stock']];
export function Loop3D() {
  const [paused, setPaused] = useState(false);
  const [i, wrap, setI] = useStep(LOOP.length, 2600, paused);
  const active = useRef(0); active.current = i;
  const ref = useScene((el) => loopScene(el, LOOP.length, () => active.current));
  return <div className="loop" ref={wrap}>
    <div className="loop-stage"><div className="loop-canvas" ref={ref} aria-hidden="true" />
      {LOOP.map(([n, ic], x) => <button key={n} data-node={x} className={`node-tag ${x === i ? 'on' : ''}`} onClick={() => { setI(x); setPaused(true); }}><Icon n={ic} s={14} />{n}</button>)}</div>
    <div className="loop-foot"><motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><b>{LOOP[i][0]}</b> {LOOP[i][2]}</motion.p>
      <button className="pill-dark" onClick={() => setPaused(!paused)}><Icon n={paused ? 'play' : 'pause'} s={14} />{paused ? 'Play' : 'Pause'}</button></div>
  </div>;
}

function Wire({ d, dash, pulse = true, dur = 3 }) {
  return <g><motion.path d={d} fill="none" stroke="#c3d6fb" strokeWidth="2.5" strokeDasharray={dash} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />{pulse && <circle r="5" fill="#0663fc"><animateMotion dur={`${dur}s`} repeatCount="indefinite" path={d} /></circle>}</g>;
}
function Node({ x, y, w = 150, label, icon, hot, bad, i = 0 }) {
  const fill = hot ? '#0663fc' : bad ? '#fef2f2' : '#fff', ink = hot ? '#fff' : bad ? '#d92d20' : '#0b1220';
  return <g transform={`translate(${x} ${y})`}><motion.g initial={{ opacity: 0, scale: .7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: .08 * i, type: 'spring', stiffness: 160, damping: 16 }}>
    <rect x={-w / 2} y="-27" width={w} height="54" rx="16" fill={fill} stroke={hot ? '#0663fc' : '#e4e7ec'} style={{ filter: 'drop-shadow(0 8px 14px #10182818)' }} />
    {icon && <g transform={`translate(${-w / 2 + 14} -9)`} color={hot ? '#fff' : '#0663fc'}><Icon n={icon} s={18} /></g>}
    <text x={icon ? 13 : 0} y="5" textAnchor="middle" fill={ink} fontSize="13.5" fontWeight="600">{label}</text></motion.g></g>;
}
const Svg = ({ vb, label, children, min = 720, max }) => <div className="scroller"><svg viewBox={vb} role="img" aria-label={label} style={{ display: 'block', width: '100%', minWidth: min, maxWidth: max, marginInline: 'auto', height: 'auto', overflow: 'visible', fontFamily: 'var(--font)' }}>{children}</svg></div>;

export function Procurement() {
  return <Svg vb="0 0 1100 270" min={860} label="Requisition, RFQ, purchase order, goods receipt, vendor invoice, approval if needed, payable, payment recorded. Goods receipt can send a vendor return.">
    <Wire d="M100 40 H1000" dur={5} /><Wire d="M1000 40 C1098 40 1098 220 1000 220 H430" dur={4} /><Wire d="M775 40 V130" dash="6 6" pulse={false} />
    {[['Requisition', 'doc'], ['RFQ', 'swap'], ['Purchase order', 'cart'], ['Receive (GRN)', 'box'], ['Vendor invoice', 'doc']].map(([l, ic], i) => <Node key={l} i={i} x={100 + i * 225} y={40} w={180} label={l} icon={ic} hot={i === 2} />)}
    <Node i={5} x={895} y={220} w={190} label="Approval if needed" icon="shield" /><Node i={6} x={660} y={220} label="Payable" icon="clock" /><Node i={7} x={430} y={220} w={195} label="Payment recorded" icon="check" hot />
    <Node i={8} x={775} y={130} w={170} label="Vendor return" icon="swap" bad />
  </Svg>;
}
export function Fulfilment() {
  const [s, ref] = useStep(5, 1300);
  return <div ref={ref}><Svg vb="0 0 1100 215" min={820} label="Placed, confirmed, packed, out for delivery, delivered. Branches: cancel before dispatch, delivery failed, returned.">
    <line x1="100" y1="40" x2="1000" y2="40" stroke="#dce8ff" strokeWidth="6" strokeLinecap="round" />
    <motion.line x1="100" y1="40" y2="40" stroke="#0663fc" strokeWidth="6" strokeLinecap="round" initial={{ x2: 101 }} animate={{ x2: 101 + s * 225 }} />
    <Wire d="M325 40 V170" dash="5 6" pulse={false} /><Wire d="M775 40 V170" dash="5 6" pulse={false} /><Wire d="M1000 40 V170" dash="5 6" pulse={false} />
    {FLOW.map((f, i) => <Node key={f} i={i} x={100 + i * 225} y={40} w={170} label={f} hot={i <= s} />)}
    <Node x={325} y={170} w={210} label="Cancel before dispatch" bad /><Node x={775} y={170} label="Delivery failed" bad /><Node x={1000} y={170} label="Returned" bad />
  </Svg></div>;
}
export function StockMath() {
  const cells = (n, c) => <div className="units">{Array.from({ length: 12 }, (_, i) => <motion.i key={i} className={c(i)} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .05 + n * .35, type: 'spring' }} />)}</div>;
  return <div className="math" aria-label="12 on hand minus 3 reserved equals 9 available">
    <div className="tile">{cells(0, () => 'full')}<b>12</b><span>On hand</span></div><em>−</em>
    <div className="tile">{cells(1, (i) => (i < 3 ? 'res' : ''))}<b style={{ color: 'var(--amber)' }}>3</b><span>Reserved online</span></div><em>=</em>
    <div className="tile hot">{cells(2, (i) => (i < 3 ? '' : 'full'))}<b>9</b><span>Available to sell</span></div></div>;
}
export function MoneyFromSale() {
  const out = [['Receipt', 'doc', 130, 50], ['Stock down', 'box', 110, 250], ['Drawer up', 'cash', 400, 335], ['Tax report', 'chart', 690, 250], ['Journal', 'book', 670, 50]];
  return <Svg vb="0 0 800 370" min={560} max={860} label="One sale writes a receipt, stock down, drawer up, tax report and journal">
    {out.map(([l, , x, y], i) => <Wire key={l} d={`M400 160 Q${(400 + x) / 2} ${y < 160 ? 180 : 140} ${x} ${y}`} dur={1.6 + i * .15} />)}
    {[0, 1.2].map((d) => <motion.circle key={d} cx="400" cy="160" fill="none" stroke="#0663fc" initial={{ r: 60, opacity: .5 }} animate={{ r: [60, 120], opacity: [.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: d }} />)}
    <circle cx="400" cy="160" r="62" fill="#0663fc" /><text x="400" y="156" textAnchor="middle" fill="#fff" fontSize="24" fontWeight="600">Sale</text><text x="400" y="180" textAnchor="middle" fill="#cfe0ff" fontSize="13" fontFamily="var(--mono)">₹393.75</text>
    {out.map(([l, ic, x, y], i) => <Node key={l} i={i} x={x} y={y} w={165} label={l} icon={ic} />)}
  </Svg>;
}
export const ROLES = [['Owner', 'Whole business', 'Everything, including other owners'], ['Admin', 'Whole business', 'Runs it under the owner'], ['Branch manager', 'One branch', 'Stock, sales, people'], ['Cashier', 'One branch', 'The till. Not the back office'], ['Staff', 'One branch', 'Limited back-of-house']];
export function Ladder() {
  return <div className="ladder">{ROLES.map(([r, s, t], i) => <motion.div key={r} className="rung" style={{ '--i': i }} initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .1, type: 'spring', stiffness: 90 }}><b>{r}</b><span>{t}</span><em>{s}</em></motion.div>)}</div>;
}
export function Tiers() {
  const [s, ref] = useStep(5, 1200);
  return <div className="tiers" ref={ref}>{TIERS.map((t, i) => <div key={t} className={i <= s ? 'on' : ''} style={{ height: 80 + i * 40 }}><b>★</b><span>{t}</span></div>)}</div>;
}
export function Pipeline() {
  const steps = [['Requisition', 'REQ-88', 'Coffee × 24'], ['RFQ', 'RFQ-41', '2 vendors'], ['Purchase order', 'PO-1042', '₹6,720'], ['Receive', 'GRN-509', '64 of 64'], ['Vendor invoice', 'HDG/26/518', 'Matched']];
  const [s, ref] = useStep(5, 1400);
  return <div ref={ref}><div className="pipe">{steps.map(([n, id, v], i) => <motion.div key={n} className={`doc ${i === s ? 'on' : i < s ? 'done' : ''}`} animate={{ y: i === s ? -14 : 0 }}><span>{i < s ? <Icon n="check" s={14} /> : i + 1}</span><b>{n}</b><i /><i /><code>{id}</code><em>{v}</em></motion.div>)}</div>
    <div className="approval"><span className="dotpulse" /><b>Approvals</b> PO-1047 · ₹1,24,000 is over the manager’s limit → sent to owner<span className="chips"><u>Approve</u><u className="g">Reject</u></span></div></div>;
}
