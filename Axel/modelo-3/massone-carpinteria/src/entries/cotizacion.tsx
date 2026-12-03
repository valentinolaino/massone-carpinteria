import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { CotizacionPage } from '../pages/CotizacionPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CotizacionPage />
  </StrictMode>
);
