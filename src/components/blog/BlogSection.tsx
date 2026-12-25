import React, { useState } from 'react';
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '../../data/mockData';
import { getSafeBlogImage, handleBlogImageError, nomeDaCategoria } from '../../utils/blogImageUtils';

const semAcento = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const POSTS = [...INITIAL_BLOG_POSTS].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
const CATEGORIAS = [...new Set(POSTS.map((p) => p.category))];

export const BlogSection: React.FC<{ onSelectArticle: (slug: string) => void }> = ({ onSelectArticle }) => {
  const [categoria, setCategoria] = useState<string>('all');
  const [busca, setBusca] = useState('');

  const termo = semAcento(busca.trim());
  const lista = POSTS.filter(
    (p) =>
      (categoria === 'all' || p.category === categoria) &&
      (!termo || semAcento([p.title, p.summary, ...(p.tags || [])].join(' ')).includes(termo)),
  );

  return (
    <div className="space-y-8 pb-12">
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-3xl sm:text-4xl font-light text-white">Blog de Tarot e Oráculos</h1>
        <p className="text-sm sm:text-base text-gray-300">
          São Cipriano, tarot, baralho cigano, búzios, runas e astrologia explicados com fundamento e em português claro.
        </p>
      </div>

      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            aria-label="Pesquisar no blog"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Pesquisar no blog"
            className="w-full pl-10 pr-10 py-3 bg-black/50 border border-white/15 rounded-2xl text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#d4af37] transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {busca && (
            <button type="button" aria-label="Limpar pesquisa" onClick={() => setBusca('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {['all', ...CATEGORIAS].map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={categoria === id}
              onClick={() => setCategoria(id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                categoria === id ? 'bg-[#d4af37] text-black shadow-md' : 'glass-card border border-white/10 text-gray-300 hover:text-white hover:border-[#d4af37]/40'
              }`}
            >
              {id === 'all' ? 'Todos' : nomeDaCategoria(id)}
            </button>
          ))}
        </div>
      </div>

      {lista.length === 0 ? (
        <p className="py-12 text-center text-sm text-gray-300">Nenhum artigo com esse termo. Tente outra palavra.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lista.map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onSelectArticle(post.slug);
              }}
              className="group glass-card border border-white/10 hover:border-[#d4af37] rounded-2xl overflow-hidden transition-all flex flex-col hover:bg-white/[0.05]"
            >
              <img
                src={getSafeBlogImage(post.coverImage, post.category)}
                alt={post.altText || post.title}
                width={1200}
                height={630}
                onError={(e) => handleBlogImageError(e, post.category)}
                loading="lazy"
                className="w-full h-auto aspect-[1200/630] object-cover"
              />
              <div className="p-5 space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-300">
                  <span className="font-bold text-[#d4af37]">{nomeDaCategoria(post.category)}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" aria-hidden="true" />{post.readTime}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="font-serif text-xl font-light text-white group-hover:text-[#d4af37] transition-colors">{post.title}</h2>
                <p className="text-sm text-gray-300 line-clamp-3 leading-relaxed">{post.summary}</p>
              </div>
              <span className="mx-5 mb-5 pt-3 flex items-center justify-between border-t border-white/10 text-sm font-bold text-[#d4af37] group-hover:text-white">
                Ler o artigo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      )}

      <p className="text-center text-sm text-gray-300">
        <BookOpen className="inline w-4 h-4 text-[#d4af37] mr-1.5" aria-hidden="true" />
        Quer ver isso no seu caso? <a href="/oraculos" className="font-bold text-[#d4af37] underline underline-offset-4">Escolha um oráculo</a>.
      </p>
    </div>
  );
};
