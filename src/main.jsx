import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import '@fontsource/barlow/400.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import './styles.css';

const root = document.getElementById('root');
const app = <BrowserRouter><App /></BrowserRouter>;
// "npm run build:static" saves HTML in each page and notes its address in data-path.
// Reuse that HTML only if it belongs to this address. Some hosts send the home page for every address.
const here = location.pathname.replace(/\/+$/, '') || '/';
if (root.dataset.path === here) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  document.head.querySelectorAll('title, meta[name="description"]').forEach((el) => el.remove());
  createRoot(root).render(app);
}
