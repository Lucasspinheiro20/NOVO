import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, MessageSquare } from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import { CELI_CONFIG, CELI_SERVICES_CARDS } from '../../data/celiData';
import { QuoteRequest } from '../../types/celi';

interface QuoteFormProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

const EMPLOYEE_RANGES = [
  '1 a 10 colaboradores',
  '11 a 50 colaboradores',
  '51 a 200 colaboradores',
  '201 a 500 colaboradores',
  'Acima de 500 colaboradores',
];

export const QuoteForm: React.FC<QuoteFormProps> = ({
  title = 'Solicitar Orçamento Empresarial',
  subtitle = 'Preencha os dados da sua empresa para receber uma proposta personalizada de Medicina Ocupacional e Segurança do Trabalho.',
  compact = false,
}) => {
  const { prefillService, submitQuote, navigate } = useCeli();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [employeeRange, setEmployeeRange] = useState('11 a 50 colaboradores');
  const [service, setService] = useState(prefillService);
  const [message, setMessage] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);

  // Anti-spam honeypot & mount timestamp
  const [honeypot, setHoneypot] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<QuoteRequest | null>(null);

  useEffect(() => {
    setService(prefillService);
  }, [prefillService]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 3) {
      next.name = 'Informe seu nome completo.';
    }
    if (company.trim().length < 2) {
      next.company = 'Informe o nome da empresa.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Informe um telefone ou WhatsApp com DDD.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Informe um e-mail corporativo válido.';
    }
    if (message.trim().length < 10) {
      next.message = 'Descreva brevemente a demanda (mínimo de 10 caracteres).';
    }
    if (!lgpdConsent) {
      next.lgpdConsent =
        'Confirme o consentimento LGPD para retorno comercial da equipe Celimedicina.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Anti-spam silent block if honeypot is filled or automated instant submission (< 1.2s)
    if (honeypot.trim() !== '' || Date.now() - mountedAtRef.current < 1200) {
      return;
    }
    if (!validate()) return;

    const record = submitQuote({
      name,
      company,
      phone,
      email,
      employeeRange,
      service,
      message,
    });
    setSubmitted(record);
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setMessage('');
    setLgpdConsent(false);
    setErrors({});
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Olá, equipe Celimedicina. Acabei de solicitar orçamento (${submitted.protocol}) para a empresa ${submitted.company} (${submitted.employeeRange}) — Serviço: ${submitted.service}.`
    );
    const waHref = CELI_CONFIG.whatsappDigits
      ? `https://wa.me/${CELI_CONFIG.whatsappDigits}?text=${waText}`
      : `https://api.whatsapp.com/send?text=${waText}`;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#176B78]/10 text-[#176B78] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#176B78]">
              Solicitação de orçamento registrada
            </p>
            <h3 className="font-display text-2xl font-bold text-[#102A43]">
              Protocolo{' '}
              <span className="font-mono tabular-nums text-[#176B78]">
                {submitted.protocol}
              </span>
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Recebemos a solicitação da empresa <strong>{submitted.company}</strong> referente a{' '}
              <strong>{submitted.service}</strong>. Nossa equipe comercial responderá pelo e-mail{' '}
              <span className="font-medium text-[#102A43]">{submitted.email}</span> ou telefone
              informado.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-xs">
          <div>
            <span className="block text-slate-500">Responsável</span>
            <span className="font-semibold text-[#102A43]">{submitted.name}</span>
          </div>
          <div>
            <span className="block text-slate-500">Porte informado</span>
            <span className="font-semibold text-[#102A43]">{submitted.employeeRange}</span>
          </div>
          <div>
            <span className="block text-slate-500">Canal oficial</span>
            <span className="font-semibold text-[#176B78]">{CELI_CONFIG.email}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            Agilizar pelo WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 text-xs font-semibold text-[#102A43] bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors"
          >
            Enviar outra solicitação
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot Anti-Spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-website-hp">Não preencher</label>
        <input
          id="company-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-1 border-b border-slate-200 pb-4">
        <h3 className="font-display text-xl font-bold text-[#102A43]">{title}</h3>
        <p className="text-sm text-slate-600">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="q-name" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            Nome *
          </label>
          <input
            id="q-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome completo"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="q-company" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            Empresa *
          </label>
          <input
            id="q-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Razão social ou nome fantasia"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          />
          {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
        </div>

        <div>
          <label htmlFor="q-phone" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            Telefone / WhatsApp *
          </label>
          <input
            id="q-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(00) 00000-0000"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="q-email" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            E-mail *
          </label>
          <input
            id="q-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="contato@empresa.com.br"
            className="w-full h-11 px-3.5 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="q-emp" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            Número aproximado de colaboradores *
          </label>
          <select
            id="q-emp"
            value={employeeRange}
            onChange={(e) => setEmployeeRange(e.target.value)}
            className="w-full h-11 px-3 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          >
            {EMPLOYEE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="q-service" className="block text-xs font-semibold text-[#102A43] mb-1.5">
            Serviço desejado *
          </label>
          <select
            id="q-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full h-11 px-3 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white"
          >
            <option value="Pacote completo (PGR + PCMSO + Exames)">
              Pacote completo (PGR + PCMSO + Exames)
            </option>
            {CELI_SERVICES_CARDS.map((srv) => (
              <option key={srv.id} value={srv.name}>
                {srv.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="q-message" className="block text-xs font-semibold text-[#102A43] mb-1.5">
          Mensagem *
        </label>
        <textarea
          id="q-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Descreva o segmento da empresa, necessidade atual de SST e prazo desejado."
          className="w-full p-3.5 text-sm bg-[#F4F7FA] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#176B78] focus:bg-white resize-y"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600 leading-relaxed">
          <input
            type="checkbox"
            checked={lgpdConsent}
            onChange={(e) => setLgpdConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#176B78] focus:ring-[#176B78]"
          />
          <span>
            Autorizo o uso dos dados corporativos acima para contato comercial da Celimedicina,
            conforme a{' '}
            <button
              type="button"
              onClick={() => navigate('/privacidade')}
              className="underline text-[#176B78] hover:text-[#102A43] font-medium"
            >
              Política de Privacidade (LGPD)
            </button>
            . <strong>Não insira informações médicas pessoais de colaboradores neste formulário.</strong>
          </span>
        </label>
        {errors.lgpdConsent && <p className="text-xs text-red-700">{errors.lgpdConsent}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Lock className="w-4 h-4 text-[#176B78] shrink-0" />
          <span>Atendimento empresarial com proteção LGPD.</span>
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] focus-visible:ring-offset-2"
        >
          Solicitar orçamento
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
