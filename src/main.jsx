import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import './index.css';
import App, { preloadRoute } from './App';
import { initGa, watchContactClicks } from './lib/track';

initGa();
watchContactClicks();

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages are hydrated (no flash while lazy page code loads); dev server renders fresh.
// Load the current page's chunk first so hydration matches the prerendered HTML.
preloadRoute(location.pathname).finally(() => {
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
