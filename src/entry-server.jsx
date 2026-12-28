import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App, { preloadRoute } from './App';
import { ROUTES } from './routes-list';
import { POSTS } from './data/blog';

export const routes = [...ROUTES, ...POSTS.map((p) => `/insights/${p.slug}`)];
export { POSTS };
export { SOLUTIONS } from './data/solutions';
export { default as LOCATIONS } from './data/locations.json';
export { default as INDUSTRIES } from './data/industries.json';
export { SITE, WORK, PRODUCTS } from './data/site';

export async function render(url) {
  await preloadRoute(url); // page renders inline, no streaming Suspense markers
  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
