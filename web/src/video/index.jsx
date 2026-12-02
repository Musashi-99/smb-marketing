import { AbsoluteFill, Composition, Sequence, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/fonts';
import * as M from '../mocks/mocks.jsx';
import '../tokens.css';

loadFont({ family: 'Geist', url: staticFile('geist.woff2'), weight: '100 900' });
loadFont({ family: 'Geist Mono', url: staticFile('geist-mono.woff2'), weight: '100 900' });

const FPS = 30;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
/* progress 0..1 between two times in seconds, local to the scene */
const useT = () => { const f = useCurrentFrame(); return { s: f / FPS, p: (a, b) => interpolate(f / FPS, [a, b], [0, 1], clamp) }; };

function Pop({ at = 0, children, style, from = 60 }) {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const k = spring({ frame: f - at * fps, fps, config: { damping: 18, mass: .8 } });
  return <div style={{ opacity: Math.min(1, k * 1.4), transform: `translateY(${(1 - k) * from}px) scale(${.94 + k * .06})`, ...style }}>{children}</div>;
}
/* A product screen at `w` design pixels, scaled by `k`, with a slow push-in. */
function Screen({ w, k = 1, children, tilt = 8 }) {
  const f = useCurrentFrame(), { fps, durationInFrames } = useVideoConfig();
  const inn = spring({ frame: f, fps, config: { damping: 20 } });
  const push = interpolate(f, [0, durationInFrames], [1, 1.035], clamp);
  return <div style={{ width: w, zoom: k, transform: `perspective(1800px) rotateX(${(1 - inn) * tilt}deg) translateY(${(1 - inn) * 50}px) scale(${push})`, opacity: Math.min(1, inn * 1.5) }}>{children}</div>;
}
const Cursor = ({ x, y, click }) => <div style={{ position: 'absolute', left: x, top: y, zIndex: 9 }}><div style={{ position: 'absolute', left: -22, top: -22, width: 44, height: 44, borderRadius: 99, background: '#0663fc', opacity: click ? .3 : 0, transform: `scale(${click ? 1.3 : .4})` }} /><svg width="30" height="30" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-4 7z" fill="#0b1220" stroke="#fff" strokeWidth="1.6" /></svg></div>;
const Toast = ({ at, color = '#12b76a', title, sub, style }) => <Pop at={at} style={{ position: 'absolute', zIndex: 8, ...style }}><div style={{ display: 'flex', gap: 14, alignItems: 'center', background: '#fff', borderRadius: 18, padding: '14px 24px 14px 14px', boxShadow: '0 24px 50px #10182833', fontSize: 19 }}><span style={{ width: 44, height: 44, borderRadius: 13, background: color }} /><div><b>{title}</b><div style={{ color: '#667085', fontSize: 15 }}>{sub}</div></div></div></Pop>;

function Scene({ n, total, caption, children }) {
  const f = useCurrentFrame(), { durationInFrames } = useVideoConfig();
  const o = interpolate(f, [0, 8, durationInFrames - 8, durationInFrames], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ opacity: o }}>
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', bottom: 100 }}>{children}</AbsoluteFill>
    <div style={{ position: 'absolute', bottom: 30, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}><Pop at={.15} from={24}><div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '15px 30px 15px 16px', borderRadius: 99, background: '#0b1220', color: '#fff', fontSize: 25, fontWeight: 500, letterSpacing: '-.02em' }}><span style={{ font: '500 15px Geist Mono', background: '#0663fc', borderRadius: 99, padding: '8px 13px' }}>{n}/{total}</span>{caption}</div></Pop></div>
  </AbsoluteFill>;
}
function EndCard() {
  return <AbsoluteFill style={{ background: 'radial-gradient(70% 90% at 50% 110%,#16b9ed,#0663fc 45%,#06398f)', alignItems: 'center', justifyContent: 'center', color: '#fff', gap: 36 }}>
    <Pop><div style={{ fontSize: 76, fontWeight: 600, letterSpacing: '-.05em' }}>Open the shop on SMB Ops.</div></Pop>
    <Pop at={.35}><div style={{ background: '#fff', color: '#0663fc', borderRadius: 99, padding: '22px 46px', fontSize: 34, fontWeight: 600 }}>Try SMB Ops →</div></Pop>
  </AbsoluteFill>;
}
function Film({ scenes, end }) {
  let at = 0;
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: 'linear-gradient(180deg,#d3e8ff,#f5f8fd 70%)', fontFamily: 'Geist', color: '#0b1220' }}>
    <style>{'.vid *{transition:none!important}'}</style>
    {[[-10, 380, 520], [980, -80, 420]].map(([x, y, r], i) => <div key={i} style={{ position: 'absolute', left: x + Math.sin(f / 90 + i) * 60, top: y, width: r, height: r, borderRadius: '50%', background: 'radial-gradient(closest-side,#16b9ed55,#0000)' }} />)}
    <div className="vid">{scenes.map(([sec, caption, C], i) => { const from = at; at += sec * FPS; return <Sequence key={i} from={from} durationInFrames={sec * FPS}><Scene n={i + 1} total={scenes.length} caption={caption}><C /></Scene></Sequence>; })}</div>
    <Sequence from={at} durationInFrames={end * FPS}><EndCard /></Sequence>
  </AbsoluteFill>;
}

/* ---------- Video A: open to close ---------- */
const A = [
  [4, 'Morning. Alerts waiting, drawer still closed.', () => <Screen w={1060} k={1}><M.Dashboard session={false} grow={useT().p(.2, 2)} /></Screen>],
  [5, 'Meera opens the register with ₹2,000.', () => { const { s, p } = useT(); const amt = ['', '2', '20', '200', '2,000'][Math.min(4, Math.floor(p(.8, 2.2) * 4.99))]; return <><Screen w={1060} tilt={0}><M.OpenSession amount={amt} pressed={s > 3.2 && s < 3.5} /></Screen>{s > 3.9 && <Toast at={3.9} title="Session open" sub="Meera · Indiranagar" style={{ top: 80, right: 60 }} />}<Cursor x={interpolate(p(2.2, 3.1), [0, 1], [980, 650])} y={interpolate(p(2.2, 3.1), [0, 1], [560, 422])} click={s > 3.2 && s < 3.5} /></>; }],
  [8, 'Tap two products. The cart and tax follow.', () => { const { s, p } = useT(); return <><Screen w={940} k={1.2}><M.POS items={s > 4.2 ? 2 : s > 2 ? 1 : 0} /></Screen><Cursor x={interpolate(p(.8, 1.9) + p(3, 4.1), [0, 1, 2], [900, 215, 365])} y={interpolate(p(.8, 1.9), [0, 1], [560, 280])} click={(s > 1.95 && s < 2.25) || (s > 4.15 && s < 4.45)} /></>; }],
  [8, 'A UPI QR on screen, then the payment is recorded.', () => { const { s } = useT(); return <Screen w={940} k={1.2}><M.POS items={2} stage={s > 5 ? 'paid' : 'upi'} /></Screen>; }],
  [4, 'The receipt, with tax and QR.', () => <Pop from={420}><div style={{ zoom: 1.5 }}><M.Receipt /></div></Pop>],
  [5, 'Stock ticks down. Reserved stays visible.', () => { const { s } = useT(); return <><Screen w={960} k={1.17}><M.Inventory onHand={s > 2 ? 12 : 13} alert={false} suggest={false} /></Screen>{s > 2.1 && <Toast at={2.1} color="#0663fc" title="Filter coffee 13 → 12" sub="Reserved 3 · from sale INV-2048" style={{ top: 40, right: 60 }} />}</>; }],
  [4, 'Available drops under the reorder point.', () => <><Screen w={960} k={1.17} tilt={0}><M.Inventory suggest={false} /></Screen><Toast at={.8} color="#dc6803" title="Low stock alert" sub="Filter coffee 250g · 9 available, reorder at 10" style={{ top: 40, right: 60 }} /></>],
  [4, 'SMB Ops suggests what to reorder.', () => { const { s } = useT(); return <><Screen w={960} k={1.17} tilt={0}><M.Inventory /></Screen><Cursor x={s > 1.6 ? 1060 : 1180} y={s > 1.6 ? 520 : 640} click={s > 2.4 && s < 2.8} /></>; }],
  [6, 'The purchase order goes to the vendor.', () => { const { s } = useT(); return <><Screen w={880} k={1.3}><M.PurchaseOrder sent={s > 3} /></Screen>{s > 3.2 && <Toast at={3.2} title="PO-1042 sent" sub="Hampi Dry Goods" style={{ top: 40, right: 60 }} />}</>; }],
  [8, 'The vendor uploads on a phone. It lands in Invoice Inbox.', () => { const { s, p } = useT(); return <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}><Pop><div style={{ zoom: 1.15 }}><M.VendorUpload p={p(.8, 3.2)} /></div></Pop><Pop at={3.4}><div style={{ width: 760, zoom: 1.08 }}><M.Inbox step={s > 6 ? 2 : s > 4.8 ? 1 : 0} /></div></Pop></div>; }],
  [6, 'The parser reads the bill. Staff check the lines.', () => { const { s, p } = useT(); return <Screen w={800} k={1.4}><M.Parser n={Math.floor(p(.6, 3.8) * 5.99)} converted={s > 4.8} /></Screen>; }],
  [6, 'Evening. Revenue, tax and drawer on one report.', () => <Screen w={880} k={1.28}><M.DailyReport grow={useT().p(.3, 2.8)} /></Screen>],
];

/* ---------- Video B: the website sells the same stock ---------- */
const Stock = ({ on, res }) => <div className="m" style={{ display: 'flex', gap: 16 }}>{[['On hand', on], ['Reserved', res], ['Available', on - res]].map(([l, v]) => <div key={l} className="card kpi" style={{ width: 190, textAlign: 'center' }}><small>{l}</small><b style={{ fontSize: 56 }}>{v}</b></div>)}</div>;
const B = [
  [7, 'A shopper adds filter coffee on your website.', () => { const { s } = useT(); return <><Screen w={430} k={1.38}><M.Storefront count={s > 3.6 ? 2 : s > 1.8 ? 1 : 0} /></Screen><Cursor x={480} y={235} click={(s > 1.8 && s < 2.1) || (s > 3.6 && s < 3.9)} /></>; }],
  [8, 'The web quote matches the till. ₹672 and ₹672.', () => <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>{[['Website quote', 0], ['Counter cart', .5]].map(([t, at]) => <Pop key={t} at={at}><div style={{ width: 470, background: '#fff', borderRadius: 30, padding: 38, boxShadow: '0 30px 70px #10182826' }}><div style={{ font: '500 18px Geist Mono', color: '#667085' }}>{t.toUpperCase()}</div>{[['Filter coffee × 2', '₹640'], ['GST 5%', '₹32']].map(([a, b]) => <div key={a} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 27, marginTop: 22 }}><span>{a}</span><span>{b}</span></div>)}<div style={{ borderTop: '2px dashed #d0d5dd', marginTop: 26, paddingTop: 18, fontSize: 96, fontWeight: 600, letterSpacing: '-.06em', color: '#0663fc' }}>₹672</div></div></Pop>)}</div>],
  [6, 'Order placed. The stock is reserved.', () => { const { s } = useT(); return <div style={{ display: 'grid', gap: 40, justifyItems: 'center' }}><Pop><div style={{ fontSize: 44, fontWeight: 600 }}>{s > 2 ? '✓ Order #318 placed' : 'Placing order…'}</div></Pop><Pop at={.3}><div style={{ zoom: 1.4 }}><Stock on={12} res={s > 2.3 ? 5 : 3} /></div></Pop></div>; }],
  [9, 'Staff mark it packed, out for delivery, delivered.', () => { const { s } = useT(); return <Screen w={860} k={1.3}><M.FulfilBoard step={s > 6.5 ? 4 : s > 4.5 ? 3 : s > 2.5 ? 2 : s > 1 ? 1 : 0} /></Screen>; }],
  [5, 'On delivery, reserved becomes a real deduction.', () => { const { s } = useT(); return <div style={{ zoom: 1.6 }}><Stock on={s > 1.8 ? 10 : 12} res={s > 1.8 ? 3 : 5} /></div>; }],
];

/* ---------- Video C: vendor bill ---------- */
const C = [
  [5, 'It starts with a purchase order.', () => <Screen w={880} k={1.3}><M.PurchaseOrder sent /></Screen>],
  [7, 'The vendor opens a link, drops a PDF, gets a receipt code.', () => <Screen w={250} k={1.35}><M.VendorUpload p={useT().p(1.2, 4.5)} /></Screen>],
  [5, 'The inbox row moves from scanning to triage.', () => { const { s } = useT(); return <Screen w={800} k={1.4}><M.Inbox step={s > 2.8 ? 2 : s > 1 ? 1 : 0} /></Screen>; }],
  [7, 'Bill on one side, HSN lines on the other.', () => <Screen w={800} k={1.4}><M.Parser n={Math.floor(useT().p(.5, 3.5) * 5.99)} /></Screen>],
  [5, 'Staff convert it. Payables shows the amount.', () => { const { s } = useT(); return s < 1.8 ? <div style={{ width: 800, zoom: 1.4 }}><M.Parser converted={s > .7} /></div> : <Pop at={1.8}><div style={{ width: 820, zoom: 1.35 }}><M.Payables /></div></Pop>; }],
];

const FILMS = [['a', A, 4], ['b', B, 3], ['c', C, 3]].map(([id, scenes, end]) => ({ id, frames: (scenes.reduce((n, x) => n + x[0], 0) + end) * FPS, View: () => <Film scenes={scenes} end={end} /> }));
registerRoot(() => <>{FILMS.map((x) => <Composition key={x.id} id={x.id} component={x.View} width={1280} height={720} fps={FPS} durationInFrames={x.frames} />)}</>);
