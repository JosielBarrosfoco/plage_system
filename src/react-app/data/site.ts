// Conteúdo do site em um só lugar.
// Para editar textos, projetos ou contatos, altere este arquivo.
// Nada aqui é segredo: tudo que está neste arquivo vai para o navegador do visitante.

export const SITE_URL = 'https://plagesystem.com.br';

export const company = {
  name: 'PLAGE System',
  legalName: 'PLAGE SYSTEM',
  tagline: 'Sistemas, sites e automações para empresas',
  email: 'suporte@plagesystem.com.br',
  phoneDisplay: '(95) 98124-9755',
  phoneE164: '+5595981249755',
  whatsapp: '5595981249755',
  address: {
    street: 'Av. General Ataíde Teive, 832',
    city: 'Boa Vista',
    state: 'RR',
    country: 'BR',
  },
  social: {
    instagram: 'https://www.instagram.com/plage_system/',
    facebook: 'https://www.facebook.com/profile.php?id=61585843803921',
    linkedin: 'https://www.linkedin.com/company/110667617/',
  },
  store: 'https://plagestore.com.br',
};

export function whatsappLink(message = 'Olá! Vim pelo site da PLAGE System e quero conversar sobre um projeto.') {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  problem: string;
  features: string[];
  audience: string;
  stack: string[];
  links: { label: string; href: string }[];
  services: string[];
};

export const projects: Project[] = [
  {
    slug: 'plage-erp',
    name: 'PLAGE ERP',
    kind: 'Sistema de gestão',
    summary: 'Sistema de gestão empresarial usado no dia a dia das empresas clientes, com evolução contínua de funcionalidades.',
    problem:
      'Empresas que controlam vendas, cadastros e financeiro em planilhas soltas perdem tempo conferindo dados e não confiam nos números. O PLAGE ERP reúne essas rotinas em um só sistema.',
    features: [
      'Rotinas de gestão em um único sistema web',
      'Integrações com outros sistemas da empresa',
      'Banco de dados relacional com histórico das operações',
      'Manutenção evolutiva: novas funções conforme a necessidade do cliente',
    ],
    audience: 'Pequenas e médias empresas que querem sair das planilhas e centralizar a operação.',
    stack: ['Banco de dados relacional', 'APIs REST', 'Aplicação web'],
    links: [{ label: 'Visitar plageerp.com.br', href: 'https://www.plageerp.com.br/' }],
    services: ['sistemas'],
  },
  {
    slug: 'plage-licita',
    name: 'PLAGE Licita',
    kind: 'Plataforma para licitações',
    summary: 'Plataforma para acompanhar oportunidades e processos de compras públicas sem depender de planilhas e lembretes manuais.',
    problem:
      'Quem vende para o governo precisa acompanhar editais, prazos e documentos de vários órgãos ao mesmo tempo. Um prazo perdido significa uma venda perdida.',
    features: [
      'Acompanhamento de oportunidades de compras públicas',
      'Organização de processos e prazos em um só lugar',
      'Automação de tarefas repetitivas do setor de licitações',
    ],
    audience: 'Empresas fornecedoras do setor público e consultorias de licitação.',
    stack: ['Aplicação web', 'Automação', 'Banco de dados'],
    links: [{ label: 'Visitar plagelicita.com.br', href: 'https://www.plagelicita.com.br/' }],
    services: ['sistemas', 'automacao'],
  },
  {
    slug: 'diagnostico-de-licitacoes',
    name: 'Diagnóstico de Licitações',
    kind: 'Aplicação web',
    summary: 'Ferramenta que avalia se a empresa está pronta para participar de uma licitação e gera um relatório em PDF com o que falta.',
    problem:
      'Antes de entrar em uma licitação, a empresa precisa saber se cumpre os critérios e se tem todos os documentos. Fazer essa checagem à mão é lento e fácil de errar.',
    features: [
      'Avaliação de critérios com regras de negócio configuradas',
      'Checklist documental para cada etapa',
      'Relatório em PDF pronto para compartilhar',
      'Testes automatizados para garantir os cálculos',
    ],
    audience: 'Empresas que estão começando a vender para o governo.',
    stack: ['Next.js', 'TypeScript', 'Geração de PDF'],
    links: [
      { label: 'Abrir a aplicação', href: 'https://plage-licita-diagnostico.vercel.app/' },
      { label: 'Ver o código', href: 'https://github.com/JosielBarrosfoco/plage-licita-diagnostico' },
    ],
    services: ['sistemas', 'sites'],
  },
  {
    slug: 'calcula-minha-operacao',
    name: 'Calcula Minha Operação',
    kind: 'Plataforma online (SaaS)',
    summary: 'Plataforma que mostra se um negócio é financeiramente viável, com painéis e indicadores calculados a partir dos dados do empreendedor.',
    problem:
      'Muitos negócios abrem sem saber quanto precisam vender para pagar as contas. A plataforma transforma custos e metas em números claros antes do primeiro investimento.',
    features: [
      'Regras de negócio para cálculo de viabilidade',
      'Painéis com os principais indicadores',
      'Integrações via API',
    ],
    audience: 'Empreendedores, consultores e contadores que analisam novos negócios.',
    stack: ['Aplicação web', 'APIs REST', 'Dashboards'],
    links: [],
    services: ['sistemas', 'powerbi'],
  },
  {
    slug: 'giroai',
    name: 'GiroAI',
    kind: 'Aplicação de análise financeira',
    summary: 'Calcula o ciclo operacional e a necessidade de capital de giro da empresa, com gráficos e relatório.',
    problem:
      'Saber quanto dinheiro fica parado entre comprar, vender e receber é essencial para não faltar caixa. O cálculo costuma ficar escondido em planilhas difíceis de manter.',
    features: [
      'Cálculo de ciclo operacional e financeiro',
      'Indicadores de capital de giro',
      'Gráficos e relatórios gerados automaticamente',
    ],
    audience: 'Gestores financeiros e donos de pequenas empresas.',
    stack: ['Python', 'Streamlit'],
    links: [{ label: 'Ver o código', href: 'https://github.com/JosielBarrosfoco/ciclo_operaciona' }],
    services: ['automacao', 'excel'],
  },
  {
    slug: 'deposito-master',
    name: 'Depósito Master',
    kind: 'Controle de estoque',
    summary: 'Protótipo de sistema para controlar produtos, entradas, saídas e indicadores de estoque de depósitos e lojas.',
    problem:
      'Sem controle de movimentações, o estoque do sistema nunca bate com o da prateleira. O Depósito Master registra cada entrada e saída e mostra o saldo real.',
    features: [
      'Cadastro de produtos',
      'Registro de entradas e saídas',
      'Indicadores de estoque',
    ],
    audience: 'Depósitos, distribuidoras e comércios com estoque físico.',
    stack: ['Aplicação web'],
    links: [{ label: 'Ver o código', href: 'https://github.com/JosielBarrosfoco/Deposito_master' }],
    services: ['sistemas'],
  },
];

export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  deliverables: string[];
  forWho: string;
};

export const services: Service[] = [
  {
    id: 'sistemas',
    name: 'Sistemas sob medida',
    short: 'Sistemas web para controlar vendas, estoque, licitações, financeiro ou qualquer rotina da empresa.',
    description:
      'Desenvolvemos o sistema a partir do jeito que a sua empresa trabalha. Primeiro entendemos o processo, depois criamos as telas, o banco de dados e as integrações necessárias.',
    deliverables: [
      'Levantamento do processo e das regras de negócio',
      'Sistema web com acesso por login',
      'Banco de dados e integrações com outros sistemas',
      'Treinamento da equipe e suporte depois da entrega',
    ],
    forWho: 'Empresas que já cresceram além das planilhas.',
  },
  {
    id: 'sites',
    name: 'Sites e páginas de venda',
    short: 'Sites institucionais e páginas de produto rápidos, fáceis de achar no Google e fáceis de atualizar.',
    description:
      'Criamos sites que explicam com clareza o que a empresa faz e levam o visitante até o contato. Cuidamos de velocidade, SEO e segurança desde o início.',
    deliverables: [
      'Textos organizados para o cliente entender rápido',
      'Site responsivo para celular e computador',
      'SEO técnico: títulos, descrições, sitemap e dados estruturados',
      'Botão de WhatsApp e formulário de contato',
    ],
    forWho: 'Empresas que precisam ser encontradas e passar confiança online.',
  },
  {
    id: 'automacao',
    name: 'Automação de processos',
    short: 'Robôs e integrações que fazem sozinhos as tarefas repetitivas: relatórios, e-mails, cópia de dados entre sistemas.',
    description:
      'Mapeamos as tarefas que a equipe repete todo dia e automatizamos o que pode ser automatizado, com Python, APIs e integrações entre sistemas.',
    deliverables: [
      'Mapeamento das tarefas manuais',
      'Scripts e integrações via API',
      'Relatórios e avisos automáticos',
      'Documentação de como tudo funciona',
    ],
    forWho: 'Equipes que gastam horas copiando dados de um lugar para outro.',
  },
  {
    id: 'powerbi',
    name: 'Painéis em Power BI',
    short: 'Painéis que mostram vendas, custos e metas em tempo real, conectados aos dados que a empresa já tem.',
    description:
      'Conectamos as fontes de dados da empresa (sistema, planilhas, banco de dados) e montamos painéis com os indicadores que importam para cada gestor.',
    deliverables: [
      'Definição dos indicadores com o gestor',
      'Conexão com as fontes de dados',
      'Painéis interativos com atualização automática',
      'Compartilhamento seguro com a equipe',
    ],
    forWho: 'Gestores que precisam decidir com base em números confiáveis.',
  },
  {
    id: 'excel',
    name: 'Planilhas Excel avançadas',
    short: 'Planilhas de controle financeiro, estoque e vendas com fórmulas, macros e proteção contra erros.',
    description:
      'Para quem ainda não precisa de um sistema, uma planilha bem feita resolve. Criamos modelos com validação de dados, automações e relatórios prontos.',
    deliverables: [
      'Modelo de planilha sob medida',
      'Fórmulas, macros e validação de dados',
      'Gráficos e relatórios prontos',
      'Explicação de uso para a equipe',
    ],
    forWho: 'Pequenas empresas e profissionais autônomos.',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    short: 'Sites e blogs em WordPress com painel simples para a própria equipe publicar conteúdo.',
    description:
      'Quando a empresa quer publicar conteúdo com frequência, entregamos um WordPress configurado, rápido e protegido, com treinamento para a equipe.',
    deliverables: [
      'Tema configurado com a identidade da empresa',
      'Plugins essenciais de SEO, cache e segurança',
      'Treinamento para publicar conteúdo',
    ],
    forWho: 'Empresas que querem manter um blog ou atualizar o site sozinhas.',
  },
];

export const steps = [
  { title: 'Conversa inicial', text: 'Você explica o problema pelo WhatsApp, e-mail ou reunião. Sem custo e sem compromisso.' },
  { title: 'Proposta', text: 'Mandamos por escrito o que será feito, o prazo e o valor, para você decidir com calma.' },
  { title: 'Desenvolvimento', text: 'Entregamos em partes. Você acompanha e testa cada etapa antes da próxima.' },
  { title: 'Entrega e suporte', text: 'Colocamos no ar, treinamos a equipe e seguimos disponíveis para ajustes.' },
];
