import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ORACLE_CATEGORIES } from '../data/oracleConfig';
import { OracleType } from '../types';
import { canonicalOracleSlug } from '../routing/routes';
import { capaDoOraculo } from '../seo/yoast';

interface Props {
  onSelectOracleCategory: (oracle: OracleType) => void;
}

export const OraclesDirectory: React.FC<Props> = ({ onSelectOracleCategory }) => (
  <div className="space-y-8 pb-12">
    <div className="text-center max-w-2xl mx-auto space-y-3">
      <h1 className="font-serif text-3xl sm:text-4xl font-light text-white">Escolha o seu oráculo</h1>
      <p className="text-sm sm:text-base text-gray-300">
        São {Object.keys(ORACLE_CATEGORIES).length} oráculos. Toque em um para ver como funciona e quem atende.
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Object.values(ORACLE_CATEGORIES).map((cat) => {
        const slug = canonicalOracleSlug(cat.type) || cat.type;
        return (
          <a
            key={cat.type}
            href={`/oraculos/${slug}`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              onSelectOracleCategory(cat.type);
            }}
            className="group glass-card border border-white/10 hover:border-[#d4af37]/70 rounded-2xl overflow-hidden transition-all flex flex-col hover:bg-white/[0.05]"
          >
            <img src={capaDoOraculo(slug)} alt="" width={1200} height={630} loading="lazy" className="w-full h-auto" />
            <div className="p-5 flex-1 space-y-2">
              <h2 className="font-serif text-2xl font-light text-white group-hover:text-[#d4af37] transition-colors">{cat.name}</h2>
              <p className="text-sm text-gray-300 leading-relaxed">{cat.shortDesc}</p>
            </div>
            <span className="mx-5 mb-5 pt-3 border-t border-white/10 flex items-center justify-between text-sm font-bold text-[#d4af37] group-hover:text-white">
              Ver oraculistas
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </span>
          </a>
        );
      })}
    </div>
  </div>
);
