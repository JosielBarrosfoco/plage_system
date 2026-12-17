import { Link } from 'react-router';
import { company, whatsappLink } from '@/react-app/data/site';

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-petrol text-white" aria-labelledby="cta">
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <div className="wrap relative grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20">
        <div className="md:col-span-7">
          <h2 id="cta" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Qual rotina do seu órgão ou da sua empresa ainda depende de trabalho manual?
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-white/75">
            Conte para a gente pelo WhatsApp {company.phoneDisplay} ou pelo e-mail {company.email}. O diagnóstico
            inicial não tem custo.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Falar no WhatsApp
          </a>
          <Link to="/contato" className="btn-ghost-dark">
            Outras formas de contato
          </Link>
        </div>
      </div>
    </section>
  );
}
