// Modelos de projetos B2B (vindos do site anterior), sem preços e sem detalhes técnicos.
import type { IconName } from './site';

export type ProjectModel = {
  id: string;
  name: string;
  segment: string;
  icon: IconName;
  summary: string;
  problem: string;
  solution: string;
  results: string[];
  audience: string;
  image?: string;
};

export const projectModels: ProjectModel[] = [
  {
    id: 'controle-financeiro',
    name: 'Controle financeiro empresarial',
    segment: 'Financeiro',
    icon: 'wallet',
    summary: 'Gestão financeira com painéis em tempo real, fluxo de caixa e relatórios automáticos.',
    problem: 'Empresa com várias unidades não conseguia consolidar os dados financeiros e levava até 15 dias para fechar os relatórios do mês.',
    solution: 'Plataforma única com integração bancária automática, consolidação em tempo real e painéis por unidade e geral.',
    results: ['Consolidação financeira em uma fração do tempo', 'Fluxo de caixa visível em tempo real', 'Fim do trabalho manual de juntar planilhas'],
    audience: 'Empresas com várias unidades e alto volume de transações',
  },
  {
    id: 'erp-personalizado',
    name: 'ERP personalizado',
    segment: 'ERP e gestão',
    icon: 'boxes',
    summary: 'Sistema de gestão sob medida com finanças, compras, vendas e estoque integrados.',
    problem: 'Vários sistemas desconectados geravam retrabalho e dados diferentes em cada departamento.',
    solution: 'ERP em módulos integrados, que elimina digitação repetida e automatiza a passagem de informação entre setores.',
    results: ['Uma única fonte de dados para toda a empresa', 'Menos retrabalho na operação', 'Departamentos trabalhando integrados'],
    audience: 'Médias empresas em crescimento',
  },
  {
    id: 'fluxo-de-caixa',
    name: 'Painel de fluxo de caixa',
    segment: 'Financeiro',
    icon: 'chart',
    summary: 'Painel de entradas, saídas e projeções com alertas automáticos de saldo.',
    problem: 'O gestor financeiro só descobria problemas de caixa quando já tinham acontecido.',
    solution: 'Painel com projeções de 30, 60 e 90 dias, alertas de saldo crítico e integração com as contas bancárias.',
    results: ['Previsão de caixa de até 90 dias', 'Alertas antes do saldo ficar negativo', 'Decisões financeiras mais rápidas'],
    audience: 'Gestores financeiros e controllers',
  },
  {
    id: 'gestao-de-obras',
    name: 'Gestão de obras para construtoras',
    segment: 'Construção',
    icon: 'building',
    summary: 'Controle de custos por obra, medições e acompanhamento de cronograma.',
    problem: 'Construtora com várias obras ao mesmo tempo não acompanhava custos e margens de cada uma.',
    solution: 'Sistema de gestão de obras com controle de orçamento, medições automatizadas e painel por projeto.',
    results: ['Custo de cada obra sob controle', 'Menos desperdício de material', 'Margem acompanhada obra a obra'],
    audience: 'Construtoras e incorporadoras',
  },
  {
    id: 'portal-contabil',
    name: 'Portal de atendimento contábil',
    segment: 'Contábil',
    icon: 'file',
    summary: 'Portal para escritórios contábeis organizarem clientes, documentos e obrigações.',
    problem: 'O escritório perdia tempo cobrando documentos dos clientes e controlava prazos em planilhas.',
    solution: 'Portal com envio de documentos pelo cliente, lembretes automáticos de obrigações e comunicação centralizada.',
    results: ['Coleta de documentos muito mais rápida', 'Prazos fiscais sob controle', 'Mais clientes atendidos com a mesma equipe'],
    audience: 'Escritórios de contabilidade',
  },
  {
    id: 'ecommerce-b2b',
    name: 'Vendas B2B com gestão financeira',
    segment: 'Distribuição',
    icon: 'plug',
    summary: 'Plataforma de pedidos entre empresas com controle de crédito e faturamento automático.',
    problem: 'Distribuidora recebia pedidos à mão, com erros e atrasos no faturamento.',
    solution: 'Portal de pedidos B2B com análise de crédito automática, emissão de nota fiscal integrada e ligação com o ERP.',
    results: ['Pedidos processados muito mais rápido', 'Menos erros de pedido', 'Canal de vendas online para clientes empresariais'],
    audience: 'Distribuidoras e atacadistas',
  },
  {
    id: 'calculai',
    name: 'CalculAI: cálculos trabalhistas',
    segment: 'RH e departamento pessoal',
    icon: 'users',
    summary: 'Cálculo de rescisão, recibos personalizados e adequação à reforma tributária.',
    problem: 'Profissionais de RH e contabilidade gastavam horas em cálculos de rescisão e recibos, com risco de erro.',
    solution: 'Sistema que calcula rescisões, gera recibos com a marca da empresa e ajuda na adequação à reforma tributária.',
    results: ['Cálculos de rescisão em segundos', 'Recibos personalizados com o logo da empresa', 'Menos erros e retrabalho'],
    audience: 'Contadores, RH e departamento pessoal',
    image: '/img/projetos/calculai.webp',
  },
];

export type SiteModel = { name: string; segment: string; url: string; description: string };

/** Modelos de sites publicados em subdomínios da PLAGE. */
export const siteModels: SiteModel[] = [
  { name: 'Clínica médica', segment: 'Saúde', url: 'https://clinica.plagesystem.com.br/', description: 'Agendamento online, especialidades e equipe médica.' },
  { name: 'Imobiliária', segment: 'Imóveis', url: 'https://imobiliaria.plagesystem.com.br/', description: 'Vitrine de imóveis com filtros e captação de contatos.' },
  { name: 'Escritório de advocacia', segment: 'Serviços', url: 'https://advogado.plagesystem.com.br/', description: 'Áreas de atuação, conteúdo jurídico e contato direto.' },
  { name: 'Loja virtual', segment: 'Varejo', url: 'https://lojabebe.plagesystem.com.br/', description: 'Catálogo, carrinho e pagamento online.' },
  { name: 'Loja de café', segment: 'Varejo', url: 'https://lojacafe.plagesystem.com.br/loja/', description: 'Loja online para produtos artesanais.' },
  { name: 'Delivery', segment: 'Alimentação', url: 'https://delivery.plagesystem.com.br/', description: 'Cardápio digital e pedidos pelo WhatsApp.' },
  { name: 'Revenda de veículos', segment: 'Automotivo', url: 'https://veiculo.plagesystem.com.br/', description: 'Estoque de veículos com filtros e página por carro.' },
  { name: 'Cursos online', segment: 'Educação', url: 'https://siteead.plagesystem.com.br/', description: 'Venda de cursos, área de aulas e login de alunos.' },
];
