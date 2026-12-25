import React from 'react';
import { ArrowLeft, Scale } from 'lucide-react';
import { SEOHead } from './SEOHead';

import { ExcluirConta } from './ExcluirConta';
import { LEGAL_DOCS, type LegalDocType } from '../data/legalDocs';

export type { LegalDocType };

interface LegalPageProps {
  type: LegalDocType;
  onBack: () => void;
  onNavigateDoc: (doc: LegalDocType) => void;
}


const ABAS: Array<[LegalDocType, string]> = [
  ['termos', 'Termos'],
  ['privacidade', 'Privacidade'],
  ['cookies', 'Cookies'],
  ['reembolso', 'Reembolso'],
  ['excluir-conta', 'Excluir conta'],
];

export const LegalPage: React.FC<LegalPageProps> = ({ type, onBack, onNavigateDoc }) => {
  const doc = LEGAL_DOCS[type] || LEGAL_DOCS.termos;

  return (
    <div className="space-y-10 max-w-4xl mx-auto pb-16">
      <SEOHead
        title={doc.title}
        description={doc.subtitle}
        canonicalPath={doc.canonical}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: doc.h1,
          description: doc.subtitle,
          publisher: {
            '@type': 'Organization',
            name: 'ORACULOS.TS',
            url: 'https://oraculos-ts.vercel.app',
          },
        }}
      />

      {/* Top Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-[#d4af37] border border-white/10 transition-colors cursor-pointer w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar ao início
        </button>

        <nav aria-label="Documentos" className="flex flex-wrap gap-2">
          {ABAS.map(([doc, nome]) => (
            <a
              key={doc}
              href={LEGAL_DOCS[doc].canonical}
              onClick={(e) => { e.preventDefault(); onNavigateDoc(doc); }}
              aria-current={type === doc ? 'page' : undefined}
              className={`px-3 py-2 rounded-lg text-xs font-semibold ${
                type === doc ? 'bg-[#d4af37] text-black font-bold' : 'bg-white/5 text-gray-300 hover:text-white'
              }`}
            >
              {nome}
            </a>
          ))}
        </nav>
      </div>

      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-[#150F26] border border-purple-800/40 shadow-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest">
          <Scale className="w-3.5 h-3.5 text-amber-400" />
          Documento da casa
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight">
          {doc.h1}
        </h1>
        <p className="text-sm text-gray-200 leading-relaxed">
          {doc.subtitle}
        </p>
        <div className="text-xs text-purple-200/80 pt-1">
          Última atualização: {doc.lastUpdated}
        </div>
      </div>

      {type === 'excluir-conta' && <ExcluirConta />}

      {/* Content Sections */}
      <div className="space-y-6">
        {doc.sections.map((section, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 rounded-2xl bg-[#150F26]/60 border border-purple-900/40 space-y-3"
          >
            <h2 className="font-serif text-lg sm:text-xl font-light text-amber-200">
              {section.title}
            </h2>
            <div className="space-y-2 text-sm text-gray-200 leading-relaxed">
              {section.content.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
