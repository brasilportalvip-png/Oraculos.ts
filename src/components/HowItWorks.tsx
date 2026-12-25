import React from 'react';
import { Users, Wallet, MessageSquare, ShieldCheck, Zap, Sparkles, Clock } from 'lucide-react';
import { useConsultation } from '../context/ConsultationContext';

export const HowItWorks: React.FC = () => {
  const { setIsRechargeModalOpen } = useConsultation();

  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 gold-accent text-xs font-bold uppercase tracking-widest">
          <HelpCircle className="w-4 h-4 gold-accent" />
          Passo a passo
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-white">Como funciona a consulta</h1>
        <p className="text-xs sm:text-sm text-gray-400 font-light">
          Da escolha do oraculista à resposta, em três passos.
        </p>
      </div>

      {/* 3 Step Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 glass-card border border-white/10 rounded-2xl space-y-4 shadow-xl relative overflow-hidden group hover:border-[#d4af37]/50 transition-all">
          <div className="text-4xl font-serif gold-accent opacity-20 absolute top-4 right-6">01</div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 gold-accent w-fit">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-light text-white group-hover:text-[#d4af37] transition-colors">Escolha o oraculista</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Veja quem atende o oráculo que você quer, o valor por minuto e quem está online.
          </p>
        </div>

        <div className="p-8 glass-card border border-white/10 rounded-2xl space-y-4 shadow-xl relative overflow-hidden group hover:border-[#d4af37]/50 transition-all">
          <div className="text-4xl font-serif gold-accent opacity-20 absolute top-4 right-6">02</div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 gold-accent w-fit">
            <Wallet className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-light text-white group-hover:text-[#d4af37] transition-colors">Compre minutos</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Pague com Pix ou cartão pelo Mercado Pago. Os minutos ficam guardados na sua conta até você usar.
          </p>
        </div>

        <div className="p-8 glass-card border border-white/10 rounded-2xl space-y-4 shadow-xl relative overflow-hidden group hover:border-[#d4af37]/50 transition-all">
          <div className="text-4xl font-serif gold-accent opacity-20 absolute top-4 right-6">03</div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 gold-accent w-fit">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl font-light text-white group-hover:text-[#d4af37] transition-colors">Abra o jogo</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Faça a sua pergunta e receba a leitura na hora. O cronômetro fica na tela, e você encerra quando quiser.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="p-8 sm:p-10 rounded-3xl mystical-gradient glass-card border border-white/10 text-center space-y-4">
        <h2 className="font-serif text-3xl font-light text-white">Pronto para buscar suas respostas?</h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-lg mx-auto font-light">
          Escolha um pacote de minutos e faça a sua primeira consulta.
        </p>
        <button
          onClick={() => setIsRechargeModalOpen(true)}
          className="px-6 py-3 bg-[#d4af37] hover:bg-[#b8952b] text-black font-bold text-xs uppercase tracking-widest rounded-xl shadow-xl transition-transform hover:scale-105 cursor-pointer"
        >
          Ver pacotes de minutos
        </button>
      </div>
    </div>
  );
};

function HelpCircle(props: any) {
  return <Sparkles {...props} />;
}
