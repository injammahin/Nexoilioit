import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy page that can be preloaded: once loaded it renders with no Suspense boundary, so prerender inlines it
// (React outlines big boundaries) and hydration matches.
function page(load, pick = (m) => m.default) {
  let Comp = null;
  const L = lazy(() => load().then((m) => ({ default: (Comp = pick(m)) })));
  const P = (props) => (Comp ? <Comp {...props} /> : <Suspense fallback={<div className="min-h-screen" />}><L {...props} /></Suspense>);
  P.preload = () => load().then((m) => (Comp = pick(m)));
  return P;
}
const Home = page(() => import('@/pages/Home'));
const Insights = page(() => import('@/pages/Insights'));
const Post = page(() => import('@/pages/Post'));
const Services = page(() => import('@/pages/Services'));
const Work = page(() => import('@/pages/Work'));
const CaseStudyPage = page(() => import('@/pages/CaseStudyPage'));
const Products = page(() => import('@/pages/Products'));
const Industries = page(() => import('@/pages/Industries'));
const Company = page(() => import('@/pages/Company'));
const Contact = page(() => import('@/pages/Contact'));
const Legal = page(() => import('@/pages/Legal'));
const SolutionPage = page(() => import('@/pages/Solution'), (m) => m.SolutionPage);
const LocationPage = page(() => import('@/pages/Landing'), (m) => m.LocationPage);
const GiftsPage = page(() => import('@/pages/Gifts'), (m) => m.GiftsPage);
const GiftDemoPage = page(() => import('@/pages/Gifts'), (m) => m.GiftDemoPage);
const LocationsIndex = page(() => import('@/pages/Landing'), (m) => m.LocationsIndex);
const IndustryPage = page(() => import('@/pages/Landing'), (m) => m.IndustryPage);
const SolutionsIndex = page(() => import('@/pages/Solution'), (m) => m.SolutionsIndex);
const Pricing = page(() => import('@/pages/Pricing'));
const Package = page(() => import('@/pages/Package'));
const Admin = page(() => import('@/pages/Admin'));
const ToolsIndex = page(() => import('@/pages/Tools'), (m) => m.ToolsIndex);
const ToolPage = page(() => import('@/pages/Tools'), (m) => m.ToolPage);
const BuyersIndex = page(() => import('@/pages/Buyers'), (m) => m.BuyersIndex);
const BuyerPage = page(() => import('@/pages/Buyers'), (m) => m.BuyerPage);
const CompareIndex = page(() => import('@/pages/Compare'), (m) => m.CompareIndex);
const ComparePage = page(() => import('@/pages/Compare'), (m) => m.ComparePage);
const FreeIndex = page(() => import('@/pages/Free'), (m) => m.FreeIndex);
const ChecklistPage = page(() => import('@/pages/Free'), (m) => m.ChecklistPage);
const HubsIndex = page(() => import('@/pages/Extra'), (m) => m.HubsIndex);
const HubPage = page(() => import('@/pages/Extra'), (m) => m.HubPage);
const ThankYou = page(() => import('@/pages/Extra'), (m) => m.ThankYou);
const SampleProposal = page(() => import('@/pages/Extra'), (m) => m.SampleProposal);
const OfferPage = page(() => import('@/pages/Offers'), (m) => m.OfferPage);
const BudgetPage = page(() => import('@/pages/Offers'), (m) => m.BudgetPage);
const A11yPage = page(() => import('@/pages/Offers'), (m) => m.A11yPage);
const IntegrationPage = page(() => import('@/pages/Offers'), (m) => m.IntegrationPage);
const IntegrationsIndex = page(() => import('@/pages/Offers'), (m) => m.IntegrationsIndex);
const SearchPage = page(() => import('@/pages/Grow'), (m) => m.SearchPage);
const QuizPage = page(() => import('@/pages/Grow'), (m) => m.QuizPage);
const BriefPage = page(() => import('@/pages/Grow'), (m) => m.BriefPage);
const WebsiteChecker = page(() => import('@/pages/Grow'), (m) => m.WebsiteChecker);
const FreeShopPage = page(() => import('@/pages/Grow'), (m) => m.FreeShopPage);
const PortalDemo = page(() => import('@/pages/Grow'), (m) => m.PortalDemo);
const BuildingLog = page(() => import('@/pages/Grow'), (m) => m.BuildingLog);
const QuestionsPage = page(() => import('@/pages/Grow'), (m) => m.QuestionsPage);
const BanglaPage = page(() => import('@/pages/Grow'), (m) => m.BanglaPage);
const OnePager = page(() => import('@/pages/Grow'), (m) => m.OnePager);
const AuthorPage = page(() => import('@/pages/Extra'), (m) => m.AuthorPage);

const slugRe = (list) => new RegExp('^/(' + list.map((x) => x.slug).join('|') + ')/?$');
const LAZY = [
  [/^\/tools\/?$/, ToolsIndex], [/^\/tools\/.+/, ToolPage], [/^\/for\/?$/, BuyersIndex], [/^\/for\/.+/, BuyerPage], [/^\/compare\/?$/, CompareIndex], [/^\/compare\/.+/, ComparePage],
  [/^\/free\/?$/, FreeIndex], [/^\/free\/.+/, ChecklistPage], [/^\/guides\/?$/, HubsIndex], [/^\/guides\/.+/, HubPage], [/^\/thank-you/, ThankYou],
  [/^\/sample-proposal/, SampleProposal], [/^\/authors\//, AuthorPage],
  [/^\/integrations\/?$/, IntegrationsIndex], [/^\/integrations\/.+/, IntegrationPage], [/^\/search/, SearchPage], [/^\/find-my-solution/, QuizPage], [/^\/project-brief/, BriefPage],
  [/^\/website-checker/, WebsiteChecker], [/^\/free-online-shop-builder/, FreeShopPage], [/^\/client-portal-demo/, PortalDemo], [/^\/building/, BuildingLog], [/^\/questions/, QuestionsPage], [/^\/bn\/?$/, BanglaPage], [/^\/one-pager/, OnePager],
  [slugRe(SLUGS.offers), OfferPage], [slugRe(SLUGS.budgets), BudgetPage], [slugRe(SLUGS.a11y), A11yPage],
  [/^\/?$/, Home],
  [/^\/insights\/?$/, Insights], [/^\/insights\/.+/, Post], [/^\/services/, Services], [/^\/work\/?$/, Work], [/^\/work\/.+/, CaseStudyPage],
  [/^\/products/, Products], [/^\/industries\/?$/, Industries], [/^\/industries\/.+/, IndustryPage], [/^\/company/, Company], [/^\/contact/, Contact],
  [/^\/(privacy|terms)/, Legal], [/^\/pricing/, Pricing], [/^\/packages\//, Package], [/^\/admin/, Admin], [/^\/solutions\/?$/, SolutionsIndex], [/^\/solutions\/.+/, SolutionPage], [/^\/locations\/?$/, LocationsIndex], [/^\/locations\/.+/, LocationPage], [/^\/virtual-gifts\/?$/, GiftsPage], [/^\/virtual-gifts\/.+/, GiftDemoPage],
];
/** Load the page chunk for a path before render/hydrate. */
export const preloadRoute = (path) => {
  const page = LAZY.find(([re]) => re.test(path))?.[1].preload() ?? Promise.resolve();
  const post = path.match(/^\/insights\/([^/]+)/);
  const data = dataFor(path);
  if (data) return Promise.all([page, loadPage(...data)]);
  // long articles: load the text too, so prerender and hydration render it immediately
  return post ? Promise.all([page, import('@/data/blog').then((m) => m.loadBody(post[1]))]) : page;
};
import Layout from '@/components/Layout';
import NotFound from '@/pages/NotFound';
import SLUGS from '@/data/route-slugs.json';
import { dataFor, loadPage } from '@/data/pageData';
export const GROW = ['/search', '/find-my-solution', '/project-brief', '/website-checker', '/free-online-shop-builder', '/client-portal-demo', '/building', '/questions', '/bn', '/one-pager'];

const GROW_PAGES = [SearchPage, QuizPage, BriefPage, WebsiteChecker, FreeShopPage, PortalDemo, BuildingLog, QuestionsPage, BanglaPage, OnePager];
const ROOT = [...SLUGS.offers.map((x) => [x.slug, OfferPage]), ...SLUGS.budgets.map((x) => [x.slug, BudgetPage]), ...SLUGS.a11y.map((x) => [x.slug, A11yPage])];

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/company" element={<Company />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/insights/:slug" element={<Post />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/solutions" element={<SolutionsIndex />} />
        <Route path="/solutions/:slug" element={<SolutionPage />} />
        <Route path="/locations" element={<LocationsIndex />} />
        <Route path="/locations/:slug" element={<LocationPage />} />
        <Route path="/virtual-gifts" element={<GiftsPage />} />
        <Route path="/virtual-gifts/:slug" element={<GiftDemoPage />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/packages/:slug" element={<Package />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy" element={<Legal kind="privacy" />} />
        <Route path="/terms" element={<Legal kind="terms" />} />
        <Route path="/tools" element={<ToolsIndex />} />
        <Route path="/tools/:slug" element={<ToolPage />} />
        <Route path="/for" element={<BuyersIndex />} />
        <Route path="/for/:slug" element={<BuyerPage />} />
        <Route path="/compare" element={<CompareIndex />} />
        <Route path="/compare/:slug" element={<ComparePage />} />
        <Route path="/free" element={<FreeIndex />} />
        <Route path="/free/:slug" element={<ChecklistPage />} />
        <Route path="/guides" element={<HubsIndex />} />
        <Route path="/guides/:slug" element={<HubPage />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/sample-proposal" element={<SampleProposal />} />
        <Route path="/authors/:slug" element={<AuthorPage />} />
        <Route path="/integrations" element={<IntegrationsIndex />} />
        <Route path="/integrations/:slug" element={<IntegrationPage />} />
        {GROW.map((p, i) => { const C = GROW_PAGES[i]; return <Route key={p} path={p} element={<C />} />; })}
        {ROOT.map(([s, C]) => <Route key={s} path={'/' + s} element={<C />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
