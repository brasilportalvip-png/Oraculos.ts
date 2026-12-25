import React, { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ANUNCIOS_DO_LIVRO } from '../data/anunciosDoLivro';
import { LIVRO, LIVRO_PAGAMENTO } from '../data/livro';

export const PRIMEIRO_MS = 15_000;
export const INTERVALO_MS = 120_000;
export const MAXIMO_POR_VISITA = 6;
const VEZ = 'oraculos_anuncio_livro';
const JA_TEM = 'oraculos_ja_tem_livro';

const ler = (chave: string) => { try { return localStorage.getItem(chave); } catch { return null; } };
const gravar = (chave: string, valor: string) => { try { localStorage.setItem(chave, valor); } catch { /* sem armazenamento */ } };

/**
 * Um anúncio por vez, na sequência dos 30, sem repetir até a volta completa.
 * Não cobre a página nem aparece na consulta, no pagamento, no cadastro e nas páginas legais.
 */
export const PopupDoLivro: React.FC<{ pausado: boolean }> = ({ pausado }) => {
  const [atual, setAtual] = useState<number | null>(null);
  const [vistos, setVistos] = useState(0);
  const [jaTem, setJaTem] = useState(() => ler(JA_TEM) === '1');

  useEffect(() => {
    if (pausado) { setAtual(null); return; }
    if (atual !== null || jaTem || vistos >= MAXIMO_POR_VISITA) return;
    let relogio: number;
    const tentar = () => {
      // Alguém está entrando na conta ou com o menu aberto: espera
      if (document.querySelector('input[type="password"], #mobile-primary-navigation')) {
        relogio = window.setTimeout(tentar, 10_000);
        return;
      }
      const vez = (Number(ler(VEZ)) || 0) % ANUNCIOS_DO_LIVRO.length;
      gravar(VEZ, String(vez + 1));
      setAtual(vez);
      setVistos((n) => n + 1);
    };
    relogio = window.setTimeout(tentar, vistos === 0 ? PRIMEIRO_MS : INTERVALO_MS);
    return () => window.clearTimeout(relogio);
  }, [pausado, atual, jaTem, vistos]);

  useEffect(() => {
    if (atual === null) return;
    const fechar = (e: KeyboardEvent) => { if (e.key === 'Escape') setAtual(null); };
    window.addEventListener('keydown', fechar);
    return () => window.removeEventListener('keydown', fechar);
  }, [atual]);

  if (atual === null || pausado) return null;
  const anuncio = ANUNCIOS_DO_LIVRO[atual];
  return (
    <aside
      role="dialog"
      aria-label="Anúncio do livro"
      data-testid="popup-livro"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[540px] rounded-3xl border-2 border-[#D4AF37] bg-[radial-gradient(circle_at_15%_20%,#6b2410_0%,#2a0d08_45%,#0b0406_100%)] p-4 shadow-[0_0_60px_rgba(212,90,30,0.55)] animate-in fade-in slide-in-from-bottom duration-500 motion-reduce:animate-none sm:inset-x-auto sm:right-6 sm:bottom-6 sm:p-6"
    >
      <button type="button" onClick={() => setAtual(null)} aria-label="Fechar anúncio" className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white hover:bg-black cursor-pointer">
        <X className="h-5 w-5" />
      </button>
      <div className="flex items-center gap-4 sm:gap-6">
        <img src={LIVRO.cover} alt="Capa do livro Zé Pelintra Carioca" width={640} height={905} className="w-24 shrink-0 rounded-md shadow-[8px_10px_26px_rgba(0,0,0,0.8)] sm:w-36" />
        <div className="min-w-0">
          <p className="pr-9 text-sm font-semibold text-[#F5D67A]">Livro {LIVRO.title}</p>
          <p className="mt-1 font-serif text-xl font-extrabold leading-tight text-white sm:text-[1.7rem]" style={{ textWrap: 'balance' } as React.CSSProperties}>{anuncio.chamada}</p>
          <p className="mt-2 text-sm leading-snug text-gray-100 sm:text-base">{anuncio.texto}</p>
        </div>
      </div>
      <a
        href={LIVRO_PAGAMENTO}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setAtual(null)}
        className="mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-[#F0C84A] to-amber-600 px-4 text-base font-extrabold text-black shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:brightness-110 sm:text-lg"
      >
        Quero o livro por R$ {LIVRO.price} <ExternalLink className="h-4 w-4" />
      </a>
      <p className="mt-2 text-center text-xs text-gray-200">
        PDF com {LIVRO.pages} páginas. No LivePix, informe R$ {LIVRO.price},00 e escreva LIVRO.
      </p>
      <p className="mt-1 text-center text-xs text-gray-300">
        <a href="/ajuda-e-privacidade?assunto=livro" className="underline underline-offset-2 hover:text-white">Já paguei</a>
        <span aria-hidden="true"> · </span>
        <button type="button" onClick={() => { gravar(JA_TEM, '1'); setJaTem(true); setAtual(null); }} className="underline underline-offset-2 hover:text-white cursor-pointer">Já tenho o livro</button>
      </p>
    </aside>
  );
};
