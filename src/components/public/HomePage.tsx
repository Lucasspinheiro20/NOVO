import React from 'react';
import { ArrowRight, Building2, Check, FileCheck2, LayoutDashboard, Scale, Shield, UserCheck } from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import {
  ASSETS,
  DIFFERENTIALS,
  PROCESS_STEPS,
  SERVICES_CATALOG,
} from '../../data/medpericiaData';
import { SafeImage } from '../common/SafeImage';
import { SmartRequestForm } from './SmartRequestForm';

export const HomePage: React.FC = () => {
  const { navigateToPublic, setEnvironment } = useMedPericia();

  const credibilityMetrics = [
    {
      title: 'Atuação Nacional',
      value: 'Presencial e Remota',
      detail: 'Cobertura para diligências presenciais e análises documentais em todo o território brasileiro.',
    },
    {
      title: 'Especialidades Periciais',
      value: '5 Frentes Técnicas',
      detail: 'Judicial, Assistência Técnica, Trabalhista, Previdenciária e Pareceres Médicos.',
    },
    {
      title: 'Fluxo Estruturado',
      value: '5 Etapas Auditáveis',
      detail: 'Da triagem inicial à entrega do documento técnico com rastreabilidade no portal.',
    },
    {
      title: 'Segurança e Ética',
      value: 'LGPD e Normas CFM',
      detail: 'Cofre documental privado e sigilo absoluto para dados pessoais sensíveis de saúde.',
    },
  ];

  const targetAudiences = [
    {
      icon: Scale,
      title: 'Advogados',
      need: 'Indicação de assistente técnico, formulação de quesitos e fundamentação de peças.',
      action: () => navigateToPublic('para-advogados'),
    },
    {
      icon: Building2,
      title: 'Escritórios Jurídicos',
      need: 'Suporte técnico contínuo para carteiras cíveis, trabalhistas e previdenciárias.',
      action: () => navigateToPublic('para-advogados'),
    },
    {
      icon: Shield,
      title: 'Empresas',
      need: 'Avaliação de nexo causal ocupacional, ergonomia e gestão técnica de passivos.',
      action: () => navigateToPublic('para-empresas'),
    },
    {
      icon: FileCheck2,
      title: 'Seguradoras',
      need: 'Revisão de prontuários, análise técnica de sinistros e pareceres independentes.',
      action: () => navigateToPublic('para-empresas'),
    },
    {
      icon: UserCheck,
      title: 'Pessoas Físicas',
      need: 'Orientação técnica clara, análise documental clínica e contratação de pareceres.',
      action: () =>
        navigateToPublic('solicitar', {
          prefillProfile: 'Pessoa física',
          prefillService: 'pareceres',
        }),
    },
  ];

  return (
    <div className="bg-[#F4F6F8]">
      {/* Seção 1 — Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-semibold tracking-wide text-[#286A78]">
                  Clínica Especializada em Perícias Médicas · Atuação Nacional
                </p>
                <h1 className="font-display text-[clamp(2.125rem,3.8vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#142B45]">
                  Excelência técnica em perícias médicas. Segurança para suas decisões.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Atuação especializada em perícias judiciais, assistência técnica e avaliações
                  médicas, com compromisso com a ética, imparcialidade e fundamentação científica.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigateToPublic('solicitar')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] focus-visible:ring-offset-2"
                >
                  Solicitar atendimento
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPublic('servicos')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#142B45] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Conhecer nossos serviços
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-[#142B45]">
                <SafeImage
                  src={ASSETS.heroOffice}
                  alt="Consultório técnico da Celimed Perícias Médicas dedicado à análise documental e perícias médicas"
                  fallbackTitle="Celimed Perícias Médicas — Consultoria Médico-Legal"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Seção 2 — Indicadores de Credibilidade & Escopo (Full-width row below split) */}
          <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {credibilityMetrics.map((metric) => (
              <div key={metric.title} className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500">{metric.title}</p>
                <p className="font-display text-lg font-bold text-[#142B45]">{metric.value}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Barra de acesso rápido aos 3 ambientes da plataforma */}
      <section className="bg-[#142B45] text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-200">
            <span className="font-semibold text-[#D5B77A]">Ecossistema Celimed Perícias Médicas:</span>{' '}
            Navegue entre o site institucional, o portal de acompanhamento e o painel de gestão.
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-[#142B45] whitespace-nowrap">
              01. Site Público
            </span>
            <button
              type="button"
              onClick={() => {
                setEnvironment('portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-white/10 hover:bg-[#286A78] text-white border border-white/15 transition-colors whitespace-nowrap"
            >
              <Shield className="w-3.5 h-3.5 text-[#D5B77A]" />
              02. Portal do Advogado / Cliente
            </button>
            <button
              type="button"
              onClick={() => {
                setEnvironment('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-white/10 hover:bg-[#286A78] text-white border border-white/15 transition-colors whitespace-nowrap"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#D5B77A]" />
              03. Painel Administrativo
            </button>
          </div>
        </div>
      </section>

      {/* Seção 3 — Nossos Serviços (Asymmetric Bento Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#286A78]">Áreas de Atuação</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Serviços periciais estruturados para cada demanda médica e jurídica
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateToPublic('servicos')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#286A78] hover:text-[#142B45] transition-colors whitespace-nowrap shrink-0"
          >
            Ver todas as especialidades
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {SERVICES_CATALOG.map((service, idx) => {
            const isPrimaryBento = idx < 2;
            return (
              <article
                key={service.slug}
                className={`bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#286A78] ${
                  isPrimaryBento ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div>
                  {isPrimaryBento && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <SafeImage
                        src={service.imagePath}
                        alt={service.imageAlt}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#286A78]">
                        {service.indexLabel}
                      </span>
                      <span>{service.targetAudiences.slice(0, 2).join(' · ')}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#142B45]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigateToPublic('servico-detalhe', { serviceSlug: service.slug })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] hover:text-[#286A78] transition-colors"
                  >
                    Conhecer detalhes
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToPublic('solicitar', { prefillService: service.slug })
                    }
                    className="text-xs font-semibold text-[#286A78] hover:text-[#142B45] transition-colors whitespace-nowrap"
                  >
                    Solicitar
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Público-alvo (5 perfis do PRD) */}
        <div className="pt-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <h3 className="font-display text-lg font-bold text-[#142B45]">
                Atendimento dedicado a cinco perfis principais
              </h3>
              <span className="text-xs text-slate-500">
                Fluxo de triagem adaptado a cada solicitante
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {targetAudiences.map((aud) => {
                const Icon = aud.icon;
                return (
                  <button
                    key={aud.title}
                    type="button"
                    onClick={aud.action}
                    className="text-left group space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] rounded-lg p-1"
                  >
                    <Icon className="w-5 h-5 text-[#286A78]" strokeWidth={1.75} />
                    <div className="font-display text-sm font-bold text-[#142B45] group-hover:text-[#286A78] transition-colors">
                      {aud.title}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{aud.need}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Seção 4 — Diferenciais */}
      <section className="bg-[#142B45] text-white py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#D5B77A]">Padrão de Qualidade</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Diferenciais técnicos e compromisso ético em cada laudo
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Toda atuação observa rigorosamente o sigilo profissional, a legislação vigente de
              proteção de dados e as resoluções do Conselho Federal de Medicina.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.index}
                className="bg-[#0E1F33] border border-white/10 rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#D5B77A]">
                    {item.index}
                  </span>
                  <Check className="w-4 h-4 text-[#D5B77A]" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção 5 — Como Funciona */}
      <section className="bg-white border-b border-slate-200 py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold text-[#286A78]">Fluxo Operacional</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Como funciona o atendimento da solicitação à entrega
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#F4F6F8] border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="font-mono text-sm font-bold text-[#286A78]">
                    Etapa {step.step}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#142B45]">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção 6 — Chamada para ação + Formulário Inteligente */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold text-[#286A78]">Atendimento Especializado</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Precisa de suporte técnico especializado em perícia médica?
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Entre em contato para uma avaliação inicial da sua demanda. Ao enviar o formulário,
              você recebe um número de protocolo para acompanhar todo o processo pelo Portal do
              Cliente.
            </p>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="font-display text-sm font-bold text-[#142B45]">
                O que acontece após o envio?
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#286A78] mt-0.5">01</span>
                  <span>Geração imediata de protocolo exclusivo para rastreamento.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#286A78] mt-0.5">02</span>
                  <span>Triagem técnica de documentos, prazos e especialidade requerida.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#286A78] mt-0.5">03</span>
                  <span>Envio de proposta formal de honorários diretamente no portal seguro.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SmartRequestForm compact />
          </div>
        </div>
      </section>
    </div>
  );
};
