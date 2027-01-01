import type { CoverName } from '@/react-app/data/blog';

const PETROL = '#0B4A51';
const LINE = 'rgba(255,255,255,.16)';

/** Prazo: etapas em sequência, cada uma começando quando a anterior termina. */
function Prazo() {
  const bars = [
    [70, 62, 90, '#FCCE63'],
    [130, 112, 90, '#E5BA48'],
    [190, 162, 240, '#00B894'],
    [390, 212, 140, '#D5EFE7'],
  ] as const;
  return (
    <>
      {[70, 190, 310, 430, 550].map((x) => (
        <line key={x} x1={x} x2={x} y1="36" y2="270" stroke={LINE} strokeDasharray="3 7" />
      ))}
      {bars.map(([x, y, w, fill]) => (
        <rect key={y} x={x} y={y} width={w} height="30" rx="6" fill={fill} />
      ))}
      <path d="M530 196V146m0 0h42l-10 13 10 13h-42" fill="none" stroke="#FCCE63" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    </>
  );
}

/** Planilha: células soltas de um lado, um painel organizado do outro. */
function Planilha() {
  const marked = new Set(['1-1', '3-0', '2-3', '0-4', '3-4']);
  return (
    <>
      {[0, 1, 2, 3].map((c) =>
        [0, 1, 2, 3, 4].map((r) => (
          <rect key={`${c}-${r}`} x={52 + c * 54} y={66 + r * 36} width="48" height="30" rx="3" fill={marked.has(`${c}-${r}`) ? '#E5BA48' : PETROL} stroke={LINE} />
        )),
      )}
      <path d="M288 153h46m-16-16 16 16-16 16" fill="none" stroke="#00B894" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="360" y="60" width="230" height="186" rx="10" fill="#EEF3F1" />
      <rect x="360" y="60" width="54" height="186" rx="10" fill="#00B894" />
      {[84, 108, 132].map((y) => (
        <rect key={y} x="374" y={y} width="26" height="8" rx="4" fill="#fff" />
      ))}
      <rect x="432" y="80" width="62" height="34" rx="5" fill="#D5EFE7" />
      <rect x="508" y="80" width="62" height="34" rx="5" fill="#FCCE63" />
      {[38, 58, 46, 78, 94].map((h, i) => (
        <rect key={h} x={434 + i * 28} y={228 - h} width="18" height={h} rx="3" fill="#04393F" />
      ))}
    </>
  );
}

/** Protocolo: a folha de papel vira um caminho com etapas visíveis. */
function Protocolo() {
  return (
    <>
      <rect x="88" y="62" width="120" height="160" rx="6" fill={PETROL} stroke={LINE} transform="rotate(-9 148 142)" />
      <rect x="82" y="70" width="120" height="160" rx="6" fill="#EEF3F1" />
      {[100, 120, 140, 160].map((y, i) => (
        <rect key={y} x="100" y={y} width={i === 3 ? 50 : 84} height="7" rx="3.5" fill="#C9D8D4" />
      ))}
      <circle cx="170" cy="200" r="16" fill="none" stroke="#C9A227" strokeWidth="4" />
      <path d="M202 150H300V96H430V206H540" fill="none" stroke="#00B894" strokeWidth="5" strokeLinejoin="round" />
      {[[300, 96], [430, 96], [430, 206]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="15" fill="#022A2F" stroke="#FCCE63" strokeWidth="5" />
      ))}
      <circle cx="556" cy="206" r="28" fill="#FCCE63" />
      <path d="m543 206 9 10 18-20" fill="none" stroke="#04393F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const covers = { prazo: Prazo, planilha: Planilha, protocolo: Protocolo } satisfies Record<CoverName, unknown>;

/** Ilustração de capa do artigo. É decorativa: o título já diz do que se trata. */
export default function PostCover({ name, className = '' }: { name: CoverName; className?: string }) {
  const Art = covers[name];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-petrol ${className}`}>
      <div className="dot-grid absolute inset-0" />
      <svg viewBox="0 0 640 306" className="relative block h-auto w-full">
        <Art />
      </svg>
    </div>
  );
}
