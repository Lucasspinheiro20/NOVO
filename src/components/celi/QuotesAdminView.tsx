import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  ImagePlus,
  Pencil,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import { CELI_ASSETS, CELI_CONFIG } from '../../data/celiData';
import { GoogleReviewItem, QuoteStatus } from '../../types/celi';

const QUOTE_STATUSES: QuoteStatus[] = [
  'Novo orçamento',
  'Em contato',
  'Proposta enviada',
  'Fechado',
];

function readFileAsDataUrl(file: File, onDone: (dataUrl: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onDone(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export const QuotesAdminView: React.FC = () => {
  const {
    quotes,
    updateQuoteStatus,
    setWorkspaceView,
    brandCustom,
    updateBrandCustom,
    addGalleryPhoto,
    removeGalleryPhoto,
    googleReviews,
    addGoogleReview,
    updateGoogleReview,
    removeGoogleReview,
  } = useCeli();

  const [tab, setTab] = useState<'media' | 'quotes'>('media');
  const [filter, setFilter] = useState<'Todos' | QuoteStatus>('Todos');

  // Gallery upload state
  const [galleryCaption, setGalleryCaption] = useState('');

  // Review form state
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [revAuthor, setRevAuthor] = useState('');
  const [revRole, setRevRole] = useState('');
  const [revRating, setRevRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [revDate, setRevDate] = useState('Novembro 2026');
  const [revText, setRevText] = useState('');
  const [revNotice, setRevNotice] = useState<string | null>(null);

  const visible =
    filter === 'Todos' ? quotes : quotes.filter((q) => q.status === filter);

  const exportCsv = () => {
    const header = [
      'Protocolo',
      'Nome',
      'Empresa',
      'Telefone',
      'Email',
      'Colaboradores',
      'Servico',
      'Status',
      'Data',
    ].join(';');
    const rows = quotes.map((q) =>
      [
        q.protocol,
        `"${q.name}"`,
        `"${q.company}"`,
        q.phone,
        q.email,
        `"${q.employeeRange}"`,
        `"${q.service}"`,
        q.status,
        q.createdAt.slice(0, 10),
      ].join(';')
    );
    const blob = new Blob(['\uFEFF' + [header, ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `celi-orcamentos-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetReviewForm = () => {
    setEditingReviewId(null);
    setRevAuthor('');
    setRevRole('');
    setRevRating(5);
    setRevDate('Novembro 2026');
    setRevText('');
  };

  const handleEditReview = (rev: GoogleReviewItem) => {
    setEditingReviewId(rev.id);
    setRevAuthor(rev.author);
    setRevRole(rev.companyOrRole || '');
    setRevRating(rev.rating);
    setRevDate(rev.dateLabel);
    setRevText(rev.text);
    setRevNotice(null);
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (revAuthor.trim().length < 2 || revText.trim().length < 5) {
      setRevNotice('Informe o nome do avaliador e o texto completo da avaliação.');
      return;
    }

    const payload = {
      author: revAuthor.trim(),
      companyOrRole: revRole.trim() || undefined,
      rating: revRating,
      text: revText.trim(),
      dateLabel: revDate.trim() || 'Google',
      sourceLabel: 'Google',
    };

    if (editingReviewId) {
      updateGoogleReview(editingReviewId, payload);
      setRevNotice('Avaliação atualizada com sucesso na página inicial.');
    } else {
      addGoogleReview(payload);
      setRevNotice('Avaliação publicada com sucesso na página inicial.');
    }
    resetReviewForm();
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#102A43]">
      <header className="bg-[#102A43] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center bg-white px-2.5 py-1 rounded-md">
              <img
                src={brandCustom.logoDataUrl || CELI_ASSETS.logoDefault}
                alt="Logo Celimedicina"
                className="h-6 w-auto object-contain"
              />
            </span>
            <span className="text-slate-400">/</span>
            <span className="text-sm font-medium text-[#C5A46D]">
              Painel da Marca e Orçamentos
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setWorkspaceView('site')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#102A43] bg-white hover:bg-[#C5A46D] rounded-lg"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Ver site atualizado
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Segmented tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg">
            <button
              type="button"
              onClick={() => setTab('media')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                tab === 'media'
                  ? 'bg-[#102A43] text-white'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              Logo, Fotos e Avaliações do Google
            </button>
            <button
              type="button"
              onClick={() => setTab('quotes')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                tab === 'quotes'
                  ? 'bg-[#102A43] text-white'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              Orçamentos Recebidos ({quotes.length})
            </button>
          </div>

          {tab === 'quotes' && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar CSV
            </button>
          )}
        </div>

        {/* TAB 1: LOGO, FOTOS E AVALIAÇÕES DO GOOGLE */}
        {tab === 'media' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Logo e Fotos */}
            <div className="lg:col-span-6 space-y-6">
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-center gap-2">
                  <ImagePlus className="w-5 h-5 text-[#176B78]" />
                  <h2 className="font-display text-lg font-bold text-[#102A43]">
                    Logotipo e Fotografias Oficiais
                  </h2>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Envie os arquivos reais da empresa diretamente do seu computador. As imagens são
                  aplicadas imediatamente no cabeçalho, rodapé, banner principal e galeria.
                </p>

                {/* Upload Logo */}
                <div className="p-4 bg-[#F4F7FA] border border-slate-200 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#102A43]">1. Logotipo Oficial (PNG, SVG ou JPG)</span>
                    {brandCustom.logoDataUrl && (
                      <button
                        type="button"
                        onClick={() => updateBrandCustom({ logoDataUrl: '' })}
                        className="text-xs text-red-700 hover:underline"
                      >
                        Remover logo
                      </button>
                    )}
                  </div>
                  {brandCustom.logoDataUrl && (
                    <img
                      src={brandCustom.logoDataUrl}
                      alt="Prévia do logotipo"
                      className="h-12 w-auto object-contain bg-white p-2 rounded border border-slate-200"
                    />
                  )}
                  <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Selecionar arquivo da Logo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          readFileAsDataUrl(file, (url) =>
                            updateBrandCustom({ logoDataUrl: url })
                          );
                        }
                      }}
                    />
                  </label>
                </div>

                {/* Upload Hero & Sobre */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#F4F7FA] border border-slate-200 rounded-lg space-y-2.5">
                    <span className="block text-xs font-bold text-[#102A43]">
                      2. Foto Principal (Hero)
                    </span>
                    <img
                      src={brandCustom.heroPhotoDataUrl || CELI_ASSETS.heroSst}
                      alt="Prévia Hero"
                      className="w-full h-24 object-cover rounded border border-slate-200"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded cursor-pointer">
                        <Upload className="w-3 h-3" />
                        Enviar foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              readFileAsDataUrl(file, (url) =>
                                updateBrandCustom({ heroPhotoDataUrl: url })
                              );
                            }
                          }}
                        />
                      </label>
                      {brandCustom.heroPhotoDataUrl && (
                        <button
                          type="button"
                          onClick={() => updateBrandCustom({ heroPhotoDataUrl: '' })}
                          className="text-[11px] text-slate-500 hover:text-red-700"
                        >
                          Restaurar
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-4 bg-[#F4F7FA] border border-slate-200 rounded-lg space-y-2.5">
                    <span className="block text-xs font-bold text-[#102A43]">
                      3. Foto Seção Sobre a Celimedicina
                    </span>
                    <img
                      src={brandCustom.aboutPhotoDataUrl || CELI_ASSETS.aboutClinic}
                      alt="Prévia Sobre"
                      className="w-full h-24 object-cover rounded border border-slate-200"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded cursor-pointer">
                        <Upload className="w-3 h-3" />
                        Enviar foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              readFileAsDataUrl(file, (url) =>
                                updateBrandCustom({ aboutPhotoDataUrl: url })
                              );
                            }
                          }}
                        />
                      </label>
                      {brandCustom.aboutPhotoDataUrl && (
                        <button
                          type="button"
                          onClick={() => updateBrandCustom({ aboutPhotoDataUrl: '' })}
                          className="text-[11px] text-slate-500 hover:text-red-700"
                        >
                          Restaurar
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Galeria da Estrutura */}
                <div className="p-4 bg-[#F4F7FA] border border-slate-200 rounded-lg space-y-3">
                  <span className="block text-xs font-bold text-[#102A43]">
                    4. Galeria de Fotos da Clínica e Equipe
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={galleryCaption}
                      onChange={(e) => setGalleryCaption(e.target.value)}
                      placeholder="Legenda opcional (ex.: Sala de atendimento ocupacional)"
                      className="flex-1 h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                    <label className="inline-flex items-center justify-center gap-1.5 px-3.5 h-9 text-xs font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg cursor-pointer whitespace-nowrap">
                      <Upload className="w-3.5 h-3.5" />
                      Adicionar foto
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            readFileAsDataUrl(file, (url) => {
                              addGalleryPhoto({ url, caption: galleryCaption.trim() });
                              setGalleryCaption('');
                            });
                          }
                        }}
                      />
                    </label>
                  </div>

                  {brandCustom.galleryPhotos.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      {brandCustom.galleryPhotos.map((p) => (
                        <div key={p.id} className="relative group rounded-lg overflow-hidden border border-slate-200 bg-white">
                          <img src={p.url} alt={p.caption} className="w-full h-20 object-cover" />
                          <button
                            type="button"
                            aria-label="Remover foto"
                            onClick={() => removeGalleryPhoto(p.id)}
                            className="absolute top-1 right-1 p-1 bg-white/90 text-red-700 rounded shadow"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </div>

            {/* Avaliações Reais do Google */}
            <div className="lg:col-span-6 space-y-6">
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-[#C5A46D] fill-[#C5A46D]" />
                    <h2 className="font-display text-lg font-bold text-[#102A43]">
                      Avaliações Reais do Google ({googleReviews.length})
                    </h2>
                  </div>
                  <a
                    href={CELI_CONFIG.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#176B78] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Abrir painel no Google
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Consulte as avaliações verdadeiras no painel do Google da Celimedicina Gestão
                  Ocupacional LTDA e publique ou edite aqui os depoimentos reais para exibição na
                  página inicial.
                </p>

                <form
                  onSubmit={handleSaveReview}
                  className="space-y-3 p-4 bg-[#F4F7FA] border border-slate-200 rounded-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#102A43]">
                      {editingReviewId ? 'Editar avaliação publicada' : 'Nova avaliação do Google'}
                    </span>
                    {editingReviewId && (
                      <button
                        type="button"
                        onClick={resetReviewForm}
                        className="text-xs font-medium text-slate-600 hover:text-[#102A43] underline"
                      >
                        Cancelar edição
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={revAuthor}
                      onChange={(e) => setRevAuthor(e.target.value)}
                      placeholder="Nome do avaliador *"
                      className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                    <input
                      type="text"
                      value={revRole}
                      onChange={(e) => setRevRole(e.target.value)}
                      placeholder="Empresa / Cargo (opcional)"
                      className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                      className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg"
                    >
                      <option value={5}>5 estrelas</option>
                      <option value={4}>4 estrelas</option>
                      <option value={3}>3 estrelas</option>
                      <option value={2}>2 estrelas</option>
                      <option value={1}>1 estrela</option>
                    </select>
                    <input
                      type="text"
                      value={revDate}
                      onChange={(e) => setRevDate(e.target.value)}
                      placeholder="Data (ex.: Novembro 2026)"
                      className="h-9 px-3 text-xs bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={revText}
                    onChange={(e) => setRevText(e.target.value)}
                    placeholder="Texto exato da avaliação do cliente no Google *"
                    className="w-full p-3 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                  {revNotice && (
                    <p className="text-xs font-medium text-[#176B78]">{revNotice}</p>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg whitespace-nowrap"
                  >
                    {editingReviewId ? 'Salvar alterações' : 'Publicar avaliação na Home'}
                  </button>
                </form>

                {googleReviews.length > 0 && (
                  <div className="divide-y divide-slate-100">
                    {googleReviews.map((rev) => (
                      <div key={rev.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                        <div className="space-y-1 min-w-0">
                          <div className="font-semibold text-[#102A43] tabular-nums">
                            {rev.author} · {rev.rating}/5 ★ · {rev.dateLabel}
                          </div>
                          {rev.companyOrRole && (
                            <div className="text-[11px] text-slate-500">{rev.companyOrRole}</div>
                          )}
                          <p className="text-slate-600 leading-relaxed">{rev.text}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleEditReview(rev)}
                            className="p-1.5 text-slate-400 hover:text-[#176B78]"
                            aria-label="Editar avaliação"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingReviewId === rev.id) {
                                resetReviewForm();
                              }
                              removeGoogleReview(rev.id);
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-700"
                            aria-label="Remover avaliação"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {/* TAB 2: QUOTES */}
        {tab === 'quotes' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {(['Todos', ...QUOTE_STATUSES] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilter(st)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border ${
                    filter === st
                      ? 'bg-[#102A43] text-white border-[#102A43]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#176B78]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F4F7FA] border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-3 px-4 font-semibold">Protocolo</th>
                      <th className="py-3 px-4 font-semibold">Empresa / Contato</th>
                      <th className="py-3 px-4 font-semibold">Porte</th>
                      <th className="py-3 px-4 font-semibold">Serviço</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {visible.map((q) => (
                      <tr key={q.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[#176B78] tabular-nums whitespace-nowrap">
                          {q.protocol}
                          {q.isDemo && (
                            <span className="block text-[10px] font-sans text-slate-400">
                              Demo
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-[#102A43]">{q.company}</div>
                          <div className="text-xs text-slate-500">
                            {q.name} · {q.email} · {q.phone}
                          </div>
                          <p className="text-xs text-slate-600 mt-1 max-w-md">{q.message}</p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                          {q.employeeRange}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-700">{q.service}</td>
                        <td className="py-3.5 px-4">
                          <select
                            value={q.status}
                            onChange={(e) =>
                              updateQuoteStatus(q.id, e.target.value as QuoteStatus)
                            }
                            className="h-9 px-2.5 text-xs bg-[#F4F7FA] border border-slate-300 rounded-lg"
                          >
                            {QUOTE_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
