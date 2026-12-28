// Pricing used by the cost calculator (/pricing), pricing schema and articles. All prices in USD.
// Edit numbers here: every page that shows a price reads from this file.

/** Add-on modules / features. price = one-off USD, weeks = extra build time. */
export const MODULES = {
  auth: { name: 'User accounts & login', price: 500, weeks: 0.5, desc: 'Sign up, login, password reset, social login' },
  roles: { name: 'Roles & permissions', price: 700, weeks: 1, desc: 'Admin, staff and customer access levels' },
  admin: { name: 'Admin dashboard', price: 950, weeks: 1.5, desc: 'Manage users, content, orders and settings' },
  payments: { name: 'Online payments', price: 650, weeks: 1, desc: 'Stripe, PayPal, Paystack, Flutterwave or local gateways' },
  subscriptions: { name: 'Subscriptions & billing', price: 1200, weeks: 1.5, desc: 'Plans, trials, invoices, upgrades' },
  booking: { name: 'Booking & scheduling', price: 900, weeks: 1, desc: 'Calendars, slots, reminders' },
  cms: { name: 'Content management', price: 550, weeks: 0.5, desc: 'Edit pages, blog and media yourself' },
  multilang: { name: 'Multi-language', price: 700, weeks: 1, desc: 'Two or more languages with SEO-ready URLs' },
  seo: { name: 'Technical SEO setup', price: 350, weeks: 0.5, desc: 'Schema, sitemap, speed and on-page SEO' },
  analytics: { name: 'Analytics & reports', price: 800, weeks: 1, desc: 'Charts, exports and KPI dashboards' },
  notifications: { name: 'Email, SMS & WhatsApp alerts', price: 500, weeks: 0.5, desc: 'Automated notifications' },
  integrations: { name: 'Third-party integrations', price: 950, weeks: 1, desc: 'CRM, ERP, accounting or any API' },
  chat: { name: 'Real-time chat', price: 1100, weeks: 1.5, desc: 'In-app messaging between users' },
  aiChatbot: { name: 'AI chatbot / assistant', price: 1450, weeks: 1.5, desc: 'Answers from your own content, 24/7' },
  aiFeatures: { name: 'AI features (LLM)', price: 2000, weeks: 2, desc: 'Summaries, generation, search, classification' },
  aiAgents: { name: 'AI agents & workflow automation', price: 2800, weeks: 2.5, desc: 'Agents that take actions in your tools' },
  mobileApp: { name: 'iOS & Android app', price: 4800, weeks: 5, desc: 'Cross-platform mobile app sharing the same backend' },
  marketplace: { name: 'Multi-vendor marketplace', price: 2400, weeks: 2.5, desc: 'Vendor accounts, commissions, payouts' },
  inventory: { name: 'Inventory & orders', price: 1450, weeks: 1.5, desc: 'Stock, purchase orders, warehouses' },
  accounting: { name: 'Accounting & invoicing', price: 1750, weeks: 2, desc: 'Ledgers, invoices, tax and reports' },
  hr: { name: 'HR & payroll', price: 1900, weeks: 2, desc: 'Employees, attendance, leave and payroll' },
  crm: { name: 'CRM & sales pipeline', price: 1600, weeks: 1.5, desc: 'Leads, deals and follow-ups' },
  courses: { name: 'Courses & lessons', price: 1200, weeks: 1.5, desc: 'Video lessons, progress tracking' },
  exams: { name: 'Exams & certificates', price: 1300, weeks: 1.5, desc: 'Quizzes, auto-grading, certificates' },
  liveClass: { name: 'Live classes', price: 1100, weeks: 1, desc: 'Zoom/Meet integration or built-in video' },
  migration: { name: 'Data migration', price: 700, weeks: 1, desc: 'Move data from your old system' },
  copywriting: { name: 'Conversion copywriting', price: 300, weeks: 0.5, desc: 'Persuasive copy written for you' },
  animation: { name: 'Premium animations', price: 400, weeks: 0.5, desc: 'Motion design and micro-interactions' },
};

/**
 * Services. base = starting price for the base scope; unit = what the size slider counts
 * (pages, screens, modules); included = units in the base price; unitPrice = each extra unit.
 */
export const SERVICES = [
  { id: 'landing', name: 'Landing page', sol: 'landing-page-design', icon: 'fa-solid fa-rocket', base: 399, weeks: 1, unit: 'sections', included: 6, max: 16, unitPrice: 50, unitWeeks: 0.1,
    modules: ['copywriting', 'animation', 'seo', 'analytics', 'notifications', 'integrations', 'multilang', 'payments'] },
  { id: 'website', name: 'Business website', sol: 'website-development', icon: 'fa-solid fa-globe', base: 1199, weeks: 2, unit: 'pages', included: 5, max: 40, unitPrice: 100, unitWeeks: 0.15,
    modules: ['cms', 'seo', 'multilang', 'booking', 'payments', 'aiChatbot', 'copywriting', 'animation', 'notifications', 'integrations', 'analytics', 'migration'] },
  { id: 'ecommerce', name: 'E-commerce store', sol: 'ecommerce-development', icon: 'fa-solid fa-bag-shopping', base: 1599, weeks: 3, unit: 'product categories', included: 5, max: 50, unitPrice: 60, unitWeeks: 0.1,
    modules: ['payments', 'inventory', 'marketplace', 'subscriptions', 'multilang', 'seo', 'aiChatbot', 'notifications', 'analytics', 'integrations', 'mobileApp', 'migration'] },
  { id: 'webapp', name: 'Web application', sol: 'web-application-development', icon: 'fa-solid fa-layer-group', base: 3999, weeks: 5, unit: 'screens', included: 8, max: 60, unitPrice: 200, unitWeeks: 0.3,
    modules: ['auth', 'roles', 'admin', 'payments', 'subscriptions', 'booking', 'analytics', 'notifications', 'integrations', 'chat', 'aiFeatures', 'aiChatbot', 'mobileApp', 'multilang', 'migration'] },
  { id: 'saas', name: 'SaaS product', sol: 'saas-development', icon: 'fa-solid fa-bolt', base: 6399, weeks: 6, unit: 'screens', included: 10, max: 80, unitPrice: 220, unitWeeks: 0.3,
    modules: ['auth', 'roles', 'admin', 'subscriptions', 'payments', 'analytics', 'notifications', 'integrations', 'chat', 'aiFeatures', 'aiAgents', 'aiChatbot', 'mobileApp', 'multilang', 'migration'] },
  { id: 'custom', name: 'Custom software', sol: 'custom-software-development', icon: 'fa-solid fa-briefcase', base: 3999, weeks: 5, unit: 'screens', included: 8, max: 80, unitPrice: 200, unitWeeks: 0.3,
    modules: ['auth', 'roles', 'admin', 'analytics', 'integrations', 'notifications', 'inventory', 'accounting', 'hr', 'crm', 'aiFeatures', 'aiAgents', 'mobileApp', 'migration'] },
  { id: 'erp', name: 'ERP system', sol: 'erp-development', icon: 'fa-solid fa-industry', base: 7999, weeks: 8, unit: 'modules', included: 3, max: 15, unitPrice: 1760, unitWeeks: 2,
    modules: ['inventory', 'accounting', 'hr', 'crm', 'roles', 'analytics', 'integrations', 'notifications', 'aiFeatures', 'mobileApp', 'multilang', 'migration'] },
  { id: 'lms', name: 'LMS / e-learning', sol: 'lms-development', icon: 'fa-solid fa-graduation-cap', base: 6399, weeks: 6, unit: 'screens', included: 10, max: 60, unitPrice: 180, unitWeeks: 0.25,
    modules: ['courses', 'exams', 'liveClass', 'subscriptions', 'payments', 'roles', 'analytics', 'aiFeatures', 'aiChatbot', 'mobileApp', 'multilang', 'notifications'] },
  { id: 'cms', name: 'CMS / WordPress', sol: 'cms-development', icon: 'fa-solid fa-layer-group', base: 1199, weeks: 2, unit: 'templates', included: 5, max: 30, unitPrice: 120, unitWeeks: 0.2,
    modules: ['seo', 'multilang', 'payments', 'booking', 'aiChatbot', 'integrations', 'migration', 'animation', 'notifications'] },
  { id: 'ai', name: 'AI software & automation', sol: 'ai-automation', icon: 'fa-solid fa-wand-magic-sparkles', base: 2399, weeks: 3, unit: 'automated workflows', included: 1, max: 12, unitPrice: 960, unitWeeks: 1,
    modules: ['aiChatbot', 'aiFeatures', 'aiAgents', 'integrations', 'admin', 'analytics', 'notifications', 'auth', 'mobileApp', 'multilang'] },
  { id: 'chatbot', name: 'AI chatbot', sol: 'ai-automation', icon: 'fa-solid fa-microphone', base: 1199, weeks: 1.5, unit: 'knowledge sources', included: 2, max: 20, unitPrice: 200, unitWeeks: 0.2,
    modules: ['integrations', 'notifications', 'multilang', 'analytics', 'crm', 'booking', 'aiAgents'] },
  { id: 'mobile', name: 'Mobile app', sol: 'web-application-development', icon: 'fa-solid fa-plane', base: 4799, weeks: 6, unit: 'screens', included: 10, max: 60, unitPrice: 240, unitWeeks: 0.3,
    modules: ['auth', 'payments', 'subscriptions', 'notifications', 'chat', 'booking', 'admin', 'analytics', 'aiFeatures', 'aiChatbot', 'integrations', 'multilang'] },
];

export const DESIGN = [
  { id: 'clean', name: 'Clean', desc: 'Proven UI kit, fast and tidy', mult: 0.85 },
  { id: 'custom', name: 'Custom', desc: 'Designed for your brand', mult: 1 },
  { id: 'premium', name: 'Premium', desc: 'Brand-level design and motion', mult: 1.3 },
];

export const SPEED = [
  { id: 'flexible', name: 'Flexible', desc: 'Best price, relaxed timeline', mult: 0.95, time: 1.25 },
  { id: 'standard', name: 'Standard', desc: 'Recommended pace', mult: 1, time: 1 },
  { id: 'priority', name: 'Priority', desc: 'Larger team, faster launch', mult: 1.25, time: 0.7 },
];

/** Monthly engagement: dedicated developers billed per month (or per week). */
export const TEAM = [
  { id: 'dev', name: 'Full-stack developer', month: 2200 },
  { id: 'senior', name: 'Senior engineer / tech lead', month: 3400 },
  { id: 'ai', name: 'AI / ML engineer', month: 3900 },
  { id: 'design', name: 'UI/UX designer', month: 1900 },
  { id: 'qa', name: 'QA engineer', month: 1600 },
  { id: 'pm', name: 'Project manager', month: 1800 },
];
export const HOURLY = 29; // USD per hour for small tasks
export const WEEKS_PER_MONTH = 4.33;

/** Ongoing care after launch. */
export const CARE = [
  { id: 'none', name: 'No plan', month: 0, desc: 'Pay per request' },
  { id: 'basic', name: 'Care', month: 79, desc: 'Updates, backups, uptime monitoring' },
  { id: 'growth', name: 'Growth', month: 249, desc: 'Care + 8 hours of changes a month' },
  { id: 'scale', name: 'Scale', month: 549, desc: 'Growth + priority support and 20 hours' },
];

/** Range shown to visitors: a fixed-price proposal follows the discovery call. */
export const RANGE = [0.9, 1.2];

/** Project estimate from calculator choices. */
export function estimate({ service, units, modules = [], design = 'custom', speed = 'standard' }) {
  const s = SERVICES.find((x) => x.id === service) || SERVICES[0];
  const extra = Math.max(0, (units ?? s.included) - s.included);
  const d = DESIGN.find((x) => x.id === design) || DESIGN[1];
  const sp = SPEED.find((x) => x.id === speed) || SPEED[1];
  const mods = modules.map((m) => MODULES[m]).filter(Boolean);
  const build = s.base + extra * s.unitPrice + mods.reduce((a, m) => a + m.price, 0);
  const total = build * d.mult * sp.mult;
  const weeks = (s.weeks + extra * s.unitWeeks + mods.reduce((a, m) => a + m.weeks * 0.6, 0)) * sp.time;
  const round = (n) => Math.max(0, Math.round(n / 50) * 50 - 1);
  return {
    service: s, total: round(total), low: round(total * RANGE[0]), high: round(total * RANGE[1]),
    weeks: [Math.max(1, Math.round(weeks * 0.9)), Math.max(2, Math.ceil(weeks * 1.2))],
    lines: [
      [`${s.name} (base, ${s.included} ${s.unit})`, s.base],
      ...(extra ? [[`${extra} extra ${s.unit}`, extra * s.unitPrice]] : []),
      ...mods.map((m) => [m.name, m.price]),
    ],
    design: d, speed: sp,
  };
}

/** Starting prices (used by schema and pricing tables). */
export const FROM = SERVICES.map((s) => ({ id: s.id, name: s.name, sol: s.sol, from: s.base, weeks: s.weeks }));

/** Featured all-in-one package (has its own landing page). */
export const PACKAGE = {
  slug: 'website-seo-growth-package',
  name: 'Launch & Grow Package',
  price: 1899,
  days: 28,
  tagline: 'Website + full SEO + social media + digital marketing, live in 28 days.',
  groups: [
    ['Premium website', ['Custom-designed business website, up to 8 pages', 'Mobile-first, fast loading, Core Web Vitals optimised', 'Lead forms, WhatsApp chat and click-to-call', 'Easy content editing, you own 100% of it']],
    ['Full SEO', ['Keyword research for your market and country', 'On-page SEO, meta tags, schema and sitemap', 'Technical SEO and speed optimisation', 'Google Search Console, Analytics and Business Profile setup']],
    ['Social media (2 months)', ['Facebook page and Instagram account created or refreshed', 'Branded profile, cover and post templates', 'Content calendar and regular posts managed for 2 months', 'Inbox and comment response guidelines']],
    ['Digital marketing', ['Meta (Facebook and Instagram) ads account and pixel setup', 'Launch campaign structure and audiences', 'Lead capture and conversion tracking', 'Monthly performance report and next-step plan']],
  ],
  timeline: [
    ['Days 1 to 5', 'Discovery, keyword research, sitemap and design direction'],
    ['Days 6 to 16', 'Design and build the website, set up social profiles'],
    ['Days 17 to 24', 'SEO, content, tracking, ads setup and testing'],
    ['Days 25 to 28', 'Launch, Search Console indexing and handover'],
  ],
  note: 'Advertising spend is paid directly to Meta or Google and is not included.',
};

/** Payment stages used in every proposal. */
export const PAYMENT = [
  ['30%', 'To start', 'Paid when you sign the proposal. It books your team and covers discovery and design.'],
  ['40%', 'Midway', 'Paid when you approve the working staging build of the core features.'],
  ['30%', 'At launch', 'Paid when the project is live and the code and accounts are handed over to you.'],
];

/** Support after launch (edit these if your terms change). */
export const SUPPORT = {
  bugDays: 30,
  bug: 'Anything we built that does not work as agreed is fixed free for 30 days after launch, on any plan.',
  urgent: 'Site or app down: we start on it within 4 hours on any care plan.',
  response: [['Care', 79, 'Reply within 2 business days', 'Updates, daily backups, uptime monitoring'], ['Growth', 249, 'Reply next business day', 'Care + 8 hours of changes a month'], ['Scale', 549, 'Same-day priority reply', 'Growth + 20 hours a month and priority support']],
};

/** What every starting price includes, and what is billed separately. */
export const INCLUDED = ['Discovery call and a written scope', 'Custom design for desktop, tablet and phone', 'Development of the base scope', 'Testing on real phones and browsers', 'Technical SEO basics and fast loading', 'Launch, hosting setup on your account and handover', 'A training call and short documentation', `30 days of free bug fixes after launch`, 'Full ownership of the code and designs'];
export const EXTRA = ['Features beyond the base scope (priced in the list above)', 'Hosting and domain, paid by you to the provider (usually $10 to $60 a month)', 'Third-party fees, such as Stripe or PayPal transaction fees and Zoom or AI usage', 'Writing your content and product photos, unless added', 'Ongoing changes after launch (pay per request or a care plan)'];

/** Tools and services we connect, per service page. */
export const INTEGRATIONS = {
  'lms-development': ['Stripe', 'PayPal', 'Zoom', 'Google Meet', 'Google Classroom', 'Microsoft Teams', 'Vimeo', 'YouTube', 'SCORM packages', 'Google Workspace login', 'Mailchimp', 'Zapier'],
  'ecommerce-development': ['Stripe', 'PayPal', 'Shopify', 'WooCommerce', 'Klarna', 'Afterpay', 'Paystack', 'Flutterwave', 'ShipStation', 'Google Merchant Center', 'Meta Pixel', 'Mailchimp'],
  'saas-development': ['Stripe Billing', 'Paddle', 'Auth0', 'Google login', 'AWS', 'Vercel', 'Postmark', 'Twilio', 'Slack', 'HubSpot', 'Intercom', 'OpenAI'],
  'ai-automation': ['OpenAI', 'Claude', 'Google Gemini', 'Zapier', 'Make', 'HubSpot', 'Salesforce', 'Slack', 'WhatsApp Business', 'Google Sheets', 'Notion', 'Zendesk'],
  'website-development': ['Google Analytics', 'Google Business Profile', 'Calendly', 'HubSpot', 'Mailchimp', 'Stripe', 'WhatsApp', 'Meta Pixel', 'reCAPTCHA', 'Cloudflare'],
  'web-application-development': ['Stripe', 'Google login', 'Microsoft 365', 'Twilio', 'Firebase', 'AWS', 'Google Maps', 'Slack', 'Zapier', 'Xero', 'QuickBooks', 'OpenAI'],
  'custom-software-development': ['QuickBooks', 'Xero', 'Salesforce', 'HubSpot', 'Microsoft 365', 'Google Workspace', 'Stripe', 'Twilio', 'Slack', 'AWS', 'REST and GraphQL APIs', 'Zapier'],
  'erp-development': ['QuickBooks', 'Xero', 'Sage', 'Stripe', 'Shopify', 'WooCommerce', 'Microsoft 365', 'Google Workspace', 'Barcode scanners', 'Bank feeds', 'E-invoicing portals', 'Power BI'],
  'cms-development': ['WordPress', 'WooCommerce', 'Sanity', 'Strapi', 'Contentful', 'Yoast SEO', 'Google Analytics', 'Mailchimp', 'HubSpot', 'Cloudflare', 'WPML', 'Calendly'],
  'landing-page-design': ['Google Ads', 'Meta Pixel', 'Google Analytics', 'HubSpot', 'Mailchimp', 'ActiveCampaign', 'Calendly', 'Stripe', 'Zapier', 'Hotjar'],
};
