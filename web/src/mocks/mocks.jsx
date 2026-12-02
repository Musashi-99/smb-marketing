import './mocks.css';

export const inr = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const PATHS = {
  till: 'M4 5h16v10H4zM9 20h6M12 15v5', home: 'M4 11l8-7 8 7M6 10v10h12V10', box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  cart: 'M3 4h2l2 11h11l2-8H6M9 20h.01M17 20h.01', doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', book: 'M5 4h13v16H5zM9 4v16',
  chart: 'M5 20V10M12 20V4M19 20v-7', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6', globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  tag: 'M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01', check: 'M5 13l4 4L19 7', arrow: 'M5 12h14M13 6l6 6-6 6', up: 'M12 16V4M7 9l5-5 5 5M5 20h14',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', lock: 'M6 11h12v9H6zM9 11V8a3 3 0 016 0v3', link: 'M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2', play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', menu: 'M4 7h16M4 12h16M4 17h16', cash: 'M3 7h18v10H3zM12 10a2 2 0 100 4 2 2 0 000-4z', swap: 'M7 7h12l-3-3M17 17H5l3 3', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', bell: 'M7 17V11a5 5 0 0110 0v6l2 1H5zM10 21h4',
};
export const Icon = ({ n, s = 16 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: 'none' }}><path d={PATHS[n]} /></svg>
);

export function Win({ url, children, style, tag = 'Sample data' }) {
  return <div className="m win" style={style}><div className="bar"><i /><i /><i /><span>{url}</span><em>{tag}</em></div>{children}</div>;
}
function App({ on, children }) {
  return <div className="app"><div className="side">{['home', 'till', 'box', 'cart', 'doc', 'book', 'chart'].map((i) => <b key={i} className={i === on ? 'on' : ''}><Icon n={i} /></b>)}</div><div className="pane">{children}</div></div>;
}

export function QR({ size = 96 }) {
  const cells = [];
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const finder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!finder && ((x * 7 + y * 13 + x * y * 3) % 5) < 2) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }
  return <svg width={size} height={size} viewBox="0 0 21 21" fill="#0b1220" aria-label="Sample UPI QR">{cells}{[[0, 0], [14, 0], [0, 14]].map(([x, y]) => <g key={`f${x}${y}`}><rect x={x + .5} y={y + .5} width="6" height="6" fill="none" stroke="#0b1220" /><rect x={x + 2} y={y + 2} width="3" height="3" /></g>)}</svg>;
}

export function Bars({ data, h = 90, grow = 1 }) {
  const max = Math.max(...data);
  return <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', height: h }}>{data.map((v, i) => <div key={i} style={{ flex: 1, borderRadius: '6px 6px 2px 2px', height: Math.max(3, (v / max) * h * Math.min(1, Math.max(0, grow * 1.6 - i * .08))), background: i === data.length - 2 ? 'var(--blue)' : 'var(--blue-100)' }} />)}</div>;
}
export const WEEK = [38, 52, 45, 61, 57, 84, 72];
export const TOP = [['Filter coffee 250g', 100], ['Milk bread', 82], ['Paracetamol 500mg', 61], ['USB-C cable', 44], ['Cotton shirt', 31]];
export const TopList = ({ grow = 1 }) => <div className="grid" style={{ gap: 7 }}>{TOP.map(([n, v]) => <div key={n} className="row"><span style={{ width: 118, fontSize: 11.5 }}>{n}</span><div className="prog" style={{ flex: 1, height: 8 }}><i style={{ width: `${v * grow}%` }} /></div></div>)}</div>;

export function Dashboard({ grow = 1, session = true }) {
  const k = [['Revenue · week', session ? '₹2,86,400' : '₹2,38,170', 'hot'], ['Orders · week', session ? '712' : '586'], ['Cash in drawer', session ? '₹12,400' : '₹0'], ['Open alerts', '4'], ['Pending POs', '3'], ['Stock value', '₹8,42,100'], ['Refunds', '₹640'], ['Expenses', '₹2,150']];
  return <Win url="smbops · dashboard"><App on="home">
    <div className="row between"><div><h5>Dashboard</h5><small>Here’s your business overview · Indiranagar · This week</small></div><div className="row"><span className={`chip ${session ? 'green' : 'amber'}`}>● Register {session ? 'open' : 'closed'}</span><span className="chip">This week</span></div></div>
    <div className="grid g4" style={{ marginTop: 14 }}>{k.map(([l, v, c]) => <div key={l} className={`card kpi ${c || ''}`}><small>{l}</small><b>{v}</b></div>)}</div>
    <div className="grid" style={{ gridTemplateColumns: '1.35fr 1fr', marginTop: 10 }}>
      <div className="card"><div className="row between"><h6>Revenue by day</h6><span className="chip">Committed ₹36,800 · Cash ₹9,450</span></div><Bars data={WEEK} grow={grow} h={104} /></div>
      <div className="card"><h6>Top 5 best sellers</h6><TopList grow={grow} /></div>
    </div>
    <div className="grid" style={{ gridTemplateColumns: '1.35fr 1fr', marginTop: 10 }}>
      <div className="card"><h6>Recent open alerts</h6><div className="li"><span className="chip red">Critical</span>Milk bread<small>2 left</small></div><div className="li"><span className="chip amber">Low</span>Filter coffee 250g<small>9 available</small></div></div>
      <div className="card"><h6>Quick actions</h6><div className="grid g2"><div className="btn-m">New sale</div><div className="btn-m ghost">New PO</div><div className="btn-m ghost">Adjust stock</div><div className="btn-m ghost">Daily report</div></div></div>
    </div>
  </App></Win>;
}

export function OpenSession({ amount = '2,000', pressed }) {
  return <div style={{ position: 'relative' }}><Dashboard session={false} /><div className="m overlay"><div className="modal"><h5>Open register session</h5><small>Meera · Indiranagar</small><div style={{ marginTop: 14 }}><small>Opening cash</small><div className="input">₹{amount}</div></div><div className="btn-m" style={{ transform: pressed ? 'scale(.95)' : 'none' }}>Open session</div></div></div></div>;
}

export const PRODUCTS = [['☕', 'Filter coffee 250g', 320], ['🍞', 'Milk bread', 55], ['👕', 'Cotton shirt', 899], ['💎', 'Gold studs', 6400], ['💊', 'Paracetamol 500mg', 32], ['🔌', 'USB-C cable', 249]];

export function POS({ items = 2, stage = 'cart', narrow }) {
  const lines = PRODUCTS.slice(0, items);
  const sub = lines.reduce((a, l) => a + l[2], 0), tax = sub * .05;
  return <Win url="smbops · point of sale"><div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : '1fr 290px' }}>
    <div style={{ padding: 16 }}>
      <div className="row between"><h5>Counter</h5><span className="chip green">● Session open · Meera</span></div>
      <div className="row" style={{ margin: '12px 0', gap: 6 }}><span className="chip solid">All</span><span className="chip">Grocery</span><span className="chip">Fashion</span>{!narrow && <><span className="chip">Pharmacy</span><span className="chip" style={{ marginLeft: 'auto', minWidth: 140 }}>Search or scan…</span></>}</div>
      <div className="grid g3">{PRODUCTS.map((p, i) => <div key={p[1]} className={`prod ${i < items ? 'on' : ''}`}><div className="ph">{p[0]}</div><b>{p[1]}</b><small className="mono">{inr(p[2])}</small></div>)}</div>
    </div>
    <div style={{ borderLeft: narrow ? 0 : '1px solid var(--line)', borderTop: narrow ? '1px solid var(--line)' : 0, padding: 16, background: '#fafbfc', minHeight: 370, display: 'flex', flexDirection: 'column' }}>
      {stage === 'cart' && <>
        <h6>Cart · INV-2048</h6>
        {lines.map((l) => <div className="li" key={l[1]}><span className="thumb">{l[0]}</span><div>{l[1]}<br /><small>Qty 1</small></div><b className="mono">{inr(l[2])}</b></div>)}
        {!lines.length && <small>Tap a product to start</small>}
        <div style={{ marginTop: 'auto', paddingTop: 12 }}><div className="tot"><span>Subtotal</span><span>{inr(sub)}</span></div><div className="tot"><span>GST 5%</span><span>{inr(tax)}</span></div><div className="tot big"><span>Total</span><span>{inr(sub + tax)}</span></div>
          <div className="grid g3" style={{ marginTop: 10, gap: 6 }}><div className="btn-m ghost">Cash</div><div className="btn-m ghost">Card</div><div className="btn-m">UPI</div></div></div></>}
      {stage === 'upi' && <div style={{ textAlign: 'center', margin: 'auto' }}><h6>UPI / Wallet · {inr(sub + tax)}</h6><div className="card" style={{ display: 'inline-block', padding: 16 }}><QR size={150} /></div><p style={{ marginTop: 10 }}>Any UPI app</p><p className="mono" style={{ color: 'var(--blue)' }}>northline@upi</p></div>}
      {stage === 'paid' && <div style={{ textAlign: 'center', margin: 'auto' }}><div style={{ width: 68, height: 68, borderRadius: 99, background: 'var(--green)', color: '#fff', display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}><Icon n="check" s={34} /></div><h5>Payment recorded</h5><p style={{ marginTop: 6 }}>UPI · <b>{inr(sub + tax)}</b></p><div className="row" style={{ justifyContent: 'center', marginTop: 16 }}><div className="btn-m">Print receipt</div><div className="btn-m ghost">New sale</div></div></div>}
    </div>
  </div></Win>;
}

export function Receipt({ shop = 'NORTHLINE STORES', accent = '#0b1220', title = 'Tax invoice', lines = [['Filter coffee 250g', 320], ['Milk bread', 55]], style }) {
  const sub = lines.reduce((a, l) => a + l[1], 0);
  return <div className="m paper" style={{ width: 244, ...style }}>
    <div className="c" style={{ color: accent, fontWeight: 700, fontSize: 13 }}>{shop}</div><div className="c">{title}</div><div className="c">GSTIN [sample]</div><hr style={{ borderColor: accent }} />
    {lines.map((l) => <div className="tot" key={l[0]}><span>{l[0]}</span><span>{l[1].toFixed(2)}</span></div>)}<hr />
    <div className="tot"><span>GST 5%</span><span>{(sub * .05).toFixed(2)}</span></div><div className="tot" style={{ color: accent, fontSize: 14, fontWeight: 700 }}><span>TOTAL</span><span>{inr(sub * 1.05)}</span></div><hr />
    <div className="qrbox"><QR /></div><div className="c">northline@upi</div></div>;
}

export function Inventory({ onHand = 12, reserved = 3, alert = true, suggest = true }) {
  const r = [['☕', 'Filter coffee 250g', 'NL-COF-250', onHand, reserved, 10, alert ? 'low' : 'ok'], ['🍞', 'Milk bread', 'NL-BRD-01', 2, 0, 8, 'crit'], ['👕', 'Cotton shirt · M', 'NL-SHT-M', 34, 2, 10, 'ok'], ['💊', 'Paracetamol 500mg', 'NL-PCM-500', 140, 0, 40, 'ok'], ['🔌', 'USB-C cable', 'NL-USB-C', 26, 4, 12, 'ok']];
  return <Win url="smbops · inventory"><App on="box">
    <div className="row between"><div><h5>Inventory</h5><small>Indiranagar · what you can still sell</small></div><div className="row"><span className="chip">Adjust</span><span className="chip">Transfer → Whitefield</span><span className="chip blue">Stock take</span></div></div>
    <table style={{ marginTop: 10 }}><thead><tr><th>Product</th><th>SKU</th><th className="n">On hand</th><th className="n">Reserved</th><th className="n">Available</th><th className="n">Reorder</th><th>Status</th></tr></thead>
      <tbody>{r.map(([e, n, s, o, v, p, st]) => <tr key={s} className={st}><td><div className="row"><span className="thumb">{e}</span>{n}</div></td><td className="mono">{s}</td><td className="n">{o}</td><td className="n">{v}</td><td className="n"><b>{o - v}</b></td><td className="n">{p}</td><td><span className={`chip ${st === 'crit' ? 'red' : st === 'low' ? 'amber' : 'green'}`}>{st === 'crit' ? 'Critical' : st === 'low' ? 'Low' : 'OK'}</span></td></tr>)}</tbody></table>
    <div className="card row" style={{ marginTop: 12, opacity: suggest ? 1 : 0 }}><span className="chip blue">Reorder suggestion</span>Filter coffee 250g · buy 24 from Hampi Dry Goods<div className="btn-m" style={{ marginLeft: 'auto' }}>Create requisition</div></div>
  </App></Win>;
}

export function PurchaseOrder({ sent }) {
  return <Win url="smbops · purchase order"><App on="cart">
    <div className="row between"><div><h5>PO-1042</h5><small>Hampi Dry Goods · expected 8 Dec</small></div><span className={`chip ${sent ? 'green' : 'amber'}`}>{sent ? 'Sent' : 'Draft'}</span></div>
    <table style={{ marginTop: 12 }}><thead><tr><th>Line</th><th>HSN</th><th className="n">Qty</th><th className="n">Price</th><th className="n">Tax</th><th className="n">Total</th></tr></thead><tbody>
      <tr><td>Filter coffee 250g</td><td className="mono">0901</td><td className="n">24</td><td className="n">₹210</td><td className="n">5%</td><td className="n">₹5,292</td></tr>
      <tr><td>Milk bread</td><td className="mono">1905</td><td className="n">40</td><td className="n">₹34</td><td className="n">5%</td><td className="n">₹1,428</td></tr></tbody></table>
    <div className="row between" style={{ marginTop: 18 }}><div><small>PO total</small><h5>₹6,720</h5></div><div className="row"><div className="btn-m ghost">Receive goods</div><div className="btn-m">{sent ? '✓ Sent to vendor' : 'Send PO'}</div></div></div>
  </App></Win>;
}

export function VendorUpload({ p = 1 }) {
  return <div className="m phone"><div className="scr"><div className="row"><span className="thumb">🏬</span><div><b>Northline Stores</b><br /><small>Upload invoice · PO-1042</small></div></div>
    <div className="drop" style={{ marginTop: 16 }}><span style={{ color: 'var(--blue)', display: 'inline-block' }}><Icon n="up" s={28} /></span><p>Drop your bill here</p><small>No account needed</small></div>
    {p > .05 && <div className="file" style={{ marginTop: 12 }}><span className="thumb">📄</span><div style={{ flex: 1 }}>hampi-bill.pdf<div className="prog" style={{ marginTop: 5 }}><i style={{ width: `${Math.min(100, p * 100)}%` }} /></div></div></div>}
    {p >= 1 && <div className="card" style={{ marginTop: 12, textAlign: 'center', background: 'var(--green-50)', borderColor: '#abefc6' }}><small>Receipt code</small><h5 className="mono">RC-7Q4K</h5></div>}
  </div></div>;
}

export function Inbox({ step = 2 }) {
  const s = ['Received', 'Scanning', 'Triage', 'Needs info', 'Converted'], cls = ['blue', 'amber', 'blue', 'red', 'green'];
  return <Win url="smbops · invoice inbox"><App on="doc">
    <div className="row between"><h5>Invoice Inbox</h5><div className="row" style={{ gap: 5 }}>{s.map((x, i) => <span key={x} className={`chip ${i === step ? 'solid' : ''}`}>{x}</span>)}</div></div>
    <table style={{ marginTop: 12 }}><tbody>
      <tr style={{ background: 'var(--blue-50)' }}><td className="mono">RC-7Q4K</td><td><b>Hampi Dry Goods</b></td><td>hampi-bill.pdf</td><td className="mono">PO-1042</td><td><span className={`chip ${cls[step]}`}>{s[step]}</span></td></tr>
      <tr><td className="mono">RC-3M9D</td><td>Cauvery Textiles</td><td>invoice-88.jpg</td><td className="mono">PO-1039</td><td><span className="chip red">Needs info</span></td></tr>
      <tr><td className="mono">RC-1X2B</td><td>Metro Pharma</td><td>mp-oct.pdf</td><td className="mono">PO-1031</td><td><span className="chip green">Converted</span></td></tr>
      <tr><td className="mono">RC-0H6T</td><td>Metro Pharma</td><td>mp-oct.pdf</td><td className="mono">PO-1031</td><td><span className="chip">Duplicate</span></td></tr></tbody></table>
    <div className="row" style={{ marginTop: 16 }}><div className="btn-m">Run parser</div><div className="btn-m ghost">Ask for information</div><div className="btn-m ghost">Reject</div></div>
  </App></Win>;
}

export function Parser({ n = 5, converted }) {
  const f = [['Supplier', 'Hampi Dry Goods'], ['Invoice no.', 'HDG/26/518'], ['HSN 0901', 'Coffee × 24 · ₹5,040'], ['HSN 1905', 'Bread × 40 · ₹1,360'], ['Total with tax', '₹6,720']];
  const hl = (x) => (n > x ? 'hl' : '');
  return <Win url="smbops · parser review"><div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: 16 }}>
    <div className="bill"><b>HAMPI DRY GOODS</b><br /><span className={hl(1)}>Tax invoice HDG/26/518</span><br />Bill to: Northline Stores<br />—<br /><span className={hl(2)}>0901 Coffee 250g 24 x 210</span><br /><span className={hl(3)}>1905 Milk bread 40 x 34</span><br />GST 5% ........ 320.00<br />—<br /><span className={hl(4)}>TOTAL ........ 6,720.00</span></div>
    <div className="grid" style={{ gap: 6 }}>{f.map(([l, v], i) => <div key={l} className={`field ${i < n ? 'on' : ''}`} style={{ opacity: i < n ? 1 : .35 }}><small>{l}</small><b>{i < n ? v : '—'}</b></div>)}<div className="btn-m" style={{ background: converted ? 'var(--green)' : undefined }}>{converted ? '✓ Vendor invoice created' : 'Check, then convert'}</div></div>
  </div></Win>;
}

export function Payables({ added = true }) {
  return <Win url="smbops · payables"><App on="book"><div className="row between"><h5>Payables</h5><span className="chip">Due this fortnight</span></div>
    <div className="grid" style={{ gridTemplateColumns: 'repeat(7,1fr)', gap: 5, marginTop: 10 }}>{Array.from({ length: 14 }, (_, i) => i + 1).map((d) => <div key={d} className="card" style={{ height: 52, padding: 6, background: d === 9 && added ? 'var(--blue)' : '#fff', color: d === 9 && added ? '#fff' : 'inherit' }}>{d}{(d === 4 || d === 12) && <div className="prog" style={{ marginTop: 12, background: 'var(--amber)' }} />}{d === 9 && added && <div style={{ fontSize: 11, marginTop: 6 }}>₹6,720</div>}</div>)}</div>
    {added && <div className="li" style={{ marginTop: 8 }}><span className="chip blue">New</span>Hampi Dry Goods · HDG/26/518<b className="mono">₹6,720</b></div>}
    <div className="li"><span className="chip amber">Due 4 Dec</span>Metro Pharma<b className="mono">₹14,200</b></div></App></Win>;
}

export function DailyReport({ grow = 1 }) {
  return <Win url="smbops · daily report"><App on="chart"><div className="row between"><div><h5>Daily report</h5><small>Indiranagar · Today</small></div><div className="row"><span className="chip">Today ▾</span><span className="chip blue">Export</span></div></div>
    <div className="grid g3" style={{ marginTop: 12 }}>{[['Revenue', '₹48,230', 'hot'], ['Tax collected', '₹2,297'], ['Cash in drawer', '₹12,400']].map(([l, v, c]) => <div key={l} className={`card kpi ${c || ''}`}><small>{l}</small><b>{v}</b></div>)}</div>
    <div className="card" style={{ marginTop: 10 }}><h6>Revenue by day</h6><Bars data={WEEK} grow={grow} h={150} /></div></App></Win>;
}

export function Storefront({ count = 2, ordered }) {
  return <Win url="your-website.example" tag="Your site"><div style={{ padding: 16 }}><div className="row between"><h5>Northline</h5><span className="chip solid"><Icon n="cart" s={13} /> {count}</span></div>
    <div className="grid g2" style={{ marginTop: 10 }}>{PRODUCTS.slice(0, 2).map((p, i) => <div key={p[1]} className={`prod ${i === 0 && count ? 'on' : ''}`}><div className="ph">{p[0]}</div><b>{p[1]}</b><small>{inr(p[2])}</small></div>)}</div>
    <div className="card" style={{ marginTop: 10 }}><div className="tot"><span>Coffee × {count}</span><span>{inr(320 * count)}</span></div><div className="tot"><span>GST 5%</span><span>{inr(16 * count)}</span></div><div className="tot big"><span>Quote</span><span>{inr(336 * count)}</span></div><div className="btn-m" style={{ marginTop: 10, background: ordered ? 'var(--green)' : undefined }}>{ordered ? '✓ Order placed' : 'Place order · Cash on delivery'}</div></div></div></Win>;
}

export const FLOW = ['Placed', 'Confirmed', 'Packed', 'Out for delivery', 'Delivered'];
export function FulfilBoard({ step = 2 }) {
  const done = step > 3;
  return <Win url="smbops · online store"><App on="cart"><div className="row between"><h5>Online orders</h5><div className="row"><span className="chip green">● Store open</span><span className="chip">Fulfils from Indiranagar</span></div></div>
    <div className="grid" style={{ gridTemplateColumns: 'repeat(5,1fr)', gap: 6, marginTop: 12 }}>{FLOW.map((f, i) => <div key={f} className="kan"><h6 style={{ fontSize: 10.5 }}>{f === 'Out for delivery' ? 'Out' : f}</h6>{i === step && <div className="ord"><b className="mono">#318</b><br /><small>Asha Rao</small><br />₹672</div>}</div>)}</div>
    <div className="grid g3" style={{ marginTop: 10 }}>{[['On hand', done ? 10 : 12], ['Reserved', done ? 3 : 5], ['Available', 7]].map(([l, v]) => <div key={l} className="card kpi"><small>{l} · Filter coffee</small><b>{v}</b></div>)}</div></App></Win>;
}

export function Catalog() {
  return <Win url="smbops · product"><App on="box"><div className="row between"><h5>Cotton shirt</h5><span className="chip green">Active</span></div>
    <div className="grid" style={{ gridTemplateColumns: '210px 1fr', marginTop: 12 }}>
      <div><div className="prod"><div className="ph" style={{ height: 150, fontSize: 70 }}>👕</div></div><div className="grid g3" style={{ marginTop: 6, gap: 6 }}>{['#2563eb', '#be185d', '#0f766e'].map((c) => <div key={c} style={{ height: 46, borderRadius: 8, background: c, opacity: .8 }} />)}</div></div>
      <div className="grid" style={{ gap: 8 }}><div className="grid g2" style={{ gap: 8 }}>{[['SKU', 'NL-SHT'], ['Barcode', '890100200318'], ['Category', 'Fashion › Shirts'], ['Brand', 'Northline Basics'], ['Price', '₹899'], ['Tax', 'GST 5% · inclusive']].map(([l, v]) => <div key={l} className="field"><small>{l}</small><b>{v}</b></div>)}</div>
        <table><thead><tr><th>Variant</th><th>SKU</th><th className="n">Price</th></tr></thead><tbody>{['S', 'M', 'L'].map((s) => <tr key={s}><td>Size {s}</td><td className="mono">NL-SHT-{s}</td><td className="n">₹899</td></tr>)}</tbody></table></div></div></App></Win>;
}

export const TIERS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'VIP'];
export function Customer() {
  return <Win url="smbops · customer"><App on="home"><div className="row"><span className="thumb" style={{ width: 54, height: 54, borderRadius: 99, background: 'var(--blue)', color: '#fff', fontWeight: 600 }}>AR</span><div><h5>Asha Rao</h5><small>Group: Regulars</small></div><span className="chip amber" style={{ marginLeft: 'auto' }}>★ Gold tier</span></div>
    <div className="grid g3" style={{ marginTop: 14 }}>{[['Points', '2,480'], ['Visits', '37'], ['Lifetime spend', '₹46,900']].map(([l, v]) => <div key={l} className="card kpi"><small>{l}</small><b>{v}</b></div>)}</div>
    <div className="card" style={{ marginTop: 10 }}><h6>Achievements</h6>{[['Visit streak', 'Bonus points'], ['Lifetime orders', 'Percent coupon'], ['Tier reached', 'Free product']].map(([a, b]) => <div className="li" key={a}><span className="thumb">🏅</span>{a}<span className="chip blue">{b}</span></div>)}</div></App></Win>;
}

export function Staff() {
  return <Win url="smbops · register sessions"><App on="till"><div className="row between"><h5>Register sessions</h5><span className="chip">Attendance: 6 in today</span></div>
    <table style={{ marginTop: 10 }}><thead><tr><th>Opened by</th><th className="n">Opening</th><th className="n">Cash in</th><th className="n">Cash out</th><th className="n">Expected</th><th className="n">Counted</th><th /></tr></thead><tbody>
      <tr><td>Meera</td><td className="n">₹2,000</td><td className="n">₹11,200</td><td className="n">₹800</td><td className="n">₹12,400</td><td className="n">₹12,400</td><td><span className="chip green">Matched</span></td></tr>
      <tr className="low"><td>Ravi</td><td className="n">₹2,000</td><td className="n">₹7,430</td><td className="n">₹350</td><td className="n">₹9,080</td><td className="n">₹9,030</td><td><span className="chip amber">−₹50</span></td></tr></tbody></table>
    <div className="card" style={{ marginTop: 12 }}><h6>Cash movements through the day</h6><Bars data={[5, 7, 8, 6, 9, 11, 10]} h={110} /></div></App></Win>;
}

export function Accounts() {
  return <Win url="smbops · journal"><App on="book"><div className="row between"><h5>Books</h5><span className="chip blue">Export journals</span></div>
    <div className="grid" style={{ gridTemplateColumns: 'repeat(5,1fr)', marginTop: 12, gap: 6 }}>{[['Assets', 'Bank, cash, stock'], ['Liabilities', 'Suppliers, tax'], ['Equity', 'Owner’s stake'], ['Income', 'Sales'], ['Expenses', 'Goods, wages, rent']].map(([a, b], i) => <div key={a} className={`card kpi ${i === 3 ? 'hot' : ''}`} style={{ padding: 10 }}><h6>{a}</h6><small>{b}</small></div>)}</div>
    <div className="card mono" style={{ marginTop: 10, fontSize: 12 }}><div className="row between"><b>JRN · INV-2048</b><span className="chip green">Posted from the sale</span></div><div className="li">Dr Cash<span>393.75</span></div><div className="li">Cr Sales<span>375.00</span></div><div className="li">Cr Tax collected<span>18.75</span></div></div></App></Win>;
}
