/** 3.9 → "3,90", como se escreve no Brasil. */
export const dec = (n: unknown, casas = 2): string => (Number(n) || 0).toFixed(casas).replace('.', ',');

/** Saldo no cabeçalho: 42, 38,1. */
export const saldoCurto = (n: unknown): string => (Number(n) || 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
