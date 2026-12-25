/** Nenhuma leitura sai com peça faltando: confere o texto pronto contra a mesa e completa o que ficou de fora. */
import type { Peca } from './mesa.js';

const plano = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9\u16a0-\u16ff]+/g, ' ').trim();
// Só tira o artigo sem acento: "Ás de Copas" não pode virar "de Copas"
const semArtigo = (t: string) => plano(t.replace(/^(o|a|os|as) /i, ''));

/** As peças da mesa que a leitura não citou. */
export function pecasQueFaltam(texto: string, pecas: Peca[]): Peca[] {
  const lido = ` ${plano(texto)} `;
  return pecas.filter((p) => !p.nomes.some((n) => semArtigo(n) && lido.includes(` ${semArtigo(n)} `)));
}

export const pedidoDoQueFalta = (lida: string, faltam: Peca[]): string => `

VOCÊ JÁ ESCREVEU ESTA LEITURA, MAS DEIXOU PEÇAS DE FORA:
"""
${lida}
"""
Faltou ler: ${faltam.map((p) => p.titulo).join('; ')}.
Escreva agora só a continuação, com a mesma voz e em texto corrido, sem saudação, sem repetir o que já foi dito e sem se desculpar. Diga o nome de cada uma destas peças e o que ela traz para a pergunta, pelo que o livro ensina.`;

/** Último recurso: a peça aparece nem que seja só pelo nome. */
export const listaDoQueFalta = (faltam: Peca[]): string => `Na mesa também saiu: ${faltam.map((p) => p.titulo).join('; ')}.`;

/** Devolve a leitura inteira. `escrever` recebe o pedido extra e devolve a continuação. */
export async function leituraInteira(texto: string, pecas: Peca[], escrever: (pedido: string) => Promise<string>): Promise<string> {
  let inteira = texto.trim();
  let faltam = pecasQueFaltam(inteira, pecas);
  if (faltam.length) {
    const mais = await escrever(pedidoDoQueFalta(inteira, faltam)).catch(() => '');
    if (mais.trim()) inteira = `${inteira}\n\n${mais.trim()}`;
    faltam = pecasQueFaltam(inteira, pecas);
  }
  return faltam.length ? `${inteira}\n\n${listaDoQueFalta(faltam)}` : inteira;
}
