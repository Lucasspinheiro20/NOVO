import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import {
  CELI_SERVICE_DETAIL_PAGES,
  CELI_SERVICES_CARDS,
} from '../../data/celiData';
import { CeliRoutePath, CeliServicePageSlug } from '../../types/celi';
import { SafeImage } from '../common/SafeImage';

export const CeliServicesOverviewPage: React.FC = () => {
  const { navigate } = useCeli();

  const detailPages = Object.values(CELI_SERVICE_DETAIL_PAGES);

  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold text-[#176B78]">Soluções de SST e Medicina Ocupacional</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Todas as soluções de SST em um só lugar.
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Estruturamos os programas obrigatórios, exames ocupacionais, laudos técnicos e suporte
            ao eSocial de forma integrada para facilitar a gestão da sua empresa.
          </p>
        </div>

        {/* Lista detalhada das páginas internas */}
        <div className="space-y-6">
          {detailPages.map((page) => (
            <article
              key={page.slug}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
                <SafeImage
                  src={page.imagePath}
                  alt={page.imageAlt}
                  fallbackTitle={page.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#176B78]">{page.normativeReference}</div>
                  <h2 className="font-display text-2xl font-bold text-[#102A43]">{page.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{page.overview}</p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {page.highlights.slice(0, 4).map((hl) => (
                      <div key={hl} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#176B78] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(page.route)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg transition-colors"
                  >
                    Saiba mais
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/solicitar-orcamento', page.title)}
                    className="px-4 py-2.5 text-sm font-semibold text-[#176B78] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
                  >
                    Solicitar orçamento
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Grade resumida dos 12 itens */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-xl font-bold text-[#102A43]">
            Catálogo completo de serviços
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CELI_SERVICES_CARDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(`/servicos/${item.targetPage}` as CeliRoutePath)}
                className="text-left p-4 rounded-lg bg-[#F4F7FA] hover:border-[#176B78] border border-slate-200 transition-colors space-y-1"
              >
                <div className="text-xs font-mono text-[#176B78]">{item.shortTag}</div>
                <div className="font-display text-sm font-bold text-[#102A43]">{item.name}</div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export const CeliServiceDetailPage: React.FC<{ slug: CeliServicePageSlug }> = ({ slug }) => {
  const { navigate } = useCeli();
  const page = CELI_SERVICE_DETAIL_PAGES[slug];
  const allPages = Object.values(CELI_SERVICE_DETAIL_PAGES);

  return (
    <div className="bg-[#F4F7FA] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Breadcrumb & quick switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/servicos')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B78] hover:text-[#102A43]"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para todas as soluções
          </button>

          <div className="flex flex-wrap gap-1.5">
            {allPages.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => navigate(p.route)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                  p.slug === slug
                    ? 'bg-[#102A43] text-white border-[#102A43]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#176B78]'
                }`}
              >
                {p.slug.toUpperCase().replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Hero do Serviço */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-mono font-semibold text-[#176B78]">
                {page.normativeReference}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                {page.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{page.subtitle}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{page.overview}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/solicitar-orcamento', page.title)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors"
              >
                Solicitar orçamento
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contato')}
                className="px-5 py-3.5 text-sm font-semibold text-[#102A43] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
              >
                Falar com nossa equipe
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
            <SafeImage
              src={page.imagePath}
              alt={page.imageAlt}
              fallbackTitle={page.title}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Detalhes Técnicos e Benefícios */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#102A43]">
              O que contempla este serviço
            </h2>
            <ul className="space-y-3">
              {page.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#176B78] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#102A43]">
                Benefícios para a gestão empresarial
              </h2>
              <ul className="space-y-3">
                {page.companyBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-slate-700">
                    <FileText className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <h3 className="font-display text-base font-bold text-[#102A43]">
                Quando a empresa precisa contratar
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {page.whenNeeded.map((w) => (
                  <li key={w}>· {w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ */}
        {page.faqs.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-xl font-bold text-[#102A43]">
              Dúvidas frequentes de RH e gestores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="space-y-2">
                  <h3 className="font-display text-base font-bold text-[#102A43]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
