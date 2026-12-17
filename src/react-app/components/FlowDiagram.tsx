// Ilustração da abertura: rotinas soltas entram, passam pela PLAGE e saem organizadas.
// Feita em SVG (leve, nítida em qualquer tela) com as cores do logo.

const inputs = ['Protocolos em papel', 'Planilhas soltas', 'E-mails e ofícios', 'Sistemas antigos'];
const BOX = 172;
const outputs = ['Painel de gestão', 'Relatórios prontos', 'Alertas de prazo', 'Atendimento online'];

const H = 440;
const rowY = (i: number) => 70 + i * 100;
const W = 560;
const hub = { x: W / 2, y: H / 2, size: 104 };

export default function FlowDiagram() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="fluxo-titulo fluxo-desc">
      <title id="fluxo-titulo">Como a PLAGE organiza a gestão</title>
      <desc id="fluxo-desc">
        Protocolos em papel, planilhas, e-mails e sistemas antigos passam pela PLAGE e viram painel de gestão,
        relatórios automáticos, alertas de prazo e atendimento digital.
      </desc>
      <defs>
        <pattern id="pontos" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.2" fill="#ffffff" opacity="0.08" />
        </pattern>
        <linearGradient id="ouro" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FCCE63" />
          <stop offset="1" stopColor="#C9A227" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill="url(#pontos)" />

      {/* Linhas de entrada e saída */}
      {inputs.map((_, i) => {
        const d = `M ${BOX} ${rowY(i)} C ${BOX + 60} ${rowY(i)}, ${BOX + 30} ${hub.y}, ${hub.x - hub.size / 2} ${hub.y}`;
        return (
          <g key={`in-${i}`}>
            <path d={d} fill="none" stroke="#00B894" strokeOpacity="0.35" strokeWidth="2" />
            <path d={d} fill="none" stroke="#00B894" strokeWidth="2.5" strokeLinecap="round" className="flow-dash" style={{ animationDelay: `${i * -0.6}s` }} />
          </g>
        );
      })}
      {outputs.map((_, i) => {
        const d = `M ${hub.x + hub.size / 2} ${hub.y} C ${W - BOX - 30} ${hub.y}, ${W - BOX - 60} ${rowY(i)}, ${W - BOX} ${rowY(i)}`;
        return (
          <g key={`out-${i}`}>
            <path d={d} fill="none" stroke="#E5BA48" strokeOpacity="0.35" strokeWidth="2" />
            <path d={d} fill="none" stroke="#FCCE63" strokeWidth="2.5" strokeLinecap="round" className="flow-dash" style={{ animationDelay: `${i * -0.6 - 1.2}s` }} />
          </g>
        );
      })}

      {/* Entradas */}
      {inputs.map((label, i) => (
        <g key={label} transform={`translate(0 ${rowY(i) - 22})`}>
          <rect width={BOX} height="44" rx="8" fill="#0B4A51" stroke="#ffffff" strokeOpacity="0.12" />
          <rect x="12" y="17" width="10" height="10" fill="#00B894" />
          <text x="32" y="27" fill="#ffffff" fillOpacity="0.85" fontSize="14" fontWeight="500">{label}</text>
        </g>
      ))}

      {/* Centro: marca PLAGE */}
      <g transform={`translate(${hub.x - hub.size / 2} ${hub.y - hub.size / 2})`}>
        <rect width={hub.size} height={hub.size} rx="18" fill="#04393F" stroke="url(#ouro)" strokeWidth="2.5" />
        <image href="/img/marca-p.png" x="24" y="18" width="56" height="68" />
      </g>

      {/* Saídas */}
      {outputs.map((label, i) => (
        <g key={label} transform={`translate(${W - BOX} ${rowY(i) - 22})`}>
          <rect width={BOX} height="44" rx="8" fill="#ffffff" />
          <rect x="12" y="17" width="10" height="10" fill="#E5BA48" />
          <text x="30" y="27" fill="#04393F" fontSize="14" fontWeight="600">{label}</text>
        </g>
      ))}
    </svg>
  );
}
