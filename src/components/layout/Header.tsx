import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { PublicPage } from '../../types/medpericia';

export const Header: React.FC = () => {
  const { publicPage, navigateToPublic, setEnvironment } = useMedPericia();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; page: PublicPage }[] = [
    { label: 'Início', page: 'home' },
    { label: 'Serviços', page: 'servicos' },
    { label: 'Para Advogados', page: 'para-advogados' },
    { label: 'Artigos', page: 'artigos' },
    { label: 'Contato', page: 'contato' },
  ];

  const handleNav = (page: PublicPage) => {
    setMobileOpen(false);
    navigateToPublic(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-xl font-bold tracking-tight text-[#142B45] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] rounded-sm"
        >
          Celimed Perícias Médicas
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => {
            const isActive =
              publicPage === item.page ||
              (item.page === 'servicos' && publicPage === 'servico-detalhe');
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] rounded-sm ${
                  isActive
                    ? 'text-[#142B45] font-semibold'
                    : 'text-slate-600 hover:text-[#142B45]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#286A78]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('solicitar')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#286A78] focus-visible:ring-offset-2"
          >
            Solicitar atendimento
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#142B45] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => handleNav(item.page)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  publicPage === item.page
                    ? 'bg-[#F4F6F8] text-[#142B45] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('sobre')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Sobre nós
            </button>
            <button
              type="button"
              onClick={() => handleNav('para-empresas')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Para Empresas
            </button>
          </div>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNav('solicitar')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#142B45] rounded-lg"
            >
              Solicitar atendimento
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setEnvironment('portal');
                }}
                className="py-2.5 px-3 text-xs font-semibold text-[#142B45] bg-[#F4F6F8] border border-slate-200 rounded-lg"
              >
                Portal do Cliente
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setEnvironment('admin');
                }}
                className="py-2.5 px-3 text-xs font-semibold text-[#142B45] bg-[#F4F6F8] border border-slate-200 rounded-lg"
              >
                Painel Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
