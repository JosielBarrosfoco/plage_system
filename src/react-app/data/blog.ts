// Lista de artigos do blog, do mais novo para o mais antigo.
// Para publicar um artigo: adicione os dados aqui, crie o texto em src/react-app/blog/
// e registre o texto em src/react-app/blog/bodies.ts.

export type CoverName = 'prazo' | 'planilha' | 'protocolo';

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
  cover: CoverName;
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
    cover: 'planilha',
    keywords: 'planilha ou sistema, trocar planilha por sistema, sistema de gestão para empresa, controle de estoque em planilha',
  },
  {
    slug: 'quanto-tempo-leva-para-fazer-um-sistema',
    title: 'Quanto tempo leva para fazer um sistema sob medida?',
    description:
      'Entenda o que define o prazo de um sistema sob medida, quanto costuma levar cada etapa e o que a sua equipe pode fazer para não atrasar o projeto.',
    topic: 'Contratação',
    date: '2027-01-01',
    minutes: 3,
    cover: 'prazo',
    keywords: 'quanto tempo leva para fazer um sistema, prazo de desenvolvimento de sistema, sistema sob medida, contratar sistema',
  },
  {
    slug: 'digitalizar-protocolo-prefeitura',
    title: 'Como digitalizar o protocolo da prefeitura: por onde começar',
    description:
      'Um roteiro para prefeituras e câmaras tirarem o protocolo do papel: qual processo escolher primeiro, o que a lei pede e como preparar os servidores.',
    topic: 'Setor público',
    date: '2027-01-01',
    minutes: 3,
    cover: 'protocolo',
    keywords: 'protocolo digital prefeitura, processo eletrônico municipal, prefeitura sem papel, governo digital municípios, Lei 14.129',
  },
];

export const postPath = (slug: string) => `/blog/${slug}`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
