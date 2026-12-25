import { afterEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { app, consultationSessionsDb, usersDb } from '../server';
import { VIRTUAL_PROFILES } from '../src/data/virtualProfiles';
import { leituraInteira, pecasQueFaltam } from '../serverlib/livro/inteira';
import { horaDoCadastro } from '../serverlib/livro/consulta';
import { resumoDoPainel } from '../serverlib/services/resumoDoPainel';
import { ASTROS, longitude } from '../src/oraculos/efemerides';
import { fimDaConta } from '../src/data/tempoDaConsulta';
import { dec } from '../src/utils/numeros';

const pecas = [
  { titulo: 'A Papisa', nomes: ['A Papisa', 'A Sacerdotisa'] },
  { titulo: 'Dois de Copas', nomes: ['Dois de Copas', '2 de Copas'] },
  { titulo: 'O Sol', nomes: ['O Sol'] },
];

describe('Nenhuma leitura sai com peça faltando', () => {
  it('aceita outro nome da mesma carta e acha a que faltou', () => {
    expect(pecasQueFaltam('Saiu a Sacerdotisa com o 2 de copas.', pecas).map((p) => p.titulo)).toEqual(['O Sol']);
    expect(pecasQueFaltam('A solidão pesa, a papisa e o dois de copas.', pecas).map((p) => p.titulo)).toEqual(['O Sol']);
  });
  it('Ás de Copas não se confunde com outra carta de Copas', () => {
    const as = [{ titulo: 'Ás de Copas', nomes: ['Ás de Copas'] }];
    expect(pecasQueFaltam('Saiu o Três de Copas.', as)).toHaveLength(1);
    expect(pecasQueFaltam('Saiu o Ás de Copas.', as)).toHaveLength(0);
  });
  it('não pede nada quando a leitura já está inteira', async () => {
    const escrever = vi.fn();
    const texto = 'A Papisa, o Dois de Copas e o Sol.';
    expect(await leituraInteira(texto, pecas, escrever)).toBe(texto);
    expect(escrever).not.toHaveBeenCalled();
  });
  it('pede a continuação e, se ainda assim faltar, cita a peça', async () => {
    const lida = await leituraInteira('A Papisa abre.', pecas, async (pedido) => {
      expect(pedido).toContain('Faltou ler: Dois de Copas; O Sol.');
      return 'O Dois de Copas une.';
    });
    expect(lida).toContain('O Dois de Copas une.');
    expect(lida).toContain('Na mesa também saiu: O Sol.');
    expect(await leituraInteira('A Papisa abre.', pecas, async () => { throw new Error('caiu'); })).toContain('Dois de Copas; O Sol');
  });
});

describe('Dados de nascimento e céu', () => {
  it('12:00 do cadastro antigo só vale se a pessoa confirmar', () => {
    expect(horaDoCadastro('12:00', ['como está meu amor?'])).toBeNull();
    expect(horaDoCadastro('12:00', ['nasci ao meio-dia'])).toBe('12:00');
    expect(horaDoCadastro('08:30', [])).toBe('08:30');
  });
  it('Plutão está no céu, no lugar certo', () => {
    expect(ASTROS).toContain('Plutão');
    // 1º/1/2000: 11° de Sagitário; 25/12/2026: começo de Aquário
    expect(longitude('Plutão', Date.UTC(2000, 0, 1, 12))).toBeCloseTo(251.45, 0);
    expect(Math.floor(longitude('Plutão', Date.UTC(2026, 11, 25, 12)) / 30)).toBe(10);
  });
});

describe('A consulta termina quando o saldo termina', () => {
  const at = VIRTUAL_PROFILES[0];
  const abrir = async (id: string, saldo: number) => {
    usersDb['usr-client-1'].balance = saldo;
    return request(app).post('/api/finance/start-consultation').set('x-user-id', 'usr-client-1')
      .send({ consultationId: id, consultantId: at.id, oracleType: at.authorizedOracles[0], mode: 'chat' });
  };
  afterEach(() => { Object.keys(consultationSessionsDb).filter((k) => k.includes('fim-')).forEach((k) => delete consultationSessionsDb[k]); });

  it('avisa a hora do fim e nunca cobra depois dela', async () => {
    const r = await abrir('fim-1', 3 * at.pricePerMinute + 1);
    expect(r.status).toBe(200);
    const { startedAt, autoEndsAt, pricePerMinute } = r.body.data;
    expect(Date.parse(autoEndsAt) - Date.parse(startedAt)).toBe(Math.floor((3 * at.pricePerMinute + 1) / pricePerMinute + 1e-9) * 60_000);
    // o aparelho dormiu e só encerrou uma hora depois
    const s = consultationSessionsDb['usr-client-1:fim-1'];
    s.startedAt = new Date(Date.parse(startedAt) - 3_600_000).toISOString();
    s.ultimaConversaEm = new Date().toISOString();
    s.autoEndsAt = new Date(Date.parse(autoEndsAt) - 3_600_000).toISOString();
    const fim = await request(app).post('/api/finance/debit-consultation').set('x-user-id', 'usr-client-1')
      .send({ consultantId: at.id, consultationId: 'fim-1' });
    expect(fim.status).toBe(200);
    expect(fim.body.data.durationMinutes).toBe(Math.floor((3 * at.pricePerMinute + 1) / pricePerMinute + 1e-9));
    expect(fim.body.data.cappedByBalance).toBe(false);
    expect(fim.body.data.balanceAfter).toBeGreaterThan(0);
  });
});

describe('A consulta para sozinha depois de 5 minutos sem mensagem', () => {
  const agora = Date.parse('2026-12-25T15:00:00Z');
  const ha = (min: number) => new Date(agora - min * 60_000).toISOString();
  it('conta só até 5 minutos depois da última mensagem', () => {
    expect(fimDaConta({ startedAt: ha(60), ultimaConversaEm: ha(50) }, true, agora)).toBe(agora - 45 * 60_000);
    expect(fimDaConta({ startedAt: ha(60) }, true, agora)).toBe(agora - 55 * 60_000);
    expect(fimDaConta({ startedAt: ha(60), ultimaConversaEm: ha(1) }, true, agora)).toBe(agora);
    expect(fimDaConta({ startedAt: ha(60), ultimaConversaEm: ha(50), autoEndsAt: ha(48) }, true, agora)).toBe(agora - 48 * 60_000);
    // profissional cadastrado: só vale o fim do saldo
    expect(fimDaConta({ startedAt: ha(60) }, false, agora)).toBe(agora);
  });
  it('quem fechou o site e voltou no dia seguinte paga só o que usou', async () => {
    const at = VIRTUAL_PROFILES[0];
    usersDb['usr-client-1'].balance = 100;
    await request(app).post('/api/finance/start-consultation').set('x-user-id', 'usr-client-1')
      .send({ consultationId: 'silencio-1', consultantId: at.id, oracleType: at.authorizedOracles[0], mode: 'chat' });
    const s = consultationSessionsDb['usr-client-1:silencio-1'];
    s.startedAt = new Date(Date.now() - 86_400_000).toISOString();
    s.ultimaConversaEm = new Date(Date.now() - 86_400_000 + 3 * 60_000).toISOString();
    s.autoEndsAt = new Date(Date.now() - 86_400_000 + 20 * 60_000).toISOString();
    const fim = await request(app).post('/api/finance/debit-consultation').set('x-user-id', 'usr-client-1').send({ consultantId: at.id, consultationId: 'silencio-1' });
    expect(fim.body.data.durationMinutes).toBe(8);
    expect(fim.body.data.debitMinutes).toBeCloseTo(8 * fim.body.data.pricePerMinute, 2);
    delete consultationSessionsDb['usr-client-1:silencio-1'];
  });
});

describe('Números do painel', () => {
  it('soma só o que existe', () => {
    const agora = new Date('2026-12-25T15:00:00Z');
    const r = resumoDoPainel(
      [{ amount: 30, creditedAt: '2026-12-25T01:00:00Z' }, { amount: 49.9, creditedAt: '2026-12-25T12:00:00Z' }, { amount: 10, creditedAt: '2026-11-01T12:00:00Z' }],
      [{ status: 'completed', oracleType: 'tarot', consultantId: 'ai_c1', debitMinutes: 13 }, { status: 'active', oracleType: 'tarot', consultantId: 'ai_c1' }],
      agora,
    );
    expect(r).toMatchObject({ recargas: 3, faturamento: 89.9, consultas: 1, porOraculo: { tarot: 1 }, porConsultor: { ai_c1: { consultas: 1, minutos: 13 } } });
    // 1h da manhã em Londres ainda é dia 24 no Brasil
    expect(r.porDia.at(-1)).toEqual({ dia: '25/12', receita: 49.9 });
    expect(r.porDia.at(-2)).toEqual({ dia: '24/12', receita: 30 });
  });
  it('vazio dá zero, e vírgula é do Brasil', () => {
    expect(resumoDoPainel([], []).faturamento).toBe(0);
    expect(dec(3.9)).toBe('3,90');
    expect(dec(undefined)).toBe('0,00');
  });
});
