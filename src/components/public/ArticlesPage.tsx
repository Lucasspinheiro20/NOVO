import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { ARTICLES_CATALOG } from '../../data/medpericiaData';

const CATEGORIES = [
  'Todos',
  'Direito & Medicina',
  'Trabalhista',
  'Previdenciário',
  'Compliance LGPD',
] as const;

export const ArticlesPage: React.FC = () => {
  const { selectedArticleSlug, navigateToPublic } = useMedPericia();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('Todos');

  const activeArticle = selectedArticleSlug
    ? ARTICLES_CATALOG.find((a) => a.slug === selectedArticleSlug)
    : null;

  if (activeArticle) {
    return (
      <div className="bg-[#F4F6F8] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => navigateToPublic('artigos', { articleSlug: null })}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#286A78] hover:text-[#142B45]"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para artigos técnicos
          </button>

          <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <header className="space-y-4 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#286A78]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#142B45]">
                {activeArticle.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{activeArticle.excerpt}</p>
              <p className="text-xs text-slate-500">Autoria: {activeArticle.authorLabel}</p>
            </header>

            <div className="space-y-6">
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2.5">
                  <h2 className="font-display text-xl font-bold text-[#142B45]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <footer className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-slate-500">
                Temas: {activeArticle.keywords.join(' · ')}
              </div>
              <button
                type="button"
                onClick={() => navigateToPublic('solicitar')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg whitespace-nowrap"
              >
                Solicitar suporte técnico
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </footer>
          </article>
        </div>
      </div>
    );
  }

  const filtered =
    activeCategory === 'Todos'
      ? ARTICLES_CATALOG
      : ARTICLES_CATALOG.filter((a) => a.category === activeCategory);

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#286A78]">Conteúdo Educativo</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Artigos Técnicos em Medicina Legal e Perícias
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Materiais informativos sobre prova pericial, formulação de quesitos, nexo causal
              trabalhista, critérios previdenciários e governança LGPD.
            </p>
          </div>
        </div>

        {/* Segmented filter buttons (zero static pills) */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-slate-200 rounded-lg w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#142B45] text-white'
                  : 'text-slate-600 hover:text-[#142B45] hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article) => (
            <article
              key={article.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#286A78] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#286A78]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#142B45]">{article.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{article.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">{article.authorLabel}</span>
                <button
                  type="button"
                  onClick={() =>
                    navigateToPublic('artigos', { articleSlug: article.slug })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] hover:text-[#286A78]"
                >
                  Ler artigo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
