import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';
import Icon from '@/react-app/components/Icon';
import { audiences, capabilities, solutions, whatsappLink } from '@/react-app/data/site';

const audienceSolutions: Record<string, string[]> = {
  'setor-publico': ['protocolo', 'indicadores', 'rotinas', 'estoque'],
  empresas: ['gestao', 'compras-publicas', 'viabilidade', 'estoque'],
};

export default function Solutions() {
  return (
    <>
      <PageHeader title="Soluções para o setor público e para empresas">
        Automação e sistemas sob medida para quem precisa de processos mais rápidos, dados confiáveis e menos
        trabalho manual.
      </PageHeader>

      <nav aria-label="Nesta página" className="border-b border-line bg-white">
        <ul className="wrap flex gap-6 overflow-x-auto py-4 text-[15px] font-medium text-ink-muted">
          {audiences.map((a) => (
            <li key={a.id} className="shrink-0"><a href={`#${a.id}`} className="hover:text-petrol">{a.title}</a></li>
          ))}
          <li className="shrink-0"><a href="#como-entregamos" className="hover:text-petrol">Como entregamos</a></li>
        </ul>
      </nav>

      {audiences.map((a, idx) => {
        const list = solutions.filter((s) => audienceSolutions[a.id]?.includes(s.id));
        return (
          <section key={a.id} id={a.id} className={`scroll-mt-24 py-16 md:py-20 ${idx % 2 ? 'bg-white' : ''}`}>
            <div className="wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-petrol px-3 py-1 text-sm font-semibold text-gold-light">
                  <Icon name={a.icon} size={16} /> {a.tag}
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-petrol sm:text-4xl">{a.title}</h2>
                <p className="mt-4 text-lg leading-relaxed">{a.lead}</p>
                <ul className="mt-6 space-y-3">
                  {a.items.map((item) => (
                    <li key={item} className="flex gap-3 leading-snug">
                      <span aria-hidden="true" className="mt-[0.4em] h-2.5 w-2.5 shrink-0 bg-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappLink(`Olá! Quero conversar sobre uma solução para ${a.title.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-8"
                >
                  Conversar sobre o meu caso
                </a>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {list.map((s) => (
                  <article key={s.id} className="rounded-xl border border-line bg-paper p-6">
                    <Icon name={s.icon} size={26} className="text-teal-ink" />
                    <h3 className="mt-4 text-lg font-semibold text-petrol">{s.name}</h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">{s.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section id="como-entregamos" className="relative scroll-mt-24 overflow-hidden bg-petrol-deep py-16 text-white md:py-24">
        <div aria-hidden="true" className="dot-grid absolute inset-0" />
        <div className="wrap relative">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Como entregamos</h2>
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

      <CtaBand />
    </>
  );
}
