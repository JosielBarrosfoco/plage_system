import { Link } from 'react-router';
import { Building2, Landmark, Rocket } from 'lucide-react';
import { audiences, capabilities, company, institutionalVideo, principles, solutions, steps, whatsappLink } from '@/react-app/data/site';
import VideoShort from '@/react-app/components/VideoShort';
import ProjectModelCard from '@/react-app/components/ProjectModelCard';
import { projectModels } from '@/react-app/data/projects';
import FlowDiagram from '@/react-app/components/FlowDiagram';
import Icon from '@/react-app/components/Icon';
import CtaBand from '@/react-app/components/CtaBand';
import PartnerLogos from '@/react-app/components/PartnerLogos';
import AwardHighlight from '@/react-app/components/AwardHighlight';

export default function Home() {
  return (
    <>
      {/* Abertura */}
      <section className="relative overflow-hidden bg-petrol-deep text-white">
        <div aria-hidden="true" className="dot-grid absolute inset-0" />
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-teal/10 blur-3xl" />
        <div className="wrap relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ul className="flex flex-wrap gap-2 text-sm font-medium">
              <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                <Landmark size={16} className="text-gold-light" aria-hidden="true" /> {company.segments}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5">
                <Building2 size={16} className="text-teal" aria-hidden="true" /> GovTech • B2B
              </li>
            </ul>
            <h1 className="mt-7 text-[2.6rem] font-bold leading-[1.03] tracking-[-0.025em] sm:text-6xl lg:text-[4.1rem]">
              Automação e sistemas sob medida
            </h1>
            <p className="mt-6 flex items-center gap-3 text-xl font-semibold text-gold-light sm:text-2xl">
              <Rocket size={24} aria-hidden="true" /> {company.promise}
            </p>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/75">
              Tiramos o retrabalho das rotinas de órgãos públicos e empresas: processos digitais, sistemas que se
              conversam e indicadores na tela de quem decide.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Agendar um diagnóstico
              </a>
              <Link to="/solucoes" className="btn-ghost-dark">
                Conhecer as soluções
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <FlowDiagram />
          </div>
        </div>
      </section>

      {/* Parceiros */}
      <section className="border-b border-line bg-white py-10 md:py-12" aria-labelledby="parceiros">
        <div className="wrap">
          <h2 id="parceiros" className="text-center text-base font-semibold text-ink-muted">
            Parceiros e instituições que reconhecem o nosso trabalho
          </h2>
          <div className="mt-8">
            <PartnerLogos />
          </div>
        </div>
      </section>

      {/* Para quem */}
      <section className="py-16 md:py-24" aria-labelledby="para-quem">
        <div className="wrap">
          <h2 id="para-quem" className="max-w-3xl text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
            Dois públicos, o mesmo objetivo: gestão mais simples e transparente
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {audiences.map((a) => {
              const dark = a.id === 'setor-publico';
              return (
                <article key={a.id} className={`rounded-xl p-7 sm:p-9 ${dark ? 'bg-petrol text-white' : 'border border-line bg-white'}`}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-lg ${dark ? 'bg-gold text-petrol-deep' : 'bg-teal text-white'}`}>
                      <Icon name={a.icon} size={24} />
                    </span>
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${dark ? 'bg-white/10 text-gold-light' : 'bg-teal-pale text-petrol'}`}>
                      {a.tag}
                    </span>
                  </div>
                  <h3 className={`mt-6 text-2xl font-bold ${dark ? '' : 'text-petrol'}`}>{a.title}</h3>
                  <p className={`mt-3 leading-relaxed ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{a.lead}</p>
                  <ul className="mt-6 space-y-3">
                    {a.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug">
                        <span aria-hidden="true" className={`mt-[0.4em] h-2.5 w-2.5 shrink-0 ${dark ? 'bg-gold' : 'bg-teal'}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/solucoes#${a.id}`}
                    className={`mt-8 inline-block font-semibold underline decoration-2 underline-offset-4 ${dark ? 'decoration-gold' : 'text-petrol decoration-teal'}`}
                  >
                    Ver soluções para {a.title.toLowerCase()}
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vídeo institucional */}
      <section className="relative overflow-hidden bg-petrol py-16 text-white md:py-24" aria-labelledby="video">
        <div aria-hidden="true" className="dot-grid absolute inset-0" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-gold-light">
              <Building2 size={16} aria-hidden="true" /> Para empresas
            </span>
            <h2 id="video" className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Conheça a PLAGE System em um vídeo rápido
            </h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/75">
              Veja como ajudamos empresas a organizar processos, automatizar tarefas e acompanhar resultados com
              sistemas feitos sob medida para a realidade de cada negócio.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink('Olá! Assisti ao vídeo da PLAGE System e quero conversar sobre a minha empresa.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Quero uma solução para minha empresa
              </a>
              <Link to="/solucoes#empresas" className="btn-ghost-dark">
                Soluções para empresas
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <VideoShort id={institutionalVideo.id} title={institutionalVideo.title} />
          </div>
        </div>
      </section>

      {/* O que fazemos */}
      <section className="relative overflow-hidden bg-petrol-deep py-16 text-white md:py-24" aria-labelledby="o-que-fazemos">
        <div aria-hidden="true" className="dot-grid absolute inset-0" />
        <div className="wrap relative">
          <h2 id="o-que-fazemos" className="text-3xl font-bold tracking-tight sm:text-4xl">O que fazemos</h2>
          <p className="mt-4 max-w-prose text-lg text-white/70">Quatro frentes que se combinam conforme o tamanho do desafio.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <div key={c.id} className="bg-petrol-deep p-7">
                <Icon name={c.icon} size={32} className="text-teal" />
                <h3 className="mt-5 text-xl font-semibold">{c.name}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soluções */}
      <section className="py-16 md:py-24" aria-labelledby="solucoes">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="solucoes" className="max-w-2xl text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
              Soluções que já desenvolvemos
            </h2>
            <Link to="/solucoes" className="link shrink-0 font-semibold text-petrol">
              Ver todas as soluções
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.slice(0, 6).map((s) => (
              <article key={s.id} className="rounded-xl border border-line bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-pale text-petrol">
                  <Icon name={s.icon} size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-petrol">{s.name}</h3>
                <p className="mt-1 text-sm font-medium text-teal-ink">{s.audience}</p>
                <p className="mt-3 leading-relaxed text-ink-muted">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AwardHighlight />

      {/* Modelos de projetos B2B */}
      <section className="border-t border-line bg-white py-16 md:py-24" aria-labelledby="modelos">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-petrol px-3 py-1 text-sm font-semibold text-gold-light">
                <Building2 size={16} aria-hidden="true" /> B2B
              </span>
              <h2 id="modelos" className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-petrol sm:text-4xl">
                Modelos de projetos para empresas
              </h2>
            </div>
            <Link to="/projetos" className="link shrink-0 font-semibold text-petrol">
              Ver todos os modelos e sites
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectModels.slice(0, 3).map((p) => (
              <ProjectModelCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="border-t border-line bg-white py-16 md:py-24" aria-labelledby="como-funciona">
        <div className="wrap">
          <h2 id="como-funciona" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">Como funciona um projeto</h2>
          <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute left-5 right-5 top-5 hidden h-0.5 bg-line lg:block" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-md bg-gold text-lg font-bold text-petrol-deep ring-8 ring-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-petrol">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compromissos */}
      <section className="border-t border-line py-16 md:py-24" aria-labelledby="principios">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="principios" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl lg:col-span-4">
            Compromissos em todo projeto
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {principles.map((p) => (
              <div key={p.title} className="flex gap-4">
                <Icon name={p.icon} size={26} className="mt-0.5 shrink-0 text-teal-ink" />
                <div>
                  <dt className="text-lg font-semibold text-petrol">{p.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink-muted">{p.text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
