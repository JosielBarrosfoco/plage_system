import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { whatsappLink } from '@/react-app/data/site';

const nav = [
  { name: 'Soluções', to: '/solucoes' },
  { name: 'Projetos', to: '/projetos' },
  { name: 'Premiações', to: '/reconhecimentos' },
  { name: 'Blog', to: '/blog' },
  { name: 'Sobre', to: '/sobre' },
  { name: 'Contato', to: '/contato' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-petrol-deep/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between sm:h-20">
        <Link to="/" className="shrink-0" aria-label="PLAGE System, página inicial">
          <img src="/img/logo-claro.png" alt="PLAGE System" width={520} height={194} className="h-9 w-auto sm:h-11" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[15px] font-medium transition-colors ${isActive ? 'text-white underline decoration-gold decoration-2 underline-offset-8' : 'text-white/70 hover:text-white'}`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold py-2.5">
            Falar no WhatsApp
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="-mr-2 rounded-md p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" className="border-t border-white/10 bg-petrol-deep lg:hidden" aria-label="Principal">
          <div className="wrap flex flex-col py-3">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `py-3 text-lg font-medium ${isActive ? 'text-gold-light' : 'text-white/75'}`}
              >
                {item.name}
              </NavLink>
            ))}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold mt-3 mb-2">
              Falar no WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
