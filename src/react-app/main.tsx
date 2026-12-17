import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource-variable/schibsted-grotesk';
import '@/react-app/index.css';
import AppRoutes from '@/react-app/routes';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

// Páginas geradas no build já trazem o HTML pronto (bom para o Google); só "hidratamos".
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
