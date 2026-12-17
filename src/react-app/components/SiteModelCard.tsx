import { useState } from 'react';
import { Globe } from 'lucide-react';
import type { SiteModel } from '@/react-app/data/projects';

export default function SiteModelCard({ site }: { site: SiteModel }) {
  const [loaded, setLoaded] = useState(false);
  const shot = `https://s0.wp.com/mshots/v1/${encodeURIComponent(site.url)}?w=640&h=400`;

  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-paper transition-colors hover:border-petrol"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-petrol">
        <div aria-hidden="true" className="dot-grid absolute inset-0 flex items-center justify-center">
          <Globe size={36} className="text-teal" />
        </div>
        <img
          src={shot}
          alt={`Prévia do modelo ${site.name}`}
          loading="lazy"
          width={640}
          height={400}
          onLoad={() => setLoaded(true)}
          className={`relative h-full w-full object-cover object-top transition-opacity ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-sm font-medium text-teal-ink">{site.segment}</span>
        <h3 className="mt-1 text-lg font-semibold text-petrol">{site.name}</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{site.description}</p>
        <span className="mt-auto pt-4 text-sm font-semibold text-petrol underline decoration-teal decoration-2 underline-offset-4 group-hover:decoration-gold">
          Ver modelo
        </span>
      </div>
    </a>
  );
}
