import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloatButton from './WhatsAppFloatButton';
import { metaFor } from '@/react-app/data/seo';
import { SITE_URL } from '@/react-app/data/site';

// Atualiza título, descrição e canonical quando o visitante navega entre páginas.
// Na primeira carga essas tags já vêm prontas no HTML gerado no build (scripts/prerender.mjs).
function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    const canonical = SITE_URL + (meta.path === '/' ? '/' : meta.path);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    window.scrollTo(0, 0);
  }, [pathname]);
}

export default function Layout() {
  usePageMeta();
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-petrol-deep">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  );
}
