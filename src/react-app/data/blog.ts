// Lista de artigos do blog, do mais novo para o mais antigo.
// Para publicar um artigo: adicione os dados em `posts`, crie o texto em src/react-app/blog/
// e registre o texto em src/react-app/blog/bodies.ts.

/** Foto real de capa: arquivo em public/img/blog/, 1280 x 720, com uma versão .jpg para prévias de link. */
export type Cover = {
  /** Nome do arquivo sem extensão. */
  file: string;
  alt: string;
  author: string;
  source: string;
};

export type Post = {
  slug: string;
  title: string;
  /** Resumo exibido nos cartões e no Google (até cerca de 155 caracteres). */
  description: string;
  topic: string;
  /** Datas no formato AAAA-MM-DD. */
  date: string;
  updated?: string;
  minutes: number;
  cover: Cover;
  keywords: string;
};

export const posts: Post[] = [
  {
    slug: 'planilha-ou-sistema',
    title: 'Planilha ou sistema: como saber a hora de trocar',
    description:
      'A planilha ainda resolve ou já atrapalha? Veja os sinais de que chegou a hora de trocar por um sistema e quando vale a pena continuar com ela.',
    topic: 'Gestão',
    date: '2027-01-01',
    minutes: 3,
    cover: {
      file: 'planilha-no-notebook',
      alt: 'Pessoa anotando em um caderno ao lado de um notebook com uma planilha aberta',
      author: 'Windows',
      source: 'https://unsplash.com/photos/white-ceramic-mug-on-table-R5yEpO4OusY',
    },
    keywords: 'planilha ou sistema, trocar planilha por sistema, sistema de gestão para empresa, controle de estoque em planilha',
  },
];

// Artigos prontos, aguardando aprovação. Não entram no site nem no sitemap.
// Para publicar: mova para o início de `posts`, ajuste `date` e registre o texto em src/react-app/blog/bodies.ts.
export const drafts: Post[] = [
  {
    slug: 'digitalizar-protocolo-prefeitura',
    title: 'Como digitalizar o protocolo da prefeitura: por onde começar',
    description:
      'Um roteiro para prefeituras e câmaras tirarem o protocolo do papel: qual processo escolher primeiro, o que a lei pede e como preparar os servidores.',
    topic: 'Setor público',
    date: '2027-01-01',
    minutes: 3,
    cover: {
      file: 'pilhas-de-processos',
      alt: 'Pilhas altas de processos e pastas de papel em um escritório',
      author: 'Wesley Tingey',
      source: 'https://unsplash.com/photos/stacks-of-paper-documents-and-file-folders-snNHKZ-mGfE',
    },
    keywords: 'protocolo digital prefeitura, processo eletrônico municipal, prefeitura sem papel, governo digital municípios, Lei 14.129',
  },
  {
    slug: 'quanto-tempo-leva-para-fazer-um-sistema',
    title: 'Quanto tempo leva para fazer um sistema sob medida?',
    description:
      'Entenda o que define o prazo de um sistema sob medida, quanto costuma levar cada etapa e o que a sua equipe pode fazer para não atrasar o projeto.',
    topic: 'Contratação',
    date: '2027-01-01',
    minutes: 3,
    cover: {
      file: 'planejamento-de-telas',
      alt: 'Pessoa organizando no quadro os desenhos das telas de um sistema',
      author: 'Alvaro Reyes',
      source: 'https://unsplash.com/photos/person-working-on-blue-and-white-paper-on-board-qWwpHwip31M',
    },
    keywords: 'quanto tempo leva para fazer um sistema, prazo de desenvolvimento de sistema, sistema sob medida, contratar sistema',
  },
];

export const coverJpg = (p: Post) => `/img/blog/${p.cover.file}.jpg`;

export const postPath = (slug: string) => `/blog/${slug}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
