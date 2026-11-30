import React from 'react';
import { AdminPanel } from './components/admin/AdminPanel';
import {
  CeliAboutPage,
  CeliContactPage,
  CeliContentsPage,
  CeliPrivacyPage,
  CeliQuotePage,
  CeliSolutionsPage,
} from './components/celi/CeliCorporatePages';
import { CeliHomePage } from './components/celi/CeliHomePage';
import {
  CeliServiceDetailPage,
  CeliServicesOverviewPage,
} from './components/celi/CeliServicePages';
import { QuotesAdminView } from './components/celi/QuotesAdminView';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { CeliFooter } from './components/layout/CeliFooter';
import { CeliHeader } from './components/layout/CeliHeader';
import { ClientPortal } from './components/portal/ClientPortal';
import { CeliProvider, useCeli } from './context/CeliContext';
import { MedPericiaProvider } from './context/MedPericiaContext';

const CeliRouter: React.FC = () => {
  const { route, workspaceView, setWorkspaceView } = useCeli();

  if (workspaceView === 'admin-quotes') {
    return <QuotesAdminView />;
  }

  if (workspaceView === 'pericias-admin') {
    return (
      <div>
        <div className="bg-[#102A43] text-white px-4 py-2 text-xs flex items-center justify-between border-b border-white/10">
          <span>Modo operacional: Gestão de Perícias</span>
          <button
            type="button"
            onClick={() => setWorkspaceView('site')}
            className="underline text-[#C5A46D] hover:text-white"
          >
            Retornar ao site Celimedicina
          </button>
        </div>
        <AdminPanel />
      </div>
    );
  }

  if (workspaceView === 'pericias-portal') {
    return (
      <div>
        <div className="bg-[#102A43] text-white px-4 py-2 text-xs flex items-center justify-between border-b border-white/10">
          <span>Modo operacional: Portal de Acompanhamento</span>
          <button
            type="button"
            onClick={() => setWorkspaceView('site')}
            className="underline text-[#C5A46D] hover:text-white"
          >
            Retornar ao site Celimedicina
          </button>
        </div>
        <ClientPortal />
      </div>
    );
  }

  const renderPage = () => {
    switch (route) {
      case '/':
        return <CeliHomePage />;
      case '/sobre':
        return <CeliAboutPage />;
      case '/servicos':
        return <CeliServicesOverviewPage />;
      case '/servicos/pgr':
        return <CeliServiceDetailPage slug="pgr" />;
      case '/servicos/pcmso':
        return <CeliServiceDetailPage slug="pcmso" />;
      case '/servicos/ltcat':
        return <CeliServiceDetailPage slug="ltcat" />;
      case '/servicos/aso':
        return <CeliServiceDetailPage slug="aso" />;
      case '/servicos/exames-ocupacionais':
        return <CeliServiceDetailPage slug="exames-ocupacionais" />;
      case '/servicos/gestao-sst':
        return <CeliServiceDetailPage slug="gestao-sst" />;
      case '/servicos/esocial':
        return <CeliServiceDetailPage slug="esocial" />;
      case '/servicos/laudos-tecnicos':
        return <CeliServiceDetailPage slug="laudos-tecnicos" />;
      case '/servicos/consultoria-sst':
        return <CeliServiceDetailPage slug="consultoria-sst" />;
      case '/solucoes-empresas':
        return <CeliSolutionsPage />;
      case '/conteudos':
        return <CeliContentsPage />;
      case '/solicitar-orcamento':
        return <CeliQuotePage />;
      case '/contato':
        return <CeliContactPage />;
      case '/privacidade':
        return <CeliPrivacyPage />;
      default:
        return <CeliHomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FA] text-[#102A43]">
      <CeliHeader />
      <main className="flex-1">{renderPage()}</main>
      <CeliFooter />
      <FloatingWhatsApp />
    </div>
  );
};

export default function App() {
  return (
    <MedPericiaProvider>
      <CeliProvider>
        <CeliRouter />
      </CeliProvider>
    </MedPericiaProvider>
  );
}
