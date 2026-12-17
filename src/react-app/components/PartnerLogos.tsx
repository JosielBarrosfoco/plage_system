import { partners } from '@/react-app/data/recognition';

/** Faixa de logos dos parceiros. `compact` reduz a altura para uso em rodapés de seção. */
export default function PartnerLogos({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 items-center gap-x-8 gap-y-8 sm:gap-x-12 lg:grid-cols-4 ${compact ? 'lg:gap-x-10' : ''}`}>
      {partners.map((p) => (
        <li key={p.id} className="flex justify-center">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            title={p.fullName}
            className="flex items-center justify-center rounded-md p-2 transition-opacity hover:opacity-80"
          >
            <img
              src={p.logo}
              alt={`${p.name}: ${p.fullName}`}
              width={p.logoWidth}
              height={p.logoHeight}
              loading="lazy"
              decoding="async"
              className={`w-auto object-contain ${p.id === 'mdic' ? (compact ? 'h-10' : 'h-12 sm:h-14') : compact ? 'h-12' : 'h-14 sm:h-16'}`}
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
