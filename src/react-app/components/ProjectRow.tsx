import { Link } from 'react-router';
import type { Project } from '@/react-app/data/site';

export default function ProjectRow({ project: p }: { project: Project }) {
  return (
    <article className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-4">
        <h3 className="text-2xl font-bold tracking-tight text-petrol">
          <Link to={`/projetos/${p.slug}`} className="hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-4">
            {p.name}
          </Link>
        </h3>
        <p className="mt-1 font-medium text-teal-ink">{p.kind}</p>
      </div>
      <div className="md:col-span-6">
        <p className="leading-relaxed text-ink">{p.summary}</p>
        <p className="mt-3 text-sm text-ink-muted">Para: {p.audience}</p>
      </div>
      <div className="flex flex-col items-start gap-2 md:col-span-2 md:items-end">
        <Link to={`/projetos/${p.slug}`} className="link text-sm font-semibold text-petrol">
          Ver detalhes
        </Link>
        {p.links[0] && (
          <a href={p.links[0].href} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-muted hover:text-ink">
            {p.links[0].label.replace('Visitar ', '')}
          </a>
        )}
      </div>
    </article>
  );
}
