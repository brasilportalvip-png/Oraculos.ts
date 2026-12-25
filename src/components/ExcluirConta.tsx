import React, { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';

/** Baixar os dados e excluir a conta de verdade, na hora. Aparece em /excluir-conta, na Ajuda e em Minha conta. */
export const ExcluirConta: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const [frase, setFrase] = useState('');
  const [ocupado, setOcupado] = useState<'baixar' | 'excluir' | null>(null);
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);
  const [excluida, setExcluida] = useState(false);

  const pedir = async (caminho: string, metodo: 'GET' | 'POST') => {
    const token = await auth.currentUser?.getIdToken(true);
    if (!token) throw new Error('Entre de novo na sua conta e tente outra vez.');
    const res = await fetch(caminho, { method: metodo, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } });
    const corpo = await res.json().catch(() => ({}));
    if (!res.ok || !corpo.success) throw new Error(corpo.error?.message || 'Não foi possível concluir agora. Tente de novo.');
    return corpo;
  };

  const baixar = async () => {
    setOcupado('baixar');
    setAviso(null);
    try {
      const corpo = await pedir('/api/user/data-export', 'GET');
      const url = URL.createObjectURL(new Blob([JSON.stringify(corpo.data, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'meus-dados-oraculos.json';
      a.click();
      URL.revokeObjectURL(url);
      setAviso({ ok: true, texto: 'Pronto. O arquivo com os seus dados foi baixado.' });
    } catch (e) {
      setAviso({ ok: false, texto: e instanceof Error ? e.message : 'Não foi possível baixar agora.' });
    } finally {
      setOcupado(null);
    }
  };

  const excluir = async () => {
    setOcupado('excluir');
    setAviso(null);
    try {
      await pedir('/api/user/delete-account', 'POST');
      setExcluida(true);
      await logout().catch(() => undefined);
    } catch (e) {
      setAviso({ ok: false, texto: e instanceof Error ? e.message : 'Não foi possível excluir agora.' });
    } finally {
      setOcupado(null);
    }
  };

  if (excluida) {
    return <p role="status" className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-sm text-emerald-200">Sua conta e os seus dados foram excluídos. Obrigado por ter passado por aqui.</p>;
  }
  if (!isAuthenticated) {
    return (
      <div className="rounded-2xl border border-[#d4af37]/40 bg-black/40 p-5 space-y-3">
        <p className="text-sm text-gray-200">Entre na sua conta para baixar os seus dados ou excluir tudo agora mesmo.</p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('oraculos:abrir-cadastro', { detail: 'login' }))}
          className="min-h-[46px] rounded-xl bg-[#d4af37] px-5 text-sm font-bold text-black cursor-pointer hover:brightness-110"
        >
          Entrar na minha conta
        </button>
      </div>
    );
  }
  return (
    <div className="space-y-4" data-testid="excluir-conta">
      <button type="button" onClick={() => void baixar()} disabled={ocupado !== null} className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#d4af37]/50 bg-black/40 px-5 text-sm font-bold text-amber-200 cursor-pointer hover:bg-black/70 disabled:opacity-50">
        <Download className="h-4 w-4" /> {ocupado === 'baixar' ? 'Preparando...' : 'Baixar meus dados'}
      </button>
      <div className="rounded-2xl border border-red-700/50 bg-red-950/30 p-5 space-y-3">
        <label htmlFor="frase-excluir" className="block text-sm text-gray-100">
          Para excluir a conta, o saldo e todo o histórico, digite <strong>EXCLUIR</strong>. Não tem volta.
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="frase-excluir"
            value={frase}
            onChange={(e) => setFrase(e.target.value)}
            autoComplete="off"
            className="min-h-[46px] w-full rounded-xl border border-red-900/70 bg-black/60 px-4 text-base text-white outline-none focus:border-red-500 sm:max-w-[200px]"
          />
          <button type="button" onClick={() => void excluir()} disabled={ocupado !== null || frase.trim().toUpperCase() !== 'EXCLUIR'} className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-red-700 px-5 text-sm font-bold text-white cursor-pointer hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40">
            <Trash2 className="h-4 w-4" /> {ocupado === 'excluir' ? 'Excluindo...' : 'Excluir minha conta'}
          </button>
        </div>
      </div>
      {aviso && <p role="status" className={`text-sm ${aviso.ok ? 'text-emerald-300' : 'text-red-300'}`}>{aviso.texto}</p>}
    </div>
  );
};
