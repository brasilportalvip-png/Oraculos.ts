import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Shield, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ExcluirConta } from '../ExcluirConta';

/** Links do tipo /ajuda-e-privacidade?assunto=livro já abrem o formulário certo. */
const ASSUNTOS: Record<string, { categoria: string; assunto: string }> = {
  livro: { categoria: 'book', assunto: 'Paguei o livro Zé Pelintra Carioca' },
  denuncia: { categoria: 'report', assunto: 'Denúncia de uma resposta' },
};

export const HelpAndPrivacy: React.FC<{ secundaria?: boolean }> = ({ secundaria = false }) => {
  const Titulo = secundaria ? 'h2' : 'h1';
  const [ASSUNTO] = useState(() => ASSUNTOS[new URLSearchParams(window.location.search).get('assunto') || '']);
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'faq' | 'support' | 'lgpd'>(ASSUNTO ? 'support' : 'faq');

  // Support AI Assistant State
  const [userQuery, setUserQuery] = useState('');
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Ticket Form State
  const [ticketName, setTicketName] = useState(user && user.id !== 'guest' ? user.name : '');
  const [ticketEmail, setTicketEmail] = useState(user?.email || '');
  const [ticketSubject, setTicketSubject] = useState(ASSUNTO?.assunto || '');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketCategory, setTicketCategory] = useState(ASSUNTO?.categoria || 'general');
  const [ticketLoading, setTicketLoading] = useState(false);
  const [ticketProtocol, setTicketProtocol] = useState<string | null>(null);
  const [ticketError, setTicketError] = useState<string | null>(null);

  const handleAskSupportAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;
    setLoadingAi(true);
    setAiReply(null);
    try {
      const res = await fetch('/api/ai/moderate-and-support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userQuery,
          userMessage: userQuery,
          userContext: user ? { uid: user.id, email: user.email, role: user.role } : undefined,
        }),
      });
      const data = await res.json();
      const reply = data.data?.reply || data.reply || (data.success ? 'Solicitação recebida com sucesso.' : null);
      if (reply) {
        setAiReply(reply);
      } else {
        setAiReply('A resposta do suporte não pôde ser carregada. Tente novamente.');
      }
    } catch {
      setAiReply('Erro ao comunicar com o canal de atendimento. Tente novamente.');
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketEmail || !ticketMessage || !ticketSubject) {
      setTicketError('Preencha todos os campos obrigatórios.');
      return;
    }

    setTicketLoading(true);
    setTicketError(null);

    try {
      const res = await fetch('/api/support/ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: ticketEmail,
          name: ticketName || 'Consulente',
          subject: ticketSubject,
          message: ticketMessage,
          category: ticketCategory,
          userId: user?.id,
        }),
      });

      const data = await res.json();
      if (data.success && data.data?.protocol) {
        setTicketProtocol(data.data.protocol);
        setTicketSubject('');
        setTicketMessage('');
      } else {
        setTicketError(data.error?.message || 'Falha ao registrar chamado no servidor.');
      }
    } catch {
      setTicketError('Erro de conexão ao enviar chamado. Tente novamente.');
    } finally {
      setTicketLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 gold-accent text-xs font-bold uppercase tracking-widest">
          <HelpCircle className="w-4 h-4 gold-accent" />
          Ajuda e Privacidade
        </div>
        <Titulo className="font-serif text-3xl sm:text-4xl font-light text-white">Ajuda e Privacidade</Titulo>
        <p className="text-xs sm:text-sm text-gray-400 font-light">
          Dúvidas, chamados para a equipe e os seus dados.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/10 pb-3">
        <button
          onClick={() => setActiveTab('faq')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'faq' ? 'bg-[#d4af37] text-black shadow-md' : 'glass-card text-gray-400 hover:text-white'
          }`}
        >
          Dúvidas
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'support' ? 'bg-[#d4af37] text-black shadow-md' : 'glass-card text-gray-400 hover:text-white'
          }`}
        >
          Falar com a equipe
        </button>
        <button
          onClick={() => setActiveTab('lgpd')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'lgpd' ? 'bg-[#d4af37] text-black shadow-md' : 'glass-card text-gray-400 hover:text-white'
          }`}
        >
          Meus dados
        </button>
      </div>

      {/* TAB 1: FAQ */}
      {activeTab === 'faq' && (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="text-base font-bold text-amber-300">Como são cobradas as consultas?</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Você paga só o tempo de consulta aberta. O cronômetro fica visível o tempo todo e para quando você encerra.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="text-base font-bold text-amber-300">Quais as formas de pagamento disponíveis?</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Pix e cartão de crédito, pelo Mercado Pago. Os minutos entram na conta assim que o pagamento é confirmado.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <h3 className="text-base font-bold text-amber-300">Posso solicitar reembolso de minutos não utilizados?</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Sim. Conforme o Código de Defesa do Consumidor (Art. 49), você tem até 7 dias para solicitar o reembolso de pacotes de minutos não consumidos através de um chamado de suporte.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: AI SUPPORT ASSISTANT & TICKETS */}
      {activeTab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* AI Support Chat Box */}
          <div className="p-6 glass-card border border-white/10 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 gold-accent" />
              <h3 className="font-serif text-xl font-light text-white">Dúvida rápida</h3>
            </div>
            <p className="text-sm text-gray-300">
              Resposta na hora sobre recarga, minutos, reembolso e cadastro.
            </p>

            <form onSubmit={handleAskSupportAi} className="space-y-3">
              <input
                type="text"
                value={userQuery}
                onChange={(e) => setUserQuery(e.target.value)}
                placeholder="Ex: Como funciona a recarga de minutos via Pix?"
                className="w-full px-4 py-2.5 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                required
              />
              <button
                type="submit"
                disabled={loadingAi}
                className="w-full py-2.5 bg-[#d4af37] hover:bg-[#b8952b] text-black font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer disabled:opacity-50"
              >
                {loadingAi ? 'Procurando...' : 'Perguntar'}
              </button>
            </form>

            {aiReply && (
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-xs text-gray-200 leading-relaxed font-light whitespace-pre-wrap">
                {aiReply}
              </div>
            )}
          </div>

          {/* Ticket Form */}
          <div className="p-6 glass-card border border-white/10 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 gold-accent" />
              <h3 className="font-serif text-xl font-light text-white">Abrir um chamado</h3>
            </div>
            <p className="text-sm text-gray-300">
              Conte o que aconteceu. Você recebe um número de protocolo na hora.
            </p>

            {ticketProtocol ? (
              <div className="p-5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <span className="font-bold text-sm">Chamado enviado</span>
                </div>
                <div className="p-3 bg-black/40 rounded-xl font-mono text-xs text-amber-300">
                  Protocolo: <span className="font-bold">{ticketProtocol}</span>
                </div>
                <p className="text-[11px] text-gray-300">
                  A resposta chega no e-mail informado. Guarde o número do protocolo.
                </p>
                <button
                  onClick={() => setTicketProtocol(null)}
                  className="mt-2 text-xs text-amber-400 underline cursor-pointer"
                >
                  Abrir outro chamado
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitTicket} className="space-y-3">
                {ticketError && (
                  <div className="p-3 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{ticketError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1 font-semibold">Seu Nome</label>
                    <input
                      type="text"
                      value={ticketName}
                      onChange={(e) => setTicketName(e.target.value)}
                      placeholder="Nome completo"
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1 font-semibold">Seu E-mail</label>
                    <input
                      type="email"
                      value={ticketEmail}
                      onChange={(e) => setTicketEmail(e.target.value)}
                      placeholder="seu.email@exemplo.com"
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-semibold">Categoria</label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="general">Dúvida Geral</option>
                    <option value="billing">Pagamento & Recarga Pix</option>
                    <option value="refund">Reembolso</option>
                    <option value="technical">Suporte Técnico da Sala</option>
                    <option value="lgpd">Privacidade e dados</option>
                    <option value="book">Livro digital</option>
                    <option value="report">Denunciar uma resposta</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-semibold">Assunto</label>
                  <input
                    type="text"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Ex: Dúvida sobre crédito de minutos"
                    className="w-full px-3 py-2 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1 font-semibold">Mensagem</label>
                  <textarea
                    rows={3}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder={ASSUNTO?.categoria === 'book' ? 'Nome de quem pagou, dia e hora do pagamento e o e-mail onde quer receber o PDF.' : 'Escreva aqui.'}
                    className="w-full p-3 bg-black border border-white/10 rounded-xl text-base text-white focus:outline-none focus:border-[#d4af37]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={ticketLoading}
                  className="w-full py-2.5 bg-white/10 hover:bg-[#d4af37] hover:text-black text-white font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-colors disabled:opacity-50"
                >
                  {ticketLoading ? 'Enviando...' : 'Enviar chamado'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Privacidade: os botões que resolvem de verdade */}
      {activeTab === 'lgpd' && (
        <div className="max-w-2xl mx-auto p-5 sm:p-6 glass-card border border-white/10 rounded-2xl space-y-5">
          <div className="flex items-start gap-3 border-b border-white/10 pb-4">
            <Shield className="w-6 h-6 gold-accent shrink-0" />
            <div>
              <h2 className="font-serif text-xl text-white">Seus dados</h2>
              <p className="text-sm text-gray-300">
                Baixe uma cópia ou exclua a conta agora mesmo. O que guardamos e por quê está na{' '}
                <a href="/privacidade" className="font-bold text-[#d4af37] underline underline-offset-4">Política de Privacidade</a>.
              </p>
            </div>
          </div>
          <ExcluirConta />
        </div>
      )}
    </div>
  );
};
