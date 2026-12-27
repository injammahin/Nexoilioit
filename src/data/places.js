// Lightweight index of country and industry landing pages (names and URLs only).
// The full page content lives in locations.json / industries.json and loads only on those pages.
const C = (slug, name, short, region) => ({ slug, name, short, region });
export const PLACES = [
  C('usa', 'United States', 'USA', 'North America'), C('canada', 'Canada', 'Canada', 'North America'),
  C('uk', 'United Kingdom', 'UK', 'Europe'), C('ireland', 'Ireland', 'Ireland', 'Europe'), C('germany', 'Germany', 'Germany', 'Europe'),
  C('france', 'France', 'France', 'Europe'), C('netherlands', 'Netherlands', 'Netherlands', 'Europe'), C('belgium', 'Belgium', 'Belgium', 'Europe'),
  C('switzerland', 'Switzerland', 'Switzerland', 'Europe'), C('austria', 'Austria', 'Austria', 'Europe'), C('sweden', 'Sweden', 'Sweden', 'Europe'),
  C('norway', 'Norway', 'Norway', 'Europe'), C('denmark', 'Denmark', 'Denmark', 'Europe'), C('finland', 'Finland', 'Finland', 'Europe'),
  C('italy', 'Italy', 'Italy', 'Europe'), C('spain', 'Spain', 'Spain', 'Europe'),
  C('uae', 'United Arab Emirates', 'UAE', 'Middle East'), C('saudi-arabia', 'Saudi Arabia', 'Saudi Arabia', 'Middle East'), C('qatar', 'Qatar', 'Qatar', 'Middle East'),
  C('kuwait', 'Kuwait', 'Kuwait', 'Middle East'), C('oman', 'Oman', 'Oman', 'Middle East'), C('bahrain', 'Bahrain', 'Bahrain', 'Middle East'),
  C('nigeria', 'Nigeria', 'Nigeria', 'Africa'), C('south-africa', 'South Africa', 'South Africa', 'Africa'), C('kenya', 'Kenya', 'Kenya', 'Africa'), C('ghana', 'Ghana', 'Ghana', 'Africa'),
  C('australia', 'Australia', 'Australia', 'Asia-Pacific'), C('new-zealand', 'New Zealand', 'New Zealand', 'Asia-Pacific'),
  C('singapore', 'Singapore', 'Singapore', 'Asia-Pacific'), C('malaysia', 'Malaysia', 'Malaysia', 'Asia-Pacific'),
];
export const REGIONS = ['North America', 'Europe', 'Middle East', 'Africa', 'Asia-Pacific'];
export const TOP_PLACES = ['usa', 'uk', 'canada', 'australia', 'uae', 'germany', 'nigeria', 'singapore'].map((s) => PLACES.find((p) => p.slug === s));

const I = (slug, name, icon) => ({ slug, name, icon: `fa-solid ${icon}` });
export const SECTORS = [
  I('fintech', 'Fintech', 'fa-building-columns'), I('healthcare', 'Healthcare', 'fa-heart-pulse'), I('education', 'Education & E-learning', 'fa-graduation-cap'),
  I('ecommerce-retail', 'E-commerce & Retail', 'fa-bag-shopping'), I('real-estate', 'Real Estate & Mortgage', 'fa-house'), I('logistics', 'Logistics & Transport', 'fa-truck'),
  I('manufacturing', 'Manufacturing', 'fa-industry'), I('hospitality-travel', 'Hospitality & Travel', 'fa-plane'), I('professional-services', 'Professional Services', 'fa-briefcase'),
  I('nonprofit', 'Nonprofits & Charities', 'fa-hand-holding-heart'), I('startups-saas', 'Startups & SaaS', 'fa-rocket'), I('energy', 'Energy & Industrial', 'fa-bolt'),
];
