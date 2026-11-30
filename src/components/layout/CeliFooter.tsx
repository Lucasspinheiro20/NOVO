import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import { CELI_CONFIG, getCeliWhatsAppUrl } from '../../data/celiData';
import { CeliRoutePath } from '../../types/celi';
import { CeliLogoMark } from './CeliHeader';

export const CeliFooter: React.FC = () => {
  const { navigate, setWorkspaceView } = useCeli();

  const serviceLinks: { label: string; path: CeliRoutePath }[] = [
    { label: 'PGR — Programa de Gerenciamento de Riscos', path: '/servicos/pgr' },
    { label: 'PCMSO — Controle Médico de Saúde Ocupacional', path: '/servicos/pcmso' },
    { label: 'LTCAT — Condições Ambientais do Trabalho', path: '/servicos/ltcat' },
    { label: 'ASO — Atestado de Saúde Ocupacional', path: '/servicos/aso' },
    { label: 'Exames Ocupacionais', path: '/servicos/exames-ocupacionais' },
    { label: 'Gestão de SST e eSocial', path: '/servicos/esocial' },
    { label: 'Laudos Técnicos (NR-15 e NR-16)', path: '/servicos/laudos-tecnicos' },
    { label: 'Consultoria em Segurança do Trabalho', path: '/servicos/consultoria-sst' },
  ];

  const navLinks: { label: string; path: CeliRoutePath }[] = [
    { label: 'Início', path: '/' },
    { label: 'A empresa', path: '/sobre' },
    { label: 'Serviços', path: '/servicos' },
    { label: 'Soluções para empresas', path: '/solucoes-empresas' },
    { label: 'Conteúdos técnicos', path: '/conteudos' },
    { label: 'Solicitar orçamento', path: '/solicitar-orcamento' },
    { label: 'Contato', path: '/contato' },
    { label: 'Política de Privacidade', path: '/privacidade' },
  ];

  return (
    <footer className="bg-[#102A43] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Logo & Apresentação */}
          <div className="lg:col-span-4 space-y-4">
            <CeliLogoMark dark />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Celimedicina — Soluções corporativas em Medicina Ocupacional e Segurança do Trabalho
              para empresas que valorizam pessoas, organização e conformidade legal.
            </p>
            <p className="text-xs text-[#C5A46D]">
              Gestão de SST voltada para empresários, RH, contadores e departamentos administrativos.
            </p>
          </div>

          {/* Col 2: Navegação */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Institucional</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => navigate(link.path)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Serviços */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Soluções de SST</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {serviceLinks.map((srv) => (
                <li key={srv.path}>
                  <button
                    type="button"
                    onClick={() => navigate(srv.path)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {srv.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Canais de Contato */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Contato e Localização</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <a
                href={`mailto:${CELI_CONFIG.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" />
                <span>{CELI_CONFIG.email}</span>
              </a>

              {CELI_CONFIG.addressDisplay && (
                <p className="text-xs text-slate-300 leading-relaxed">
                  {CELI_CONFIG.addressDisplay}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                <a
                  href={getCeliWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#102A43] bg-white hover:bg-[#C5A46D] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#176B78]" />
                  WhatsApp
                </a>
                <a
                  href={CELI_CONFIG.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 border border-white/15 rounded-lg transition-colors"
                >
                  Perfil no Google
                </a>
              </div>

              {CELI_CONFIG.phoneDisplay && (
                <p className="text-xs text-slate-300">Telefone: {CELI_CONFIG.phoneDisplay}</p>
              )}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-1.5">
              <div className="text-[11px] text-slate-400">Área operacional interna</div>
              <div className="flex flex-wrap gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceView('admin-quotes');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-slate-300 hover:text-[#C5A46D] transition-colors text-left"
                >
                  Orçamentos, Logo, Fotos e Avaliações
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceView('pericias-portal');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-slate-300 hover:text-[#C5A46D] transition-colors"
                >
                  Portal de Perícias
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {CELI_CONFIG.legalName}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/privacidade')}
              className="hover:text-white transition-colors"
            >
              Política de Privacidade (LGPD)
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
