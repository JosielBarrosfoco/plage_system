import { SITE_URL, company, projects, services } from './site';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  jsonLd?: object[];
};

const baseKeywords =
  'desenvolvimento de sistemas, sistema sob medida, sistema ERP, software para licitação, automação de processos, Power BI, dashboards, planilhas Excel, criação de sites, Boa Vista RR, Roraima, softhouse';

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#empresa`,
  name: company.name,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.png`,
  email: company.email,
  telephone: company.phoneE164,
  description:
    'Desenvolvimento de sistemas sob medida, sites, automação de processos, painéis em Power BI e planilhas Excel para empresas.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.state,
    addressCountry: company.address.country,
  },
  areaServed: 'BR',
  sameAs: [company.social.instagram, company.social.facebook, company.social.linkedin],
  knowsAbout: services.map((s) => s.name),
};

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'PLAGE System | Sistemas, sites e automação para empresas',
    description:
      'Desenvolvemos sistemas de gestão, plataformas para licitação, sites, automações e painéis em Power BI. Veja os projetos que já estão no ar e fale com a equipe pelo WhatsApp.',
    keywords: baseKeywords,
    jsonLd: [
      organizationJsonLd,
      { '@context': 'https://schema.org', '@type': 'WebSite', name: company.name, url: SITE_URL, inLanguage: 'pt-BR' },
    ],
  },
  {
    path: '/projetos',
    title: 'Projetos | PLAGE System',
    description:
      'Conheça os sistemas que a PLAGE System desenvolveu: PLAGE ERP, PLAGE Licita, Diagnóstico de Licitações, Calcula Minha Operação, GiroAI e Depósito Master.',
    keywords: 'portfólio de sistemas, ' + baseKeywords,
  },
  ...projects.map<PageMeta>((p) => ({
    path: `/projetos/${p.slug}`,
    title: `${p.name}: ${p.kind} | PLAGE System`,
    description: p.summary,
    keywords: `${p.name}, ${p.kind}, ${p.stack.join(', ')}, ${baseKeywords}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.name,
        description: p.summary,
        url: `${SITE_URL}/projetos/${p.slug}`,
        creator: { '@id': `${SITE_URL}/#empresa` },
        inLanguage: 'pt-BR',
      },
    ],
  })),
  {
    path: '/servicos',
    title: 'Serviços: sistemas, sites, automação e Power BI | PLAGE System',
    description:
      'Sistemas sob medida, sites, automação de processos, painéis em Power BI, planilhas Excel e WordPress. Veja o que entregamos em cada serviço e como funciona o projeto.',
    keywords: baseKeywords,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'Service', name: s.name, description: s.short, provider: { '@id': `${SITE_URL}/#empresa` } },
        })),
      },
    ],
  },
  {
    path: '/sobre',
    title: 'Sobre a PLAGE System | Quem faz os seus sistemas',
    description:
      'A PLAGE System une experiência em gestão de operações e desenvolvimento de software para criar sistemas que resolvem problemas reais de empresas.',
    keywords: baseKeywords,
  },
  {
    path: '/contato',
    title: 'Contato | PLAGE System',
    description: `Fale com a PLAGE System pelo WhatsApp ${company.phoneDisplay} ou pelo e-mail ${company.email}. Atendemos empresas de todo o Brasil.`,
    keywords: 'contato, orçamento de sistema, orçamento de site, ' + baseKeywords,
  },
];

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Página não encontrada | PLAGE System',
  description: 'A página que você procurou não existe. Veja os projetos e serviços da PLAGE System.',
};

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return pages.find((p) => p.path === clean) ?? notFoundMeta;
}
