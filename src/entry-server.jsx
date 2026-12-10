import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App, { ROUTES, preloadRoute } from './App';
import { POSTS } from './data/blog';

export const routes = [...ROUTES, ...POSTS.map((p) => `/insights/${p.slug}`)];
export { POSTS };
export { SOLUTIONS, LOCATIONS } from './data/solutions';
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
