import { Link } from 'react-router';
import { company, whatsappLink } from '@/react-app/data/site';

export default function Footer() {
  return (
    <footer className="bg-petrol-deep text-white/75">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/img/logo-claro.png" alt="PLAGE System" width={520} height={194} loading="lazy" className="h-12 w-auto" />
          <p className="mt-5 max-w-sm leading-relaxed">
            {company.positioning} para o {company.segments.toLowerCase()}. {company.promise}.
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-semibold text-white">Navegação</h2>
          <ul className="mt-4 space-y-2">
            <li><Link to="/solucoes" className="hover:text-gold-light">Soluções</Link></li>
            <li><Link to="/solucoes#setor-publico" className="hover:text-gold-light">Para o setor público</Link></li>
            <li><Link to="/solucoes#empresas" className="hover:text-gold-light">Para empresas</Link></li>
            <li><Link to="/projetos" className="hover:text-gold-light">Modelos de projetos</Link></li>
            <li><Link to="/reconhecimentos" className="hover:text-gold-light">Premiações e parceiros</Link></li>
            <li><Link to="/blog" className="hover:text-gold-light">Blog</Link></li>
            <li><Link to="/sobre" className="hover:text-gold-light">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-gold-light">Contato</Link></li>
          </ul>
        </div>

        <address className="not-italic md:col-span-4">
          <h2 className="font-semibold text-white">Contato</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">
                WhatsApp {company.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="break-all hover:text-gold-light">{company.email}</a>
            </li>
          </ul>
          <ul className="mt-5 flex gap-5 text-sm">
            <li><a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Instagram</a></li>
            <li><a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">LinkedIn</a></li>
            <li><a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Facebook</a></li>
          </ul>
        </address>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-sm text-white/50">
          © {new Date().getFullYear()} {company.legalName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
