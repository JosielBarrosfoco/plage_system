import PageHeader from '@/react-app/components/PageHeader';
import CtaBand from '@/react-app/components/CtaBand';
import ProjectModelCard from '@/react-app/components/ProjectModelCard';
import SiteModelCard from '@/react-app/components/SiteModelCard';
import { projectModels, siteModels } from '@/react-app/data/projects';

export default function Projects() {
  return (
    <>
      <PageHeader title="Modelos de projetos para empresas">
        Sistemas e sites que a PLAGE já desenvolveu para diferentes segmentos. Cada modelo é adaptado à realidade da
        sua empresa.
      </PageHeader>

      <section className="py-16 md:py-20" aria-labelledby="sistemas">
        <div className="wrap">
          <h2 id="sistemas" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">Sistemas de gestão</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projectModels.map((p) => (
              <ProjectModelCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 md:py-20" aria-labelledby="sites">
        <div className="wrap">
          <h2 id="sites" className="text-3xl font-bold tracking-tight text-petrol sm:text-4xl">Modelos de sites</h2>
          <p className="mt-4 max-w-prose text-lg text-ink-muted">
            Sites prontos para adaptar à identidade da sua empresa. Clique para ver cada modelo funcionando.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteModels.map((s) => (
              <SiteModelCard key={s.url} site={s} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
