import { Link } from 'react-router';
import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';
import PartnerLogos from '@/react-app/components/PartnerLogos';
import Icon from '@/react-app/components/Icon';
import { company, principles } from '@/react-app/data/site';

export default function About() {
  return (
    <>
      <PageHeader title="Inovação aplicada à gestão">
        A PLAGE System cria automações e sistemas sob medida para o setor público e para empresas. Nosso trabalho é
        transformar rotinas lentas e manuais em processos digitais, simples de usar e fáceis de acompanhar.
      </PageHeader>

      <section className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-bold text-petrol sm:text-3xl">De onde viemos</h2>
          <div className="mt-5 max-w-prose space-y-5 text-lg leading-relaxed">
            <p>
              A PLAGE nasceu da experiência de Josiel Barros, fundador, em supervisão de operações e gestão de processos,
              liderando equipes e trabalhando lado a lado com quem usa sistemas de gestão todos os dias.
            </p>
            <p>
              Dessa vivência veio a certeza de que tecnologia boa começa pelo entendimento do problema. Por isso cada
              projeto começa com um diagnóstico do processo, e não com uma lista de funcionalidades.
            </p>
            <p>
              Hoje atendemos órgãos públicos e empresas privadas com o mesmo foco: menos retrabalho, mais transparência
              e decisões tomadas com base em dados.
            </p>
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-xl bg-petrol p-7 text-white sm:p-8">
            <h2 className="text-lg font-semibold text-gold-light">Nosso posicionamento</h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-sm text-white/60">O que fazemos</dt>
                <dd className="text-xl font-semibold">{company.positioning}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">Para quem</dt>
                <dd className="text-xl font-semibold">{company.segments} (GovTech • B2B)</dd>
              </div>
              <div>
                <dt className="text-sm text-white/60">Como</dt>
                <dd className="text-xl font-semibold">{company.promise}</dd>
              </div>
            </dl>
            <Link to="/solucoes" className="mt-7 inline-block font-semibold text-gold-light underline underline-offset-4">
              Ver as soluções
            </Link>
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-20" aria-labelledby="parceiros">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="parceiros" className="text-2xl font-bold text-petrol sm:text-3xl">Parceiros e reconhecimento</h2>
            <Link to="/reconhecimentos" className="link shrink-0 font-semibold text-petrol">
              Ver premiações e notícias
            </Link>
          </div>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-muted">
            O Comercial 360, liderado pelo nosso fundador com o CIENTEC RR, está entre as oito soluções premiadas pela
            ABDI e pelo MDIC no concurso nacional E-commerce.BR.
          </p>
          <div className="mt-10">
            <PartnerLogos />
          </div>
        </div>
      </section>

      <section className="border-t border-line py-14 md:py-20" aria-labelledby="compromissos">
        <div className="wrap">
          <h2 id="compromissos" className="text-2xl font-bold text-petrol sm:text-3xl">Compromissos em todo projeto</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="flex gap-4">
                <Icon name={p.icon} size={26} className="mt-0.5 shrink-0 text-teal-ink" />
                <div>
                  <dt className="text-lg font-semibold text-petrol">{p.title}</dt>
                  <dd className="mt-1.5 max-w-prose leading-relaxed text-ink-muted">{p.text}</dd>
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
