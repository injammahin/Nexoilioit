// Free tools, topic hubs and the author: small data shared by several pages.

/** One free cost calculator per service. `service` is the pricing.js id. */
export const TOOLS = [
  { slug: 'lms-cost-calculator', service: 'lms', sol: 'lms-development', name: 'LMS Cost Calculator', short: 'LMS', match: /lms|e-learning|elearning|course|learning|school|training|tutor/,
    intro: 'Plan the budget for a custom learning management system before you talk to anyone. Pick how many screens your platform needs and which features matter, such as courses, exams, live classes or payments, and the estimate updates as you go.',
    drivers: ['The number of user roles (students, teachers, parents, admins) and what each can do', 'Exams with auto-grading and certificates, which need careful rules', 'Live classes and video hosting', 'Payments, subscriptions and coupons for paid courses', 'Moving old course content and student records in'] },
  { slug: 'ecommerce-cost-calculator', service: 'ecommerce', sol: 'ecommerce-development', name: 'E-commerce Cost Calculator', short: 'online store', match: /ecommerce|e-commerce|store|shop|marketplace|checkout/,
    intro: 'Estimate what a custom online store costs, from a small catalogue to a multi-vendor marketplace. Set the number of product categories, add payments, inventory or a mobile app, and see a price range and a launch timeline straight away.',
    drivers: ['How many product categories and product templates you need', 'Payment gateways and local payment methods for your markets', 'Inventory, stock and order management', 'Multi-vendor marketplace rules, commissions and payouts', 'Moving products and customers from an old store'] },
  { slug: 'app-cost-calculator', service: 'mobile', sol: 'web-application-development', name: 'App Cost Calculator', short: 'app', match: /mobile-app|app-development|app-cost|ios|android|flutter|react-native/,
    intro: 'Work out a realistic budget for an iOS and Android app. Choose the number of screens and the features you need, like accounts, payments, chat or AI, and get an instant range plus the number of weeks to launch.',
    drivers: ['The number of screens and how custom each one is', 'Accounts, roles and an admin dashboard to run the app', 'Payments and subscriptions inside the app', 'Real-time chat and push notifications', 'AI features and third-party integrations'] },
  { slug: 'website-cost-calculator', service: 'website', sol: 'website-development', name: 'Website Cost Calculator', short: 'website', match: /website|web-design|small-business-site/,
    intro: 'Find out what a professional business website costs. Choose the number of pages, then add extras like a CMS, booking, multiple languages or an AI chatbot, and see your estimate and timeline at once.',
    drivers: ['The number of pages and unique page designs', 'A CMS so your team can edit content', 'Booking, forms and payments', 'Copywriting and SEO setup', 'Multiple languages'] },
  { slug: 'saas-cost-calculator', service: 'saas', sol: 'saas-development', name: 'SaaS Cost Calculator', short: 'SaaS product', match: /saas|mvp|startup|subscription/,
    intro: 'Estimate the cost of building a SaaS product or MVP. Set the number of screens, add subscriptions, roles, analytics or AI agents, and get a price range with a week-by-week launch estimate.',
    drivers: ['Subscription billing, trials and plan limits', 'Team accounts, roles and permissions', 'Analytics and reports for your customers', 'Integrations with the tools your customers already use', 'AI features and agents'] },
  { slug: 'web-app-cost-calculator', service: 'webapp', sol: 'web-application-development', name: 'Web App Cost Calculator', short: 'web app', match: /web-app|web-application|portal|dashboard/,
    intro: 'Price a custom web application, client portal or internal dashboard. Choose the screens and features, from login and roles to booking, chat and payments, and see what it would cost and how long it takes.',
    drivers: ['Screens and workflows, especially multi-step ones', 'Roles and permissions', 'Admin dashboard and reporting', 'Integrations with your existing systems', 'Real-time features like chat and live updates'] },
  { slug: 'erp-cost-calculator', service: 'erp', sol: 'erp-development', name: 'ERP Cost Calculator', short: 'ERP system', match: /erp|inventory|accounting|payroll|hr-/,
    intro: 'Estimate the cost of a custom ERP built around how your company works. Choose the modules you need, such as inventory, accounting, HR and CRM, and get a phased budget and timeline.',
    drivers: ['The number of modules and how they share data', 'Accounting and tax rules for your country', 'Data migration from spreadsheets or an old system', 'Integrations with banks, shops or e-invoicing', 'Training and a phased roll-out'] },
  { slug: 'wordpress-website-cost-calculator', service: 'cms', sol: 'cms-development', name: 'WordPress Website Cost Calculator', short: 'WordPress site', match: /wordpress|cms|headless/,
    intro: 'Work out what a custom WordPress or CMS website costs. Choose the number of templates and add SEO, booking, payments or multiple languages to see an estimate you can plan with.',
    drivers: ['Custom templates versus a ready-made theme', 'Plugins that need custom work or integration', 'Content migration from an old site', 'Multi-language setup', 'Speed and security hardening'] },
  { slug: 'landing-page-cost-calculator', service: 'landing', sol: 'landing-page-design', name: 'Landing Page Cost Calculator', short: 'landing page', match: /landing/,
    intro: 'See what a high-converting landing page costs. Pick the number of sections and add copywriting, animation, SEO or analytics, and get a price and a delivery time in seconds.',
    drivers: ['The number of sections', 'Conversion copywriting', 'Motion design and animation', 'Analytics and tracking setup', 'Forms connected to your CRM'] },
  { slug: 'ai-automation-cost-calculator', service: 'ai', sol: 'ai-automation', name: 'AI Automation Cost Calculator', short: 'AI automation', match: /ai-agent|automation|workflow|\bai-|llm/,
    intro: 'Estimate the cost of automating work with AI. Choose how many workflows to automate and add agents, a chatbot, integrations or a dashboard, and see a price range and timeline.',
    drivers: ['The number of workflows to automate', 'How many tools the AI must read from and write to', 'Human approval steps and guardrails', 'An admin view to review what the AI did', 'Ongoing model and hosting costs'] },
  { slug: 'ai-chatbot-cost-calculator', service: 'chatbot', sol: 'ai-automation', name: 'AI Chatbot Cost Calculator', short: 'AI chatbot', match: /chatbot|assistant|support-bot/,
    intro: 'Find out what a custom AI chatbot trained on your own content costs. Choose how many knowledge sources it reads and add integrations or handover to a human, and get an estimate right away.',
    drivers: ['How many knowledge sources it learns from', 'Integrations with your CRM, help desk or booking tool', 'Handover to a human agent', 'Languages it must answer in', 'Monthly AI usage costs'] },
  { slug: 'custom-software-cost-calculator', service: 'custom', sol: 'custom-software-development', name: 'Custom Software Cost Calculator', short: 'custom software', match: /custom-software|software-development|outsourc|hire/,
    intro: 'Estimate the cost of custom software for your business, from an internal tool to a full platform. Pick the screens and features you need and see a price range and timeline before you speak to a developer.',
    drivers: ['Screens and business rules', 'Roles and approval flows', 'Integrations with accounting, CRM or other tools', 'Reporting and exports', 'Data migration'] },
];

/** Topic hubs: one guide page per service that links every article on that topic. */
export const HUBS = [
  { slug: 'lms', sol: 'lms-development', name: 'LMS Guide', topic: 'LMS and e-learning', lead: 'Everything we have written about planning, pricing and building a learning management system, in one place.' },
  { slug: 'ecommerce', sol: 'ecommerce-development', name: 'E-commerce Guide', topic: 'e-commerce', lead: 'Our guides on building, pricing and growing an online store, from payments to marketplaces.' },
  { slug: 'saas', sol: 'saas-development', name: 'SaaS Guide', topic: 'SaaS and MVPs', lead: 'How to plan, price and launch a SaaS product or MVP, with real numbers.' },
  { slug: 'ai', sol: 'ai-automation', name: 'AI Automation Guide', topic: 'AI, chatbots and agents', lead: 'Practical guides on AI chatbots, agents and automation for businesses: costs, risks and how to start.' },
  { slug: 'websites', sol: 'website-development', name: 'Website Guide', topic: 'business websites', lead: 'Guides on getting a business website built: cost, process, SEO and choosing a developer.' },
  { slug: 'web-apps', sol: 'web-application-development', name: 'Web & Mobile App Guide', topic: 'web and mobile apps', lead: 'Guides on web apps, portals and mobile apps: what they cost and how to build them well.' },
  { slug: 'custom-software', sol: 'custom-software-development', name: 'Custom Software Guide', topic: 'custom software and outsourcing', lead: 'How to scope, budget and hire for custom software, and when to outsource.' },
  { slug: 'erp', sol: 'erp-development', name: 'ERP Guide', topic: 'ERP and business systems', lead: 'Guides on ERP, inventory, CRM and other systems that run a company.' },
  { slug: 'wordpress', sol: 'cms-development', name: 'WordPress & CMS Guide', topic: 'WordPress and CMS', lead: 'Guides on WordPress, headless CMS and websites your team can edit.' },
  { slug: 'landing-pages', sol: 'landing-page-design', name: 'Landing Page Guide', topic: 'landing pages', lead: 'Guides on landing pages that turn visitors into leads.' },
];

/** The author of every article. Photo: add /images/team/mahin-nur.webp and set `photo` to show it. */
export const AUTHOR = {
  slug: 'mahin-nur', name: 'Mahin Nur', role: 'Founder and Lead Engineer, Nexolio IT', photo: '',
  linkedin: 'https://www.linkedin.com/company/113028621/',
  bio: 'Mahin Nur founded Nexolio IT in Dhaka and leads every project from the first call to launch: websites, web apps, LMS platforms, online stores and AI tools for clients across North America, Europe, Africa and Australia. These guides come from that work, with real prices, real timelines and the mistakes that cost buyers money.',
  expertise: ['Custom software and SaaS', 'LMS and e-learning platforms', 'E-commerce', 'AI automation', 'Laravel, React and Node.js'],
};
