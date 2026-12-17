// Parceiros, premiações e notícias. Para incluir um novo parceiro ou notícia,
// adicione um item na lista correspondente e coloque a imagem em public/img/.

export type Partner = {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  url: string;
  role: string;
};

export const partners: Partner[] = [
  {
    id: 'cientec',
    name: 'CIENTEC RR',
    fullName: 'Centro de Inovação, Empreendedorismo e Tecnologia de Roraima',
    logo: '/img/parceiros/cientec.png',
    logoWidth: 420,
    logoHeight: 125,
    url: 'https://cientecrr.com.br',
    role: 'Instituto de Roraima com quem desenvolvemos o projeto Comercial 360.',
  },
  {
    id: 'abdi',
    name: 'ABDI',
    fullName: 'Agência Brasileira de Desenvolvimento Industrial',
    logo: '/img/parceiros/abdi.png',
    logoWidth: 360,
    logoHeight: 184,
    url: 'https://www.abdi.com.br',
    role: 'Responsável pelo concurso E-commerce.BR, que selecionou o Comercial 360.',
  },
  {
    id: 'mdic',
    name: 'MDIC',
    fullName: 'Ministério do Desenvolvimento, Indústria, Comércio e Serviços',
    logo: '/img/parceiros/mdic.png',
    logoWidth: 720,
    logoHeight: 143,
    url: 'https://www.gov.br/mdic',
    role: 'Ministério que, com a ABDI, premiou as iniciativas do E-commerce.BR.',
  },
  {
    id: 'sebrae',
    name: 'Sebrae',
    fullName: 'Serviço Brasileiro de Apoio às Micro e Pequenas Empresas',
    logo: '/img/parceiros/sebrae.svg',
    logoWidth: 600,
    logoHeight: 324,
    url: 'https://sebrae.com.br',
    role: 'Apoio ao empreendedorismo e aos pequenos negócios.',
  },
];

export const mainAward = {
  title: 'Comercial 360 entre as oito soluções premiadas no E-commerce.BR',
  promoter: 'ABDI e do MDIC',
  date: '8 de dezembro de 2026',
  place: 'Evento Indústria 5.0, Brasília (DF)',
  summary:
    'O Comercial 360 – Inteligência Digital, projeto liderado por Josiel Barros, fundador da PLAGE System, e pela economista Luci Campelo, desenvolvido com o CIENTEC RR, foi uma das oito iniciativas de todo o país selecionadas no concurso E-commerce.BR, da Agência Brasileira de Desenvolvimento Industrial.',
  details: [
    'Único projeto de Roraima entre os selecionados para a implementação piloto.',
    'Vai atender gratuitamente 80 micro e pequenas empresas, com piloto previsto para 2027.',
    'Foco em levar inteligência digital e comércio eletrônico para pequenos negócios.',
  ],
  photo: {
    src: '/img/reconhecimentos/premiacao-trofeu.webp',
    width: 1100,
    height: 975,
    alt: 'Josiel Barros, da PLAGE System, e Luci Campelo seguram o troféu do E-commerce.BR ao lado do banner do CIENTEC RR',
    credit: 'Foto: arquivo pessoal',
  },
};

export type PressItem = {
  id: string;
  outlet: string;
  date: string;
  title: string;
  excerpt: string;
  url: string;
  image: { src: string; width: number; height: number; alt: string; credit: string };
};

export const press: PressItem[] = [
  {
    id: 'folha-bv',
    outlet: 'Folha de Boa Vista',
    date: '11/12/2026',
    title: 'Projeto de Roraima está entre oito iniciativas nacionais selecionadas para impulsionar pequenos negócios',
    excerpt:
      'A reportagem conta como o Comercial 360, desenvolvido pelo CIENTEC RR e liderado por Josiel Barros e Luci Campelo, foi escolhido no concurso nacional da ABDI.',
    url: 'https://www.folhabv.com.br/inovacao-e-tech/projeto-de-roraima-esta-entre-oito-iniciativas-nacionais-selecionadas-para-impulsionar-pequenos-negocios/',
    image: {
      src: '/img/reconhecimentos/premiacao-abdi.webp',
      width: 800,
      height: 1176,
      alt: 'Josiel Barros e Luci Campelo em frente ao prédio da ABDI, em Brasília',
      credit: 'Foto: arquivo pessoal',
    },
  },
  {
    id: 'abdi',
    outlet: 'ABDI',
    date: '08/12/2026',
    title: 'ABDI e MDIC premiam soluções que impulsionam o comércio eletrônico de pequenos negócios',
    excerpt:
      'Notícia oficial da cerimônia de premiação do E-commerce.BR, realizada durante o evento Indústria 5.0, em Brasília.',
    url: 'https://www.abdi.com.br/abdi-e-mdic-premiam-solucoes-que-impulsionam-o-comercio-eletronico-de-pequenos-negocios/',
    image: {
      src: '/img/reconhecimentos/cerimonia-ecommerce-br.webp',
      width: 1200,
      height: 800,
      alt: 'Premiados do concurso E-commerce.BR reunidos no palco da cerimônia em Brasília',
      credit: 'Foto: ABDI',
    },
  },
];
