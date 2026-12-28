export const SITE = {
  name: 'Nexolio IT',
  url: 'https://nexolioit.com',
  tagline: 'Simplifying Tech Solutions',
  email: 'nexolioit@gmail.com',
  phone: '+880 1978675507',
  whatsapp: '8801978675507',
  address: 'Mirpur 12, Pallabi, Dhaka 1216, Bangladesh',
  // Google Analytics 4 Measurement ID (G-XXXXXXXXXX). Empty = GA off; the admin dashboard tracks leads and clicks either way.
  ga4: '',
  linkedin: 'https://www.linkedin.com/company/113028621/',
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
  { label: 'Services', to: '/solutions' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Products', to: '/products' },
  { label: 'Work', to: '/work' },
  { label: 'Industries', to: '/industries' },
  { label: 'Company', to: '/company' },
  { label: 'Insights', to: '/insights' },
  { label: 'Gifts', to: '/virtual-gifts' },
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
  { slug: 'midpoint', mobile: '/images/work/mobile/midpoint.webp', title: 'Midpoint', type: 'Fintech · Escrow', country: '🇳🇬 Nigeria', url: 'https://midpoint.ng/', cover: '/images/work/sites/midpoint.webp',
    summary: 'A secure escrow platform that holds payment until buyers confirm delivery, making social-commerce deals safe.' },
  { slug: 'greg-deskin', mobile: '/images/work/mobile/greg-deskin.webp', title: 'Greg Deskin', type: 'Mortgage & Real Estate', country: '🇺🇸 California, USA', url: 'https://gregdeskin.com/', cover: '/images/work/sites/gregdeskin.webp',
    summary: 'A lead-focused mortgage broker site with pre-approval flows, loan guides and compliance-ready licensing details.' },
  { slug: 'fluidstream', mobile: '/images/work/mobile/fluidstream.webp', title: 'Fluidstream', type: 'Energy · Industrial', country: '🇨🇦 Canada', url: 'https://fluidstream.co/', cover: '/images/work/sites/fluidstream-co.webp',
    summary: 'A technical B2B platform presenting patented multiphase compression with case studies and measurable results.',
    shots: ['fluidstream-1', 'fluidstream-2', 'fluidstream-3', 'fluidstream-5', 'fluidstream-4'] },
  { slug: 'mega-carpets', mobile: '/images/work/mobile/mega-carpets.webp', title: 'Mega Carpets', type: 'Retail · E-commerce', country: '🇦🇺 Melbourne, Australia', url: 'https://www.megacarpet.com.au/', cover: '/images/work/sites/megacarpet.webp',
    summary: 'A flooring retailer storefront with product ranges, in-home measure booking and a shoppable catalogue.' },
  { slug: 'ascent', mobile: '/images/work/mobile/ascent.webp', title: 'Ascent Training Center', type: 'Healthcare Education', country: '🇺🇸 New York, USA', url: 'https://ascenttrainingcenter.com/', cover: '/images/work/sites/ascent.webp',
    summary: 'An enrolment-driven site for a licensed CNA and home-health training school, built to fill every class.' },
  { slug: 'monty-tutor', title: 'Monty Tutor', type: 'EdTech · Booking', country: '🇺🇸 USA', url: 'https://montytutor.com/', cover: '/images/work/sites/montytutor.webp',
    summary: 'A premium tutoring brand with packages, online booking and a calm, confidence-building design.' },
  { slug: 'flexible-learning', mobile: '/images/work/mobile/flexible-learning.webp', title: 'Flexible Learning', type: 'Childcare', country: '🇺🇸 Texas, USA', url: 'https://flexiblelearning-solutions.com/', cover: '/images/work/sites/flexiblelearning.webp',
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
  { slug: 'als-night-club', mobile: '/images/work/mobile/als-night-club.webp', title: "Al's Night Club", type: 'Nightlife · Hospitality', country: '🇺🇸 Margate, Florida, USA', url: 'https://alsnightclub.com/', cover: '/images/work/sites/als-night-club.webp', logo: '/images/clients/als-night-club.webp',
    summary: 'A bold, video-led website for a Caribbean and international nightclub in Margate, Florida, built to fill VIP sections and event nights.',
    tech: ['React', 'Video hero', 'Click-to-call', 'Local SEO'],
    features: ['Full-screen venue video with optional sound', 'VIP section reservations', 'Events and daily happy hour pages', 'Sticky click-to-call on every screen', 'Birthdays and private celebrations', 'Restaurant and nightlife in one story'] },
  { slug: 'hashtarg', title: 'Hashtarg', type: 'Presentation & Data Studio', country: '🌐 International clients', url: 'https://hashtarg.com/', cover: '/images/work/sites/hashtarg.webp', logo: '/images/clients/hashtarg.webp',
    summary: 'A clean, portfolio-led website for a PowerPoint, Google Slides, Excel and Power BI studio, built to turn visitors into consultation bookings and quote requests.',
    tech: ['Responsive design', 'Portfolio showcase', 'Quote and booking flow', 'On-page SEO'],
    features: ['Bold headline with one clear "Schedule a consultation" action', 'Scrolling showcase of real slide and dashboard work', 'Service pages for PowerPoint, Google Slides, Excel and Power BI', 'Separate "Get a quote" and "Book a call" paths', 'Blog for search traffic', 'Floating WhatsApp button on every screen'] },
  { slug: 'mypower', mobile: '/images/work/mobile/mypower.webp', title: 'MyPower', type: 'E-commerce · Batteries & Electronics', country: '🇧🇩 Bangladesh', url: 'https://mypower-v2.vercel.app/', cover: '/images/work/sites/mypower.webp',
    summary: 'A bilingual Bangla and English online store for LiFePO4 easy-bike batteries, phones, audio and accessories, with cash on delivery and EMI.',
    tech: ['Next.js', 'Bangla and English', 'Cart and checkout', 'Vercel'],
    features: ['Bangla and English with one tap', 'Battery finder: "Will it fit my easy-bike?"', 'Cash on delivery or online payment', 'EMI on request and branch locator', 'Offers, categories and brand pages', 'Order tracking and WhatsApp support'] },
  { slug: 'prime-time-lioness', mobile: '/images/work/mobile/prime-time-lioness.webp', title: 'Prime Time Lioness', type: 'Sports Coaching · Booking', country: '🇺🇸 Austin, Texas, USA (concept)', url: 'https://basketball-coaching.vercel.app/', cover: '/images/work/sites/prime-time-lioness.webp', logo: '/images/clients/prime-time-lioness.webp',
    summary: 'A concept website for a girls basketball academy: programs by age, camps and clinics, a schedule and free-trial booking, with a cinematic video hero.',
    tech: ['React', 'Video hero', 'Booking flow', 'Vercel'],
    features: ['Free-trial booking from the first screen', 'Programs by age group and level', 'Camps and clinics calendar', 'Gallery and parent FAQ', 'Click-to-call and chat button', 'Fast on phones, where parents book'] },
  { slug: 'beyond-borders', mobile: '/images/work/mobile/beyond-borders.webp', title: 'Beyond Borders & Cargo', type: 'Logistics · Booking', country: '🇺🇸 USA (concept)', url: 'https://truck-delivery-service.vercel.app/', cover: '/images/work/sites/beyond-borders.webp', logo: '/images/clients/beyond-borders.webp',
    summary: 'A concept site for a US truck delivery company with an instant booking widget (pickup ZIP, drop-off ZIP, date), service pages, fleet and shipment tracking.',
    tech: ['React', 'Booking widget', 'Tracking UI', 'Vercel'],
    features: ['Book a delivery in about 60 seconds', 'Pickup and drop-off by ZIP code', 'Shipment tracking page', 'Fleet and service pages for every load type', 'Coverage map for the 48 states', 'FAQ and quote request'] },
  { slug: 'dream-garden', mobile: '/images/work/mobile/dream-garden.webp', title: "Nowrin's Dream Garden", type: '3D Virtual Gift · Three.js', country: 'Personal project', url: 'https://nowrin-dream-garden.onrender.com/', cover: '/images/work/sites/dream-garden.webp',
    summary: 'A walkable 3D flower garden made as a personal gift: visitors pick a character, enter a live shared garden and walk through lilies, roses and sunflowers that never wilt.',
    tech: ['Three.js', 'WebGL', 'Real-time multiplayer', 'Web Audio'],
    features: ['Thousands of animated flowers in real time', 'Choose a character and walk with WASD or touch', 'Other visitors appear live in the same garden', 'Day and evening light, birds and butterflies', 'Eye-view camera and screen recording', 'Ambient sound you can switch on'] },
  { slug: 'bd3schools', title: 'bd3schools', type: 'EdTech · Exam Platform', country: '🇧🇩 Bangladesh', url: 'https://bd3schools.com/', cover: '/images/work/sites/bd3schools.webp',
    summary: 'Our own exam-prep platform for BCS and government job exams in Bangladesh: a searchable question bank, flashcards, model tests, live exams with national rankings and personal analytics.',
    tech: ['Laravel', 'MySQL', 'Live exams', 'Bangla and English'],
    features: ['Searchable question bank and flashcards', 'Timed model tests with auto-grading', 'Live exams with national rankings', 'Mistake tracking that shows what to study next', 'Progress analytics for every learner', 'Job notices and exam dates in Bangla and English'],
    challenge: 'Candidates for BCS and government job exams in Bangladesh study from scattered PDFs, guidebooks and social media groups. They cannot see where they rank against other candidates or which topics they keep getting wrong, and most practice tools do not work well on the low-cost phones many of them use.',
    solution: 'We designed, built and run bd3schools as our own product. A large question bank powers flashcards, model tests and scheduled live exams; every answer is graded instantly, ranked nationally and fed into personal analytics, so each learner sees exactly which topics to revise next. Because we own it, it is also where we test the exam engine, auto-grading, ranking and certificate features we now build for training centres and schools.' },
];

// Filters, our role and the matching service page for every project.
// role: what Nexolio IT did. Every project was done end to end by us.
const WORK_META = {
  midpoint: { industry: 'Fintech', sol: 'web-application-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  'greg-deskin': { industry: 'Real estate & mortgage', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  fluidstream: { industry: 'Energy & industrial', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  'mega-carpets': { industry: 'Retail', sol: 'ecommerce-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  ascent: { industry: 'Education', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  'monty-tutor': { industry: 'Education', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  'flexible-learning': { industry: 'Education', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  vuy: { industry: 'Education', sol: 'lms-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  'trafficflow-3d': { industry: 'Urban analytics', sol: 'custom-software-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'],
    challenge: 'City planners and students need to see how traffic behaves when signal timings or car density change, but most traffic tools are heavy desktop software that takes hours to set up and cannot be shared with a link.',
    solution: 'We built a browser-based 3D city on Three.js and WebGL with a cellular-automata engine that moves every vehicle cell by cell. Users orbit, pan and zoom around the grid, change density presets, edit green and yellow signal phases, and watch a live heatmap and dashboard (cars on the road, average wait time, average speed) react in real time. It runs on an ordinary laptop with nothing to install.' },
  keshoriya: { industry: 'Fashion & retail', sol: 'ecommerce-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'] },
  tiktokslang: { industry: 'Media & data', sol: 'saas-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'],
    challenge: 'Creators, marketers and SEO teams hear about TikTok trends after they peak. They needed one place to spot emerging slang, hashtags and formats early, check proof that a trend is real, and keep their own watchlist.',
    solution: 'We built a CMS-driven trend intelligence platform on Laravel, MySQL and Tailwind CSS. Editors publish proof-backed trend pages with screenshots and sources through a custom CMS; visitors filter live trends by niche, status, category and purpose, discover related keywords and hashtags, and save trends to personal watchlists in member accounts, with light and dark mode.' },
  'als-night-club': { industry: 'Hospitality & nightlife', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Live' },
  hashtarg: { industry: 'Agencies & creative', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Live',
    challenge: 'Hashtarg sells presentation design and data analysis to busy founders, consultants and teams. The work itself is visual, so the website had to show it within seconds, explain four services without clutter and give two kinds of buyer a clear next step: people ready for a price, and people who first want to talk.',
    solution: 'We built a light, premium layout around one headline and one main action, "Schedule a consultation", with "View our work" beside it. A wide scrolling showcase puts real decks and dashboards on the first screen. Each service has its own page for search, "Get a quote" and "Book a call" lead to separate flows, and a floating WhatsApp button keeps a quick question one tap away on mobile.' },
  mypower: { industry: 'Retail', sol: 'ecommerce-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Preview build' },
  'prime-time-lioness': { industry: 'Sports & coaching', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Concept build' },
  'beyond-borders': { industry: 'Logistics', sol: 'website-development', role: ['Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Concept build' },
  bd3schools: { industry: 'Education', sol: 'lms-development', role: ['Product', 'Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Our product, live' },
  'dream-garden': { industry: 'Virtual gifts', sol: 'custom-software-development', role: ['Concept', 'Design', 'Development', 'SEO', 'Deployment', 'Maintenance'], status: 'Live' },
};
WORK.forEach((w) => Object.assign(w, WORK_META[w.slug]));
export const WORK_INDUSTRIES = [...new Set(WORK.map((w) => w.industry).filter(Boolean))];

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
  { q: 'How do you work with clients in the USA, UK and Australia?', a: 'Remotely, in English, with fixed overlap hours. Our day in Dhaka overlaps your morning in the UK and your evening in the USA and Australia, so we hold calls when it suits you, reply to messages within one business day and share a staging link you can check any time. Quotes and invoices are in US dollars, you pay by milestone with card or bank transfer, and contracts follow your local data protection rules such as GDPR, CCPA or the Australian Privacy Act.' },
  { q: 'How much does a project cost?', a: 'Marketing websites typically start from $2,500. SaaS and custom platforms are scoped after a free discovery call, and you receive a fixed proposal before any work begins.' },
  { q: 'How quickly can you start?', a: 'Usually within one to two weeks of signing. Small websites can launch in as little as three weeks.' },
  { q: 'Will my site rank on Google?', a: 'Every build ships with technical SEO, structured data, fast load times and clean semantic markup. Ongoing SEO and content plans are available.' },
  { q: 'Who owns the code?', a: 'You do. All source code, designs and accounts are transferred to you, with documentation.' },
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