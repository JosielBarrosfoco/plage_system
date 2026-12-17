import { Link } from 'react-router';
import { company, whatsappLink } from '@/react-app/data/site';

export default function CtaBand() {
  return (
    <section className="bg-petrol text-white" aria-labelledby="cta">
      <div className="wrap grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20">
        <div className="md:col-span-7">
          <h2 id="cta" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Tem um processo que dá trabalho demais? Conte para a gente.
          </h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-white/75">
            Respondemos pelo WhatsApp {company.phoneDisplay} ou pelo e-mail {company.email}. A primeira conversa não tem
            custo.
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
