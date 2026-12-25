// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import request from 'supertest';
import { app, consultationSessionsDb, usersDb } from '../server';
import { VOZES_ATENDENTES } from '../src/data/attendantVoices';
import { ehOraculistaDaCasa } from '../src/data/virtualProfiles';
import { gerarPaginasPublicas, gerarSitemaps, montarHtmlDaPagina } from '../src/seo/paginasPublicas';
import { getDailyBlogPosts } from '../src/data/blogData';
import { INITIAL_CONSULTANTS } from '../src/data/mockData';
import { LEGAL_DOCS } from '../src/data/legalDocs';
import { parseRouteLocation, resolveNavigationTarget } from '../src/routing/routes';
import { escolherTurno, lerJogoGuardado } from '../serverlib/livro/turno';
import { BlogSection } from '../src/components/blog/BlogSection';
import { BookOffer } from '../src/components/BookOffer';

const publico = (arquivo: string) => path.resolve('public', arquivo.replace(/^\//, ''));
const fonte = (arquivo: string) => fs.readFileSync(arquivo, 'utf8');

describe('V13 — Cérebro', () => {
  it('só o administrador chega ao Cérebro e aos chamados', async () => {
    for (const rota of ['/api/rag', '/api/admin/support-tickets']) {
      expect([401, 403], rota).toContain((await request(app).get(rota)).status);
      expect([401, 403], rota).toContain((await request(app).get(rota).set('x-user-id', 'usr-client-1')).status);
    }
  });

  it('cumprimento não abre jogo; agradecimento não troca a mesa', () => {
    const jogo = lerJogoGuardado({ oraculo: 'tarot', pergunta: 'vou vender a casa?', sorte: 123, quando: Date.now() }, 'tarot');
    expect(jogo).toBeTruthy();
    expect(escolherTurno('oi, boa noite', null)).toBe('conversa');
    expect(escolherTurno('obrigada, entendi', jogo)).toBe('conversa');
    expect(lerJogoGuardado({ oraculo: 'runas', pergunta: 'x', sorte: 1, quando: 1 }, 'tarot')).toBeNull();
  });
});

describe('V13 — Páginas para a Play Store', () => {
  it('privacidade, termos, cookies, reembolso e exclusão de conta existem e abrem sem login', () => {
    for (const doc of ['termos', 'privacidade', 'cookies', 'reembolso', 'excluir-conta'] as const) {
      expect(parseRouteLocation(`/${doc}`)).toEqual({ view: 'legal', param: doc });
      expect(resolveNavigationTarget(doc).path).toBe(`/${doc}`);
      expect(LEGAL_DOCS[doc].sections.length).toBeGreaterThan(2);
    }
    const privacidade = JSON.stringify(LEGAL_DOCS.privacidade);
    for (const quem of ['Google Firebase', 'Vercel', 'Mercado Pago', 'Jitsi']) expect(privacidade).toContain(quem);
    expect(JSON.stringify(LEGAL_DOCS)).not.toContain('@');
  });

  it('exclusão e cópia dos dados pedem login no servidor', async () => {
    expect((await request(app).post('/api/user/delete-account')).status).toBe(401);
    expect((await request(app).get('/api/user/data-export')).status).toBe(401);
  });

  it('não sobrou acesso de teste, propaganda na página inicial nem selo inventado', () => {
    const telas = fs.readdirSync('src', { recursive: true }).map(String).filter((f) => f.endsWith('.tsx') && !f.includes('admin'));
    const tudo = telas.map((f) => fonte(path.join('src', f))).join('\n');
    expect(tudo).not.toMatch(/switchRole|Admin Demo|Modo de Testes|médiuns certificados|credenciad/i);
    expect(fonte('src/App.tsx')).not.toContain('<SpecialTarotPlan');
    expect(fonte('src/App.tsx')).toContain('<BookOffer');
    expect(fonte('src/components/MercadoPagoRechargeModal.tsx')).toContain('<SpecialPlanMini');
  });

  it('manifesto completo, com todos os arquivos no lugar', () => {
    const m = JSON.parse(fonte('public/manifest.webmanifest'));
    expect(JSON.parse(fonte('public/manifest.json'))).toEqual(m);
    expect(m.id).toBe('/');
    for (const i of [...m.icons, ...m.screenshots]) expect(fs.existsSync(publico(i.src)), i.src).toBe(true);
    for (const [, url] of fonte('public/sw.js').matchAll(/^ {2}'(\/[^']+\.[a-z]+)',$/gm)) {
      if (url !== '/index.html') expect(fs.existsSync(publico(url)), url).toBe(true);
    }
  });
});

describe('V13 — Nada inventado', () => {
  it('nenhum oraculista nasce com nota, contagem, anos de prática ou comentário', () => {
    for (const c of INITIAL_CONSULTANTS) {
      expect([c.rating, c.totalReviews, c.totalConsultations, c.experienceYears, c.reviews.length], c.id).toEqual([0, 0, 0, 0, 0]);
      expect(c.bio, c.id).not.toMatch(/\d+ anos/);
    }
  });

  it('os 27 oraculistas da casa respondem na hora, cada um com voz própria', async () => {
    expect(INITIAL_CONSULTANTS).toHaveLength(27);
    for (const c of INITIAL_CONSULTANTS) {
      expect([c.isAI, c.status, ehOraculistaDaCasa(c.id)], c.id).toEqual([true, 'online', true]);
      expect(VOZES_ATENDENTES[c.id], c.id).toBeDefined();
    }
    expect(ehOraculistaDaCasa('human_123')).toBe(false);
    for (const id of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      const oracleType = INITIAL_CONSULTANTS.find((c) => c.id === id)!.specialties[0];
      const consultationId = `casa-${id}`;
      const inicio = await request(app).post('/api/finance/start-consultation').set('x-user-id', 'usr-client-1').send({ consultationId, consultantId: id, oracleType, mode: 'chat' });
      expect(inicio.body.data?.status, id).toBe('active');
      delete consultationSessionsDb[`usr-client-1:${consultationId}`];
      delete usersDb['usr-client-1'].activeConsultationId;
    }
  });

  it('as páginas não trazem ficha de pessoa nem avaliação falsa para o Google', () => {
    const dados = JSON.stringify(gerarPaginasPublicas());
    expect(dados).not.toMatch(/"@type":"Person"|aggregateRating|Consulente Verificado|atendimento automático|oraculistas ao vivo/i);
  });
});

describe('V13 — SEO, posts e imagens', () => {
  const paginas = gerarPaginasPublicas();
  const template = fonte('index.html');

  it('toda imagem citada nas páginas e nos sitemaps existe no site', () => {
    const base = 'https://oraculos-ts.vercel.app';
    for (const p of paginas) {
      const html = montarHtmlDaPagina(template, p);
      for (const [, src] of html.matchAll(/<img src="([^"]+)"/g)) expect(fs.existsSync(publico(src)), `${p.caminho} ${src}`).toBe(true);
      for (const u of [p.ogImage, ...(p.imagens || []).map((i) => i.url)]) expect(fs.existsSync(publico(u.replace(base, ''))), `${p.caminho} ${u}`).toBe(true);
      expect(html).toContain(`<meta property="og:image" content="${p.ogImage}" />`);
      expect(html).toContain(`<meta name="twitter:image" content="${p.ogImage}" />`);
    }
  });

  it('todo link interno das páginas leva a uma página que existe', () => {
    const existentes = new Set(paginas.map((p) => p.caminho));
    for (const p of paginas) {
      for (const [, href] of p.corpoHtml.matchAll(/href="(\/[^"#?]*)/g)) expect(existentes.has(href), `${p.caminho} → ${href}`).toBe(true);
    }
  });

  it('18 artigos com texto de verdade, capa própria em JPG, título e descrição no tamanho certo e sem repetição', () => {
    const posts = getDailyBlogPosts();
    expect(posts).toHaveLength(18);
    expect(new Set(posts.map((p) => p.slug)).size).toBe(18);
    expect(new Set(posts.map((p) => p.coverImage)).size).toBe(18);
    expect(new Set(paginas.map((p) => p.titulo)).size).toBe(paginas.length);
    expect(new Set(paginas.map((p) => p.descricao)).size).toBe(paginas.length);
    for (const p of posts) {
      expect(p.coverImage, p.slug).toBe(`/blog/${p.slug}.jpg`);
      expect(p.content.split(/\s+/).length, p.slug).toBeGreaterThanOrEqual(400);
      expect(p.content, p.slug).not.toMatch(/simb[oó]lic|inteligência artificial|\bIA\b/i);
    }
  });

  it('os arquivos de public/ estão iguais ao que o site gera', () => {
    for (const [nome, conteudo] of Object.entries(gerarSitemaps(paginas))) expect(fonte(`public/${nome}`), nome).toBe(conteudo);
  });

  it('o blog mostra links reais e a busca ignora acento', () => {
    const abrir = vi.fn();
    render(<BlogSection onSelectArticle={abrir} />);
    const link = screen.getAllByRole('link').find((a) => a.getAttribute('href') === '/blog/oracao-de-sao-cipriano')!;
    fireEvent.click(link);
    expect(abrir).toHaveBeenCalledWith('oracao-de-sao-cipriano');
    fireEvent.change(screen.getByLabelText('Pesquisar no blog'), { target: { value: 'buzios' } });
    expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === '/blog/jogo-de-buzios-online-sagrado')).toBe(true);
  });

  it('anúncio do livro com preço, pagamento e aviso de compra', () => {
    render(<BookOffer />);
    expect(screen.getAllByRole('link', { name: /R\$ 387/ })[0].getAttribute('href')).toBe('https://livepix.gg/portalvipbrasil');
    expect(screen.getByRole('link', { name: /Já paguei/ }).getAttribute('href')).toBe('/ajuda-e-privacidade?assunto=livro');
  });
});
