import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Mail, RefreshCw, RotateCcw } from 'lucide-react';
import { auth } from '../../firebase';

interface Chamado {
  id: string;
  protocol: string;
  userName?: string;
  userEmail: string;
  category: string;
  subject: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

const CATEGORIAS: Record<string, string> = {
  general: 'Dúvida geral', billing: 'Pagamento e recarga', refund: 'Reembolso', technical: 'Problema técnico',
  lgpd: 'Privacidade e dados', report: 'Denúncia de resposta', book: 'Livro digital',
};

/** Chamados abertos em Ajuda e Privacidade. Só o administrador vê. */
export const ChamadosPanel: React.FC = () => {
  const [chamados, setChamados] = useState<Chamado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [aviso, setAviso] = useState('');
  const [verResolvidos, setVerResolvidos] = useState(false);

  const pedir = async (url: string, opcoes: RequestInit = {}) => {
    const token = await auth.currentUser?.getIdToken();
    if (!token) throw new Error('Sessão expirada. Entre novamente.');
    const res = await fetch(url, { ...opcoes, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` } });
    const corpo = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(corpo.error?.message || 'Não foi possível concluir agora.');
    return corpo;
  };

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      setChamados((await pedir('/api/admin/support-tickets')).data?.tickets || []);
      setAviso('');
    } catch (e) {
      setAviso(e instanceof Error ? e.message : 'Falha ao carregar.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { void carregar(); }, [carregar]);

  const mudar = async (c: Chamado) => {
    const status = c.status === 'open' ? 'resolved' : 'open';
    try {
      await pedir(`/api/admin/support-tickets/${encodeURIComponent(c.id)}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      setChamados((lista) => lista.map((x) => (x.id === c.id ? { ...x, status } : x)));
    } catch (e) {
      setAviso(e instanceof Error ? e.message : 'Falha ao atualizar.');
    }
  };

  const lista = chamados.filter((c) => verResolvidos || c.status === 'open');
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-xl text-white">Chamados ({chamados.filter((c) => c.status === 'open').length} abertos)</h2>
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={verResolvidos} onChange={(e) => setVerResolvidos(e.target.checked)} className="h-4 w-4 accent-[#d4af37]" /> Mostrar resolvidos
          </label>
          <button type="button" onClick={() => void carregar()} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 cursor-pointer hover:bg-white/10">
            <RefreshCw className={`h-4 w-4 ${carregando ? 'animate-spin' : ''}`} /> Atualizar
          </button>
        </div>
      </div>
      {aviso && <p role="alert" className="rounded-xl border border-red-700/50 bg-red-950/40 p-3 text-sm text-red-200">{aviso}</p>}
      {!carregando && !aviso && lista.length === 0 && <p className="py-10 text-center text-sm text-gray-400">Nenhum chamado aqui.</p>}
      <ul className="space-y-3">
        {lista.map((c) => (
          <li key={c.id} className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-400">
              <span className="font-mono text-amber-300">{c.protocol}</span>
              <span>{CATEGORIAS[c.category] || c.category}</span>
              <span>{new Date(c.createdAt).toLocaleString('pt-BR')}</span>
              {c.status === 'resolved' && <span className="text-emerald-300">Resolvido</span>}
            </div>
            <p className="text-sm font-bold text-white break-words">{c.subject}</p>
            <p className="whitespace-pre-wrap break-words text-sm text-gray-200">{c.message}</p>
            <p className="text-xs text-gray-400 break-all">{c.userName} · {c.userEmail}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href={`mailto:${c.userEmail}?subject=${encodeURIComponent(`${c.protocol}: ${c.subject}`)}`} className="inline-flex items-center gap-2 rounded-xl bg-[#d4af37] px-4 py-2 text-xs font-bold text-black"><Mail className="h-4 w-4" /> Responder</a>
              <button type="button" onClick={() => void mudar(c)} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-xs font-bold text-gray-200 cursor-pointer hover:bg-white/10">
                {c.status === 'open' ? <><CheckCircle2 className="h-4 w-4" /> Marcar resolvido</> : <><RotateCcw className="h-4 w-4" /> Reabrir</>}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
