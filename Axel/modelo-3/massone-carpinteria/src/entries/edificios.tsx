import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { EdificiosPage } from '../pages/EdificiosPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EdificiosPage />
  </StrictMode>
);
