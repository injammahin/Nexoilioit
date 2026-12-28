// Free checklists (titles only; the full lists live in checklists.json, loaded by the checklist pages).
export const LIST_META = [
 {
  "id": "lms",
  "sol": "lms-development",
  "title": "LMS Requirements Checklist",
  "slug": "lms-requirements-checklist",
  "pitch": "A practical checklist that helps you define every role, course feature and integration your learning platform needs before you ask anyone for a quote.",
  "count": 61
 },
 {
  "id": "ecommerce",
  "sol": "ecommerce-development",
  "title": "E-commerce Store Requirements Checklist",
  "slug": "e-commerce-store-requirements-checklist",
  "pitch": "A step-by-step checklist that turns your store idea into a clear list of products, payments, shipping and features a developer can price accurately.",
  "count": 58
 },
 {
  "id": "app",
  "sol": "saas-development",
  "title": "App & SaaS Requirements Checklist",
  "slug": "app-and-saas-requirements-checklist",
  "pitch": "A clear checklist for defining your web app or SaaS product, from user roles and core workflows to billing, data and launch scope.",
  "count": 56
 },
 {
  "id": "website",
  "sol": "website-development",
  "title": "Business Website Planning Checklist",
  "slug": "business-website-planning-checklist",
  "pitch": "A planning checklist that gets your goals, pages, content and technical needs in order so your new website launches on time and actually brings in leads.",
  "count": 56
 },
 {
  "id": "ai",
  "sol": "ai-automation",
  "title": "AI Automation Readiness Checklist",
  "slug": "ai-automation-readiness-checklist",
  "pitch": "A readiness checklist that helps you pick the right process to automate with AI, check your data and tools, and set the guardrails before you spend money.",
  "count": 56
 },
 {
  "id": "erp",
  "sol": "erp-development",
  "title": "ERP Requirements Checklist",
  "slug": "erp-requirements-checklist",
  "pitch": "A detailed checklist that helps you map your departments, processes, data and reports so you can scope a custom ERP that fits how your business really works.",
  "count": 64
 }
];
export const listFor = (sol) => LIST_META.find((c) => c.sol === sol);
