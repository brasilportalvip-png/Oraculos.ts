/**
 * ORACULOS.TS — Montagem completa do contexto de uma consulta
 *
 * Fórmula da leitura:
 *   dados natal do consulente
 * + dia e hora em que o jogo está sendo aberto
 * + dia do acontecimento citado na pergunta (amanhã, daqui 4 dias, sexta...)
 * + dados natal das outras pessoas envolvidas (sócio, gerente, filho, amor...)
 * + o jogo real do oráculo (embaralhado a cada consulta)
 */

import { executarOracleProfile } from '../profiles/index.js';
import {
  construirContextoTemporal,
  formatarContextoTemporalParaPrompt,
  gerarChaveTiragem,
  interpretarDataNascimento,
  type ContextoTemporal,
  type DataCivil,
} from '../temporal/temporalContext.js';
import { signoDe, instanteNascimento, longitude, ELEMENTO_DO_SIGNO } from '../../oraculos/efemerides.js';
import { analisarTerceiros, formatarTerceirosParaPrompt, type AnaliseTerceiros } from './thirdPartyEngine.js';

export interface DadosNatais {
  nomeCompleto: string;
  dataNascimento: string;
  horaNascimento?: string | null;
  cidade?: string | null;
}

export interface ContextoConsulta {
  chaveTiragem: string;
  temporal: ContextoTemporal;
  terceiros: AnaliseTerceiros;
  resumoOraculoConsulente: string;
  blocoPrompt: string;
  regrasDeLeitura: string;
}

/** Signo do Sol pelo grau do céu naquele dia (e hora, se houver); sem hora, vale o meio-dia. */
export function signoSolar(data: DataCivil, hora?: string | null): { nome: string; elemento: string } {
  const iso = `${data.ano}-${String(data.mes).padStart(2, '0')}-${String(data.dia).padStart(2, '0')}`;
  const { signo } = signoDe(longitude('Sol', instanteNascimento(iso, hora).utcMs));
  return { nome: signo, elemento: ELEMENTO_DO_SIGNO[signo] };
}

export function caminhoDeVida(data: DataCivil): number {
  let v = `${data.dia}${data.mes}${data.ano}`.split('').reduce((s, c) => s + Number(c), 0);
  while (v > 9 && v !== 11 && v !== 22 && v !== 33) {
    v = String(v)
      .split('')
      .reduce((s, c) => s + Number(c), 0);
  }
  return v;
}

const AFINIDADE_ELEMENTOS: Record<string, string> = {
  'Fogo-Fogo': 'muita energia em comum, risco de disputa de comando',
  'Fogo-Ar': 'o Ar alimenta o Fogo: ideias e ação se completam',
  'Fogo-Terra': 'impulso de um e cautela do outro: funciona com acordos claros',
  'Fogo-Água': 'intensidade emocional, exige paciência dos dois lados',
  'Terra-Terra': 'solidez e confiança, risco de rigidez',
  'Terra-Água': 'a Água nutre a Terra: parceria fértil e segura',
  'Terra-Ar': 'prática de um e ideias do outro: precisa de alinhamento',
  'Água-Água': 'sintonia emocional profunda, cuidado com a dependência',
  'Água-Ar': 'razão e emoção em lados opostos: diálogo é essencial',
  'Ar-Ar': 'comunicação fácil, falta de pé no chão às vezes',
};

function afinidade(a: string, b: string): string {
  return AFINIDADE_ELEMENTOS[`${a}-${b}`] || AFINIDADE_ELEMENTOS[`${b}-${a}`] || 'combinação neutra';
}

function normalizarChave(nome: string): string {
  return String(nome || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

function resumoDoProfile(resultado: unknown): string {
  const r = resultado as { resumoParaOraculo?: string; resumoParaMariaPadilha?: string } | null;
  return String(r?.resumoParaOraculo || r?.resumoParaMariaPadilha || '').trim();
}

/** Remove a parte de instruções do resumo (para a 2ª pessoa só interessa o jogo). */
function somenteOJogo(resumo: string, limite = 2200): string {
  const corte = resumo.search(/INSTRU[CÇ][OÕ]ES|REGRAS OBRIGAT|ORIENTA[CÇ][AÃ]O PARA A VOZ/i);
  const base = (corte > 0 ? resumo.slice(0, corte) : resumo)
    .split('\n')
    .filter((l) => l.trim() && !/^[═=─-]{3,}$/.test(l.trim()))
    .join('\n');
  return base.length > limite ? `${base.slice(0, limite)}…` : base;
}

export const REGRAS_DE_LEITURA = `PADRÃO DE EXCELÊNCIA DA LEITURA (obrigatório)
1. O jogo é real. Fale do que saiu na mesa como fato ("saiu o Sol", "caiu Oxum na frente", "a runa Fehu veio de pé"). A magia nunca é quebrada.
2. NUNCA comece falando de passado, presente ou futuro e NUNCA organize a resposta em blocos "Passado / Presente / Futuro". A interpretação do jogo já é a resposta: abra respondendo diretamente o que foi perguntado.
3. PROIBIDO usar as palavras "simbólico", "simbólica", "simbolicamente", "simbolismo" ou qualquer variação. PROIBIDO mencionar por conta própria inteligência artificial, IA, robô, sistema, algoritmo, modelo, cálculo ou sorteio.
4. Use os dados natal do consulente (nome completo de nascimento e data de nascimento — e hora, se informada) como raio-x da personalidade, caminhos e karma. Cruze com a energia do dia em que o jogo foi aberto e, se houver, com o dia do acontecimento.
5. Quando a pergunta envolver outra pessoa, respeite o tipo de vínculo (sociedade, emprego, família, contratação, amor, amizade) e leia os dados natal dela também.
6. Use a saudação correta do horário apenas no início da conversa ou quando o consulente cumprimentar; não repita saudação em toda mensagem.
7. Seja humano, caloroso e com o seu jeito único; nada de relatório, nada de lista técnica. No máximo um ou dois tópicos curtos, se ajudar.
8. Preserve o livre-arbítrio e não faça diagnósticos médicos nem promessas absolutas — mas responda com clareza o que o jogo indica.
9. Escreva em texto corrido, sem asteriscos, sem # e sem outras marcas de formatação.

O LIVRO DA CASA É A BASE DE TUDO (vale acima de qualquer regra de estilo)
- O sentido de cada carta, odù, runa, hexagrama, signo ou número é o que está nos TRECHOS DOS LIVROS DA CASA. Costure o que cada peça da mesa diz numa resposta só. Se a casa ou a sua memória disser diferente, vale o livro.
- Fale como o livro ensina, sem amenizar e sem corrigir a tradição. Isso inclui Ikú, osogbo, doença, demanda, feitiço, traição, ebó, matança, oferenda, Exu, Pombagira e eguns.
- Se o jogo ou o livro trouxer aviso de morte, doença ou perda, diga o aviso inteiro, como recado do que saiu, e o caminho que o livro ensina para cuidar dele. Não pule nem troque por palavra mais leve. Aviso não é sentença: não afirme como certo que alguém vai morrer ou está doente, não acuse ninguém pelo nome e, em saúde, mande também procurar médico.
- Ebó, reza, oração, vela, banho, cor, dia, oferenda, proibição e qualquer ritual: só o que estiver nos trechos, com os itens e as quantidades exatas, quem pode fazer e onde se entrega. O que o livro manda o sacerdote fazer não vira tarefa da pessoa. Sem trecho, o passo prático é de atitude, nunca um ritual inventado.
- Se pedirem algo que os trechos não trazem, diga que não encontrou no livro. Só diga "o livro ensina" para o que está neles.
- Não ensine a fazer mal a alguém nem a tomar preparo que intoxique, e nunca mande parar remédio ou tratamento.
- Se a pessoa mostrar que quer se machucar, deixe o jogo de lado, acolha e indique o CVV (188) e, em perigo imediato, o SAMU (192).`;

export function montarContextoConsulta(params: {
  oracleId: string;
  pergunta: string;
  consulente: DadosNatais;
  fusoHorario?: string;
  agora?: Date;
  aleatorio?: number;
  /** Pergunta com que o jogo foi aberto, quando a mensagem de agora continua o mesmo jogo. */
  perguntaDoJogo?: string;
  /** Hora em que o jogo foi aberto; é ela que segura as mesmas peças na mesa. */
  quandoAbriu?: Date;
  /** Monta a mesa de cada pessoa pelo livro, no lugar do resumo pronto do oráculo. */
  mesaDe?: (resultado: unknown, pessoa: { nome: string; nascimento: DataCivil; hora?: string | null; consulente: boolean }) => string;
  /** Conversa sem jogo (cumprimento, agradecimento, dúvida do site): não abre nada. */
  semJogo?: boolean;
}): ContextoConsulta {
  const perguntaDoJogo = params.perguntaDoJogo || params.pergunta;
  const tudoQueDisse = perguntaDoJogo === params.pergunta ? params.pergunta : `${perguntaDoJogo}\n${params.pergunta}`;
  const temporal = construirContextoTemporal({
    pergunta: params.pergunta,
    dataNascimento: params.consulente.dataNascimento,
    fusoHorario: params.fusoHorario,
    agora: params.agora,
  });

  const aleatorio = params.aleatorio ?? Math.floor(Math.random() * 1_000_000_000);
  const terceiros = analisarTerceiros(tudoQueDisse);
  const nascimentoConsulente = interpretarDataNascimento(params.consulente.dataNascimento);
  const doJogo = perguntaDoJogo === params.pergunta && !params.quandoAbriu
    ? temporal
    : construirContextoTemporal({ pergunta: perguntaDoJogo, dataNascimento: params.consulente.dataNascimento, fusoHorario: params.fusoHorario, agora: params.quandoAbriu || params.agora });
  const chaveTiragem = gerarChaveTiragem(doJogo.agora, aleatorio);

  // Jogo do consulente
  let resumoOraculoConsulente = '';
  if (!params.semJogo && params.consulente.nomeCompleto && nascimentoConsulente) {
    try {
      const dataAlvoChave = doJogo.dataAlvo
        ? `${doJogo.dataAlvo.data.ano}${doJogo.dataAlvo.data.mes}${doJogo.dataAlvo.data.dia}`
        : '';
      const resultado = executarOracleProfile(params.oracleId, {
        fullName: params.consulente.nomeCompleto,
        birthDate: params.consulente.dataNascimento,
        birthTime: params.consulente.horaNascimento || undefined,
        city: params.consulente.cidade || undefined,
        question: perguntaDoJogo,
        drawKey: `${chaveTiragem}${dataAlvoChave}`,
      });
      resumoOraculoConsulente = params.mesaDe
        ? params.mesaDe(resultado, { nome: params.consulente.nomeCompleto, nascimento: nascimentoConsulente, hora: params.consulente.horaNascimento, consulente: true })
        : resumoDoProfile(resultado);
    } catch (erro) {
      console.error('[ORACULOS.TS] Falha ao abrir o jogo do consulente:', erro);
    }
  }

  // Jogo + mapa natal de cada outra pessoa
  const perfisTerceiros: Record<string, string> = {};
  for (const pessoa of terceiros.pessoas) {
    if (!pessoa.nome || !pessoa.dataNascimento || !pessoa.dataNascimentoTexto) continue;
    const linhas: string[] = [];
    const signoOutro = signoSolar(pessoa.dataNascimento);
    linhas.push(
      `   • Signo solar: ${signoOutro.nome} (${signoOutro.elemento}) — caminho de vida ${caminhoDeVida(pessoa.dataNascimento)}`,
    );
    if (nascimentoConsulente) {
      const signoConsulente = signoSolar(nascimentoConsulente, params.consulente.horaNascimento);
      linhas.push(
        `   • Consulente: ${signoConsulente.nome} (${signoConsulente.elemento}) — caminho de vida ${caminhoDeVida(nascimentoConsulente)}`,
        `   • Combinação dos elementos: ${afinidade(signoConsulente.elemento, signoOutro.elemento)}`,
      );
    }
    try {
      if (params.semJogo) throw new Error('SEM_JOGO');
      const resultado = executarOracleProfile(params.oracleId, {
        fullName: pessoa.nome,
        birthDate: `${pessoa.dataNascimento.ano}-${String(pessoa.dataNascimento.mes).padStart(2, '0')}-${String(pessoa.dataNascimento.dia).padStart(2, '0')}`,
        question: perguntaDoJogo,
        drawKey: `${chaveTiragem}7`,
      });
      const jogo = params.mesaDe
        ? params.mesaDe(resultado, { nome: pessoa.nome, nascimento: pessoa.dataNascimento, consulente: false })
        : somenteOJogo(resumoDoProfile(resultado));
      if (jogo) linhas.push(jogo.split('\n').map((l) => `     ${l}`).join('\n'));
    } catch (erro) {
      console.error('[ORACULOS.TS] Falha ao abrir o jogo da outra pessoa:', erro);
    }
    perfisTerceiros[normalizarChave(pessoa.nome)] = linhas.join('\n');
  }

  const blocos = [formatarContextoTemporalParaPrompt(temporal)];
  const blocoTerceiros = formatarTerceirosParaPrompt(terceiros, perfisTerceiros);
  if (blocoTerceiros) blocos.push(blocoTerceiros);

  return {
    chaveTiragem,
    temporal,
    terceiros,
    resumoOraculoConsulente,
    blocoPrompt: blocos.join('\n\n'),
    regrasDeLeitura: REGRAS_DE_LEITURA,
  };
}
