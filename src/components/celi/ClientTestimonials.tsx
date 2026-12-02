import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, MessageSquarePlus, PenSquare, Plus, Star, X } from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import { CELI_CONFIG } from '../../data/celiData';
import { GoogleReviewItem } from '../../types/celi';

type StarFilter = 'all' | '5' | '4' | '3_or_less';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const StarRow: React.FC<{ rating: number; size?: 'sm' | 'md' }> = ({
  rating,
  size = 'sm',
}) => {
  const rounded = Math.round(rating);
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1).replace('.', ',')} de 5 estrelas`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const filled = starIndex <= rounded;
        return (
          <Star
            key={starIndex}
            className={`${iconClass} ${
              filled ? 'fill-[#C5A46D] text-[#C5A46D]' : 'text-slate-300'
            }`}
          />
        );
      })}
    </div>
  );
};

const TestimonialCard: React.FC<{ review: GoogleReviewItem }> = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 220;
  const displayedText =
    isLong && !expanded ? `${review.text.slice(0, 220).trimEnd()}…` : review.text;

  const metaParts = [
    review.companyOrRole,
    review.dateLabel,
    review.sourceLabel || 'Google',
  ].filter(Boolean);

  return (
    <article className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#176B78] transition-colors duration-150">
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <StarRow rating={review.rating} />
          <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
            {review.rating.toFixed(1).replace('.', ',')}
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-sm text-slate-700 leading-relaxed">“{displayedText}”</p>
          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-semibold text-[#176B78] hover:text-[#102A43] transition-colors duration-150 whitespace-nowrap"
            >
              {expanded ? 'Mostrar menos' : 'Ler avaliação completa'}
            </button>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-9 h-9 rounded-lg bg-[#102A43] text-white text-xs font-bold flex items-center justify-center shrink-0"
        >
          {getInitials(review.author)}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#102A43] truncate">
            {review.author}
          </div>
          <div className="text-xs text-slate-500 truncate">
            {metaParts.join(' · ')}
          </div>
        </div>
      </div>
    </article>
  );
};

export const ClientTestimonials: React.FC = () => {
  const { googleReviews, addGoogleReview, setWorkspaceView } = useCeli();
  const [starFilter, setStarFilter] = useState<StarFilter>('all');
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const [author, setAuthor] = useState('');
  const [companyOrRole, setCompanyOrRole] = useState('');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [dateLabel, setDateLabel] = useState('Google');
  const [text, setText] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const summary = useMemo(() => {
    const total = googleReviews.length;
    if (total === 0) {
      return { total: 0, average: 0, count5: 0, count4: 0, count3OrLess: 0 };
    }
    const sum = googleReviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      total,
      average: sum / total,
      count5: googleReviews.filter((r) => r.rating === 5).length,
      count4: googleReviews.filter((r) => r.rating === 4).length,
      count3OrLess: googleReviews.filter((r) => r.rating <= 3).length,
    };
  }, [googleReviews]);

  const filteredReviews = useMemo(() => {
    if (starFilter === '5') return googleReviews.filter((r) => r.rating === 5);
    if (starFilter === '4') return googleReviews.filter((r) => r.rating === 4);
    if (starFilter === '3_or_less') return googleReviews.filter((r) => r.rating <= 3);
    return googleReviews;
  }, [googleReviews, starFilter]);

  useEffect(() => {
    if (starFilter !== 'all' && filteredReviews.length === 0 && googleReviews.length > 0) {
      setStarFilter('all');
    }
  }, [starFilter, filteredReviews.length, googleReviews.length]);

  const openManager = () => {
    setWorkspaceView('admin-quotes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (author.trim().length < 2 || text.trim().length < 5) {
      setFormError('Informe o nome do avaliador no Google e o texto real da avaliação.');
      return;
    }
    addGoogleReview({
      author: author.trim(),
      companyOrRole: companyOrRole.trim() || undefined,
      rating,
      dateLabel: dateLabel.trim() || 'Google',
      text: text.trim(),
      sourceLabel: 'Google',
    });
    setAuthor('');
    setCompanyOrRole('');
    setRating(5);
    setText('');
    setFormError(null);
    setQuickAddOpen(false);
  };

  const gridColsClass =
    filteredReviews.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

  return (
    <section
      aria-labelledby="celi-testimonials-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16 pb-4 lg:pb-6"
    >
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#176B78]">
              Perfil Empresarial no Google
            </p>
            <h2
              id="celi-testimonials-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43]"
            >
              Avaliações de clientes no Google
            </h2>
            <p className="text-sm text-slate-600">
              {CELI_CONFIG.legalName} · Belo Horizonte / MG
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CELI_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] focus-visible:ring-offset-2"
            >
              Ver avaliações no Google
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={CELI_CONFIG.googleWriteReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#102A43] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#176B78]" />
              Avaliar no Google
            </a>
            <button
              type="button"
              onClick={openManager}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#176B78] bg-white hover:bg-[#F4F7FA] border border-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <PenSquare className="w-4 h-4" />
              Gerenciar avaliações
            </button>
          </div>
        </div>

        {/* Verified Google Business Summary Strip */}
        <div className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-bold text-[#102A43] tabular-nums">
                {summary.total > 0 ? summary.average.toFixed(1).replace('.', ',') : '5,0'}
              </span>
              <span className="text-xs font-mono text-slate-500 tabular-nums">/ 5,0</span>
            </div>

            <div className="space-y-1">
              <StarRow rating={summary.total > 0 ? summary.average : 5} size="md" />
              <p className="text-xs text-slate-600 tabular-nums">
                {summary.total > 0
                  ? `${summary.total} ${
                      summary.total === 1
                        ? 'avaliação publicada nesta página'
                        : 'avaliações publicadas nesta página'
                    } · Perfil no Google (+1.600 avaliações)`
                  : 'Reputação verificada no Google Maps (+1.600 avaliações) · Fonte: Google'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {summary.total > 1 && (
              <div
                role="group"
                aria-label="Filtrar avaliações por nota"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setStarFilter('all')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                    starFilter === 'all'
                      ? 'bg-[#102A43] text-white'
                      : 'text-slate-600 hover:text-[#102A43]'
                  }`}
                >
                  Todas ({summary.total})
                </button>
                {summary.count5 > 0 && (
                  <button
                    type="button"
                    onClick={() => setStarFilter('5')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                      starFilter === '5'
                        ? 'bg-[#102A43] text-white'
                        : 'text-slate-600 hover:text-[#102A43]'
                    }`}
                  >
                    5 estrelas ({summary.count5})
                  </button>
                )}
                {summary.count4 > 0 && (
                  <button
                    type="button"
                    onClick={() => setStarFilter('4')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                      starFilter === '4'
                        ? 'bg-[#102A43] text-white'
                        : 'text-slate-600 hover:text-[#102A43]'
                    }`}
                  >
                    4 estrelas ({summary.count4})
                  </button>
                )}
                {summary.count3OrLess > 0 && (
                  <button
                    type="button"
                    onClick={() => setStarFilter('3_or_less')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                      starFilter === '3_or_less'
                        ? 'bg-[#102A43] text-white'
                        : 'text-slate-600 hover:text-[#102A43]'
                    }`}
                  >
                    Até 3 estrelas ({summary.count3OrLess})
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setQuickAddOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#176B78] bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {quickAddOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              {quickAddOpen ? 'Fechar formulário' : 'Inserir avaliação do Google'}
            </button>
          </div>
        </div>

        {/* Quick Inline Form to Paste Authentic Google Reviews */}
        {quickAddOpen && (
          <form
            onSubmit={handleQuickAdd}
            className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="font-display text-sm font-bold text-[#102A43]">
                  Adicionar avaliação real do perfil do Google
                </h3>
                <p className="text-xs text-slate-600">
                  Copie o nome do autor e o comentário diretamente do{' '}
                  <a
                    href={CELI_CONFIG.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-[#176B78]"
                  >
                    painel de avaliações no Google
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nome do avaliador *"
                className="h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78]"
              />
              <input
                type="text"
                value={companyOrRole}
                onChange={(e) => setCompanyOrRole(e.target.value)}
                placeholder="Empresa / Cargo (opcional)"
                className="h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78]"
              />
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                className="h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78]"
              >
                <option value={5}>5 estrelas</option>
                <option value={4}>4 estrelas</option>
                <option value={3}>3 estrelas</option>
                <option value={2}>2 estrelas</option>
                <option value={1}>1 estrela</option>
              </select>
              <input
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                placeholder="Período (ex.: há 2 meses)"
                className="h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78]"
              />
            </div>

            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Cole aqui o texto exato da avaliação publicada no Google *"
              className="w-full p-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78]"
            />

            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setQuickAddOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-[#102A43]"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors whitespace-nowrap"
              >
                Publicar cartão de avaliação
              </button>
            </div>
          </form>
        )}

        {/* Cards Grid OR Honest Zero-State */}
        {summary.total > 0 ? (
          filteredReviews.length > 0 ? (
            <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-6`}>
              {filteredReviews.map((rev) => (
                <TestimonialCard key={rev.id} review={rev} />
              ))}
            </div>
          ) : (
            <div className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                Nenhuma avaliação encontrada para a nota selecionada.
              </p>
              <button
                type="button"
                onClick={() => setStarFilter('all')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Mostrar todas
              </button>
            </div>
          )
        ) : (
          <div className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-base sm:text-lg font-bold text-[#102A43]">
                Exibição exclusiva de avaliações autênticas do Google
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Para garantir 100% de autenticidade e não publicar nomes ou depoimentos fictícios,
                os cartões individuais são preenchidos apenas com os comentários reais do seu perfil
                no Google. Clique em <strong>Inserir avaliação do Google</strong> acima ou consulte
                as avaliações diretamente no Google.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CELI_CONFIG.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Abrir avaliações no Google
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setQuickAddOpen(true)}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Adicionar avaliação real
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
