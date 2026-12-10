import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/gloock/latin-400.css';
import '@fontsource/gloock/latin-ext-400.css';
import '@fontsource-variable/urbanist/index.css';
import '@fontsource/allura/latin-400.css';
import 'remixicon/fonts/remixicon.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
