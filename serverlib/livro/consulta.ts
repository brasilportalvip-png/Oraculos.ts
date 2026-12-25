/** Uma consulta inteira: a mesa de cada pessoa, o que o livro diz de cada peça e o jogo que fica guardado. */
import { montarContextoConsulta, type ContextoConsulta, type DadosNatais } from '../../src/oracle-engine/engine/consultationContext.js';
import type { DataCivil } from '../../src/oracle-engine/temporal/temporalContext.js';
import { requireBookContext, type BookQuestion } from '../services/bookContextService.js';
import { perguntasLivres } from '../services/bookSubjects.js';
import { abrirMesa, type Peca } from './mesa.js';
import { cidadeNaConversa, ehDoLivro, escolherTurno, perguntaDoNovoJogo, type JogoGuardado, type Turno } from './turno.js';

const iso = (d: DataCivil) => `${d.ano}-${String(d.mes).padStart(2, '0')}-${String(d.dia).padStart(2, '0')}`;
const horaCerta = (h?: string | null) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(String(h || '')) ? String(h) : null);

/** O cadastro antigo já vinha com 12:00 preenchido: só vale como hora de nascimento se a pessoa confirmar na conversa. */
export const horaDoCadastro = (hora: string | null | undefined, falas: string[]): string | null =>
  (hora === '12:00' && !falas.some((f) => /meio[\s-]?dia|\b12\s?(h|:00)/i.test(f)) ? null : hora || null);

export interface ConsultaPronta {
  turno: Turno;
  contexto: ContextoConsulta;
  /** O que saiu, ou vazio quando é só conversa ou faltam os dados de nascimento. */
  mesa: string;
  /** O que o livro diz do que saiu e do que a pessoa pediu. */
  trechos: string;
  jogo: JogoGuardado | null;
  /** Tudo o que a leitura de um jogo novo tem de citar. */
  pecas: Peca[];
}

export async function prepararConsulta(p: {
  oraculo: string;
  mensagem: string;
  consulente: DadosNatais;
  guardado: JogoGuardado | null;
  textosDaPessoa: string[];
  fusoHorario?: string;
  sorte: number;
  agora?: Date;
  /** O botão "Aprofundar a leitura" sempre lê. */
  sempreLe?: boolean;
}): Promise<ConsultaPronta> {
  const agora = p.agora || new Date();
  let turno = escolherTurno(p.mensagem, p.guardado);
  if (p.sempreLe && turno === 'conversa') turno = p.guardado ? 'continua' : 'novo';
  const jogo: JogoGuardado = turno === 'novo'
    ? { oraculo: p.oraculo, pergunta: perguntaDoNovoJogo(p.mensagem, p.guardado), sorte: p.sorte, quando: agora.getTime() }
    : p.guardado || { oraculo: p.oraculo, pergunta: p.mensagem, sorte: p.sorte, quando: agora.getTime() };

  const lugar = cidadeNaConversa([p.consulente.cidade || '', ...p.textosDaPessoa, p.mensagem]);
  const consulente = { ...p.consulente, horaNascimento: horaDoCadastro(p.consulente.horaNascimento, [...p.textosDaPessoa, p.mensagem]) };
  const minhas: BookQuestion[] = [];
  const dosOutros: BookQuestion[] = [];
  const pecas: Peca[] = [];
  const montar = (livro: boolean) => montarContextoConsulta({
    oracleId: p.oraculo,
    pergunta: p.mensagem,
    perguntaDoJogo: jogo.pergunta,
    consulente,
    fusoHorario: p.fusoHorario,
    agora,
    // A mesa que continua é aberta de novo na mesma hora e com a mesma sorte: saem as mesmas peças.
    quandoAbriu: new Date(jogo.quando),
    aleatorio: jogo.sorte,
    semJogo: turno === 'conversa' && !p.guardado,
    ...(livro && {
      mesaDe: (resultado: unknown, pessoa: { nome: string; nascimento: DataCivil; hora?: string | null; consulente: boolean }) => {
        const m = abrirMesa(p.oraculo, resultado, {
          nome: pessoa.nome, nascimento: iso(pessoa.nascimento), hora: horaCerta(pessoa.hora), lugar: pessoa.consulente ? lugar : null,
        }, agora.getFullYear());
        (pessoa.consulente ? minhas : dosOutros).push(...m.perguntas);
        pecas.push(...m.pecas);
        return m.texto;
      },
    }),
  });
  let contexto = montar(true);
  const mesa = contexto.resumoOraculoConsulente;
  if (turno === 'conversa') return { turno, contexto, mesa, trechos: '', jogo: p.guardado, pecas: [] };

  const vistas = new Set<string>();
  const perguntas = [
    ...minhas,
    ...(ehDoLivro(p.mensagem) ? perguntasLivres(p.mensagem) : [{ query: jogo.pergunta === p.mensagem ? p.mensagem : `${jogo.pergunta} ${p.mensagem}`, take: 2 }]),
    ...dosOutros,
  ].filter((q) => !vistas.has(q.query) && vistas.add(q.query));
  const trechos = await requireBookContext(perguntas);
  // Enquanto o livro não foi enviado ao Cérebro, vale a leitura que o oráculo já trazia.
  if (!trechos) contexto = montar(false);
  return { turno, contexto, mesa: contexto.resumoOraculoConsulente, trechos, jogo: mesa ? jogo : null, pecas: trechos && turno === 'novo' ? pecas : [] };
}

/** O que o atendente recebe sobre a mesa e o livro. */
export function blocoDaMesa(c: ConsultaPronta, oraculo: string): string {
  if (c.turno === 'conversa') {
    return c.mesa
      ? `A MESA QUE JÁ ESTÁ ABERTA (${oraculo}):\n${c.mesa}\nA mensagem de agora é só conversa: responda a ela em poucas frases, sem ler a mesa de novo.`
      : 'Nenhum jogo foi aberto: a mensagem é só conversa. Responda em poucas frases e, se couber, pergunte o que a pessoa quer saber. Não diga que saiu carta, odù ou qualquer peça.';
  }
  const semDados = 'O consulente ainda não tem os dados de nascimento completos: acolha e peça com carinho o nome completo de solteiro e a data de nascimento. Não diga que saiu carta, odù ou qualquer peça.';
  return [
    c.turno === 'continua'
      ? `A MESMA MESA CONTINUA ABERTA (${oraculo}). Não abra outro jogo nem troque peça nenhuma; responda à mensagem de agora por esta mesa:`
      : `O JOGO ABERTO AGORA (${oraculo}). Não mude, não troque e não acrescente peça nenhuma:`,
    c.mesa || semDados,
    c.trechos || '',
    c.trechos && c.mesa && c.turno === 'novo'
      ? `Leia TODAS as peças da mesa pelo que o livro diz delas, sem deixar nenhuma de fora, dizendo o nome de cada uma, e junte tudo na resposta à pergunta. São ${c.pecas.length}: ${c.pecas.map((x) => x.titulo).join('; ')}.`
      : c.trechos && c.mesa ? 'Responda pelo que o livro diz das peças desta mesa que tocam no que a pessoa perguntou agora.' : '',
  ].filter(Boolean).join('\n');
}
