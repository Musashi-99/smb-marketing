// All marketing copy, taken from SMBOps_Business_Overview.pdf.

// Address that receives demo requests. While empty, the form opens a draft with no recipient.
export const CONTACT_EMAIL = '';

export const highlights = [
  ['branch', 'Many branches, one account'],
  ['store', 'In-store and online selling'],
  ['tax', 'Tax and currency per branch'],
  ['shield', 'Roles, approvals and audit trail'],
  ['browser', 'Works in your browser'],
];

export const challenges = [
  ['Money lost to guesswork', 'Stock-outs lose sales and over-buying ties up cash. Without live numbers, every buying decision is a guess.'],
  ['Hours lost to typing', 'Vendor invoices, price lists and stock counts are typed again and again, and every re-typing is a chance for a mistake.'],
  ['No clear view of profit', 'Sales are in one place, costs in another. Knowing what each item really earns takes days of work.'],
  ['Weak control', 'Refunds, discounts and price changes are hard to trace, and bills can be paid without being checked.'],
];

export const reasons = [
  ['Never run out, never over-buy', 'Live stock for every branch, low-stock alerts and reorder suggestions based on how fast items actually sell.'],
  ['Pay vendors only what is right', 'Each vendor bill is checked against what you ordered and what you received. Differences are flagged before money leaves.'],
  ['Know your real profit', 'Item costs, margins, stock value and profit reports are always up to date, so pricing decisions rest on facts.'],
  ['Stop leaks and disputes', 'Cash sessions, refunds, discounts and price changes need the right permission and are logged with who did what and when.'],
  ['Grow without the chaos', 'Add branches, staff and an online store on the same stock and the same books, with no new system to learn.'],
  ['Stay tax-ready', 'Proper tax invoices, tax reports and clean exports for your accountant, with tax rates set per branch and country.'],
  ['Save hours every week', 'Vendor invoices are read for you, vendors can upload their own bills, and products are imported in bulk.'],
];

export const flow = [
  ['Plan', 'Requisitions, quotes, approvals', 'Your managers raise requisitions, compare quotes and send them for approval before anything is spent.'],
  ['Buy', 'Purchase orders to vendors', 'Approved requests become purchase orders, emailed to vendors as PDF.'],
  ['Receive', 'Goods check, vendor invoices', 'Accept or reject what arrives, handle returns and credit notes, and match the vendor invoice.'],
  ['Stock', 'Every branch, real time', 'Live stock in every branch, transfers between branches, counts, wastage and low-stock alerts.'],
  ['Sell', 'Shop, POS and online store', 'Ring up sales at the counter or take web orders. Both draw from the same stock.'],
  ['Account', 'Tax, payables, profit and loss', 'Tax reports, payables ageing, balance sheet and profit and loss stay current.'],
];

export const features = [
  { id: 'inventory', icon: 'box', title: 'Inventory and catalogue', lead: 'Know what you have, where it is and when to buy more.', points: [
    'Products with variants, categories, brands, units and tax codes',
    'Live stock in every branch, with transfers between branches',
    'Stock counts, wastage tracking and low-stock alerts',
    'Reorder suggestions and bulk product import'] },
  { id: 'purchasing', icon: 'cart', title: 'Purchasing and vendor payables', lead: 'Control spend from the first request to the final payment.', points: [
    'Requisitions, quotes and approvals before you spend',
    'Purchase orders emailed to vendors as PDF',
    'Goods receipt with accept or reject, returns and credit notes',
    'Three-way match, payment scheduling and payables ageing'] },
  { id: 'sales', icon: 'receipt', title: 'Sales and point of sale', lead: 'Bill fast at the counter and keep every exception visible.', points: [
    'Fast POS with cash sessions, discounts, coupons and promotions',
    'Refunds with approval, and exception reports for price changes',
    'Tax invoices with your logo, yearly numbering and a UPI pay QR (India)',
    'Branded invoice templates and emailed receipts'] },
  { id: 'customers', icon: 'users', title: 'Customers and loyalty', lead: 'Remember your customers and give them reasons to return.', points: [
    'Customer records, groups and full order history',
    'Points, tiers, coupons and campaigns that bring people back',
    'Targeted offers by customer group',
    'Customer lookup by name or phone at checkout'] },
  { id: 'accounting', icon: 'tax', title: 'Accounting and tax', lead: 'Books that follow the business, ready for your accountant.', points: [
    'Chart of accounts, journal entries and exports for your accountant',
    'Balance sheet and profit and loss with stock value',
    'Tax rates by branch and country, tax reports and return summaries',
    'Expense tracking and per-branch currency'] },
  { id: 'reports', icon: 'chart', title: 'Reports and insights', lead: 'Answers every morning, not at month end.', points: [
    'Daily dashboard, sales, revenue and product performance',
    'Inventory valuation, slow-moving stock and item cost trends',
    'Wastage, refund, supplier and goods-receipt exception reports',
    'Payables ageing, with everything exportable'] },
  { id: 'online', icon: 'store', title: 'Online store', lead: 'Sell on the web from the same stock as your shop.', points: [
    'Take web orders straight into the same stock and books',
    'Product catalogue and ordering built for your own website or app',
    'Order tracking and email updates to your customers',
    'Cash on delivery today, online payment gateways designed in'] },
  { id: 'branches', icon: 'shield', title: 'Branches, roles and security', lead: 'Give each person the access their job needs, and no more.', points: [
    'Many branches and staff under one account',
    'Roles with fine-grained permissions and branch-level access',
    'Multi-factor sign-in and approval steps for sensitive actions',
    'A complete audit trail of every change'] },
];

export const different = [
  { id: 'invoices', title: 'Invoices that read themselves', points: [
    'Upload a vendor bill as a PDF or photo and SMB Ops reads the items, quantities and totals for you',
    'A person always reviews before anything is saved',
    'You get the speed without the risk'] },
  { id: 'vendor-link', title: 'A link your vendors can use', points: [
    'Share one link, or a link for a single purchase order',
    'Vendors upload their invoices straight into your Invoice Inbox',
    'No more chasing emails, and each invoice is tied to the order'] },
  { id: 'match', title: 'Built-in checks on every payment', points: [
    'Three-way match compares the order, the goods received and the invoice',
    'You pay for what actually arrived',
    'Every difference is flagged and recorded'] },
  { id: 'same-stock', title: 'Sell online from the same stock', points: [
    'Your website or app connects to SMB Ops',
    'Online orders, stock levels and accounts always agree',
    'Your designer is free to build any look they like'] },
];

export const industries = [
  { id: 'retail', icon: 'store', title: 'Retail and grocery', points: ['Barcodes, variants and fast billing', 'Tight stock control across shops', 'Promotions and loyalty that lift repeat visits'], uses: ['inventory', 'sales', 'customers'] },
  { id: 'food', icon: 'cup', title: 'Cafes, restaurants and bakeries', points: ['Recipes and ingredients tracked as stock', 'Wastage and cost control', 'Fast counter billing'], uses: ['inventory', 'sales', 'reports'] },
  { id: 'wholesale', icon: 'truck', title: 'Wholesale and distribution', points: ['Vendor orders, receiving and payables', 'Branch and warehouse transfers', 'Clear supplier price history'], uses: ['purchasing', 'inventory', 'accounting'] },
  { id: 'multi-branch', icon: 'branch', title: 'Growing multi-branch teams', points: ['Per-branch targets, tax and currency', 'One owner view across everything', 'Roles that match how your team works'], uses: ['branches', 'reports', 'accounting'] },
];

export const day = [
  ['Morning', 'Know where you stand', ['Open the dashboard: yesterday’s sales, low stock and payments due', 'Approve the purchase orders your managers raised']],
  ['During the day', 'Sell and receive', ['Ring up sales and issue tax invoices at the counter', 'Receive vendor deliveries and check them against the order']],
  ['Evening', 'Close with confidence', ['Close the cash session and see any difference', 'Review profit, refunds and anything unusual']],
];

export const compare = [
  ['Stock counted in spreadsheets, always out of date', 'Live stock for every branch, with alerts before you run out'],
  ['Vendor bills re-typed by hand, mistakes slip through', 'Invoices read automatically and matched to what you ordered and received'],
  ['Different tools for billing, stock and accounts', 'One record from purchase to sale to tax return'],
  ['Cash and discounts hard to trace', 'Every sale, refund, price change and edit is logged by who and when'],
  ['Online orders handled separately', 'Web orders draw from the same stock and land in the same books'],
];

export const connected = [
  ['A sale', 'updates your stock and your books at once.'],
  ['A delivery', 'updates your costs and what you owe the vendor.'],
  ['A vendor bill', 'is matched to the order before you pay it.'],
  ['An online order', 'draws from the same stock as your shop.'],
];

export const steps = [
  ['Create your business', 'Add your branches, tax rates and currency, and invite your team with the right roles.'],
  ['Bring in your catalogue', 'Import products and opening stock in bulk, or add them as you go.'],
  ['Start selling and buying', 'Ring up sales at the counter, raise purchase orders and receive stock, with every number updating live.'],
  ['Open your online store when ready', 'Connect your website or app and take web orders on the same stock.'],
];

export const gains = [
  ['Time back', 'Less typing and chasing, more time running the business.'],
  ['Cash freed', 'Buy what you need, not what you guess.'],
  ['Control', 'Every sale, refund and payment traceable.'],
  ['Clarity', 'One set of live numbers for the whole team.'],
];

export const foundations = [
  ['shield', 'Security you can rely on', ['Multi-factor sign-in and single sign-on support', 'Every business kept separate from every other', 'Permissions down to the individual action']],
  ['log', 'Always know who did what', ['Full audit trail of changes', 'Approvals for refunds and vendor payments', 'A history that is never quietly rewritten']],
  ['browser', 'Works where you work', ['Runs in the browser, nothing to install', 'Always up to date', 'Friendly on computers, tablets and phones']],
  ['plug', 'Connects with your tools', ['Open interfaces for your website and other software', 'Notifications by email', 'Exports for your accountant']],
];

export const faq = [
  ['Do we need to install anything?', 'No. SMB Ops runs in the browser, is always up to date, and is friendly on computers, tablets and phones.'],
  ['Can we run more than one branch?', 'Yes. Many branches and staff sit under one account, with tax rates and currency set per branch and branch-level access.'],
  ['Does it save invoices without anyone checking them?', 'No. SMB Ops reads the items, quantities and totals from a PDF or photo, and a person always reviews before anything is saved.'],
  ['Can customers pay online?', 'Cash on delivery is available now. Online card payments are designed into the online store and are being added.'],
  ['How do we bring in our existing products?', 'Import products and opening stock in bulk, or add them as you go.'],
  ['Can our accountant get the data?', 'Yes. There is a chart of accounts, journal entries, tax reports and return summaries, with clean exports for your accountant.'],
];

export const disclaimer = 'Features described reflect the current product. Online card payments are designed into the online store and are being added; cash on delivery is available now.';
