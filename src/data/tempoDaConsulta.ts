/** Consulta com oraculista da casa para sozinha depois deste tempo sem mensagem. */
export const SEM_MENSAGEM_MS = 5 * 60_000;

interface TempoDaSessao { consultantId?: unknown; startedAt?: unknown; ultimaConversaEm?: unknown; autoEndsAt?: unknown }

/** Até quando a conta corre: agora, o fim do saldo ou 5 minutos depois da última mensagem, o que vier antes. */
export function fimDaConta(sessao: TempoDaSessao, daCasa: boolean, agora = Date.now()): number {
  const limites = [agora, Date.parse(String(sessao.autoEndsAt || ''))];
  if (daCasa) limites.push(Date.parse(String(sessao.ultimaConversaEm || sessao.startedAt || '')) + SEM_MENSAGEM_MS);
  return Math.min(...limites.filter(Number.isFinite));
}
