type Linha = Record<string, any>;

export interface ResumoDoPainel {
  recargas: number;
  faturamento: number;
  porDia: Array<{ dia: string; receita: number }>;
  consultas: number;
  porOraculo: Record<string, number>;
  porConsultor: Record<string, { consultas: number; minutos: number }>;
}

const dinheiro = (n: number) => Number(n.toFixed(2));
const diaNoBrasil = (d: Date) => d.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });

/** Soma pagamentos creditados e consultas encerradas; os 7 dias terminam hoje, na hora de Brasília. */
export function resumoDoPainel(pagamentos: Linha[], consultas: Linha[], agora = new Date()): ResumoDoPainel {
  const valor = (p: Linha) => Number(p.amount) || 0;
  const porDia = Array.from({ length: 7 }, (_, i) => {
    const dia = diaNoBrasil(new Date(agora.getTime() - (6 - i) * 86_400_000));
    const receita = pagamentos
      .filter((p) => p.creditedAt && diaNoBrasil(new Date(p.creditedAt)) === dia)
      .reduce((soma, p) => soma + valor(p), 0);
    return { dia: `${dia.slice(8)}/${dia.slice(5, 7)}`, receita: dinheiro(receita) };
  });
  const encerradas = consultas.filter((c) => c.status === 'completed');
  const porOraculo: ResumoDoPainel['porOraculo'] = {};
  const porConsultor: ResumoDoPainel['porConsultor'] = {};
  for (const c of encerradas) {
    const oraculo = String(c.oracleType || 'tarot');
    porOraculo[oraculo] = (porOraculo[oraculo] || 0) + 1;
    const id = String(c.consultantId || '');
    const antes = porConsultor[id] || { consultas: 0, minutos: 0 };
    porConsultor[id] = { consultas: antes.consultas + 1, minutos: dinheiro(antes.minutos + (Number(c.debitMinutes) || 0)) };
  }
  return {
    recargas: pagamentos.length,
    faturamento: dinheiro(pagamentos.reduce((soma, p) => soma + valor(p), 0)),
    porDia,
    consultas: encerradas.length,
    porOraculo,
    porConsultor,
  };
}
