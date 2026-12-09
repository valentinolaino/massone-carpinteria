import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { ModularesPage } from '../pages/ModularesPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ModularesPage />
  </StrictMode>
);
