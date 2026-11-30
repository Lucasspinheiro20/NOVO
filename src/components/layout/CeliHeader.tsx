import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useCeli } from '../../context/CeliContext';
import { CELI_ASSETS } from '../../data/celiData';
import { CeliRoutePath } from '../../types/celi';

export const CeliLogoMark: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const { brandCustom } = useCeli();
  const logoSrc = brandCustom.logoDataUrl || CELI_ASSETS.logoDefault;

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap shrink-0 ${
        dark ? 'bg-white px-3 py-1.5 rounded-lg' : ''
      }`}
    >
      <img
        src={logoSrc}
        alt="Logo Celimedicina"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.dataset.fallbackApplied) {
            target.dataset.fallbackApplied = '1';
            target.src = CELI_ASSETS.logoOriginal;
          }
        }}
        className="h-9 sm:h-10 w-auto max-w-[180px] object-contain"
      />
    </span>
  );
};

export const CeliHeader: React.FC = () => {
  const { route, navigate } = useCeli();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; path: CeliRoutePath }[] = [
    { label: 'Início', path: '/' },
    { label: 'A empresa', path: '/sobre' },
    { label: 'Serviços', path: '/servicos' },
    { label: 'Soluções para empresas', path: '/solucoes-empresas' },
    { label: 'Conteúdos', path: '/conteudos' },
    { label: 'Contato', path: '/contato' },
  ];

  const handleNav = (path: CeliRoutePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Logotipo Celimedicina */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] rounded-md whitespace-nowrap shrink-0"
          aria-label="Celimedicina - Página inicial"
        >
          <CeliLogoMark />
        </button>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive =
              route === item.path ||
              (item.path === '/servicos' && route.startsWith('/servicos/'));
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] rounded-sm ${
                  isActive
                    ? 'text-[#102A43] font-semibold'
                    : 'text-slate-600 hover:text-[#102A43]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#176B78]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Highlighted CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/solicitar-orcamento')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] focus-visible:ring-offset-2"
          >
            Solicitar orçamento
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#102A43] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive =
                route === item.path ||
                (item.path === '/servicos' && route.startsWith('/servicos/'));
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-[#F4F7FA] text-[#102A43] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => handleNav('/solicitar-orcamento')}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#176B78] hover:bg-[#102A43] rounded-lg transition-colors"
            >
              Solicitar orçamento
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
