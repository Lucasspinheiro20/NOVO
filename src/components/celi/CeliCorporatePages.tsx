import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import {
  CELI_ARTICLES,
  CELI_ASSETS,
  CELI_CLINIC_PHOTOS,
  CELI_CONFIG,
  CELI_DIFFERENTIALS,
  CELI_SEGMENTS,
  getCeliWhatsAppUrl,
} from '../../data/celiData';
import { SafeImage } from '../common/SafeImage';
import { QuoteForm } from './QuoteForm';

export const CeliAboutPage: React.FC = () => {
  const { navigate, brandCustom } = useCeli();
  const aboutSrc = brandCustom.aboutPhotoDataUrl || CELI_ASSETS.aboutClinic;

  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#176B78]">Sobre a Celimedicina</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Compromisso com a saúde, a segurança e o desenvolvimento das empresas.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              A Celimedicina atua como parceira estratégica de empresas, gestores de Recursos
              Humanos, contadores e departamentos administrativos na condução de programas legais,
              exames ocupacionais e ações preventivas de Segurança do Trabalho.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nosso trabalho prioriza clareza técnica, organização documental e comunicação direta
              para que cada empresa cumpra suas obrigações de Saúde e Segurança do Trabalho (SST)
              com previsibilidade e tranquilidade operacional.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/solicitar-orcamento')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors"
              >
                Solicitar orçamento empresarial
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-white">
            <SafeImage
              src={aboutSrc}
              alt="Consultório médico ocupacional da Celimedicina em Belo Horizonte"
              fallbackTitle="Celimedicina"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#176B78]">Estrutura Própria em Belo Horizonte</p>
            <h2 className="font-display text-2xl font-bold text-[#102A43]">
              Nossas instalações e salas de atendimento
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CELI_CLINIC_PHOTOS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={item.url}
                    alt={`${item.title} — Celimedicina`}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="p-5 space-y-1">
                  <div className="font-display text-sm font-bold text-[#102A43]">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CELI_DIFFERENTIALS.slice(0, 3).map((item) => (
            <div key={item.index} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <span className="font-mono text-xs font-semibold text-[#176B78]">{item.index}</span>
              <h2 className="font-display text-lg font-bold text-[#102A43]">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export const CeliSolutionsPage: React.FC = () => {
  const { navigate } = useCeli();

  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <section className="bg-[#102A43] text-white rounded-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold text-[#C5A46D]">
              Soluções para Empresas, RH e Contabilidade
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Gestão de SST estruturada para a realidade de cada porte e segmento
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Atendemos desde pequenas e médias empresas em fase de organização inicial até
              operações industriais, logísticas e da construção civil com acompanhamento contínuo.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navigate('/solicitar-orcamento')}
              className="px-5 py-3 text-sm font-semibold text-[#102A43] bg-[#C5A46D] hover:bg-white rounded-lg transition-colors text-center"
            >
              Solicitar proposta B2B
            </button>
            <button
              type="button"
              onClick={() => navigate('/servicos')}
              className="px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors text-center"
            >
              Explorar serviços de SST
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CELI_SEGMENTS.map((seg) => (
            <div key={seg.name} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#102A43]">
                <Building2 className="w-5 h-5 text-[#176B78]" />
                <h2 className="font-display text-lg font-bold">{seg.name}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{seg.detail}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export const CeliContentsPage: React.FC = () => {
  const { navigate } = useCeli();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState<string>('Todos');

  const categories = ['Todos', 'Programas Legais', 'eSocial SST', 'Exames Ocupacionais', 'Gestão para RH'];

  const activeArticle = selectedSlug
    ? CELI_ARTICLES.find((a) => a.slug === selectedSlug)
    : null;

  if (activeArticle) {
    return (
      <div className="bg-[#F4F7FA] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => setSelectedSlug(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#176B78] hover:text-[#102A43]"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para conteúdos
          </button>

          <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
            <header className="space-y-3 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#176B78]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                {activeArticle.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{activeArticle.excerpt}</p>
            </header>

            <div className="space-y-5">
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#102A43]">{sec.heading}</h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            <footer className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-slate-500">Celimedicina</span>
              <button
                type="button"
                onClick={() => navigate('/solicitar-orcamento')}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg"
              >
                Solicitar orçamento para sua empresa
              </button>
            </footer>
          </article>
        </div>
      </div>
    );
  }

  const filtered =
    activeCat === 'Todos'
      ? CELI_ARTICLES
      : CELI_ARTICLES.filter((a) => a.category === activeCat);

  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#176B78]">Conteúdos Técnicos para RH e Gestores</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Guias práticos em Medicina Ocupacional e SST
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Orientações objetivas sobre PGR, PCMSO, LTCAT, exames ocupacionais e eventos de SST no
            eSocial.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 p-1.5 bg-white border border-slate-200 rounded-lg w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                activeCat === cat
                  ? 'bg-[#102A43] text-white'
                  : 'text-slate-600 hover:text-[#102A43] hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-[#176B78] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#176B78]">{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#102A43]">{art.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{art.excerpt}</p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedSlug(art.slug)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#176B78]"
                >
                  Ler conteúdo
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

export const CeliQuotePage: React.FC = () => {
  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#176B78]">Proposta Comercial B2B</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Solicitar Orçamento para sua Empresa
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Informe o porte aproximado da equipe e os serviços necessários. Retornamos com uma
            proposta estruturada para a realidade da sua empresa.
          </p>
        </div>

        <QuoteForm />
      </div>
    </div>
  );
};

export const CeliContactPage: React.FC = () => {
  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#176B78]">Contato Empresarial</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Fale com a equipe da Celimedicina
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Canal direto para empresários, gestores de Recursos Humanos, contadores e
            departamentos administrativos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#176B78] mt-0.5 shrink-0" />
              <div>
                <div className="font-display text-sm font-bold text-[#102A43]">
                  E-mail Comercial
                </div>
                <a
                  href={`mailto:${CELI_CONFIG.email}`}
                  className="text-sm text-[#176B78] hover:text-[#102A43] font-medium break-all"
                >
                  {CELI_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
              <MessageSquare className="w-5 h-5 text-[#176B78] mt-0.5 shrink-0" />
              <div className="space-y-2">
                <div className="font-display text-sm font-bold text-[#102A43]">
                  Atendimento via WhatsApp
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Fale diretamente com nossa equipe comercial pelo WhatsApp ({CELI_CONFIG.phoneDisplay}).
                </p>
                <a
                  href={getCeliWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors whitespace-nowrap"
                >
                  Falar no WhatsApp agora
                </a>
              </div>
            </div>

            {CELI_CONFIG.phoneDisplay && (
              <div className="pt-4 border-t border-slate-100 text-sm text-slate-700">
                <strong>Telefone:</strong> {CELI_CONFIG.phoneDisplay}
              </div>
            )}
            {CELI_CONFIG.addressDisplay && (
              <div className="pt-4 border-t border-slate-100 space-y-1 text-xs text-slate-700">
                <div className="font-display text-sm font-bold text-[#102A43]">Endereço</div>
                <p className="leading-relaxed">{CELI_CONFIG.addressDisplay}</p>
                <a
                  href={CELI_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[#176B78] hover:text-[#102A43] font-semibold underline pt-1"
                >
                  Ver ficha da empresa no Google
                </a>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-[#176B78] shrink-0 mt-0.5" />
              <span>
                Para proteção da privacidade (LGPD), não envie dados médicos pessoais de
                funcionários pelos formulários comerciais.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm
              title="Enviar mensagem ou solicitação de orçamento"
              subtitle="Preencha os campos abaixo e nossa equipe retornará o contato."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const CeliPrivacyPage: React.FC = () => {
  const { navigate } = useCeli();

  return (
    <div className="bg-[#F4F7FA] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#176B78]">LGPD e Segurança da Informação</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Política de Privacidade — Celimedicina
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Diretrizes para tratamento de dados corporativos nos canais digitais da Celimedicina em
            conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              title: '1. Finalidade dos dados comerciais coletados',
              body: 'Os dados informados nos formulários de orçamento e contato (nome, empresa, telefone, e-mail, porte aproximado e serviço de interesse) são utilizados exclusivamente para elaboração de propostas comerciais e atendimento à empresa solicitante.',
            },
            {
              title: '2. Proibição de envio de dados clínicos nos formulários públicos',
              body: 'Os formulários deste site são estritamente comerciais. Informações médicas ou prontuários de colaboradores não devem ser inseridos no formulário público, sendo tratados apenas em fluxo assistencial seguro após contratação.',
            },
            {
              title: '3. Direitos do titular e canal de contato',
              body: `Solicitações de atualização, confirmação ou exclusão de dados de contato comercial podem ser encaminhadas diretamente para ${CELI_CONFIG.email}.`,
            },
          ].map((block) => (
            <div key={block.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#102A43]">
                <ShieldCheck className="w-5 h-5 text-[#176B78]" />
                <h2 className="font-display text-lg font-bold">{block.title}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>

        <div>
          <button
            type="button"
            onClick={() => navigate('/contato')}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#176B78] rounded-lg transition-colors"
          >
            Falar com a Celimedicina
          </button>
        </div>
      </div>
    </div>
  );
};
