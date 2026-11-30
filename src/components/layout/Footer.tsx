import React from 'react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { SERVICES_CATALOG } from '../../data/medpericiaData';

export const Footer: React.FC = () => {
  const { navigateToPublic, setEnvironment } = useMedPericia();

  return (
    <footer className="bg-[#142B45] text-slate-200 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="font-display text-xl font-bold tracking-tight text-white">
              Celimed Perícias Médicas
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Clínica e empresa especializada em perícias médicas judiciais, extrajudiciais e
              assistência técnica com atuação nacional, presencial e remota.
            </p>
            <p className="text-xs text-[#D5B77A]">
              Conformidade LGPD (Lei 13.709/2018) · Normas éticas do CFM
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Serviços Periciais
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {SERVICES_CATALOG.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      navigateToPublic('servico-detalhe', { serviceSlug: service.slug })
                    }
                    className="hover:text-white transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Institucional
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('sobre')}
                  className="hover:text-white transition-colors"
                >
                  Sobre nós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('para-advogados')}
                  className="hover:text-white transition-colors"
                >
                  Para Advogados e Escritórios
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('para-empresas')}
                  className="hover:text-white transition-colors"
                >
                  Para Empresas e Seguradoras
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('artigos')}
                  className="hover:text-white transition-colors"
                >
                  Artigos Técnicos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('lgpd')}
                  className="hover:text-white transition-colors"
                >
                  Privacidade, LGPD e Retenção
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Ambientes & Atendimento
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('solicitar')}
                  className="hover:text-white transition-colors"
                >
                  Solicitar atendimento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setEnvironment('portal');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D5B77A] text-white font-medium transition-colors"
                >
                  Portal do Advogado / Cliente
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setEnvironment('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D5B77A] text-white font-medium transition-colors"
                >
                  Painel Administrativo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToPublic('contato')}
                  className="hover:text-white transition-colors"
                >
                  Canais de Contato e WhatsApp
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Celimed Perícias Médicas — Perícias Médicas Especializadas. Atuação
            nacional (presencial e remota).
          </p>
          <p>
            Conteúdo informativo conforme normas de publicidade médica do CFM. Registros marcados
            como Demo têm finalidade ilustrativa.
          </p>
        </div>
      </div>
    </footer>
  );
};
