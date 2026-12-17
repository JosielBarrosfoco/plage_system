import Icon from '@/react-app/components/Icon';
import type { ProjectModel } from '@/react-app/data/projects';

export default function ProjectModelCard({ project: p }: { project: ProjectModel }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex items-start justify-between gap-4 p-7 pb-0">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-petrol text-gold-light">
          <Icon name={p.icon} size={22} />
        </span>
        <span className="rounded-full bg-teal-pale px-3 py-1 text-sm font-medium text-petrol">{p.segment}</span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-xl font-semibold text-petrol">{p.name}</h3>
        <p className="mt-2 leading-relaxed text-ink-muted">{p.summary}</p>
        <details className="group mt-5 border-t border-line pt-4">
          <summary className="cursor-pointer list-none font-semibold text-petrol marker:hidden">
            <span className="underline decoration-teal decoration-2 underline-offset-4 group-open:decoration-gold">
              Ver o desafio e a solução
            </span>
          </summary>
          <dl className="mt-4 space-y-4 text-[15px] leading-relaxed">
            <div>
              <dt className="font-semibold text-petrol">Desafio</dt>
              <dd className="mt-1 text-ink-muted">{p.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold text-petrol">Solução</dt>
              <dd className="mt-1 text-ink-muted">{p.solution}</dd>
            </div>
            <div>
              <dt className="font-semibold text-petrol">Resultados</dt>
              <dd>
                <ul className="mt-1 space-y-1.5">
                  {p.results.map((r) => (
                    <li key={r} className="flex gap-2.5 text-ink-muted">
                      <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 bg-teal" />
                      {r}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {p.image && (
              <img src={p.image} alt={`Tela do ${p.name}`} loading="lazy" width={559} height={965} className="mx-auto mt-2 h-72 w-auto" />
            )}
          </dl>
        </details>
        <p className="mt-auto pt-5 text-sm text-ink-muted">Para: {p.audience}</p>
      </div>
    </article>
  );
}
