import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { EmpresarialPage } from '../pages/EmpresarialPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EmpresarialPage />
  </StrictMode>
);
