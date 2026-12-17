import { Link } from 'react-router';
import { Award, CalendarDays, MapPin } from 'lucide-react';
import { mainAward } from '@/react-app/data/recognition';
import NoBreak from '@/react-app/components/NoBreak';

/** Destaque da premiação na página inicial. */
export default function AwardHighlight() {
  return (
    <section className="relative overflow-hidden bg-petrol-deep py-16 text-white md:py-24" aria-labelledby="premiacao">
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
        <figure className="lg:col-span-5">
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-3 -rotate-2 rounded-2xl border-2 border-gold/60" />
            <img
              src={mainAward.photo.src}
              width={mainAward.photo.width}
              height={mainAward.photo.height}
              alt={mainAward.photo.alt}
              loading="lazy"
              decoding="async"
              className="relative w-full rounded-xl object-cover"
            />
          </div>
          <figcaption className="mt-5 text-sm text-white/55">{mainAward.photo.credit}</figcaption>
        </figure>
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-petrol-deep">
            <Award size={16} aria-hidden="true" /> Premiação nacional da {mainAward.promoter}
          </span>
          <h2 id="premiacao" className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            <NoBreak text={mainAward.title} />
          </h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/75">{mainAward.summary}</p>
          <ul className="mt-6 space-y-3">
            {mainAward.details.map((d) => (
              <li key={d} className="flex gap-3 leading-snug">
                <span aria-hidden="true" className="mt-[0.4em] h-2.5 w-2.5 shrink-0 bg-gold" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
            <span className="inline-flex items-center gap-2"><CalendarDays size={16} aria-hidden="true" /> {mainAward.date}</span>
            <span className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden="true" /> {mainAward.place}</span>
          </p>
          <Link to="/reconhecimentos" className="btn-gold mt-8">
            Ver premiações e notícias
          </Link>
        </div>
      </div>
    </section>
  );
}
