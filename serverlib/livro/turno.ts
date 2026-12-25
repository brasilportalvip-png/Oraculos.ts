/** O que fazer com a mensagem: só conversar, continuar o jogo que já está na mesa ou abrir outro. */
import { simples } from '../services/bookSubjects.js';
import { acharCidade, CIDADES_BR, type Lugar } from '../../src/oraculos/lugar.js';

export interface JogoGuardado { oraculo: string; pergunta: string; sorte: number; quando: number }
export type Turno = 'conversa' | 'continua' | 'novo';

const UM_DIA = 24 * 60 * 60 * 1000;
/** O jogo volta do aparelho da pessoa: confere tudo antes de usar. */
export function lerJogoGuardado(v: unknown, oraculo: string, agora = Date.now()): JogoGuardado | null {
  const j = v as Partial<JogoGuardado> | null;
  if (!j || typeof j !== 'object' || j.oraculo !== oraculo) return null;
  if (typeof j.pergunta !== 'string' || !j.pergunta.trim() || j.pergunta.length > 2000) return null;
  if (!Number.isInteger(j.sorte) || j.sorte! < 0 || j.sorte! >= 1_000_000_000) return null;
  if (!Number.isFinite(j.quando) || j.quando! > agora + 60_000 || agora - j.quando! > UM_DIA) return null;
  return { oraculo, pergunta: j.pergunta, sorte: j.sorte!, quando: j.quando! };
}

const CUMPRIMENTO = /^(oi+|ola+|opa|e ai|bom dia|boa tarde|boa noite|salve|sarava|paz( e bem)?|axe|tudo bem|como vai|saudacoes|a benca|sua bencao|[a-z]+ (bom dia|boa tarde|boa noite))( (tudo bem|tudo bom|como vai( voce)?|oi|ola|bom dia|boa tarde|boa noite|meu (amigo|bruxo|mestre)|minha amiga|mestre|bruxo|amig[oa]|querid[oa]|com voce))*$/;
const AGRADECIMENTO = /^((muito )?obrigad[oa]|obg|brigad[oa]|valeu|vlw|gratidao|amem|axe|ok|okay|ta bom|ta certo|certo|beleza|blz|entendi|perfeito|show|legal|que bom|sim|nao|deus (te )?abencoe|ate (logo|mais|breve)|tchau)( (muito|demais|mesmo|obrigad[oa]|valeu|pela (ajuda|leitura|consulta|atencao)|de coracao|mestre|bruxo|amig[oa]|querid[oa]|voce|por tudo|entendi|ate mais|deus (te )?abencoe|amem|axe))*$/;
const DO_SITE = /\b(quanto custa|qual (e )?o (preco|valor) d[aeo]s? (consulta|atendimento|minuto|pacote)|pacotes? de minutos?|comprar minutos|mais minutos|recarreg\w*|recarga|reembolso|cupom|meu saldo|minha conta no site|como funciona (o site|o atendimento|a consulta)|pagar (com|no|pelo) (pix|cartao)|mercado pago|suporte do site)\b/;
const ROBO = /\b(voce|vc|tu) (e|eh) (mesmo )?(um |uma )?(ia|robo|bot|gente|humano|humana|pessoa|maquina|computador|inteligencia artificial|programa)\b|\bfalando com (um |uma )?(ia|robo|bot|gente|humano|pessoa|maquina)\b/;
const PEDE_OUTRO = /\b(jog(a|ue|ar)|abr(e|a|ir)|tir(a|e|ar)|lanc(a|e|ar)|deit(a|e|ar)|faz|faca|fazer|quero|queria)\b.{0,30}\b(de novo|novamente|outr[ao]|outra vez|novo jogo|jogo novo|nova (tiragem|jogada|leitura)|mais (uma|um) (carta|jogo|tiragem|jogada))\b/;
const SOBRE_O_JOGO = /\b(explic\w*|como assim|nao entendi|entendi (nao|direito)|detalh\w*|aprofund\w*|fale? mais|me fala mais|conta mais|mais sobre (isso|isto|ess[ae]|est[ae])|o que (quer dizer|significa) (isso|isto|ess[ae]|est[ae]|a carta|o odu|a runa)|(ess|est|dess|dest|ness|nest)[ae]s? (carta|cartas|odu|runa|runas|hexagrama|linha|signo|jogo|leitura|tiragem|aviso|caida|numero|cristal|campo|combinacao)|saiu|caiu|e (o que|como) (eu )?(faco|devo fazer)|o que (eu )?(devo|tenho que|preciso) fazer|qual (o )?(ebo|banho|reza|oracao|conselho|cuidado|remedio)|quem (e|eh) (esse|essa|ele|ela)|quando (isso|vai ser isso)|voce (disse|falou)|que voce (disse|falou)|por que (isso|voce disse)|tem certeza)\b/;
const ABRE_PERGUNTA = /^(e )?(sera|vou|vai|vamos|ele|ela|eles|devo|posso|quando|onde|quem|qual|quais|quanto|como|por que|porque|o que|meu|minha|tem|existe|e sobre|agora|gostaria|queria|quero|me (diz|diga|fala|fale)|tenho|estou|preciso)\b/;

export function escolherTurno(mensagem: string, jogo: JogoGuardado | null): Turno {
  const f = simples(mensagem);
  if (CUMPRIMENTO.test(f) || AGRADECIMENTO.test(f) || ROBO.test(f) || DO_SITE.test(f)) return 'conversa';
  if (!jogo) return 'novo';
  if (PEDE_OUTRO.test(f)) return 'novo';
  if (SOBRE_O_JOGO.test(f)) return 'continua';
  const pergunta = mensagem.includes('?') || ABRE_PERGUNTA.test(f);
  // Dado que a pessoa trouxe (nome, data, cidade, um desabafo) continua a mesma mesa.
  return pergunta && f.split(' ').length >= 3 ? 'novo' : 'continua';
}

/** "Abra um jogo novo" sem assunto usa a pergunta que já estava na mesa. */
export function perguntaDoNovoJogo(mensagem: string, jogo: JogoGuardado | null): string {
  const f = simples(mensagem);
  return jogo && PEDE_OUTRO.test(f) && !mensagem.includes('?') && f.split(' ').length <= 9 ? jogo.pergunta : mensagem;
}

/** Pergunta sobre a religião ou o livro, e não só sobre a vida da pessoa. */
export const ehDoLivro = (mensagem: string) =>
  /\b(ebos?|banhos?|rezas?|oracao|oracoes|velas?|oferendas?|simpatias?|feiticos?|amarracao|amarracoes|ritua(l|is)|defumac\w*|firmeza|assentamento|preceitos?|quizilas?|itans?|orixas?|odus?|exus?|pombagiras?|egu[mn]s?|entidades?|guias?|caboclos?|pretos? velhos?|sao cipriano|anjos?|daimons?|demonios?|sonh\w+|significad\w*|quem (e|foi)|o que (e|sao|significa)|para que serve|como (se )?(faz|faco|fazer|usa|cuidar|limpar|energizar)|ogum|oxossi|xango|iansa|oya|oxum|iemanja|nana|omolu|obaluaie|ossain|oxumare|oxala|obatala|ibeji|logunede|iroko|ewa|orunmila|ifa)\b/.test(simples(mensagem));

const UFS = new Set(CIDADES_BR.map((c) => c[1]));
/** A cidade de nascimento que a pessoa escreveu na conversa: "Recife - PE", "nasci em Olinda/PE". */
export function cidadeNaConversa(textos: string[]): Lugar | null {
  for (const texto of [...textos].reverse()) {
    for (const m of texto.matchAll(/([\p{L}' ]{2,60}?)\s*[-/,(]\s*([A-Za-z]{2})(?![\p{L}])/gu)) {
      if (!UFS.has(m[2].toUpperCase())) continue;
      const palavras = m[1].trim().split(/\s+/);
      for (let i = 0; i < palavras.length; i++) {
        const lugar = acharCidade(`${palavras.slice(i).join(' ')} - ${m[2]}`);
        if (lugar) return lugar;
      }
    }
    const nasci = /\bnasc(?:i|ida|ido|eu)\s+(?:em|no|na)\s+([\p{L}' ]{3,50})/iu.exec(texto);
    if (nasci) {
      const palavras = nasci[1].trim().split(/\s+/);
      for (let n = palavras.length; n > 0; n--) {
        const lugar = acharCidade(palavras.slice(0, n).join(' '));
        if (lugar) return lugar;
      }
    }
  }
  return null;
}
