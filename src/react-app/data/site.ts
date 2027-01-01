// Conteúdo do site em um só lugar.
// Para editar textos, soluções ou contatos, altere este arquivo.
// Nada aqui é segredo: tudo que está neste arquivo vai para o navegador do visitante.

// Com "www": é o endereço principal na Vercel (sem www redireciona para cá).
export const SITE_URL = 'https://www.plagesystem.com.br';

export const company = {
  name: 'PLAGE System',
  legalName: 'PLAGE SYSTEM',
  positioning: 'Automação e sistemas sob medida',
  segments: 'Setor público e empresas',
  segmentsShort: 'GovTech e B2B',
  promise: 'Inovação aplicada à gestão',
  email: 'suporte@plagesystem.com.br',
  phoneDisplay: '(95) 98124-9755',
  phoneE164: '+5595981249755',
  whatsapp: '5595981249755',
  // Endereço removido a pedido: será definido depois (Goiânia).
  social: {
    instagram: 'https://www.instagram.com/plage_system/',
    facebook: 'https://www.facebook.com/profile.php?id=61585843803921',
    linkedin: 'https://www.linkedin.com/company/110667617/',
  },
};

/** Vídeo institucional (YouTube Shorts) voltado para empresas. */
export const institutionalVideo = {
  id: '64nlmGEf5xo',
  title: 'Conheça a PLAGE System',
};

export function whatsappLink(message = 'Olá! Vim pelo site da PLAGE System e quero conversar sobre um projeto.') {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type IconName =
  | 'landmark'
  | 'building'
  | 'workflow'
  | 'layout'
  | 'chart'
  | 'plug'
  | 'file'
  | 'shield'
  | 'boxes'
  | 'wallet'
  | 'users'
  | 'clock';

/** Os dois públicos atendidos. */
export const audiences = [
  {
    id: 'setor-publico',
    icon: 'landmark' as IconName,
    title: 'Setor público',
    tag: 'GovTech',
    lead: 'Prefeituras, secretarias, câmaras e órgãos que precisam atender melhor o cidadão com menos papel e menos retrabalho.',
    items: [
      'Digitalização de processos e protocolos internos',
      'Painéis de indicadores para gestores e transparência',
      'Integração entre sistemas que hoje não se conversam',
      'Automação de rotinas administrativas e relatórios',
    ],
  },
  {
    id: 'empresas',
    icon: 'building' as IconName,
    title: 'Empresas',
    tag: 'B2B',
    lead: 'Empresas que cresceram além das planilhas e precisam de processos claros, dados confiáveis e menos tarefas manuais.',
    items: [
      'Sistemas de gestão feitos para o seu processo',
      'Controle de estoque, vendas e financeiro',
      'Automação de tarefas repetitivas da equipe',
      'Gestão de contratos e fornecimento ao governo',
    ],
  },
];

/** O que a PLAGE entrega (capacidades). */
export const capabilities = [
  {
    id: 'automacao',
    icon: 'workflow' as IconName,
    name: 'Automação de processos',
    text: 'Robôs e integrações que fazem sozinhos o que hoje é copiado à mão: relatórios, avisos, conferências e envio de documentos.',
  },
  {
    id: 'sistemas',
    icon: 'layout' as IconName,
    name: 'Sistemas sob medida',
    text: 'Sistemas web desenhados a partir do jeito que o órgão ou a empresa trabalha, com acesso por perfil e histórico de tudo.',
  },
  {
    id: 'dados',
    icon: 'chart' as IconName,
    name: 'Dados e painéis de gestão',
    text: 'Painéis com os indicadores que importam, atualizados automaticamente, para decidir com números e não com suposições.',
  },
  {
    id: 'integracoes',
    icon: 'plug' as IconName,
    name: 'Integração de sistemas',
    text: 'Conectamos sistemas, planilhas e bancos de dados para que a informação seja digitada uma vez e usada em todo lugar.',
  },
];

/** Soluções já desenvolvidas, apresentadas sem detalhes técnicos. */
export const solutions = [
  {
    id: 'gestao',
    icon: 'boxes' as IconName,
    name: 'Gestão integrada (ERP)',
    audience: 'Empresas',
    text: 'Cadastros, vendas, estoque e financeiro em um só sistema, com relatórios prontos e integrações com outros sistemas.',
  },
  {
    id: 'protocolo',
    icon: 'file' as IconName,
    name: 'Protocolo e processos digitais',
    audience: 'Órgãos públicos',
    text: 'Pedidos, ofícios e processos internos tramitam online, com prazo, responsável e histórico de cada etapa.',
  },
  {
    id: 'compras-publicas',
    icon: 'shield' as IconName,
    name: 'Prontidão para compras públicas',
    audience: 'Empresas que vendem para o governo',
    text: 'Avaliação de critérios e checklist documental que mostram, antes do edital, o que falta para a empresa participar.',
  },
  {
    id: 'viabilidade',
    icon: 'wallet' as IconName,
    name: 'Viabilidade e capital de giro',
    audience: 'Gestores e empreendedores',
    text: 'Cálculo de viabilidade, ciclo operacional e necessidade de capital de giro, com painéis e relatórios automáticos.',
  },
  {
    id: 'indicadores',
    icon: 'chart' as IconName,
    name: 'Painéis de indicadores',
    audience: 'Gestores públicos e privados',
    text: 'Dados de várias fontes reunidos em painéis claros, com atualização automática e acesso seguro por perfil.',
  },
  {
    id: 'rotinas',
    icon: 'clock' as IconName,
    name: 'Rotinas administrativas automatizadas',
    audience: 'Setor público e empresas',
    text: 'Relatórios, notificações e conferências que rodavam na mão passam a acontecer sozinhos, no horário certo.',
  },
  {
    id: 'estoque',
    icon: 'boxes' as IconName,
    name: 'Controle de estoque e almoxarifado',
    audience: 'Órgãos públicos e empresas',
    text: 'Registro de cada entrada e saída, saldo real por item e indicadores para evitar falta e desperdício de material.',
  },
];

export const steps = [
  { title: 'Diagnóstico', text: 'Entendemos o processo atual, quem usa e onde está o retrabalho. A primeira conversa não tem custo.' },
  { title: 'Proposta', text: 'Enviamos por escrito o escopo, as etapas e o prazo, no formato que o seu processo de contratação exige.' },
  { title: 'Desenvolvimento', text: 'Entregamos em partes. A equipe testa cada etapa antes da próxima, sem surpresas no final.' },
  { title: 'Implantação e suporte', text: 'Colocamos em uso, treinamos as pessoas e seguimos acompanhando os resultados.' },
];

export const principles = [
  {
    icon: 'users' as IconName,
    title: 'Processo antes do código',
    text: 'Conversamos com quem executa a rotina. Muitas vezes a melhor solução é mais simples do que parecia.',
  },
  {
    icon: 'shield' as IconName,
    title: 'Segurança e LGPD',
    text: 'Acesso por perfil, registro de quem fez o quê e dados tratados com o cuidado que a lei exige.',
  },
  {
    icon: 'workflow' as IconName,
    title: 'Entrega em etapas',
    text: 'Resultados visíveis desde as primeiras semanas, em vez de um projeto longo que só aparece no fim.',
  },
  {
    icon: 'chart' as IconName,
    title: 'Resultado medido',
    text: 'Definimos no início como medir o ganho: horas economizadas, prazos cumpridos, erros evitados.',
  },
];
