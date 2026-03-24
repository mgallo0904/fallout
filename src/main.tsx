import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/App';
import { loadSavedBuilds } from '@/utils/storage';
import '@/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialSavedBuilds={loadSavedBuilds()} />
  </StrictMode>,
);
