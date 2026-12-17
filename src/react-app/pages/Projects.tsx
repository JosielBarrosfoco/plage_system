import PageHeader from '@/react-app/components/PageHeader';
import ProjectRow from '@/react-app/components/ProjectRow';
import CtaBand from '@/react-app/components/CtaBand';
import { company, projects } from '@/react-app/data/site';

export default function Projects() {
  return (
    <>
      <PageHeader title="Projetos desenvolvidos pela PLAGE System">
        Sistemas de gestão, ferramentas para licitações, análise financeira e controle de estoque. Cada projeto
        começou com um problema real de uma empresa.
      </PageHeader>
      <section className="wrap py-6 md:py-10" aria-label="Lista de projetos">
        {projects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
        <p className="mt-10 max-w-prose leading-relaxed text-ink-muted">
          Procura um sistema ou planilha pronta para usar hoje? Veja a{' '}
          <a href={company.store} target="_blank" rel="noopener noreferrer" className="link font-semibold text-petrol">
            loja PLAGE Store
          </a>
          .
        </p>
      </section>
      <CtaBand />
    </>
  );
}
