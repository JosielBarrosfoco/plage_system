import { Link } from 'react-router';
import { company, projects, whatsappLink } from '@/react-app/data/site';

export default function Footer() {
  return (
    <footer className="bg-petrol-deep text-white/75">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <img src="/img/logo-claro.png" alt="PLAGE System" width={520} height={194} loading="lazy" className="h-12 w-auto" />
          <p className="mt-5 max-w-xs leading-relaxed">
            Sistemas, sites e automações para empresas que querem organizar a operação e decidir com números.
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-semibold text-white">Projetos</h2>
          <ul className="mt-4 space-y-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link to={`/projetos/${p.slug}`} className="hover:text-gold-light">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-semibold text-white">Empresa</h2>
          <ul className="mt-4 space-y-2">
            <li><Link to="/servicos" className="hover:text-gold-light">Serviços</Link></li>
            <li><Link to="/sobre" className="hover:text-gold-light">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-gold-light">Contato</Link></li>
            <li>
              <a href={company.store} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">
                Loja PLAGE Store
              </a>
            </li>
          </ul>
        </div>

        <address className="not-italic md:col-span-3">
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
            <li>
              {company.address.street}
              <br />
              {company.address.city}, {company.address.state}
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
