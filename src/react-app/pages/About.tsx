import { Link } from 'react-router';
import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';

const principles = [
  {
    title: 'Entender o processo antes de programar',
    text: 'Conversamos com quem usa o sistema no dia a dia. Muitas vezes a solução é mais simples do que parecia.',
  },
  {
    title: 'Entregar em partes',
    text: 'Você testa cada etapa antes da próxima. Assim o projeto não chega pronto e diferente do que você precisava.',
  },
  {
    title: 'Falar a sua língua',
    text: 'Explicamos as decisões técnicas em português claro, sem siglas desnecessárias.',
  },
  {
    title: 'Segurança desde o início',
    text: 'Senhas e chaves de acesso ficam no servidor, nunca no navegador. Dados de clientes são tratados com cuidado.',
  },
];

export default function About() {
  return (
    <>
      <PageHeader title="Tecnologia feita por quem já viveu a rotina de uma operação">
        A PLAGE System é uma empresa de desenvolvimento de software. Criamos sistemas, sites, automações e painéis
        para empresas que precisam organizar processos e decidir com números confiáveis.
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
              Dessa vivência veio a certeza de que um bom sistema começa pelo entendimento do problema. Hoje unimos essa
              visão de negócio com desenvolvimento em Python, SQL, React, APIs e Power BI.
            </p>
            <p>
              É daí que saíram projetos como o{' '}
              <Link to="/projetos/plage-erp" className="link text-petrol">PLAGE ERP</Link> e o{' '}
              <Link to="/projetos/plage-licita" className="link text-petrol">PLAGE Licita</Link>, usados por empresas para
              organizar a gestão e as vendas para o setor público.
            </p>
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-lg bg-petrol p-6 text-white sm:p-8">
            <h2 className="text-lg font-semibold text-gold-light">O que fazemos</h2>
            <ul className="mt-4 space-y-2 text-white/85">
              <li>Sistemas web sob medida</li>
              <li>Plataformas para licitações</li>
              <li>Sites institucionais e páginas de venda</li>
              <li>Automação de processos</li>
              <li>Painéis em Power BI</li>
              <li>Planilhas Excel avançadas</li>
            </ul>
            <Link to="/servicos" className="mt-6 inline-block font-semibold text-gold-light underline underline-offset-4">
              Ver detalhes dos serviços
            </Link>
          </div>
        </aside>
      </section>

      <section className="border-t border-line bg-white py-14 md:py-20" aria-labelledby="como-trabalhamos">
        <div className="wrap">
          <h2 id="como-trabalhamos" className="text-2xl font-bold text-petrol sm:text-3xl">Como trabalhamos</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t-2 border-petrol pt-4">
                <dt className="text-lg font-semibold text-petrol">{p.title}</dt>
                <dd className="mt-2 max-w-prose leading-relaxed text-ink-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
