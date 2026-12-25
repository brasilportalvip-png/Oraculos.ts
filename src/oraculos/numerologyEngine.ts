/** Os números do nome e da data, calculados como o livro da casa ensina (tabela pitagórica). */
import { parseAndValidateDate } from '../utils/dateNormalizer.js';

const letras = (nome: string) => String(nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
/** A=1 … I=9, J=1 … R=9, S=1 … Z=8. */
const valor = (letra: string) => ((letra.charCodeAt(0) - 97) % 9) + 1;
const algarismos = (n: number | string) => String(n).replace(/\D/g, '').split('').reduce((s, d) => s + Number(d), 0);

/** Soma os algarismos até ficar de 1 a 9; os mestres 11, 22 e 33 não se reduzem. */
export function reduzir(n: number): number {
  let v = n;
  while (v > 9 && ![11, 22, 33].includes(v)) v = algarismos(v);
  return v;
}
/** Para os desafios: sempre um algarismo. */
const umAlgarismo = (n: number) => { let v = n; while (v > 9) v = algarismos(v); return v; };
const DIVIDAS = [13, 14, 16, 19];

export function calcularNumerologia(nomeCompleto: string, nascimento: string, anoCorrente: number) {
  const { day, month, year } = parseAndValidateDate(nascimento);
  const nome = letras(nomeCompleto);
  const soma = (f: (l: string) => boolean) => [...nome].filter(f).reduce((s, l) => s + valor(l), 0);
  const vogal = (l: string) => 'aeiou'.includes(l);
  const [tudo, vogais, consoantes] = [soma(() => true), soma(vogal), soma((l) => !vogal(l))];
  const data = algarismos(`${day}${month}${year}`);
  const [d, m, a] = [day, month, year].map(umAlgarismo);
  const primeiro = Math.abs(d - m), segundo = Math.abs(d - a);
  const noNome = new Set([...nome].map(valor));
  return {
    destino: reduzir(data),
    expressao: reduzir(tudo),
    motivacao: reduzir(vogais),
    impressao: reduzir(consoantes),
    diaDeNascimento: reduzir(day),
    maturidade: reduzir(reduzir(data) + reduzir(tudo)),
    licoes: nome ? [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => !noNome.has(n)) : [],
    /** 13, 14, 16 ou 19 que aparecem antes da redução. */
    dividas: DIVIDAS.filter((n) => [data, tudo, vogais, consoantes, day].includes(n)),
    anoPessoal: umAlgarismo(algarismos(`${day}${month}${anoCorrente}`)),
    desafios: [primeiro, segundo, Math.abs(primeiro - segundo), Math.abs(m - a)],
  };
}
