import React from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { ASSETS } from '../../data/medpericiaData';
import { SafeImage } from '../common/SafeImage';
import { SmartRequestForm } from './SmartRequestForm';

export const AboutPage: React.FC = () => {
  const { navigateToPublic } = useMedPericia();

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#286A78]">Sobre a Celimed Perícias Médicas</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Clínica especializada na interface rigorosa entre Medicina e Direito
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              A Celimed Perícias Médicas atua como estrutura especializada em perícias médicas judiciais,
              extrajudiciais e assistência técnica médica em âmbito nacional, com atendimento
              presencial e remoto.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nossa prática é guiada pela imparcialidade técnica, pela fundamentação científica em
              evidências médicas e pela conformidade integral com o Código de Ética Médica, as
              resoluções do Conselho Federal de Medicina (CFM) e a Lei Geral de Proteção de Dados
              (LGPD).
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateToPublic('solicitar')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
              >
                Solicitar avaliação técnica
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-white">
            <SafeImage
              src={ASSETS.institutionalFacility}
              alt="Estrutura institucional contemporânea da Celimed Perícias Médicas"
              fallbackTitle="Celimed Perícias Médicas — Estrutura Institucional"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <Scale className="w-6 h-6 text-[#286A78]" />
            <h2 className="font-display text-lg font-bold text-[#142B45]">
              Independência e Ética
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pareceres e laudos pautados exclusivamente pelos achados clínicos, prontuários e
              critérios médico-legais verificáveis, sem promessas de resultado judicial.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <MapPin className="w-6 h-6 text-[#286A78]" />
            <h2 className="font-display text-lg font-bold text-[#142B45]">
              Abrangência Nacional
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Atuação coordenada para diligências presenciais em comarcas e varas de todo o país,
              além de análises documentais e teleperícias remotas.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <Lock className="w-6 h-6 text-[#286A78]" />
            <h2 className="font-display text-lg font-bold text-[#142B45]">
              Governança LGPD e CFM
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tratamento sigiloso de prontuários e exames médicos em ambiente privado, com controle
              de acesso por perfil e trilha auditável de visualização.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export const ForLawyersPage: React.FC = () => {
  const { navigateToPublic, setEnvironment } = useMedPericia();

  const solutions = [
    {
      index: '01.',
      title: 'Análise de viabilidade técnica pré-processual',
      description:
        'Antes do ajuizamento ou da contestação, avaliamos os documentos médicos disponíveis para verificar a consistência clínica dos argumentos.',
    },
    {
      index: '02.',
      title: 'Formulação de quesitos estratégicos',
      description:
        'Elaboração de quesitos objetivos, sequenciais e fundamentados na semiologia médica para orientar a atuação do perito do juízo.',
    },
    {
      index: '03.',
      title: 'Acompanhamento de perícias presenciais e remotas',
      description:
        'Presença técnica de assistente médico nas diligências periciais oficiais, assegurando registro adequado dos exames e manobras clínicas.',
    },
    {
      index: '04.',
      title: 'Parecer técnico e subsídios para impugnação',
      description:
        'Análise crítica do laudo oficial, apontando eventual omissão documental, incongruência técnica ou necessidade de quesitos suplementares.',
    },
  ];

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        <section className="bg-[#142B45] text-white rounded-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-semibold text-[#D5B77A]">
              Para Advogados e Escritórios Jurídicos
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Assistência técnica médica estruturada para fortalecer a prova pericial
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Suporte técnico ágil para demandas cíveis, trabalhistas, previdenciárias e de
              responsabilidade civil, com controle rigoroso de prazos processuais e portal dedicado
              ao acompanhamento pelo escritório.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                navigateToPublic('solicitar', {
                  prefillProfile: 'Escritório de advocacia',
                  prefillService: 'assistencia-tecnica',
                })
              }
              className="px-5 py-3 text-sm font-semibold text-[#142B45] bg-[#D5B77A] hover:bg-white rounded-lg transition-colors text-center"
            >
              Solicitar assistência técnica
            </button>
            <button
              type="button"
              onClick={() => setEnvironment('portal')}
              className="px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors text-center"
            >
              Acessar Portal do Advogado
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((item) => (
            <div key={item.index} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <span className="font-mono text-xs font-semibold text-[#286A78]">{item.index}</span>
              <h2 className="font-display text-xl font-bold text-[#142B45]">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export const ForCompaniesPage: React.FC = () => {
  const { navigateToPublic } = useMedPericia();

  const corporateItems = [
    {
      title: 'Gestão técnica de perícias trabalhistas',
      desc: 'Atuação em reclamações trabalhistas com estudo de PCMSO, PGR, ASOs e correlação ergonômica para esclarecimento objetivo de nexo causal ou concausal.',
    },
    {
      title: 'Auditoria e pareceres para seguradoras',
      desc: 'Análise médica de prontuários hospitalares, sinistros de invalidez e cobertura assistencial com relatórios referenciados e prazos definidos.',
    },
    {
      title: 'Avaliações ocupacionais e retorno ao trabalho',
      desc: 'Pareceres técnicos para subsidiar decisões corporativas em casos complexos de afastamento previdenciário, reabilitação e aptidão funcional.',
    },
    {
      title: 'Fluxo corporativo centralizado e seguro',
      desc: 'Acompanhamento de múltiplos protocolos por CNPJ/departamento jurídico no Portal do Cliente, com registro LGPD de todos os documentos.',
    },
  ];

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <section className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold text-[#286A78]">
              Para Empresas, RH, SESMT e Seguradoras
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
              Soluções médico-periciais para redução de passivos e decisões técnicas seguras
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Apoiamos departamentos jurídicos corporativos, equipes de saúde ocupacional e
              seguradoras com pareceres consistentes, assistência técnica trabalhista e cobertura
              nacional.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  navigateToPublic('solicitar', {
                    prefillProfile: 'Empresa',
                    prefillService: 'trabalhista',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
              >
                Solicitar atendimento corporativo
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigateToPublic('solicitar', {
                    prefillProfile: 'Seguradora',
                    prefillService: 'pareceres',
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142B45] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
              >
                Demandas de Seguradoras
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200">
            <SafeImage
              src={ASSETS.occupationalClinic}
              alt="Consultório especializado em avaliações médicas ocupacionais e corporativas"
              fallbackTitle="Celimed Perícias Médicas Corporativa"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {corporateItems.map((item) => (
            <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#286A78]">
                <Building2 className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-[#142B45]">{item.title}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const whatsappHref =
    'https://wa.me/5511999990000?text=' +
    encodeURIComponent(
      'Olá, equipe Celimed Perícias Médicas. Gostaria de informações sobre contratação de perícia médica ou assistência técnica.'
    );

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#286A78]">Canais Oficiais</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
            Contato e Central de Triagem
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Atendimento nacional presencial e remoto para advogados, empresas, seguradoras e
            pessoas físicas. Escolha o canal mais conveniente ou envie sua solicitação diretamente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#286A78] mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <div className="font-display text-sm font-bold text-[#142B45]">
                    WhatsApp Business (Triagem Rápida)
                  </div>
                  <p className="text-xs text-slate-600">
                    Para esclarecimento de dúvidas sobre escopo, prazos e disponibilidade regional.
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#286A78] hover:text-[#142B45] pt-1"
                  >
                    Iniciar conversa no WhatsApp
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#286A78] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-bold text-[#142B45]">
                    Central Telefônica
                  </div>
                  <p className="font-mono text-sm text-slate-700 tabular-nums mt-0.5">
                    (11) 3000-0000 · Canal demonstrativo
                  </p>
                  <p className="text-xs text-slate-500">Segunda a sexta, das 08h30 às 18h00</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#286A78] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-bold text-[#142B45]">
                    E-mail Institucional
                  </div>
                  <p className="text-sm text-slate-700 mt-0.5">atendimento@celimedpericias.com.br</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#286A78] mt-0.5 shrink-0" />
                <div>
                  <div className="font-display text-sm font-bold text-[#142B45]">
                    Abrangência Geográfica
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                    Atuação nacional com atendimentos presenciais sob agendamento e teleperícias /
                    análises documentais remotas em todo o Brasil.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SmartRequestForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export const LgpdPolicyPage: React.FC = () => {
  const { navigateToPublic } = useMedPericia();

  const pillars = [
    {
      title: '1. Proteção de Dados Sensíveis (LGPD Art. 11)',
      text: 'Documentos médicos, prontuários, exames e históricos clínicos são classificados como dados pessoais sensíveis. Seu envio só é habilitado mediante consentimento explícito e finalidade estrita de prestação do serviço médico-pericial contratado.',
    },
    {
      title: '2. Armazenamento Privado e Links Temporários',
      text: 'Nenhum documento médico é hospedado em diretórios públicos. A disponibilização de laudos e pareceres ao solicitante ocorre exclusivamente pelo Portal autenticado, com geração de acesso temporário e registro de auditoria.',
    },
    {
      title: '3. Controle de Acesso por Perfil e Trilha de Auditoria',
      text: 'Apenas o solicitante vinculado ao protocolo e a equipe técnica designada têm visualização dos arquivos pertinentes. Toda visualização, publicação ou alteração de status gera registro cronológico auditável.',
    },
    {
      title: '4. Política de Retenção, Descarte e Sigilo CFM',
      text: 'Os arquivos permanecem armazenados pelo prazo necessário à conclusão do processo ou exigência legal de guarda documental médica, sendo eliminados ou anonimizados com segurança após solicitação do titular ou término da retenção.',
    },
  ];

  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#286A78]">Segurança e Conformidade</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
            Política de Privacidade, LGPD e Sigilo Médico
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Diretrizes adotadas pela plataforma Celimed Perícias Médicas em observância à Lei nº 13.709/2018
            (LGPD) e às normas do Conselho Federal de Medicina (CFM).
          </p>
        </div>

        <div className="space-y-4">
          {pillars.map((p) => (
            <div key={p.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#142B45]">
                <ShieldCheck className="w-5 h-5 text-[#286A78]" />
                <h2 className="font-display text-lg font-bold">{p.title}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <FileCheck className="w-5 h-5 text-[#286A78] shrink-0" />
            <span>
              Dúvidas sobre dados pessoais ou descarte documental podem ser encaminhadas pelo canal
              de atendimento.
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigateToPublic('contato')}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg whitespace-nowrap shrink-0"
          >
            Falar com Encarregado (DPO)
          </button>
        </div>
      </div>
    </div>
  );
};

export const SolicitarPage: React.FC = () => {
  return (
    <div className="bg-[#F4F6F8] py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#286A78]">Contratação & Triagem</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142B45]">
            Solicitar Atendimento Pericial
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Preencha os dados abaixo para registrar sua solicitação com protocolo imediato. Nossa
            equipe técnica avaliará a demanda para apresentar escopo, prazos e honorários.
          </p>
        </div>

        <SmartRequestForm />

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3 text-xs text-slate-600">
          <CheckCircle2 className="w-4 h-4 text-[#286A78] shrink-0 mt-0.5" />
          <span>
            Após o envio, você poderá acompanhar o status do protocolo e anexar documentos
            sigilosos diretamente no <strong>Portal do Advogado / Cliente</strong>.
          </span>
        </div>
      </div>
    </div>
  );
};
