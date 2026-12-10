export const SITE = {
  name: 'Nexolio IT',
  url: 'https://nexolioit.com',
  tagline: 'Simplifying Tech Solutions',
  email: 'nexolioit@gmail.com',
  phone: '+880 1978675507',
  whatsapp: '8801978675507',
  description:
    'Nexolio IT is a product engineering studio building high-performance websites, SaaS platforms and AI automation for companies in the United States, Canada, the United Kingdom and Nigeria.',
  regions: [
    { flag: '🇺🇸', name: 'United States', tz: 'EST · PST' },
    { flag: '🇨🇦', name: 'Canada', tz: 'EST · MST' },
    { flag: '🇬🇧', name: 'United Kingdom', tz: 'GMT · BST' },
    { flag: '🇳🇬', name: 'Nigeria', tz: 'WAT' },
  ],
};

export const NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Products', to: '/products' },
  { label: 'Work', to: '/work' },
  { label: 'Industries', to: '/industries' },
  { label: 'Company', to: '/company' },
  { label: 'Insights', to: '/insights' },
];

export const STATS = [
  { n: 200, s: '+', l: 'Projects shipped' },
  { n: 17, s: '', l: 'Client countries' },
  { n: 5, d: 1, s: '★', l: 'Average client rating' },
  { n: 24, s: 'h', l: 'Reply time' },
];

export const SERVICES = [
  {
    slug: 'web-platforms', icon: 'fa-solid fa-globe', title: 'Web Platforms',
    short: 'Fast, search-ready websites engineered to convert visitors into customers.',
    long: 'Marketing sites, portals and web apps built on a modern stack, tuned for Core Web Vitals and structured for search from day one.',
    points: ['Marketing websites', 'Customer portals', 'Headless CMS', 'Core Web Vitals tuning'],
    image: '/images/service/web development.webp',
  },
  {
    slug: 'saas-products', icon: 'fa-solid fa-layer-group', title: 'SaaS & Product Engineering',
    short: 'From first prototype to production SaaS, with design and code under one roof.',
    long: 'We turn product ideas into reliable software: discovery, UX, multi-tenant architecture, billing, dashboards and continuous delivery.',
    points: ['MVP in weeks', 'Dashboards & analytics', 'Subscriptions & billing', 'Scalable architecture'],
    image: '/images/service/img1.webp',
  },
  {
    slug: 'ai-automation', icon: 'fa-solid fa-wand-magic-sparkles', title: 'AI & Automation',
    short: 'Put repetitive work on autopilot with assistants, agents and smart workflows.',
    long: 'We connect AI models to your data and tools to automate support, operations and reporting, measured by hours saved, not hype.',
    points: ['AI assistants & chat', 'Workflow automation', 'Document processing', 'CRM & tool integrations'],
    image: '/images/service/ai automation.webp',
  },
  {
    slug: 'ecommerce', icon: 'fa-solid fa-bag-shopping', title: 'Commerce',
    short: 'Storefronts that load instantly and make checkout effortless.',
    long: 'Custom and WordPress/WooCommerce stores with clean product storytelling, global payments and analytics wired in.',
    points: ['Custom storefronts', 'WooCommerce', 'Payment gateways', 'Conversion optimisation'],
    image: '/images/service/wordpress.webp',
  },
  {
    slug: 'growth-marketing', icon: 'fa-solid fa-chart-line', title: 'Growth & SEO',
    short: 'Technical SEO, content and paid campaigns that compound month after month.',
    long: 'We grow organic and paid acquisition with technical SEO, landing page experiments and clear attribution.',
    points: ['Technical SEO', 'Content strategy', 'Paid campaigns', 'Analytics & attribution'],
    image: '/images/service/digital marketing.webp',
  },
  {
    slug: 'lead-generation', icon: 'fa-solid fa-bullseye', title: 'Lead Generation',
    short: 'Predictable pipelines with funnels, landing pages and CRM automation.',
    long: 'Offer design, high-intent landing pages and follow-up automation that turn traffic into qualified sales conversations.',
    points: ['Funnel strategy', 'Landing pages', 'Email sequences', 'CRM automation'],
    image: '/images/service/Lead Generation.webp',
  },
];

export const WORK = [
  { slug: 'midpoint', title: 'Midpoint', type: 'Fintech · Escrow', country: '🇳🇬 Nigeria', url: 'https://midpoint.ng/', cover: '/images/work/sites/midpoint.webp',
    summary: 'A secure escrow platform that holds payment until buyers confirm delivery, making social-commerce deals safe.' },
  { slug: 'greg-deskin', title: 'Greg Deskin', type: 'Mortgage & Real Estate', country: '🇺🇸 California, USA', url: 'https://gregdeskin.com/', cover: '/images/work/sites/gregdeskin.webp',
    summary: 'A lead-focused mortgage broker site with pre-approval flows, loan guides and compliance-ready licensing details.' },
  { slug: 'fluidstream', title: 'Fluidstream', type: 'Energy · Industrial', country: '🇨🇦 Canada', url: 'https://fluidstream.co/', cover: '/images/work/sites/fluidstream-co.webp',
    summary: 'A technical B2B platform presenting patented multiphase compression with case studies and measurable results.',
    shots: ['fluidstream-1', 'fluidstream-2', 'fluidstream-3', 'fluidstream-5', 'fluidstream-4'] },
  { slug: 'mega-carpets', title: 'Mega Carpets', type: 'Retail · E-commerce', country: '🇦🇺 Melbourne, Australia', url: 'https://www.megacarpet.com.au/', cover: '/images/work/sites/megacarpet.webp',
    summary: 'A flooring retailer storefront with product ranges, in-home measure booking and a shoppable catalogue.' },
  { slug: 'ascent', title: 'Ascent Training Center', type: 'Healthcare Education', country: '🇺🇸 New York, USA', url: 'https://ascenttrainingcenter.com/', cover: '/images/work/sites/ascent.webp',
    summary: 'An enrolment-driven site for a licensed CNA and home-health training school, built to fill every class.' },
  { slug: 'monty-tutor', title: 'Monty Tutor', type: 'EdTech · Booking', country: '🇺🇸 USA', url: 'https://montytutor.com/', cover: '/images/work/sites/montytutor.webp',
    summary: 'A premium tutoring brand with packages, online booking and a calm, confidence-building design.' },
  { slug: 'flexible-learning', title: 'Flexible Learning', type: 'Childcare', country: '🇺🇸 Texas, USA', url: 'https://flexiblelearning-solutions.com/', cover: '/images/work/sites/flexiblelearning.webp',
    summary: 'A warm, family-first childcare website with programmes, tuition and tour scheduling.' },
  { slug: 'vuy', title: 'Virtual University of Yahweh', type: 'Education Platform', country: '🇺🇸 USA', url: 'https://www.virtualuniversityofyahweh.com/', cover: '/images/work/sites/vuy.webp',
    summary: 'A complete online school: a cradle-to-career LMS where admins, teachers, staff, students and parents each get a tailored experience.',
    tech: ['Laravel', 'MySQL', 'AI chatbot', 'Analytics'],
    features: ['Admin control of divisions, courses, lessons, quizzes & enrolments', 'Teacher grading, assignments and class management', 'Auto-promotion as students complete levels', 'Voice support for elementary, dictionary for middle school, notes for seniors', 'Gold-star rewards and progress tracking', 'AI course assistant and real-time parent monitoring'],
    gallery: ['/images/work/cases/vuy-1.webp', '/images/work/cases/vuy-2.webp', '/images/work/cases/vuy-3.webp', '/images/work/cases/vuy-4.webp', '/images/work/cases/vuy-5.webp'], },
  { slug: 'trafficflow-3d', title: 'TrafficFlow 3D', type: '3D Simulation · Three.js', country: 'Urban analytics', url: null, cover: '/images/work/sites/trafficflow.webp',
    summary: 'An interactive 3D traffic simulation that renders a living city grid in the browser, with real-time vehicles, signals and congestion analytics.',
    tech: ['Three.js', 'WebGL', 'Cellular automata', 'JavaScript'],
    features: ['Real-time 3D city with orbit, pan and zoom', 'Cellular-automata engine for vehicle movement', 'Live congestion heatmap and density presets', 'Signal editor for green/yellow phases', 'Speed, pause and reset run controls', 'Live dashboard: cars, wait time, average speed'],
    gallery: ['/images/work/cases/trafficflow-1.webp', '/images/work/cases/trafficflow-2.webp', '/images/work/cases/trafficflow-3.webp', '/images/work/cases/trafficflow-4.webp'], },
  { slug: 'keshoriya', title: 'Keshoriya', type: 'Fashion E-commerce', country: 'E-commerce', url: 'https://keshoriya.com/', cover: '/images/work/keshoriya.webp',
    summary: 'A boutique fashion storefront with editorial product pages and a frictionless checkout.',
    shots: ['keshoriya1', 'keshoriya2', 'keshoriya3', 'keshoriya4', 'keshoriya5'] },
  { slug: 'tiktokslang', title: 'TiktokSlang', type: 'Data Platform', country: 'Global', url: 'http://tiktokslang.nexolioit.com/live-trends', cover: '/images/work/cases/tiktokslang-1.webp',
    summary: 'A CMS-driven trend intelligence platform that helps creators, marketers and SEO teams spot emerging TikTok trends before they get competitive.',
    tech: ['Laravel', 'MySQL', 'Tailwind CSS', 'Custom CMS'],
    features: ['Live trends with niche-based signals', 'Proof-backed trend pages with screenshots & sources', 'Keyword and hashtag discovery', 'Advanced filters by status, category and purpose', 'Personal watchlists and saved trends', 'Light and dark mode, member accounts'],
    gallery: ['/images/work/cases/tiktokslang-1.webp', '/images/work/cases/tiktokslang-2.webp', '/images/work/cases/tiktokslang-3.webp', '/images/work/cases/tiktokslang-4.webp'], },
];
export const CLIENTS = [
  { name: 'Keshoriya', logo: '/images/clients/keshoriya-client.png' },
  { name: 'VYU', logo: '/images/clients/logo_lms.png' },
  { name: 'Fluidstream', logo: '/images/clients/fluidstream-logo.png' },
  { name: 'TiktokSlang', logo: '/images/clients/tiktokslang-logo.png' },
];

export const INDUSTRIES = [
  { icon: 'fa-solid fa-building-columns', title: 'Fintech', text: 'Dashboards, onboarding flows and reporting tools built with security and compliance in mind.' },
  { icon: 'fa-solid fa-graduation-cap', title: 'Education', text: 'Learning platforms, student portals and admin systems for schools and course creators.' },
  { icon: 'fa-solid fa-bag-shopping', title: 'Retail & E-commerce', text: 'Storefronts, inventory tools and marketing sites that sell around the clock.' },
  { icon: 'fa-solid fa-heart-pulse', title: 'Healthcare', text: 'Booking, patient-facing portals and internal tools with privacy-first design.' },
  { icon: 'fa-solid fa-rocket', title: 'Startups & SaaS', text: 'MVPs, product sites and scalable foundations for venture-backed teams.' },
  { icon: 'fa-solid fa-briefcase', title: 'Professional Services', text: 'Lead-ready websites and client portals for agencies, consultancies and firms.' },
  { icon: 'fa-solid fa-plane', title: 'Travel & Hospitality', text: 'Destination sites, booking enquiries and multilingual content systems.' },
  { icon: 'fa-solid fa-industry', title: 'Industrial & Logistics', text: 'Operational dashboards, tracking tools and B2B catalogues.' },
];

export const PRINCIPLES = [
  { t: 'Senior by default', d: 'Every project is led by experienced engineers and designers. No hand-offs to juniors.' },
  { t: 'Speed with craft', d: 'Weekly releases you can click through. Quality is built in, not bolted on.' },
  { t: 'Transparent pricing', d: 'Fixed-scope proposals or monthly squads, with no surprise invoices.' },
  { t: 'You own everything', d: 'Code, designs and accounts are yours from day one. No lock-in.' },
];

export const PROCESS = [
  { t: 'Discover', d: 'A focused workshop to align on goals, users and success metrics.' },
  { t: 'Design', d: 'Interactive prototypes you can test before a line of production code.' },
  { t: 'Build', d: 'Weekly demos, shared boards and a staging link that is always up to date.' },
  { t: 'Scale', d: 'Launch, monitor and improve with analytics, SEO and ongoing support.' },
];

export const STACK = ['React', 'Next.js', 'Laravel', 'Node.js', 'Tailwind CSS', 'WordPress', 'PostgreSQL', 'MySQL', 'AWS', 'Vercel', 'Stripe', 'OpenAI', 'Claude'];

export const FAQS = [
  { q: 'Do you work with companies outside Asia?', a: 'Yes. Most of our clients are in the United States, Canada, the United Kingdom and Nigeria. We keep overlap hours with your time zone and report progress asynchronously every day.' },
  { q: 'How much does a project cost?', a: 'Marketing websites typically start from $2,500. SaaS and custom platforms are scoped after a free discovery call, and you receive a fixed proposal before any work begins.' },
  { q: 'How quickly can you start?', a: 'Usually within one to two weeks of signing. Small websites can launch in as little as three weeks.' },
  { q: 'Will my site rank on Google?', a: 'Every build ships with technical SEO, structured data, fast load times and clean semantic markup. Ongoing SEO and content plans are available.' },
  { q: 'Who owns the code?', a: 'You do. All source code, designs and accounts are transferred to you, with documentation.' },
];

export const POSTS = [
  {
    slug: 'core-web-vitals-revenue',
    title: 'Why Core Web Vitals are a revenue metric, not a developer metric',
    category: 'Performance', date: '2026-11-18', read: '5 min read', cover: '/images/blog/web-development.webp',
    excerpt: 'Every 100ms of delay costs conversions. Here is how to turn page speed into a growth lever.',
    body: [
      { h: 'Speed is the first impression', p: 'Visitors decide in under three seconds whether a site feels trustworthy. A slow first paint signals an unreliable business before a single word is read.' },
      { h: 'What to measure', p: 'Focus on Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. Together they describe how fast a page appears, responds and stays stable.' },
      { h: 'Quick wins', p: 'Serve modern image formats, preload your hero font, defer non-critical scripts and ship less JavaScript. Most sites can halve their load time in a week.' },
    ],
  },
  {
    slug: 'ai-automation-small-teams',
    title: 'Five AI automations that save small teams 20 hours a week',
    category: 'AI', date: '2026-10-29', read: '6 min read', cover: '/images/blog/ai-automation.webp',
    excerpt: 'Practical, low-risk automations you can deploy this quarter without rebuilding your stack.',
    body: [
      { h: 'Start with the inbox', p: 'Classify, summarise and draft replies to inbound email and form submissions so your team only handles what needs a human.' },
      { h: 'Automate reporting', p: 'Pull data from your CRM, ads and analytics into a weekly AI-written summary that highlights what changed and why.' },
      { h: 'Keep humans in the loop', p: 'The best automations suggest rather than act. Approval steps keep quality high while still removing most of the manual effort.' },
    ],
  },
  {
    slug: 'landing-pages-that-convert',
    title: 'The anatomy of a B2B landing page that converts',
    category: 'Growth', date: '2026-10-07', read: '4 min read', cover: '/images/blog/lead-generation.webp',
    excerpt: 'A simple structure for pages that turn paid and organic traffic into qualified leads.',
    body: [
      { h: 'One page, one promise', p: 'A focused headline that names the outcome, the audience and the timeframe outperforms clever copy every time.' },
      { h: 'Proof beats claims', p: 'Show real work, numbers and named clients. Specific evidence removes doubt faster than adjectives.' },
      { h: 'Reduce friction', p: 'Ask for the minimum information, offer a calendar link and confirm what happens next. Clarity is the best conversion tactic.' },
    ],
  },
];

export const LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains what personal information Nexolio IT collects through this website, how we use it and the choices you have.',
    sections: [
      { h: 'Information we collect', p: ['Details you send us through forms, email or messaging, such as your name, email, company and project information.', 'Basic technical data, such as browser type and pages visited, collected through privacy-respecting analytics.'] },
      { h: 'How we use it', p: ['To reply to enquiries, prepare proposals and deliver services you request.', 'To understand how the website is used and improve it.'] },
      { h: 'Sharing', p: ['We do not sell personal information. We share data only with service providers that help us operate, such as hosting and email, and only as needed.'] },
      { h: 'Retention & security', p: ['We keep information only as long as necessary for the purposes above and protect it with reasonable technical and organisational measures.'] },
      { h: 'Your rights', p: ['Depending on where you live, including under GDPR, UK GDPR, PIPEDA, the NDPA and US state laws, you may request access, correction or deletion of your data. Contact us to make a request.'] },
      { h: 'Contact', p: [`Email ${'nexolioit@gmail.com'} with any privacy questions.`] },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'These terms govern your use of the Nexolio IT website. Project work is governed by the individual agreement signed with each client.',
    sections: [
      { h: 'Use of the website', p: ['You may browse and share this website for lawful purposes. Do not attempt to disrupt, copy at scale or misuse it.'] },
      { h: 'Intellectual property', p: ['Website content, design and branding belong to Nexolio IT unless stated otherwise. Client work is shown with permission.'] },
      { h: 'No warranty', p: ['Information on this website is provided as-is for general purposes and may change without notice.'] },
      { h: 'Limitation of liability', p: ['To the extent permitted by law, Nexolio IT is not liable for indirect losses arising from use of this website.'] },
      { h: 'Changes', p: ['We may update these terms from time to time. The latest version is always published on this page.'] },
    ],
  },
};

export const PRODUCTS = [
  {
    slug: 'bd3schools', name: 'bd3schools', url: 'https://bd3schools.com/', accent: '#1d5fa8',
    category: 'EdTech platform',
    headline: 'The smart way to prepare for BCS and government job exams.',
    text: 'A complete exam-prep platform with a searchable question bank, flashcards, model tests, live exams with national rankings and personal analytics that show exactly what to study next.',
    features: ['Question bank & flashcards', 'Live exams & rankings', 'Mistake tracking', 'Progress analytics', 'Job notices & exam dates', 'Bangla & English'],
  },
  {
    slug: 'velo-ai', name: 'Velo AI', url: 'https://velo-ai.nexolioit.com/', accent: '#1f5c47',
    category: 'AI commerce',
    headline: 'Speak your shop into existence.',
    text: 'Velo turns a spoken description, in Bangla, Banglish or English, into a live online shop with products, bKash checkout and a shareable QR code in seconds. No code, no setup.',
    features: ['Voice-to-store AI', 'Bangla, Banglish & English', 'bKash checkout', 'Instant QR storefront', 'Mobile-first', 'Live in seconds'],
  },
];