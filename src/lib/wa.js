import { SITE } from '@/data/site';

/** What a visitor on each kind of page is most likely asking about, for a pre-filled WhatsApp message. */
const SOL_TEXT = {
  'lms-development': "an LMS for my school or training business",
  'ecommerce-development': 'an online store',
  'website-development': 'a new business website',
  'saas-development': 'building a SaaS product',
  'ai-automation': 'AI automation for my business',
  'erp-development': 'an ERP system for my company',
  'cms-development': 'a CMS website I can edit myself',
  'landing-page-design': 'a landing page',
  'web-application-development': 'a web app',
  'custom-software-development': 'custom software for my business',
};
const KEYWORDS = [
  [/lms|course|school|learning|tutor|training/, 'lms-development'], [/ecommerce|e-commerce|shop|store|carpet|fashion/, 'ecommerce-development'],
  [/saas|mvp|app-cost|mobile-app|app-/, 'saas-development'], [/\bai\b|ai-|chatbot|agent|automation/, 'ai-automation'], [/erp|inventory|crm/, 'erp-development'],
  [/landing/, 'landing-page-design'], [/wordpress|cms/, 'cms-development'], [/website|web-design/, 'website-development'],
];

export function waText(path = '/', sol) {
  if (/^\/virtual-gifts/.test(path)) return "Hi, I'd like to order a virtual gift.";
  if (/^\/switch-developer/.test(path)) return "Hi, I have an unfinished project and need a new developer.";
  if (/^\/packages\//.test(path)) return "Hi, I'm interested in the Website & SEO Growth Package.";
  const s = sol || path.match(/^\/solutions\/([^/]+)/)?.[1] || KEYWORDS.find(([re]) => re.test(path))?.[1];
  if (SOL_TEXT[s]) return `Hi, I'm interested in ${SOL_TEXT[s]}.`;
  const loc = path.match(/^\/locations\/([^/]+)/)?.[1];
  if (loc) return `Hi, I'm in ${loc.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).replace('Uae', 'the UAE').replace('Usa', 'the USA').replace('Uk', 'the UK')} and need a price for a project.`;
  return "Hi, I'd like a fixed price for a project.";
}

export const waHref = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Clear, page-specific button text: "Get my LMS price" says more than "Start a project". */
const SHORT = {
  'lms-development': 'LMS', 'ecommerce-development': 'store', 'website-development': 'website', 'saas-development': 'SaaS', 'ai-automation': 'AI automation',
  'erp-development': 'ERP', 'cms-development': 'CMS website', 'landing-page-design': 'landing page', 'web-application-development': 'web app', 'custom-software-development': 'software',
};
export const priceCta = (sol) => (SHORT[sol] ? `Get my ${SHORT[sol]} price` : 'Get my fixed price');
export const shortName = (sol) => SHORT[sol] || 'project';

/** Lower-case a service name for use mid-sentence without breaking acronyms: "LMS development", "SaaS product". */
const KEEP = /^(LMS|SaaS|ERP|CMS|AI|API|MVP|CRM|iOS|Android|WordPress|WooCommerce|Shopify|E-commerce)$/;
export const lower = (name = '') => name.split(' ').map((w, i) => (KEEP.test(w) ? (w === 'E-commerce' && i > 0 ? 'e-commerce' : w === 'E-commerce' ? 'e-commerce' : w) : w.toLowerCase())).join(' ');
