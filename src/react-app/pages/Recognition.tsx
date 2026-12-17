import { Award, ExternalLink, Newspaper } from 'lucide-react';
import PageHeader from '@/react-app/components/PageHeader';
import NoBreak from '@/react-app/components/NoBreak';
import CtaBand from '@/react-app/components/CtaBand';
import { mainAward, partners, press } from '@/react-app/data/recognition';

export default function Recognition() {
  return (
    <>
      <PageHeader title="Premiações, notícias e parceiros">
        Projetos que nasceram da PLAGE System e de quem trabalha com a gente já foram reconhecidos em nível nacional.
        Aqui reunimos as premiações, o que a imprensa publicou e as instituições que caminham ao nosso lado.
      </PageHeader>

      {/* Premiação */}
      <section className="py-14 md:py-20" aria-labelledby="premiacao">
        <div className="wrap grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-petrol px-3 py-1 text-sm font-semibold text-gold-light">
              <Award size={16} aria-hidden="true" /> Premiação nacional da {mainAward.promoter}
            </span>
            <h2 id="premiacao" className="mt-5 text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
              <NoBreak text={mainAward.title} />
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed">{mainAward.summary}</p>
            <ul className="mt-6 space-y-3">
              {mainAward.details.map((d) => (
                <li key={d} className="flex gap-3 leading-snug">
                  <span aria-hidden="true" className="mt-[0.4em] h-2.5 w-2.5 shrink-0 bg-teal" />
                  {d}
                </li>
              ))}
            </ul>
            <dl className="mt-8 grid max-w-lg gap-4 rounded-xl border border-line bg-white p-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-ink-muted">Anúncio</dt>
                <dd className="font-semibold text-petrol">{mainAward.date}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">Local</dt>
                <dd className="font-semibold text-petrol">{mainAward.place}</dd>
              </div>
            </dl>
          </div>
          <figure className="lg:col-span-5">
            <img
              src={mainAward.photo.src}
              width={mainAward.photo.width}
              height={mainAward.photo.height}
              alt={mainAward.photo.alt}
              decoding="async"
              className="w-full rounded-xl object-cover shadow-[12px_12px_0_0_#E5BA48]"
            />
            <figcaption className="mt-5 text-sm text-ink-muted">{mainAward.photo.credit}</figcaption>
          </figure>
        </div>
      </section>

      {/* Na imprensa */}
      <section className="border-t border-line bg-white py-14 md:py-20" aria-labelledby="imprensa">
        <div className="wrap">
          <h2 id="imprensa" className="flex items-center gap-3 text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
            <Newspaper size={30} className="text-teal-ink" aria-hidden="true" /> Na imprensa
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {press.map((n) => (
              <article key={n.id} className="flex flex-col overflow-hidden rounded-xl border border-line bg-paper">
                <div className="aspect-[4/3] overflow-hidden bg-petrol">
                  <img
                    src={n.image.src}
                    width={n.image.width}
                    height={n.image.height}
                    alt={n.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm font-semibold text-teal-ink">
                    {n.outlet}, {n.date}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug text-petrol">{n.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{n.excerpt}</p>
                  <p className="mt-2 text-xs text-ink-muted">{n.image.credit}</p>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-petrol underline decoration-teal decoration-2 underline-offset-4 hover:decoration-gold"
                  >
                    Ler a notícia completa <ExternalLink size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className="border-t border-line py-14 md:py-20" aria-labelledby="parceiros">
        <div className="wrap">
          <h2 id="parceiros" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
            Parceiros e instituições
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {partners.map((p) => (
              <li key={p.id} className="flex flex-col gap-5 rounded-xl border border-line bg-white p-6 sm:flex-row sm:items-center">
                <div className="flex h-24 shrink-0 items-center justify-center sm:w-44">
                  <img
                    src={p.logo}
                    width={p.logoWidth}
                    height={p.logoHeight}
                    alt={`${p.name}: ${p.fullName}`}
                    loading="lazy"
                    decoding="async"
                    className="max-h-20 w-auto max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-petrol">{p.name}</h3>
                  <p className="text-sm text-ink-muted">{p.fullName}</p>
                  <p className="mt-2 leading-relaxed">{p.role}</p>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol underline decoration-teal underline-offset-4"
                  >
                    Visitar site <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
