import { SITE_URL, capabilities, company, solutions } from './site';
import { coverJpg, postPath, posts } from './blog';

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  jsonLd?: object[];
  /** Imagem da prévia do link (WhatsApp, LinkedIn). Sem ela, usa a imagem geral do site. */
  image?: { path: string; width: number; height: number; alt: string };
  /** Só para artigos do blog. */
  article?: { published: string; modified: string };
};

const baseKeywords =
  'GovTech, automação de processos, sistemas sob medida, sistemas para prefeituras, sistemas para órgãos públicos, transformação digital no setor público, inovação na gestão pública, software B2B, painéis de indicadores, integração de sistemas';

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#empresa`,
  name: company.name,
  slogan: `${company.positioning}. ${company.promise}.`,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.png`,
  email: company.email,
  telephone: company.phoneE164,
  description:
    'Automação e sistemas sob medida para o setor público e para empresas (GovTech e B2B). Inovação aplicada à gestão.',
  areaServed: 'BR',
  sameAs: [company.social.instagram, company.social.facebook, company.social.linkedin],
  knowsAbout: ['GovTech', ...capabilities.map((c) => c.name)],
};

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'PLAGE System | Automação e sistemas sob medida para setor público e empresas',
    description:
      'GovTech e B2B: automação de processos, sistemas sob medida, integração e painéis de gestão para órgãos públicos e empresas. Inovação aplicada à gestão.',
    keywords: baseKeywords,
    jsonLd: [
      organizationJsonLd,
      { '@context': 'https://schema.org', '@type': 'WebSite', name: company.name, url: SITE_URL, inLanguage: 'pt-BR' },
    ],
  },
  {
    path: '/solucoes',
    title: 'Soluções GovTech e B2B | PLAGE System',
    description:
      'Soluções para prefeituras, órgãos públicos e empresas: digitalização de processos, painéis de indicadores, gestão integrada, controle de estoque e automação de rotinas.',
    keywords: baseKeywords,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: solutions.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: { '@type': 'Service', name: s.name, description: s.text, provider: { '@id': `${SITE_URL}/#empresa` } },
        })),
      },
    ],
  },
  {
    path: '/projetos',
    title: 'Modelos de projetos para empresas | PLAGE System',
    description:
      'Modelos de sistemas e sites desenvolvidos pela PLAGE: ERP personalizado, controle financeiro, fluxo de caixa, gestão de obras, portal contábil, vendas B2B e mais.',
    keywords: 'modelos de sistemas, ERP personalizado, sistema financeiro, gestão de obras, portal contábil, sites para empresas, ' + baseKeywords,
  },
  {
    path: '/sobre',
    title: 'Sobre a PLAGE System | Inovação aplicada à gestão',
    description:
      'Conheça a PLAGE System: automação e sistemas sob medida para o setor público e para empresas, com foco em processos, transparência e dados.',
    keywords: baseKeywords,
  },
  {
    path: '/reconhecimentos',
    title: 'Premiações, notícias e parceiros | PLAGE System',
    description:
      'Comercial 360, liderado pelo fundador da PLAGE System com o CIENTEC RR, está entre as oito soluções premiadas pela ABDI e pelo MDIC no concurso E-commerce.BR. Veja notícias e parceiros.',
    keywords: 'premiação ABDI, E-commerce.BR, MDIC, CIENTEC RR, Sebrae, Comercial 360, inovação Roraima, ' + baseKeywords,
  },
  {
    path: '/contato',
    title: 'Contato | PLAGE System',
    description: `Agende um diagnóstico com a PLAGE System pelo WhatsApp ${company.phoneDisplay} ou pelo e-mail ${company.email}. Atendemos órgãos públicos e empresas.`,
    keywords: 'contato, diagnóstico de processos, orçamento de sistema, ' + baseKeywords,
  },
  {
    path: '/blog',
    title: 'Blog: gestão, sistemas e processos digitais | PLAGE System',
    description:
      'Artigos para empresas e órgãos públicos: quando trocar a planilha por um sistema, quanto tempo leva um projeto e como tirar processos do papel.',
    keywords: 'blog de gestão, ' + baseKeywords,
  },
  ...posts.map((p): PageMeta => {
    const url = SITE_URL + postPath(p.slug);
    const modified = p.updated ?? p.date;
    return {
      path: postPath(p.slug),
      title: `${p.title} | PLAGE System`,
      description: p.description,
      keywords: p.keywords,
      image: { path: coverJpg(p), width: 1280, height: 720, alt: p.cover.alt },
      article: { published: p.date, modified },
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: modified,
          inLanguage: 'pt-BR',
          mainEntityOfPage: url,
          image: SITE_URL + coverJpg(p),
          author: { '@type': 'Organization', name: company.name, url: SITE_URL },
          publisher: { '@type': 'Organization', name: company.name, logo: `${SITE_URL}/icon-512.png` },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 2, name: p.title, item: url },
          ],
        },
      ],
    };
  }),
];

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Página não encontrada | PLAGE System',
  description: 'A página que você procurou não existe. Veja as soluções da PLAGE System para o setor público e empresas.',
};

export function metaFor(pathname: string): PageMeta {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return pages.find((p) => p.path === clean) ?? notFoundMeta;
}
