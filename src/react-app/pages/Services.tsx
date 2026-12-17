import { Link } from 'react-router';
import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';
import { projects, services, steps, whatsappLink } from '@/react-app/data/site';

export default function Services() {
  return (
    <>
      <PageHeader title="Serviços">
        Veja o que entregamos em cada tipo de projeto. Os valores dependem do tamanho de cada trabalho, por isso
        enviamos uma proposta por escrito depois da primeira conversa.
      </PageHeader>

      <nav aria-label="Serviços nesta página" className="border-b border-line bg-white">
        <ul className="wrap flex gap-6 overflow-x-auto py-4 text-[15px] font-medium text-ink-muted">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="hover:text-petrol">{s.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap">
        {services.map((s) => {
          const examples = projects.filter((p) => p.services.includes(s.id));
          return (
            <section key={s.id} id={s.id} className="grid scroll-mt-24 gap-8 border-b border-line py-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="text-3xl font-bold tracking-tight text-petrol">{s.name}</h2>
                <p className="mt-4 text-lg leading-relaxed">{s.description}</p>
                <p className="mt-4 text-ink-muted">Indicado para: {s.forWho}</p>
              </div>
              <div className="lg:col-span-7">
                <h3 className="font-semibold text-petrol">O que você recebe</h3>
                <ul className="mt-4 space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 bg-teal" />
                      {d}
                    </li>
                  ))}
                </ul>
                {examples.length > 0 && (
                  <p className="mt-6 text-ink-muted">
                    Exemplos:{' '}
                    {examples.map((p, i) => (
                      <span key={p.slug}>
                        {i > 0 && ', '}
                        <Link to={`/projetos/${p.slug}`} className="link text-petrol">{p.name}</Link>
                      </span>
                    ))}
                  </p>
                )}
                <a
                  href={whatsappLink(`Olá! Quero um orçamento de ${s.name.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-8"
                >
                  Pedir orçamento de {s.name.toLowerCase()}
                </a>
              </div>
            </section>
          );
        })}
      </div>

      <section className="py-16 md:py-24" aria-labelledby="etapas">
        <div className="wrap">
          <h2 id="etapas" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">Como funciona um projeto</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-gold text-lg font-bold text-petrol-deep">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-petrol">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
