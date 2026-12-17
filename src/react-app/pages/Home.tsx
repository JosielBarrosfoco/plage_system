import { Link } from 'react-router';
import { projects, services, steps, whatsappLink } from '@/react-app/data/site';
import ProjectRow from '@/react-app/components/ProjectRow';
import CtaBand from '@/react-app/components/CtaBand';

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Abertura: o que a empresa faz + os projetos que já estão no ar */}
      <section className="border-b border-line">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 lg:pr-6">
            <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-[-0.02em] text-petrol sm:text-6xl">
              Sistemas, sites e automações feitos para o jeito que a sua empresa trabalha.
            </h1>
            <p className="mt-7 max-w-prose text-lg leading-relaxed text-ink-muted sm:text-xl">
              A PLAGE System desenvolve sistemas de gestão, ferramentas para licitações, painéis em Power BI e
              automações que tiram da equipe o trabalho repetitivo. Você conversa direto com quem desenvolve.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Conversar sobre um projeto
              </a>
              <Link to="/projetos" className="btn-ghost">
                Ver projetos entregues
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5" aria-labelledby="no-ar">
            <div className="rounded-lg bg-petrol p-6 text-white sm:p-8">
              <h2 id="no-ar" className="text-lg font-semibold text-gold-light">
                Projetos desenvolvidos pela PLAGE
              </h2>
              <ol className="relative mt-6 space-y-5 border-l-2 border-teal/60 pb-5 pl-6">
                {projects.map((p) => (
                  <li key={p.slug} className="relative">
                    <span aria-hidden="true" className="absolute -left-[31px] top-1.5 h-3 w-3 bg-teal ring-4 ring-petrol" />
                    <Link to={`/projetos/${p.slug}`} className="group block">
                      <span className="block text-lg font-semibold leading-tight group-hover:text-gold-light">{p.name}</span>
                      <span className="block text-sm text-white/65">{p.kind}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <span aria-hidden="true" className="-ml-[5px] block h-3 w-3 bg-gold" />
            </div>
          </aside>
        </div>
      </section>

      {/* Projetos em destaque */}
      <section className="py-16 md:py-24" aria-labelledby="destaques">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="destaques" className="max-w-2xl text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
              O que já construímos e qual problema cada projeto resolve
            </h2>
            <Link to="/projetos" className="link shrink-0 font-semibold text-petrol">
              Ver os {projects.length} projetos
            </Link>
          </div>
          <div className="mt-10 border-t border-line">
            {featured.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="border-y border-line bg-white py-16 md:py-24" aria-labelledby="servicos">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="servicos" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
              Como podemos ajudar
            </h2>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Se você não sabe qual serviço precisa, tudo bem. Conte o problema e indicamos o caminho mais simples.
            </p>
            <Link to="/servicos" className="link mt-6 inline-block font-semibold text-petrol">
              Detalhes de cada serviço
            </Link>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {services.map((s) => (
              <div key={s.id} className="border-t-2 border-petrol pt-4">
                <dt className="text-lg font-semibold text-petrol">{s.name}</dt>
                <dd className="mt-2 leading-relaxed text-ink-muted">{s.short}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-16 md:py-24" aria-labelledby="como-funciona">
        <div className="wrap">
          <h2 id="como-funciona" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
            Como funciona um projeto
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-gold text-lg font-bold text-petrol-deep">
                  {i + 1}
                </span>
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
