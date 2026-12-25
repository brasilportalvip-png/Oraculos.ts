/**
 * A mesa que o atendente vê e o que procurar no livro para cada peça que saiu.
 * Aqui só entram nomes e posições: o sentido de cada carta, odù, runa, hexagrama, signo ou número
 * vem do livro do Cérebro. Cristais e mesa radiônica, que o livro não traz como jogo, levam também
 * a leitura da casa.
 */
import { calcularNumerologia } from '../../src/oraculos/numerologyEngine.js';
import { ifaOdu } from '../../src/oraculos/ifaEngine.js';
import { mapaAstral, signoDe, type MapaAstral } from '../../src/oraculos/efemerides.js';
import type { Lugar } from '../../src/oraculos/lugar.js';
import type { OracleRawResult } from '../../src/types/spiritual.js';
import { chapterOf, oracleBookQuestions, type BookQuestion } from '../services/bookContextService.js';

export interface PessoaDaMesa {
  nome: string;
  /** AAAA-MM-DD */
  nascimento: string;
  hora?: string | null;
  lugar?: Lugar | null;
}
/** Uma peça que saiu e os nomes pelos quais a resposta pode chamá-la. */
export interface Peca { titulo: string; nomes: string[] }
export interface MesaAberta { texto: string; perguntas: BookQuestion[]; pecas: Peca[] }

const doJogo = (raw: OracleRawResult) => oracleBookQuestions(raw, '');
/** Seção com o título que começa assim, dentro do capítulo. */
const secaoDe = (query: string, chapter: RegExp, start: RegExp, take: number): BookQuestion => ({ query, wholeSection: { chapter, start }, take });

/** Quedas em português, como o livro escreve. */
const QUEDAS = ['', 'Okanran', 'Ejiokô', 'Etaogundá', 'Irossun', 'Oxé', 'Obará', 'Odi', 'Ejionilé', 'Ossá', 'Ofun', 'Owarin', 'Ejilaxeborá', 'Ejiologbon', 'Iká', 'Obeogundá', 'Aláfia'];

const OUTROS_NOMES: Record<string, string[]> = {
  'A Sacerdotisa': ['Papisa'], 'A Papisa': ['Sacerdotisa'], 'O Hierofante': ['Papa'], 'O Papa': ['Hierofante'], 'O Eremita': ['Ermitão'], 'O Ermitão': ['Eremita'],
  'Os Enamorados': ['Namorados', 'Amantes'], 'Os Namorados': ['Enamorados', 'Amantes'], 'A Casa de Deus': ['Torre'], 'A Roda da Fortuna': ['Roda da Fortuna'],
};
const NUMEROS: Record<string, string> = { '2': 'Dois', '3': 'Três', '4': 'Quatro', '5': 'Cinco', '6': 'Seis', '7': 'Sete', '8': 'Oito', '9': 'Nove', '10': 'Dez' };
function outrosNomes(nome: string): string[] {
  const n = /^(\d+)( de .+)$/.exec(nome);
  return [
    ...(OUTROS_NOMES[nome] || []),
    ...(n ? [`${NUMEROS[n[1]]}${n[2]}`] : []),
    ...(/^Rainha/.test(nome) ? [nome.replace('Rainha', 'Dama')] : []),
    ...(/^Dama/.test(nome) ? [nome.replace('Dama', 'Rainha')] : []),
  ];
}

function tarot(r: any): MesaAberta {
  const t = r.tarot;
  const casas: Array<[string, any]> = [
    ['A raiz da questão', t.passado], ['A força que atua agora', t.presente], ['O desfecho indicado', t.tendencia],
    ['O obstáculo', t.obstaculo], ['O conselho', t.conselho], ['A energia oculta', t.energiaOculta],
  ];
  const cartas = casas.filter(([, c]) => c?.nome);
  return {
    texto: cartas.map(([casa, c]) => `- ${casa}: ${c.nome}`).join('\n'),
    perguntas: [
      ...doJogo({ tarotSpread: cartas.map(([, c]) => ({ card: { name: c.nome } })) }),
      chapterOf('As regras de leitura arcanos maiores figuras naipe prazos agravantes atenuantes', /^As regras de leitura/i, 1),
    ],
    pecas: cartas.map(([casa, c]) => ({ titulo: `${casa}: ${c.nome}`, nomes: [c.nome, ...outrosNomes(c.nome)] })),
  };
}

const CASAS_CIGANAS: Record<string, string> = {
  energiaCentral: 'A energia central', passado: 'A raiz da questão', presente: 'O que atua agora', tendencia: 'O desfecho indicado',
  obstaculo: 'O obstáculo', caminho: 'O caminho favorável', conselho: 'O conselho',
};
const CIGANOS: Record<string, string[]> = {
  'As Estrelas': ['Estrela'], 'A Serpente': ['Cobra'], 'A Cobra': ['Serpente'], 'O Cão': ['Cachorro'], 'O Cachorro': ['Cão'], 'Os Ratos': ['Rato'], 'O Rato': ['Ratos'], 'Os Caminhos': ['Caminho'], 'O Buquê': ['Flores', 'Buquê'],
};
function baralhoCigano(r: any): MesaAberta {
  const casas = Object.entries(r.leitura as Record<string, any>).filter(([, p]) => p?.carta?.nome);
  return {
    texto: casas.map(([id, p]) => `- ${CASAS_CIGANAS[id] || p.titulo}: carta ${p.carta.numero}, ${p.carta.nome}`).join('\n'),
    perguntas: [
      // Cada carta pelo número na tabela das 36, e o capítulo dos sentidos ampliados inteiro.
      ...casas.map(([, p]): BookQuestion => {
        const { numero, nome } = p.carta;
        const nomes = nome === 'As Estrelas' ? [nome, 'A Estrela'] : [nome];
        return {
          query: `${numero} ${nomes.join(' ')} As 36 cartas nome brasileiro original carta comum principal`,
          names: nomes, line: new RegExp(`^•?\\s*${numero}\\s+(—\\s*)?(O|A|Os|As)\\s`), topic: /^as 36 cartas/i, take: 1,
        };
      }),
      chapterOf('Os sentidos ampliados de cada carta Trevo sorte breve Chicote briga discussão Pássaros conversas fofocas Anel compromisso', /^Os sentidos ampliados/i, 10),
      chapterOf('As leis da leitura em par em linha primeira carta assunto segunda adjetivo', /^As leis da leitura/i, 1),
      chapterOf('As cartas boas as ruins e as neutras', /^As cartas boas/i, 1),
      chapterOf('prazos aproximados Cavaleiro poucos dias Pássaros dias Foice de repente Árvore anos Montanha Âncora demora Estrela à noite', /^O tempo pelas cartas/i, 1),
    ],
    pecas: casas.map(([id, p]) => ({ titulo: `${CASAS_CIGANAS[id] || p.titulo}: ${p.carta.nome}`, nomes: [p.carta.nome, ...(CIGANOS[p.carta.nome] || [])] })),
  };
}

const CASAS_DAS_RUNAS: Record<string, string> = { origem: 'A raiz da situação', presente: 'O que atua agora', tendencia: 'O desfecho indicado' };
function runas(r: any): MesaAberta {
  const casas = Object.entries(r.leitura as Record<string, any>).filter(([, p]) => p?.runa?.nome);
  return {
    texto: casas.map(([id, p]) => `- ${CASAS_DAS_RUNAS[id] || p.titulo}: runa ${p.runa.nome} (${p.runa.simbolo})${p.invertida ? ', invertida' : ''}`).join('\n'),
    perguntas: [
      ...casas.map(([, p]): BookQuestion => ({
        query: `runa Nº: ${p.runa.numero} ${p.runa.simbolo} ${p.runa.nome} tradução real sentido oracular`,
        names: [p.runa.nome],
        line: new RegExp(`Nº: ${p.runa.numero} — Runa`),
        topic: /24 runas do futhark/i,
        take: 1,
      })),
      chapterOf('poemas rúnicos Fehu Ūr Þurs Ós Rád Cén riqueza auroque espinho cavalgada tocha', /^O que dizem os poemas r[uú]nicos/i, 2),
      ...(casas.some(([, p]) => p.invertida) ? [chapterOf('A runa invertida merkstave', /^A runa invertida/i, 1)] : []),
    ],
    pecas: casas.map(([id, p]) => ({ titulo: `${CASAS_DAS_RUNAS[id] || p.titulo}: ${p.runa.nome}`, nomes: [p.runa.nome, p.runa.simbolo] })),
  };
}

const OUTRAS_QUEDAS: Record<number, string[]> = {
  1: ['Okaran', 'Ọ̀kànràn'], 2: ['Ejioko', 'Eji Oko'], 3: ['Ogundá', 'Ẹ̀tàògúndá'], 4: ['Iroso', 'Ìrosùn'], 5: ['Ọ̀ṣẹ́', 'Oshe'], 6: ['Ọ̀bàrà'], 7: ['Odí'], 8: ['Ejionile', 'Ejiogbe', 'Èjì Ogbè', 'Èjìonílẹ̀'],
  9: ['Osá', 'Ọ̀sá'], 10: ['Òfún', 'Ofum'], 11: ['Owonrin', 'Ọ̀wọ́nrín'], 12: ['Ejila'], 13: ['Ologbon'], 14: ['Ìká'], 15: ['Ogbe Ogunda', 'Ọ̀bẹ̀ògúndá'], 16: ['Aláfia', 'Alafia', 'Ejibê'],
};
function quedas(lista: Array<[string, number]>): MesaAberta {
  const vistas = new Set<number>();
  const perguntas = lista.flatMap(([, n]) => (vistas.has(n) ? [] : (vistas.add(n), doJogo({ buzios: { openCount: n, oduName: QUEDAS[n] } }))));
  return {
    texto: [
      ...lista.map(([casa, n]) => `- ${casa}: ${n} ${n === 1 ? 'búzio aberto' : 'búzios abertos'}, odù ${QUEDAS[n]}`),
      ...(new Set(lista.map(([, n]) => n)).size < lista.length ? ['O odù que se repetiu na mesa reforça o recado.'] : []),
    ].join('\n'),
    perguntas: [...perguntas, chapterOf('A leitura das caídas juntas primeiro odu principal segundo completa', /^A leitura das ca[ií]das juntas/i, 1)],
    pecas: lista.map(([casa, n]) => ({ titulo: `${casa}: ${QUEDAS[n]}`, nomes: [QUEDAS[n], ...(OUTRAS_QUEDAS[n] || [])] })),
  };
}
const buzios = (r: any) => quedas([['Caída principal', r.buzios.principal.queda], ['Caída que completa', r.buzios.complementar.queda], ['O que pede cuidado', r.buzios.alerta.queda]]);

function ifa(r: any): MesaAberta {
  // Os 256 odùs: perna direita e perna esquerda do opelê
  const casas = ['Odù principal', 'Odù que completa', 'O que pede cuidado'];
  const nomes = (r.opele as Array<{ direita: number; esquerda: number }>).map((o, k) => [casas[k], ifaOdu(o.direita, o.esquerda)] as const);
  return {
    texto: nomes.map(([casa, o]) => `- ${casa}: ${o.name}`).join('\n'),
    perguntas: nomes.flatMap(([, o]) => doJogo({ ifa: o })),
    pecas: nomes.map(([casa, o]) => ({ titulo: `${casa}: ${o.name}`, nomes: [o.name, ...(o.name === 'Èjì Ogbè' ? ['Ogbè Méjì', 'Ejiogbe'] : [])] })),
  };
}

function iChing(r: any): MesaAberta {
  const lado = (h: any) => {
    const [above, below] = String(h.estrutura).split(' sobre ');
    return { number: h.numero, name: h.nome, above, below };
  };
  const mutaveis: number[] = r.linhasMutaveis.map((l: any) => l.posicao);
  const segundo = mutaveis.length ? lado(r.hexagramaTransformado) : null;
  const h = lado(r.hexagramaPrincipal);
  return {
    texto: [
      `- Hexagrama: ${h.number}, ${h.name} (${h.above} sobre ${h.below})`,
      ...(segundo
        ? [`- Linhas em mutação, contadas de baixo para cima: ${mutaveis.join(', ')}. Valem as frases destas linhas do hexagrama ${h.number}.`, `- Caminha para o hexagrama ${segundo.number}, ${segundo.name}`]
        : ['- Nenhuma linha em mutação: a situação está firme e vale o hexagrama inteiro.']),
    ].join('\n'),
    perguntas: [
      ...doJogo({ moedas: { hexagram: h, second: segundo, changing: mutaveis } }).filter((q) => !/três moedas/.test(q.query)),
      chapterOf('Os oito trigramas Céu Terra Trovão Água Montanha Vento Fogo Lago', /^Os oito trigramas/i, 1),
    ],
    pecas: [
      { titulo: `Hexagrama ${h.number}: ${h.name}`, nomes: [h.name.replace(/\s*\(.*$/, ''), `hexagrama ${h.number}`] },
      ...(segundo ? [
        { titulo: `Linhas em mutação: ${mutaveis.join(', ')}`, nomes: ['linha', 'linhas'] },
        { titulo: `Caminha para ${segundo.number}: ${segundo.name}`, nomes: [segundo.name.replace(/\s*\(.*$/, ''), `hexagrama ${segundo.number}`] },
      ] : []),
    ],
  };
}

function saoCipriano(r: any): MesaAberta {
  const combinacoes = (r.combinacoes as any[]) || [];
  return {
    texto: [
      `Jogo: ${r.metodo.nome}. As cartas se leem na ordem, formando frase.`,
      ...r.leitura.map((l: any) => `- ${l.titulo}: ${l.carta.nome}, que diz "${l.significado.original}"`),
      `Frase da mesa: ${r.fraseAoEstiloDoLivro}`,
      ...combinacoes.map((c) => `Combinação que o livro ensina: ${c.original}`),
    ].join('\n'),
    perguntas: r.sistema === 'cruzada'
      ? [chapterOf('A cartomancia cruzada usada por São Cipriano baralho de 40 cartas figuras exemplos', /^A cartomancia cruzada/i, 5)]
      : [
          chapterOf('Capítulo VIII o sistema de deitar as cartas de São Cipriano ouros espadas copas paus', /^Cap[ií]tulo VIII: o sistema de deitar/i, 4),
          secaoDe('Poderes ocultos V As cartas tal qual as deitava São Cipriano', /^Poderes ocultos/i, /^V\. As cartas/i, 2),
        ],
    pecas: r.leitura.map((l: any) => ({ titulo: `${l.titulo}: ${l.carta.nome}`, nomes: [l.carta.nome, ...outrosNomes(l.carta.nome)] })),
  };
}

/** Como o livro chama a mesma pedra. */
const PEDRAS: Record<string, string[]> = {
  'Quartzo Transparente': ['Cristal de rocha', 'Quartzo branco'], 'Quartzo Verde': ['Quartzo-verde'], 'Olho de Tigre': ['Olho-de-tigre'], 'Pedra da Lua': ['Pedra-da-lua'], 'Pedra do Sol': ['Pedra-do-sol'], 'Lápis-Lazúli': ['Lápis lazúli'],
};
function cristais(r: any): MesaAberta {
  const casas = Object.values(r.leitura as Record<string, any>).filter((p) => p?.cristal?.nome);
  return {
    texto: casas.map((p) => `- ${p.titulo}: ${p.cristal.nome} (${p.cristal.cor}). Leitura da casa: ${p.cristal.significado} Pede: ${p.cristal.conselho}`).join('\n'),
    perguntas: [
      chapterOf('Os cristais e os signos pedra principal o que ela faz', /^Os cristais e os signos/i, 3),
      chapterOf('Os cristais dos elementais fogo água terra ar como energizar', /^Os cristais dos elementais/i, 2),
      chapterOf('As correspondências mágicas dos perfumes cores pedras e metais', /^As correspond[eê]ncias m[aá]gicas dos perfumes/i, 2),
      chapterOf('A magia das pedras e dos cristais', /^A MAGIA DAS PEDRAS E DOS CRISTAIS/i, 1),
      chapterOf('O primeiro cristal limpeza energização', /^O primeiro cristal/i, 1),
      chapterOf('Os cristais na magia', /^Os cristais na magia/i, 2),
      chapterOf('Como programar um cristal usos diversos', /^Como programar um cristal/i, 2),
      // A pedra que saiu, onde mais o livro falar dela
      ...casas.map((p): BookQuestion => ({ query: `${p.cristal.nome} pedra cristal correspondência proteção`, names: [p.cristal.nome, ...(PEDRAS[p.cristal.nome] || [])], take: 1 })),
    ],
    pecas: casas.map((p) => ({ titulo: `${p.titulo}: ${p.cristal.nome}`, nomes: [p.cristal.nome, ...(PEDRAS[p.cristal.nome] || [])] })),
  };
}

function mesaRadionica(r: any): MesaAberta {
  const campos = Object.values(r.campos as Record<string, any>).filter((c) => c?.nome);
  return {
    texto: campos
      .map((c) => `- ${c.nome}: ${c.percentual} de 100. ${c.indicadorPrincipal.nome}: ${c.indicadorPrincipal.descricao}${c.indicadorComplementar ? ` Junto: ${c.indicadorComplementar.nome}.` : ''} Pede: ${c.indicadorPrincipal.conselho}`)
      .join('\n'),
    perguntas: [
      chapterOf('Os chakras sete centros de energia', /^Os chakras/i, 1),
      chapterOf('A aura', /^A aura$/i, 1),
      chapterOf('A radiestesia pêndulo', /^A radiestesia/i, 1),
      chapterOf('O pêndulo radiestesia como se usa os costumes', /^O p[eê]ndulo \(radiestesia\)/i, 4),
      secaoDe('A magia negra e o ataque das trevas os recursos contra o ataque', /^A magia negra e o ataque/i, /^(Os recursos contra|M[eé]todo E)/i, 2),
      chapterOf('A magia das cores', /^A MAGIA DAS CORES/i, 2),
    ],
    pecas: campos.map((c) => ({ titulo: `${c.nome}: ${c.indicadorPrincipal.nome}`, nomes: [c.nome, String(c.nome).replace(/^Campo\s+/i, ''), c.indicadorPrincipal.nome] })),
  };
}

const posicaoEmTexto = (p: MapaAstral['posicoes'][number], casa?: number) => `- ${p.astro} em ${p.signo}${p.retrogrado ? ', retrógrado' : ''}${casa ? `, casa ${casa}` : ''}`;
function astrologia(p: PessoaDaMesa): MesaAberta {
  const m = mapaAstral(p.nascimento, p.hora, p.lugar);
  const signo = (a: string) => m.posicoes.find((x) => x.astro === a)!.signo;
  const luaCerta = m.horaConhecida || m.luaPossivel.length < 2;
  const ascendente = m.casas ? signoDe(m.casas.ascendente).signo : null;
  const noSigno = (corpo: string, s: string): BookQuestion => ({
    query: `${corpo} em ${s} como sente o que a acalma signo Sol Ascendente`, names: [s], topic: /lua e o ascendente|lua em cada signo|lua nos signos/i, take: 1,
  });
  const outros = [...new Set(m.posicoes.filter((x) => ['Mercúrio', 'Vênus', 'Marte', 'Júpiter', 'Saturno'].includes(x.astro)).map((x) => x.signo))];
  const perguntas = [
    ...[signo('Sol'), ...outros].flatMap((sunSign) => doJogo({ astrology: { sunSign } })),
    ...(luaCerta ? [noSigno('Lua', signo('Lua'))] : []),
    ...(ascendente ? [noSigno('Ascendente', ascendente), chapterOf('As doze casas nome tradicional assuntos', /^As doze casas/i, 2)] : []),
    chapterOf('Os aspectos ângulo natureza sentido conjunção trígono quadratura', /^Os aspectos/i, 1),
    secaoDe('Entendendo a simbologia do mapa astral os planetas as forças da personalidade', /^Entendendo a simbologia do mapa/i, ascendente ? /./ : /^Os (planetas|signos)/i, 6),
    ...(ascendente ? [chapterOf('Os signos nas casas primeira casa Áries segunda casa Touro o signo que ocupa cada casa mostra como', /^Os signos nas casas/i, 4)] : []),
  ];
  const vistas = new Set<string>();
  return {
    texto: [
      ...m.posicoes.filter((x) => luaCerta || x.astro !== 'Lua').map((x) => posicaoEmTexto(x, m.casas?.casaDoAstro[x.astro])),
      ...(luaCerta ? [] : [`- Lua: naquele dia ela passou por ${m.luaPossivel.join(' e ')}; só a hora de nascimento diz em qual estava. Não escolha um dos dois.`]),
      ascendente ? `- Ascendente em ${ascendente} (nascimento em ${p.lugar!.nome} - ${p.lugar!.uf})` : `- Ascendente e casas: falta ${[m.horaConhecida ? '' : 'a hora', p.lugar ? '' : 'a cidade e o estado'].filter(Boolean).join(' e ')} de nascimento. Peça isso com carinho e não diga nenhum Ascendente.`,
      `- Elemento mais forte: ${m.elementoDominante}; mais fraco: ${m.elementoFraco}`,
      ...(m.aspectos.length ? [`- Aspectos: ${m.aspectos.slice(0, 6).map((a) => `${a.a} em ${a.tipo} com ${a.b}`).join('; ')}`] : []),
    ].join('\n'),
    perguntas: perguntas.filter((q) => !vistas.has(q.query) && vistas.add(q.query)),
    pecas: [
      ...m.posicoes.filter((x) => luaCerta || x.astro !== 'Lua').map((x) => ({ titulo: `${x.astro} em ${x.signo}`, nomes: [x.astro] })),
      ...(ascendente ? [{ titulo: `Ascendente em ${ascendente}`, nomes: ['Ascendente'] }] : []),
    ],
  };
}

function numerologia(p: PessoaDaMesa, anoCorrente: number): MesaAberta {
  const n = calcularNumerologia(p.nome, p.nascimento, anoCorrente);
  const dia = Number(p.nascimento.slice(8));
  return {
    texto: [
      `- Destino (Caminho de Vida): ${n.destino}`, `- Expressão: ${n.expressao}`, `- Motivação (Alma): ${n.motivacao}`, `- Impressão (Personalidade): ${n.impressao}`,
      `- Dia de nascimento: ${n.diaDeNascimento}`, `- Maturidade: ${n.maturidade}`,
      `- Lições cármicas: ${n.licoes.join(', ') || 'nenhuma, todos os números estão no nome'}`,
      `- Dívidas cármicas: ${n.dividas.join(', ') || 'nenhuma'}`,
      `- Ano pessoal em ${anoCorrente}: ${n.anoPessoal}`,
      `- Desafios: ${n.desafios.join(', ')}`,
    ].join('\n'),
    perguntas: [
      ...doJogo({ numerology: { lifePathNumber: n.destino } }),
      // "O dia em que nascemos", a numerologia do próprio Cipriano
      { query: `A numerologia de Cipriano o dia em que nascemos caráter cuidados profissões dia ${dia}`, wholeSection: { chapter: /^A numerologia de Cipriano/i, start: /./, keep: new RegExp(`(^|\\n)\\s*${dia} — `) }, take: 1 },
      // Idealidade, expressão, destino, lição de vida, desafio, ano pessoal e o que falta no nome, número por número
      secaoDe('Os significados dos números idealidade expressão destino lição de vida desafio ausência no nome', /^A numerologia \(continua/i, /^Os significados dos números/i, 7),
      secaoDe('Os números fatais cármicos 13 14 16 19 e os positivos dármicos', /^A numerologia \(continua/i, /^Os números .fatais/i, 1),
    ],
    pecas: [
      { titulo: `Destino: ${n.destino}`, nomes: ['Destino', 'Caminho de Vida'] },
      { titulo: `Expressão: ${n.expressao}`, nomes: ['Expressão'] },
      { titulo: `Motivação: ${n.motivacao}`, nomes: ['Motivação', 'Alma'] },
      { titulo: `Impressão: ${n.impressao}`, nomes: ['Impressão', 'Personalidade'] },
      { titulo: `Dia de nascimento: ${n.diaDeNascimento}`, nomes: ['dia de nascimento', 'dia em que nasceu', 'dia em que você nasceu', 'nasceu no dia', 'nasceu num dia', 'nasceu em um dia'] },
      { titulo: `Maturidade: ${n.maturidade}`, nomes: ['Maturidade'] },
      { titulo: `Lições cármicas: ${n.licoes.join(', ') || 'nenhuma'}`, nomes: ['lição', 'lições'] },
      ...(n.dividas.length ? [{ titulo: `Dívidas cármicas: ${n.dividas.join(', ')}`, nomes: ['dívida', 'dívidas'] }] : []),
      { titulo: `Ano pessoal: ${n.anoPessoal}`, nomes: ['ano pessoal'] },
      { titulo: `Desafios: ${n.desafios.join(', ')}`, nomes: ['desafio', 'desafios'] },
    ],
  };
}

const JOGOS: Record<string, (r: any) => MesaAberta> = {
  tarot, 'baralho-cigano': baralhoCigano, runas, buzios, ifa, 'i-ching': iChing, 'sao-cipriano': saoCipriano, cristais, 'mesa-radionica': mesaRadionica,
};

/** Monta a mesa de uma pessoa: o que saiu e as perguntas ao livro sobre cada peça. */
export function abrirMesa(oraculo: string, resultado: unknown, pessoa: PessoaDaMesa, anoCorrente: number): MesaAberta {
  if (oraculo === 'astrologia') return astrologia(pessoa);
  if (oraculo === 'numerologia') return numerologia(pessoa, anoCorrente);
  const jogo = JOGOS[oraculo];
  if (!jogo || !resultado) throw new Error(`MESA_NAO_ABRIU: ${oraculo}`);
  return jogo(resultado);
}
