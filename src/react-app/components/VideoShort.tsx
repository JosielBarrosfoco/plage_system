import { useState } from 'react';
import { Play } from 'lucide-react';

// O vídeo só é carregado quando o visitante clica: a página abre rápido
// e o YouTube não grava cookies antes disso (youtube-nocookie.com).
export default function VideoShort({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-2xl bg-petrol shadow-2xl ring-1 ring-white/10">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-6 text-white"
          aria-label={`Assistir: ${title}`}
        >
          <span aria-hidden="true" className="dot-grid absolute inset-0" />
          <img src="/img/marca-p.png" alt="" width={177} height={220} className="relative h-24 w-auto" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gold text-petrol-deep transition-transform group-hover:scale-110">
            <Play size={28} fill="currentColor" aria-hidden="true" />
          </span>
          <span className="relative px-8 text-center text-lg font-semibold leading-snug">{title}</span>
        </button>
      )}
    </div>
  );
}
