// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { INTERVALO_MS, MAXIMO_POR_VISITA, PRIMEIRO_MS, PopupDoLivro } from '../src/components/PopupDoLivro';
import { ANUNCIOS_DO_LIVRO } from '../src/data/anunciosDoLivro';

const passar = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
describe('Anúncios do livro', () => {
  beforeEach(() => { vi.useFakeTimers(); localStorage.clear(); });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it('são 30, todos diferentes', () => {
    expect(ANUNCIOS_DO_LIVRO).toHaveLength(30);
    expect(new Set(ANUNCIOS_DO_LIVRO.map((a) => a.chamada)).size).toBe(30);
    expect(new Set(ANUNCIOS_DO_LIVRO.map((a) => a.texto)).size).toBe(30);
  });

  it('um por vez, outro depois do intervalo, com limite por visita, e leva ao LivePix', () => {
    render(<PopupDoLivro pausado={false} />);
    expect(screen.queryByTestId('popup-livro')).toBeNull();
    for (let i = 0; i < MAXIMO_POR_VISITA; i++) {
      passar(i ? INTERVALO_MS : PRIMEIRO_MS);
      expect(screen.getByTestId('popup-livro').textContent).toContain(ANUNCIOS_DO_LIVRO[i].chamada);
      expect(screen.getByRole('link', { name: /R\$ 387/ }).getAttribute('href')).toBe('https://livepix.gg/portalvipbrasil');
      fireEvent.click(screen.getByLabelText('Fechar anúncio'));
      expect(screen.queryByTestId('popup-livro')).toBeNull();
    }
    passar(INTERVALO_MS * 3);
    expect(screen.queryByTestId('popup-livro')).toBeNull();
  });

  it('some na consulta e não volta para quem já tem o livro', () => {
    const { rerender } = render(<PopupDoLivro pausado={false} />);
    passar(PRIMEIRO_MS);
    rerender(<PopupDoLivro pausado />);
    expect(screen.queryByTestId('popup-livro')).toBeNull();
    rerender(<PopupDoLivro pausado={false} />);
    passar(INTERVALO_MS);
    fireEvent.click(screen.getByText('Já tenho o livro'));
    passar(INTERVALO_MS * 3);
    expect(screen.queryByTestId('popup-livro')).toBeNull();
  });
});
