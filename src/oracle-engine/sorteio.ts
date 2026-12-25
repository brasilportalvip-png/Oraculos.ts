/**
 * Sorteio dos jogos. A pergunta traz a chave do momento (data, hora e um número aleatório de verdade),
 * então cada consulta abre um jogo novo; a mesma chave refaz exatamente o mesmo jogo.
 *
 * Antes a carta saía de uma soma e as outras eram sempre as vizinhas dela: só existiam 78 jogos
 * de tarot, 36 de baralho cigano e 16 de búzios. Agora cada peça é sorteada por conta própria.
 */

/** Embaralha bem os bits: entradas parecidas dão números sem relação entre si. */
function misturar(h: number): number {
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

/** Semente de 32 bits do texto inteiro (nome, nascimento, pergunta e chave do momento). */
export function semear(...partes: unknown[]): number {
  let h = 0x811c9dc5;
  for (const c of partes.map((p) => String(p ?? '')).join('|')) h = Math.imul(h ^ (c.codePointAt(0) || 0), 0x01000193);
  return misturar(h);
}

/** Número sorteado para uma casa do jogo (0 a 4294967295). */
export const numeroDaCasa = (semente: number, casa: number, vez = 0): number =>
  misturar((semente ^ Math.imul(casa + 1, 0x9e3779b1) ^ Math.imul(vez + 1, 0x6a09e667)) >>> 0);

/** Posição sorteada entre `total` peças, sem repetir as que já saíram. */
export function sortearIndice(semente: number, casa: number, total: number, usados?: Set<number>): number {
  for (let vez = 0; ; vez++) {
    const indice = numeroDaCasa(semente, casa, vez) % total;
    if (!usados?.has(indice)) {
      usados?.add(indice);
      return indice;
    }
  }
}

/** Dezesseis búzios no pano: quantos caíram abertos. Todos fechados não dá odù: joga-se de novo. */
export function jogarBuzios(semente: number, caida: number): number {
  for (let vez = 0; ; vez++) {
    let bits = numeroDaCasa(semente, caida, vez) & 0xffff;
    let abertos = 0;
    for (; bits; bits &= bits - 1) abertos++;
    if (abertos) return abertos;
  }
}

/** Três moedas: cara vale 3 e coroa vale 2. */
export function jogarMoedas(semente: number, linha: number): 6 | 7 | 8 | 9 {
  const n = numeroDaCasa(semente, linha);
  return (6 + (n & 1) + ((n >>> 1) & 1) + ((n >>> 2) & 1)) as 6 | 7 | 8 | 9;
}
