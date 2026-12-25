/**
 * ORACULOS.TS — SEO no padrão Yoast
 *
 * Regras aplicadas em todas as páginas:
 *  - Título SEO entre 30 e 60 caracteres, palavra-chave foco no início.
 *  - Meta description entre 120 e 156 caracteres, com a palavra-chave e chamada para ação.
 *  - Palavra-chave foco presente no título, na descrição, no H1 e na URL.
 *  - Dados estruturados: BreadcrumbList em todas as páginas internas, FAQPage nos oráculos.
 */

export const SITE = 'https://oraculos-ts.vercel.app';
export const MARCA = 'ORACULOS.TS';

export const TITULO_MAX = 60;
export const DESCRICAO_MIN = 120;
export const DESCRICAO_MAX = 156;

const CTAS = [
  'Consulte agora com sigilo total.',
  'Consulta por chat, com resposta na hora.',
  'Pague só os minutos usados.',
];

function cortarNaPalavra(texto: string, limite: number): string {
  if (texto.length <= limite) return texto;
  const corte = texto.slice(0, limite - 1);
  const ultimoEspaco = corte.lastIndexOf(' ');
  return `${(ultimoEspaco > limite * 0.6 ? corte.slice(0, ultimoEspaco) : corte).replace(/[\s,.;:—–-]+$/, '')}…`;
}

/** Título final: acrescenta a marca só se couber em 60 caracteres. */
export function tituloSEO(titulo: string): string {
  const limpo = String(titulo || '').replace(/\s+/g, ' ').trim();
  if (limpo.toUpperCase().includes(MARCA)) return cortarNaPalavra(limpo, TITULO_MAX);
  const comMarca = `${limpo} | ${MARCA}`;
  if (comMarca.length <= TITULO_MAX) return comMarca;
  return cortarNaPalavra(limpo, TITULO_MAX);
}

/** Meta description final entre 120 e 156 caracteres. */
export function descricaoSEO(descricao: string): string {
  let texto = String(descricao || '').replace(/\s+/g, ' ').trim();
  if (texto && !/[.!?…]$/.test(texto)) texto += '.';
  for (const cta of CTAS) {
    if (texto.length >= DESCRICAO_MIN) break;
    if ((`${texto} ${cta}`).length <= DESCRICAO_MAX) texto = `${texto} ${cta}`.trim();
  }
  return cortarNaPalavra(texto, DESCRICAO_MAX);
}

export interface ItemTrilha {
  nome: string;
  caminho: string;
}

export function breadcrumbJsonLd(itens: ItemTrilha[]): Record<string, unknown> {
  const lista = [{ nome: 'Início', caminho: '/' }, ...itens];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: lista.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nome,
      item: `${SITE}${item.caminho}`,
    })),
  };
}

export function faqJsonLd(perguntas: Array<{ pergunta: string; resposta: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: perguntas.map((p) => ({
      '@type': 'Question',
      name: p.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: p.resposta },
    })),
  };
}

// ---------------------------------------------------------------------------
// Páginas fixas
// ---------------------------------------------------------------------------

export interface SeoPagina {
  palavraChave: string;
  titulo: string;
  descricao: string;
}

export const SEO_PAGINAS: Record<string, SeoPagina> = {
  inicio: {
    palavraChave: 'consulta de tarot online',
    titulo: 'Consulta de Tarot Online e Oráculos na Hora',
    descricao:
      'Consulta de tarot online, baralho cigano, búzios, ifá e astrologia com resposta na hora, por chat. Leitura com os seus dados e o dia certo. Comece agora.',
  },
  especialistas: {
    palavraChave: 'oraculistas online',
    titulo: 'Oraculistas Online: Tarot, Búzios e Baralho Cigano',
    descricao:
      'Oraculistas online de tarot, baralho cigano, búzios, astrologia e numerologia. Veja o perfil, o valor por minuto e escolha com quem abrir o jogo agora.',
  },
  oraculos: {
    palavraChave: 'oráculos online',
    titulo: 'Oráculos Online: Tarot, Cigano, Búzios e Mais',
    descricao:
      'Oráculos online para cada pergunta: Tarot, Baralho Cigano, Búzios, Ifá, Runas, Astrologia, Numerologia, I Ching, Cristais e Mesa Radiônica. Escolha o seu.',
  },
  blog: {
    palavraChave: 'blog de tarot e espiritualidade',
    titulo: 'Blog de Tarot, Búzios e Espiritualidade',
    descricao:
      'Blog de tarot e espiritualidade com guias de Baralho Cigano, Astrologia, Búzios, Runas, limpeza espiritual e São Cipriano, com fundamento. Leia grátis.',
  },
  comoFunciona: {
    palavraChave: 'consulta espiritual online',
    titulo: 'Como Funciona a Consulta Espiritual Online',
    descricao:
      'Veja como funciona a consulta espiritual online: cadastre seus dados natal, escolha o oraculista, compre minutos e converse por chat ou vídeo com sigilo.',
  },
  ajuda: {
    palavraChave: 'central de ajuda e privacidade',
    titulo: 'Central de Ajuda, Privacidade e LGPD',
    descricao:
      'Central de ajuda e privacidade do ORACULOS.TS: dúvidas sobre minutos, pagamentos, reembolso, segurança da conta e direitos pela LGPD. Fale com o suporte.',
  },
  trabalheConosco: {
    palavraChave: 'trabalhe como tarólogo',
    titulo: 'Trabalhe como Tarólogo e Oraculista Online',
    descricao:
      'Trabalhe como tarólogo e oraculista online no ORACULOS.TS: atenda clientes de todo o Brasil por chat e vídeo, defina sua agenda e receba repasses semanais.',
  },
};

// ---------------------------------------------------------------------------
// Oráculos
// ---------------------------------------------------------------------------

export interface SeoOraculo extends SeoPagina {
  nome: string;
  faq: Array<{ pergunta: string; resposta: string }>;
}

/** A dúvida mais procurada de cada oráculo, respondida na própria página. */
const FAQ_PROPRIA: Record<string, { pergunta: string; resposta: string }> = {
  tarot: { pergunta: 'Quantas cartas tem o Tarot?', resposta: 'São 78 cartas: 22 arcanos maiores, do Louco ao Mundo, e 56 arcanos menores, divididos em paus, copas, espadas e ouros.' },
  'baralho-cigano': { pergunta: 'Qual a diferença entre Baralho Cigano e Tarot?', resposta: 'O Baralho Cigano tem 36 cartas de figuras simples, como a Chave e o Coração, e responde de forma direta sobre o dia a dia. O Tarot tem 78 arcanos e aprofunda mais a situação.' },
  astrologia: { pergunta: 'Preciso saber a hora em que nasci?', resposta: 'Não é obrigatório. Com a data já se lê o Sol, a Lua e os planetas. A hora e a cidade de nascimento são necessárias para o Ascendente e as casas.' },
  numerologia: { pergunta: 'Uso o nome de solteira ou o de casada?', resposta: 'O nome completo da certidão de nascimento é a base do mapa. O nome de casada mostra uma influência a mais, mas não substitui o de nascimento.' },
  buzios: { pergunta: 'Quantos búzios são usados no jogo?', resposta: 'O jogo mais comum no Brasil usa 16 búzios, o merindilogun. O número de búzios abertos em cada caída indica o odù que responde.' },
  ifa: { pergunta: 'Quantos odùs tem Ifá?', resposta: 'São 256 odùs: 16 principais, os Ojú Odù, e 240 combinados, os Ọmọ Odù. Cada um traz itans, conselhos e caminhos.' },
  runas: { pergunta: 'Quantas runas tem o futhark antigo?', resposta: 'São 24 runas, divididas em três grupos de oito, chamados ættir. Muitos jogos modernos têm uma pedra em branco, que não faz parte do alfabeto antigo.' },
  'i-ching': { pergunta: 'O que são as linhas mutáveis?', resposta: 'São as linhas que estão em transformação. Elas trazem um conselho próprio e formam um segundo hexagrama, que mostra para onde a situação caminha.' },
  cristais: { pergunta: 'Como limpar e energizar um cristal?', resposta: 'A defumação e a luz da lua servem para quase todos. Água e sal estragam pedras como selenita, pirita e malaquita, por isso convém conferir antes.' },
  'mesa-radionica': { pergunta: 'Mesa radiônica pode ser feita à distância?', resposta: 'Sim. O trabalho usa o nome completo e a data de nascimento da pessoa como testemunho, sem necessidade de presença. Ela não substitui tratamento médico ou psicológico.' },
  'sao-cipriano': { pergunta: 'Quantas cartas tem o oráculo de São Cipriano?', resposta: 'São 40 cartas do baralho ibérico, sem os oitos, noves e dez. Cada uma tem um dizer antigo, e as cartas são lidas juntas, em cruz.' },
};

function faqPadrao(slug: string, nome: string): SeoOraculo['faq'] {
  return [
    FAQ_PROPRIA[slug],
    {
      pergunta: `Como é a consulta de ${nome}?`,
      resposta: `Você informa seu nome completo de nascimento e sua data de nascimento, faz a pergunta e o oraculista abre a leitura na hora, cruzando seus dados natal com a energia do dia da consulta.`,
    },
    {
      pergunta: `Posso perguntar sobre outra pessoa na consulta de ${nome}?`,
      resposta:
        'Sim. Informe o nome completo e a data de nascimento da pessoa. A leitura diferencia amor, sociedade, emprego, família e contratação.',
    },
    {
      pergunta: `Quanto custa a consulta de ${nome}?`,
      resposta:
        'A consulta é cobrada por minuto a partir de pacotes de minutos pagos pelo Mercado Pago. Cada oraculista mostra o valor por minuto no perfil.',
    },
  ];
}

const BASE_ORACULOS: Record<string, { nome: string; palavraChave: string; titulo: string; descricao: string }> = {
  tarot: {
    nome: 'Tarot',
    palavraChave: 'tarot online',
    titulo: 'Tarot Online: Consulta de Tarot com 78 Arcanos',
    descricao:
      'Tarot online com os 78 arcanos para amor, trabalho e dinheiro. Leitura com seus dados natal e a energia do dia. Respostas claras e sigilo total.',
  },
  'baralho-cigano': {
    nome: 'Baralho Cigano',
    palavraChave: 'baralho cigano online',
    titulo: 'Baralho Cigano Online: Consulta Lenormand',
    descricao:
      'Baralho cigano online com as 36 cartas Lenormand: respostas rápidas e diretas sobre amor, traição, emprego e dinheiro. Faça a sua pergunta agora.',
  },
  astrologia: {
    nome: 'Astrologia',
    palavraChave: 'mapa astral online',
    titulo: 'Mapa Astral Online e Consulta de Astrologia',
    descricao:
      'Mapa astral online com leitura na hora: signo, ascendente, trânsitos e sinastria amorosa a partir da sua data, hora e cidade de nascimento. Consulte já.',
  },
  numerologia: {
    nome: 'Numerologia',
    palavraChave: 'numerologia online',
    titulo: 'Numerologia Online: Mapa do Nome e Data',
    descricao:
      'Numerologia online pelo nome de solteiro e data de nascimento: caminho de vida, ano pessoal, dias favoráveis e compatibilidade. Descubra seus números agora.',
  },
  buzios: {
    nome: 'Búzios',
    palavraChave: 'jogo de búzios online',
    titulo: 'Jogo de Búzios Online: Odùs e Orixás',
    descricao:
      'Jogo de búzios online com os 16 odùs: o recado dos Orixás sobre caminhos, amor, proteção e prosperidade. Atendimento na hora, com sigilo e respeito.',
  },
  ifa: {
    nome: 'Ifá',
    palavraChave: 'consulta de ifá online',
    titulo: 'Consulta de Ifá Online: Os Odùs do Destino',
    descricao:
      'Consulta de Ifá online com os Odùs sagrados: orientação sobre destino, Orí, caminhos abertos e bloqueios, com a sabedoria ancestral iorubá. Agende agora.',
  },
  runas: {
    nome: 'Runas',
    palavraChave: 'runas online',
    titulo: 'Runas Online: Consulta de Runas Nórdicas',
    descricao:
      'Runas online com o Futhark antigo: leitura direta sobre decisões, proteção, conflitos e superação, com as 24 pedras. Faça sua pergunta agora.',
  },
  'i-ching': {
    nome: 'I Ching',
    palavraChave: 'i ching online',
    titulo: 'I Ching Online: Consulta dos 64 Hexagramas',
    descricao:
      'I Ching online com os 64 hexagramas e linhas mutáveis: saiba o momento certo de agir em mudanças de vida, negócios e relações. Faça a sua consulta.',
  },
  cristais: {
    nome: 'Cristais',
    palavraChave: 'oráculo dos cristais',
    titulo: 'Oráculo dos Cristais: Leitura Energética Online',
    descricao:
      'Oráculo dos cristais online: leitura dos seus campos emocional, mental, material e espiritual, com o cristal certo para o seu momento. Consulte agora.',
  },
  'mesa-radionica': {
    nome: 'Mesa Radiônica',
    palavraChave: 'mesa radiônica online',
    titulo: 'Mesa Radiônica Online: Análise Energética',
    descricao:
      'Mesa radiônica online: análise dos sete campos energéticos, bloqueios e prioridades com orientação prática para destravar sua vida. Consulte agora.',
  },
  'sao-cipriano': {
    nome: 'Oráculo de São Cipriano',
    palavraChave: 'cartas de são cipriano',
    titulo: 'Cartas de São Cipriano Online: Oráculo do Bruxo',
    descricao:
      'Cartas de São Cipriano online: a cruz do feiticeiro e a cartomancia cruzada do Grande Livro de São Cipriano, com o baralho de 40 cartas. Consulte o bruxo.',
  },
};

export function seoOraculo(slug: string): SeoOraculo | null {
  const base = BASE_ORACULOS[slug];
  if (!base) return null;
  return { ...base, faq: faqPadrao(slug, base.nome) };
}

/** Categoria do blog que combina com cada oráculo (links entre as páginas). */
export const CATEGORIA_DO_ORACULO: Record<string, string> = {
  tarot: 'tarot', 'baralho-cigano': 'cigano', astrologia: 'astrologia', numerologia: 'numerologia', buzios: 'buzios', ifa: 'buzios',
  runas: 'runas', 'mesa-radionica': 'mesaradionica', cristais: 'limpeza', 'i-ching': 'tarot', 'sao-cipriano': 'saocipriano',
};

/** Capa de cada oráculo (1200x630), usada na página e no compartilhamento. */
export const capaDoOraculo = (slug: string): string => `/brand/oraculos/${slug}.jpg`;

export const SLUGS_ORACULOS = Object.keys(BASE_ORACULOS);
