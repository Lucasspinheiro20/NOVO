import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { SERVICES_CATALOG } from '../../data/medpericiaData';
import { SafeImage } from '../common/SafeImage';

export const ServicesOverviewPage: React.FC = () => {
  const { navigateToPublic } = useMedPericia();

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold text-[#286A78]">Especialidades & Escopo</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
            Serviços de Perícia Médica e Assistência Técnica
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Estruturamos cada serviço com metodologia médica padronizada, atenção aos prazos legais
            e clareza documental para advogados, escritórios jurídicos, empresas, seguradoras e
            pessoas físicas.
          </p>
        </div>

        <div className="space-y-6">
          {SERVICES_CATALOG.map((service) => (
            <article
              key={service.slug}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
                <SafeImage
                  src={service.imagePath}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-[#286A78]">
                      {service.indexLabel} {service.seoKeyword}
                    </span>
                    <span>{service.targetAudiences.join(' · ')}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#142B45]">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.heroDescription}
                  </p>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.slice(0, 4).map((deliv) => (
                      <div key={deliv} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#286A78] shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigateToPublic('servico-detalhe', { serviceSlug: service.slug })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
                  >
                    Ver página completa
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToPublic('solicitar', { prefillService: service.slug })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#142B45] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
                  >
                    Solicitar este serviço
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ServiceDetailPage: React.FC = () => {
  const { selectedServiceSlug, navigateToPublic } = useMedPericia();
  const service =
    SERVICES_CATALOG.find((s) => s.slug === selectedServiceSlug) || SERVICES_CATALOG[0];

  return (
    <div className="bg-[#F4F6F8] py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateToPublic('servicos')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#286A78] hover:text-[#142B45]"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para todos os serviços
          </button>

          <div className="flex flex-wrap gap-2">
            {SERVICES_CATALOG.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() =>
                  navigateToPublic('servico-detalhe', { serviceSlug: item.slug })
                }
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                  item.slug === service.slug
                    ? 'bg-[#142B45] text-white border-[#142B45]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#286A78]'
                }`}
              >
                {item.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Hero do Serviço */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="text-xs font-semibold text-[#286A78]">
                {service.indexLabel} Especialidade Pericial · {service.seoKeyword}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
                {service.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                {service.heroDescription}
              </p>
              <div className="text-xs text-slate-500 pt-2">
                Público atendido: {service.targetAudiences.join(' · ')}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  navigateToPublic('solicitar', { prefillService: service.slug })
                }
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
              >
                Solicitar atendimento para {service.shortTitle}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
            <SafeImage
              src={service.imagePath}
              alt={service.imageAlt}
              fallbackTitle={service.title}
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Entregáveis & Documentos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#142B45]">
              Escopo técnico e entregáveis
            </h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-[#286A78] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-xl font-bold text-[#142B45]">
              Documentos recomendados para triagem
            </h2>
            <ul className="space-y-3">
              {service.requiredDocuments.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm text-slate-700">
                  <FileText className="w-5 h-5 text-[#D5B77A] shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Metodologia */}
        <section className="bg-[#142B45] text-white rounded-xl p-6 sm:p-10 space-y-6">
          <h2 className="font-display text-2xl font-bold">
            Metodologia aplicada em {service.shortTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.methodologySteps.map((step, i) => (
              <div
                key={step}
                className="bg-[#0E1F33] border border-white/10 rounded-lg p-5 space-y-2"
              >
                <span className="font-mono text-xs font-semibold text-[#D5B77A]">
                  0{i + 1}
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
