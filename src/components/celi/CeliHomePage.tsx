import React from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Database,
  FileCheck2,
  FileSpreadsheet,
  HardHat,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  UserMinus,
  UserPlus,
} from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import {
  CELI_ASSETS,
  CELI_CLINIC_PHOTOS,
  CELI_CONFIG,
  CELI_DIFFERENTIALS,
  CELI_PROCESS_STEPS,
  CELI_SEGMENTS,
  CELI_SERVICES_CARDS,
  getCeliWhatsAppUrl,
} from '../../data/celiData';
import { CeliRoutePath, CeliServiceCardItem } from '../../types/celi';
import { SafeImage } from '../common/SafeImage';
import { ClientTestimonials } from './ClientTestimonials';
import { QuoteForm } from './QuoteForm';

const ICON_MAP: Record<
  CeliServiceCardItem['iconName'],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  ShieldCheck,
  Stethoscope,
  FileSpreadsheet,
  ClipboardCheck,
  UserPlus,
  CalendarCheck,
  UserMinus,
  Activity,
  RefreshCw,
  Database,
  FileCheck2,
  HardHat,
};

export const CeliHomePage: React.FC = () => {
  const {
    navigate,
    brandCustom,
  } = useCeli();

  const heroSrc = brandCustom.heroPhotoDataUrl || CELI_ASSETS.heroSst;
  const aboutSrc = brandCustom.aboutPhotoDataUrl || CELI_ASSETS.aboutClinic;

  return (
    <div className="bg-[#F4F7FA]">
      {/* 1. HERO SECTION */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <img
                    src={brandCustom.logoDataUrl || CELI_ASSETS.logoDefault}
                    alt="Celimedicina"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.fallbackApplied) {
                        target.dataset.fallbackApplied = '1';
                        target.src = CELI_ASSETS.logoOriginal;
                      }
                    }}
                    className="h-8 w-auto object-contain"
                  />
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <p className="text-xs font-semibold tracking-wide text-[#176B78]">
                    Saúde e Segurança do Trabalho para Empresas
                  </p>
                </div>
                <h1 className="font-display text-[clamp(2.125rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#102A43]">
                  Saúde ocupacional e segurança do trabalho para empresas que valorizam pessoas e
                  resultados.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  A Celimedicina oferece soluções completas em Medicina Ocupacional e Segurança do
                  Trabalho, auxiliando sua empresa na prevenção de riscos, gestão de saúde
                  ocupacional e cumprimento das obrigações legais.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/solicitar-orcamento')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] focus-visible:ring-offset-2"
                  >
                    Solicitar orçamento
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/servicos')}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#102A43] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    Conhecer soluções
                  </button>
                </div>

                {/* Discreet B2B audience alignment strip */}
                <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#102A43]">Atendimento direcionado a:</span>
                  <span>Empresários e Diretores</span>
                  <span aria-hidden="true">·</span>
                  <span>Gestores de RH</span>
                  <span aria-hidden="true">·</span>
                  <span>Escritórios Contábeis</span>
                  <span aria-hidden="true">·</span>
                  <span>Departamentos Administrativos</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] lg:min-h-[430px] rounded-xl overflow-hidden border border-slate-200 bg-[#102A43]">
                <SafeImage
                  src={heroSrc}
                  alt="Profissionais de Medicina Ocupacional e Segurança do Trabalho da Celimedicina"
                  fallbackTitle="Celimedicina"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#102A43]/75 via-[#102A43]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="font-medium">Programas Legais · Exames · eSocial SST</span>
                  <span className="font-mono text-[#C5A46D]">NR-01 · NR-07</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. AVALIAÇÕES NO GOOGLE — PERFIL EMPRESARIAL */}
      <ClientTestimonials />

      {/* 2. SEÇÃO DE SERVIÇOS — 12 serviços */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 lg:pt-16 pb-16 lg:pb-24 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#176B78]">Portfólio Corporativo</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Todas as soluções de SST em um só lugar.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Programas técnicos, exames ocupacionais, laudos e acompanhamento contínuo
              estruturados para a rotina da sua empresa.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/solicitar-orcamento')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B78] hover:text-[#102A43] transition-colors whitespace-nowrap shrink-0"
          >
            Solicitar proposta personalizada
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CELI_SERVICES_CARDS.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const targetRoute = `/servicos/${service.targetPage}` as CeliRoutePath;
            return (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#176B78] transition-colors duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-[#F4F7FA] border border-slate-200 text-[#176B78] flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="text-xs font-mono text-slate-500">{service.shortTag}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102A43] leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(targetRoute)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#176B78] transition-colors"
                  >
                    Saiba mais
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/solicitar-orcamento', service.name)}
                    className="text-xs font-semibold text-[#176B78] hover:text-[#102A43] transition-colors whitespace-nowrap"
                  >
                    Orçamento
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. SEÇÃO DIFERENCIAIS */}
      <section className="bg-[#102A43] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#C5A46D]">Relacionamento e Organização</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Mais do que documentos. Uma gestão de SST próxima da sua empresa.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Atuação voltada a simplificar a rotina do RH, da contabilidade e da diretoria com
              clareza técnica e acompanhamento contínuo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CELI_DIFFERENTIALS.map((item) => (
              <div
                key={item.index}
                className="bg-[#0B1D30] border border-white/10 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#C5A46D]">
                    {item.index}
                  </span>
                  <Check className="w-4 h-4 text-[#C5A46D]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SEÇÃO COMO FUNCIONA (4 etapas) */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#176B78]">Processo de Contratação</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Como funciona o atendimento à sua empresa
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CELI_PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#F4F7FA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="font-mono text-sm font-bold text-[#176B78]">
                    Etapa {step.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEÇÃO PARA QUEM ATENDEMOS (7 segmentos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#176B78]">Segmentos Atendidos</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43]">
              Soluções adaptadas à realidade de cada atividade empresarial
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/solucoes-empresas')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#176B78] hover:text-[#102A43] whitespace-nowrap"
          >
            Ver soluções por segmento
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CELI_SEGMENTS.map((seg) => (
            <div
              key={seg.name}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
            >
              <div className="flex items-center gap-2 text-[#102A43]">
                <Building2 className="w-4 h-4 text-[#176B78] shrink-0" />
                <h3 className="font-display text-base font-bold">{seg.name}</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{seg.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SEÇÃO SOBRE A CELIMEDICINA + FOTOS REAIS DA ESTRUTURA */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <SafeImage
              src={aboutSrc}
              alt="Consultório médico ocupacional da Celimedicina em Belo Horizonte"
              fallbackTitle="Celimedicina"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#176B78]">Sobre a Celimedicina</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Compromisso com a saúde, a segurança e o desenvolvimento das empresas.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              A {CELI_CONFIG.legalName} é especializada em Medicina Ocupacional e Segurança do
              Trabalho, estruturada para apoiar empresas na prevenção de riscos ambientais, na
              organização documental e no cuidado contínuo com a saúde dos colaboradores.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sediada em Belo Horizonte/MG ({CELI_CONFIG.addressDisplay}), trabalha em sintonia com
              gestores, equipes de Recursos Humanos e escritórios de contabilidade, oferecendo clareza
              técnica em cada etapa — do levantamento de campo ao acompanhamento de exames e
              informações para o eSocial.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/sobre')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#102A43] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors"
              >
                Conhecer mais sobre a Celimedicina
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Estrutura Real da Clínica em Belo Horizonte */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 mt-12 border-t border-slate-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#176B78]">Estrutura Própria</p>
              <h3 className="font-display text-2xl font-bold text-[#102A43]">
                Nossas instalações e salas de atendimento
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Centro, Belo Horizonte / MG
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CELI_CLINIC_PHOTOS.map((item) => (
              <figure
                key={item.id}
                className="bg-[#F4F7FA] border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={item.url}
                    alt={`${item.title} — Celimedicina`}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="p-4 space-y-1">
                  <div className="font-display text-sm font-bold text-[#102A43]">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}

            {brandCustom.galleryPhotos.map((photo) => (
              <figure
                key={photo.id}
                className="bg-[#F4F7FA] border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Foto da estrutura Celimedicina'}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="p-4 text-xs text-slate-600 leading-relaxed">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SEÇÃO DE CONVERSÃO + FORMULÁRIO COMERCIAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold text-[#176B78]">Atendimento Empresarial</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Sua empresa está preparada para atender às exigências de Saúde e Segurança do
              Trabalho?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Conte com a Celimedicina para organizar e acompanhar as necessidades de Medicina
              Ocupacional e Segurança do Trabalho da sua empresa.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('/solicitar-orcamento')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg transition-colors"
              >
                Fale com nossa equipe
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={getCeliWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#176B78] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                WhatsApp comercial
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm compact />
          </div>
        </div>
      </section>
    </div>
  );
};
