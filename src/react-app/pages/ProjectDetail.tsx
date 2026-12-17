import { Link, useParams } from 'react-router';
import { projects, services, whatsappLink } from '@/react-app/data/site';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const related = services.filter((s) => p.services.includes(s.id));

  return (
    <article>
      <div className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <nav aria-label="Você está em" className="text-sm text-ink-muted">
            <Link to="/projetos" className="hover:text-ink">Projetos</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page">{p.name}</span>
          </nav>
          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-petrol sm:text-6xl">{p.name}</h1>
          <p className="mt-2 text-lg font-medium text-teal-ink">{p.kind}</p>
          <p className="mt-6 max-w-prose text-xl leading-relaxed text-ink">{p.summary}</p>
          {p.links.length > 0 && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {p.links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={i === 0 ? 'btn-primary' : 'btn-ghost'}
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section>
            <h2 className="text-2xl font-bold text-petrol">O problema</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.problem}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-petrol">O que o sistema faz</h2>
            <ul className="mt-4 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 bg-teal" />
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-petrol">Para quem é</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.audience}</p>
          </section>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="font-semibold text-petrol">Tecnologia</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded bg-teal-pale px-2.5 py-1 text-sm text-petrol">{s}</li>
              ))}
            </ul>
            {related.length > 0 && (
              <>
                <h2 className="mt-6 font-semibold text-petrol">Serviços envolvidos</h2>
                <ul className="mt-3 space-y-1">
                  {related.map((s) => (
                    <li key={s.id}>
                      <Link to={`/servicos#${s.id}`} className="link text-ink">{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <a
              href={whatsappLink(`Olá! Vi o projeto ${p.name} no site e quero algo parecido para a minha empresa.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-8 w-full"
            >
              Quero algo parecido
            </a>
          </div>
        </aside>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col justify-between gap-2 py-10 sm:flex-row sm:items-center">
          <Link to="/projetos" className="link font-semibold text-petrol">Todos os projetos</Link>
          <Link to={`/projetos/${next.slug}`} className="text-lg font-semibold text-petrol hover:underline hover:decoration-gold">
            Próximo: {next.name}
          </Link>
        </div>
      </div>
    </article>
  );
}
