import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, MessageSquare } from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { SERVICES_CATALOG } from '../../data/medpericiaData';
import { RequesterProfile, ServiceRequest, ServiceSlug } from '../../types/medpericia';

interface SmartRequestFormProps {
  compact?: boolean;
  defaultService?: ServiceSlug;
  defaultProfile?: RequesterProfile;
}

const PROFILES: RequesterProfile[] = [
  'Advogado',
  'Escritório de advocacia',
  'Empresa',
  'Seguradora',
  'Pessoa física',
];

export const SmartRequestForm: React.FC<SmartRequestFormProps> = ({
  compact = false,
  defaultService,
  defaultProfile,
}) => {
  const {
    prefillServiceSlug,
    prefillProfile,
    submitRequest,
    setEnvironment,
    setPortalActiveProtocol,
    navigateToPublic,
  } = useMedPericia();

  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(
    defaultService || prefillServiceSlug
  );
  const [profile, setProfile] = useState<RequesterProfile>(defaultProfile || prefillProfile);
  const [requesterName, setRequesterName] = useState('');
  const [requesterEmail, setRequesterEmail] = useState('');
  const [requesterPhone, setRequesterPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [oabOrCnpj, setOabOrCnpj] = useState('');
  const [processNumber, setProcessNumber] = useState('');
  const [courtOrJurisdiction, setCourtOrJurisdiction] = useState('');
  const [cityState, setCityState] = useState('');
  const [modalityPreference, setModalityPreference] = useState<'Presencial' | 'Remota' | 'A definir'>('A definir');
  const [urgency, setUrgency] = useState<'Padrão' | 'Prazo processual próximo'>('Padrão');
  const [description, setDescription] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<ServiceRequest | null>(null);

  useEffect(() => {
    if (!defaultService) setServiceSlug(prefillServiceSlug);
  }, [prefillServiceSlug, defaultService]);

  useEffect(() => {
    if (!defaultProfile) setProfile(prefillProfile);
  }, [prefillProfile, defaultProfile]);

  const isLegalOrCorporate = profile !== 'Pessoa física';

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (requesterName.trim().length < 3) {
      nextErrors.requesterName = 'Informe o nome completo do solicitante.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(requesterEmail.trim())) {
      nextErrors.requesterEmail = 'Informe um e-mail válido para retorno e acesso ao portal.';
    }
    if (requesterPhone.replace(/\D/g, '').length < 10) {
      nextErrors.requesterPhone = 'Informe um telefone/WhatsApp com DDD.';
    }
    if (cityState.trim().length < 3) {
      nextErrors.cityState = 'Informe a cidade e UF de atendimento.';
    }
    if (description.trim().length < 15) {
      nextErrors.description = 'Descreva brevemente a demanda técnica (mínimo de 15 caracteres).';
    }
    if (!lgpdConsent) {
      nextErrors.lgpdConsent =
        'É necessário confirmar o consentimento para tratamento sigiloso dos dados conforme a LGPD.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const created = submitRequest({
      serviceSlug,
      profile,
      requesterName,
      requesterEmail,
      requesterPhone,
      organization: isLegalOrCorporate ? organization : undefined,
      oabOrCnpj: isLegalOrCorporate ? oabOrCnpj : undefined,
      processNumber: isLegalOrCorporate ? processNumber : undefined,
      courtOrJurisdiction: isLegalOrCorporate ? courtOrJurisdiction : undefined,
      cityState,
      modalityPreference,
      urgency,
      description,
    });
    setSubmittedRequest(created);
  };

  const handleResetForm = () => {
    setSubmittedRequest(null);
    setRequesterName('');
    setRequesterEmail('');
    setRequesterPhone('');
    setOrganization('');
    setOabOrCnpj('');
    setProcessNumber('');
    setCourtOrJurisdiction('');
    setCityState('');
    setDescription('');
    setLgpdConsent(false);
    setErrors({});
  };

  if (submittedRequest) {
    const whatsappMessage = encodeURIComponent(
      `Olá, equipe Celimed Perícias Médicas. Acabei de registrar a solicitação protocolo ${submittedRequest.protocol} (${submittedRequest.serviceLabel}) em nome de ${submittedRequest.requesterName}.`
    );

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#286A78]/10 text-[#286A78] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#286A78]">
              Solicitação registrada no sistema seguro
            </p>
            <h3 className="font-display text-2xl font-bold text-[#142B45]">
              Protocolo{' '}
              <span className="font-mono tabular-nums text-[#286A78]">
                {submittedRequest.protocol}
              </span>
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sua demanda para <strong>{submittedRequest.serviceLabel}</strong> foi recebida para
              triagem inicial. Você já pode acompanhar o andamento, enviar documentos e visualizar
              propostas diretamente pelo Portal do Cliente.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-sm">
          <div>
            <span className="block text-xs text-slate-500">Solicitante</span>
            <span className="font-semibold text-[#142B45]">{submittedRequest.requesterName}</span>
          </div>
          <div>
            <span className="block text-xs text-slate-500">Perfil / Localidade</span>
            <span className="font-semibold text-[#142B45]">
              {submittedRequest.profile} · {submittedRequest.cityState}
            </span>
          </div>
          <div>
            <span className="block text-xs text-slate-500">Status atual</span>
            <span className="font-semibold text-[#286A78]">{submittedRequest.status}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setPortalActiveProtocol(submittedRequest.protocol);
              setEnvironment('portal');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors whitespace-nowrap"
          >
            Acessar no Portal do Cliente
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setEnvironment('admin');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#142B45] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            Ver no Painel Administrativo
          </button>

          <a
            href={`https://wa.me/5511999990000?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#286A78] hover:text-[#142B45] transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            Complementar via WhatsApp
          </a>

          <button
            type="button"
            onClick={handleResetForm}
            className="text-xs font-medium text-slate-500 hover:text-[#142B45] ml-auto"
          >
            Nova solicitação
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-1 border-b border-slate-200 pb-4">
        <h3 className="font-display text-xl font-bold text-[#142B45]">
          Formulário Inteligente de Atendimento
        </h3>
        <p className="text-sm text-slate-600">
          Selecione o serviço e seu perfil para que nossa triagem técnica direcione o protocolo com
          os critérios adequados.
        </p>
      </div>

      {/* Serviço desejado */}
      <div className="space-y-2">
        <label htmlFor="service-select" className="block text-sm font-semibold text-[#142B45]">
          1. Tipo de serviço pericial
        </label>
        <select
          id="service-select"
          value={serviceSlug}
          onChange={(e) => setServiceSlug(e.target.value as ServiceSlug)}
          className="w-full h-11 px-3.5 text-sm text-[#142B45] bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
        >
          {SERVICES_CATALOG.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      {/* Perfil do solicitante (Segmented Interactive Control) */}
      <div className="space-y-2">
        <span className="block text-sm font-semibold text-[#142B45]">
          2. Perfil do solicitante
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {PROFILES.map((item) => {
            const active = profile === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setProfile(item)}
                className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors text-center ${
                  active
                    ? 'bg-[#142B45] text-white border-[#142B45]'
                    : 'bg-[#F4F6F8] text-slate-700 border-slate-200 hover:border-[#286A78]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dados de contato */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="req-name" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            Nome completo *
          </label>
          <input
            id="req-name"
            type="text"
            value={requesterName}
            onChange={(e) => setRequesterName(e.target.value)}
            placeholder="Ex.: Dra. Camila Ferreira"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          />
          {errors.requesterName && (
            <p className="mt-1 text-xs text-red-700">{errors.requesterName}</p>
          )}
        </div>

        <div>
          <label htmlFor="req-email" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            E-mail corporativo ou pessoal *
          </label>
          <input
            id="req-email"
            type="email"
            value={requesterEmail}
            onChange={(e) => setRequesterEmail(e.target.value)}
            placeholder="nome@escritorio.com.br"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          />
          {errors.requesterEmail && (
            <p className="mt-1 text-xs text-red-700">{errors.requesterEmail}</p>
          )}
        </div>

        <div>
          <label htmlFor="req-phone" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            Telefone / WhatsApp *
          </label>
          <input
            id="req-phone"
            type="tel"
            value={requesterPhone}
            onChange={(e) => setRequesterPhone(e.target.value)}
            placeholder="(11) 99999-0000"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          />
          {errors.requesterPhone && (
            <p className="mt-1 text-xs text-red-700">{errors.requesterPhone}</p>
          )}
        </div>

        <div>
          <label htmlFor="req-city" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            Cidade / UF da perícia *
          </label>
          <input
            id="req-city"
            type="text"
            value={cityState}
            onChange={(e) => setCityState(e.target.value)}
            placeholder="Ex.: São Paulo / SP"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          />
          {errors.cityState && <p className="mt-1 text-xs text-red-700">{errors.cityState}</p>}
        </div>
      </div>

      {/* Campos condicionais para Advogados, Escritórios, Empresas e Seguradoras */}
      {isLegalOrCorporate && !compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
          <div>
            <label htmlFor="req-org" className="block text-xs font-semibold text-[#142B45] mb-1.5">
              {profile === 'Empresa' || profile === 'Seguradora'
                ? 'Razão Social / Instituição'
                : 'Escritório de Advocacia'}
            </label>
            <input
              id="req-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Opcional"
              className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
            />
          </div>

          <div>
            <label htmlFor="req-reg" className="block text-xs font-semibold text-[#142B45] mb-1.5">
              {profile === 'Empresa' || profile === 'Seguradora' ? 'CNPJ' : 'Número OAB'}
            </label>
            <input
              id="req-reg"
              type="text"
              value={oabOrCnpj}
              onChange={(e) => setOabOrCnpj(e.target.value)}
              placeholder="Opcional"
              className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white font-mono"
            />
          </div>

          <div>
            <label htmlFor="req-proc" className="block text-xs font-semibold text-[#142B45] mb-1.5">
              Número do processo (se judicial)
            </label>
            <input
              id="req-proc"
              type="text"
              value={processNumber}
              onChange={(e) => setProcessNumber(e.target.value)}
              placeholder="0000000-00.2026.0.00.0000"
              className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white font-mono"
            />
          </div>

          <div>
            <label htmlFor="req-court" className="block text-xs font-semibold text-[#142B45] mb-1.5">
              Vara / Comarca / Tribunal
            </label>
            <input
              id="req-court"
              type="text"
              value={courtOrJurisdiction}
              onChange={(e) => setCourtOrJurisdiction(e.target.value)}
              placeholder="Ex.: 4ª Vara do Trabalho"
              className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
            />
          </div>
        </div>
      )}

      {/* Modalidade & Urgência */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="req-modality" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            Modalidade preferencial
          </label>
          <select
            id="req-modality"
            value={modalityPreference}
            onChange={(e) =>
              setModalityPreference(e.target.value as 'Presencial' | 'Remota' | 'A definir')
            }
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          >
            <option value="A definir">A definir na triagem técnica</option>
            <option value="Presencial">Atendimento presencial</option>
            <option value="Remota">Análise documental / Teleperícia remota</option>
          </select>
        </div>

        <div>
          <label htmlFor="req-urgency" className="block text-xs font-semibold text-[#142B45] mb-1.5">
            Prazo / Prioridade
          </label>
          <select
            id="req-urgency"
            value={urgency}
            onChange={(e) =>
              setUrgency(e.target.value as 'Padrão' | 'Prazo processual próximo')
            }
            className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white"
          >
            <option value="Padrão">Padrão (análise inicial programada)</option>
            <option value="Prazo processual próximo">Prazo processual próximo</option>
          </select>
        </div>
      </div>

      {/* Descrição */}
      <div>
        <label htmlFor="req-desc" className="block text-xs font-semibold text-[#142B45] mb-1.5">
          Descreva brevemente sua necessidade *
        </label>
        <textarea
          id="req-desc"
          rows={compact ? 3 : 4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Informe o objeto da perícia, especialidade médica envolvida, prazos existentes e documentos já disponíveis."
          className="w-full p-3.5 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78] focus:bg-white resize-y"
        />
        {errors.description && <p className="mt-1 text-xs text-red-700">{errors.description}</p>}
      </div>

      {/* Consentimento LGPD */}
      <div className="space-y-1.5">
        <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600 leading-relaxed">
          <input
            type="checkbox"
            checked={lgpdConsent}
            onChange={(e) => setLgpdConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#286A78] focus:ring-[#286A78]"
          />
          <span>
            Autorizo o tratamento dos dados informados exclusivamente para triagem técnica, elaboração
            de proposta e comunicação sobre este atendimento, nos termos da{' '}
            <button
              type="button"
              onClick={() => navigateToPublic('lgpd')}
              className="underline text-[#286A78] hover:text-[#142B45] font-medium"
            >
              Política de Privacidade e LGPD
            </button>
            . Não envie documentos sigilosos antes da abertura do cofre privado.
          </span>
        </label>
        {errors.lgpdConsent && <p className="text-xs text-red-700">{errors.lgpdConsent}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Lock className="w-4 h-4 text-[#286A78] shrink-0" />
          <span>Registro com protocolo imediato e acesso ao Portal do Cliente.</span>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#286A78] hover:bg-[#142B45] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] focus-visible:ring-offset-2"
        >
          Enviar solicitação
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
