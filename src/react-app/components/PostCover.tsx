import type { Cover } from '@/react-app/data/blog';

/** Foto de capa do artigo. `priority` é para a foto do topo da página, que carrega primeiro. */
export default function PostCover({ cover, priority = false, className = '' }: { cover: Cover; priority?: boolean; className?: string }) {
  const src = `/img/blog/${cover.file}`;
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-640.webp 640w, ${src}.webp 1280w`}
      sizes="(min-width: 1024px) 480px, 100vw"
      alt={cover.alt}
      width={1280}
      height={720}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`aspect-video w-full bg-petrol object-cover ${className}`}
    />
  );
}
