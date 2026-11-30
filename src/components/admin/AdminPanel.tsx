import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  FileText,
  FolderLock,
  LayoutDashboard,
  RotateCcw,
  Search,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import {
  PrivateDocument,
  REQUEST_STATUS_FLOW,
  RequestStatus,
  ServiceRequest,
} from '../../types/medpericia';

type AdminTab = 'dashboard' | 'requests' | 'clients' | 'schedule' | 'documents' | 'reports';

const STATUS_STYLE: Record<RequestStatus, string> = {
  'Nova solicitação': 'text-[#286A78] bg-[#286A78]/10 border-[#286A78]/25',
  'Em análise': 'text-amber-800 bg-amber-50 border-amber-200',
  'Proposta enviada': 'text-indigo-800 bg-indigo-50 border-indigo-200',
  Contratado: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  'Em execução': 'text-[#142B45] bg-slate-100 border-slate-300',
  Concluído: 'text-emerald-900 bg-emerald-100 border-emerald-300',
};

export const AdminPanel: React.FC = () => {
  const {
    setEnvironment,
    setPortalActiveProtocol,
    requests,
    documents,
    auditLogs,
    updateRequestStatus,
    saveProposal,
    saveSchedule,
    addDocument,
    toggleDocumentVisibility,
    logDocumentAccess,
    resetDemoData,
  } = useMedPericia();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [statusFilter, setStatusFilter] = useState<'Todos' | RequestStatus>('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    requests[0]?.id || null
  );

  // Proposal form state
  const [propAmount, setPropAmount] = useState('3500');
  const [propDays, setPropDays] = useState('10');
  const [propScope, setPropScope] = useState('');
  const [internalNoteDraft, setInternalNoteDraft] = useState('');

  // Schedule form state
  const [schedDate, setSchedDate] = useState('2026-12-10');
  const [schedTime, setSchedTime] = useState('14:00');
  const [schedModality, setSchedModality] = useState<'Presencial' | 'Remota (Teleperícia)'>(
    'Presencial'
  );
  const [schedLocation, setSchedLocation] = useState('');
  const [schedExpert, setSchedExpert] = useState('Equipe Médica Pericial');
  const [schedNotes, setSchedNotes] = useState('');

  // Document upload form state
  const [docRequestId, setDocRequestId] = useState<string>(requests[0]?.id || '');
  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState<PrivateDocument['category']>('Laudo / Parecer');
  const [docVisible, setDocVisible] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const selectedRequest: ServiceRequest | undefined =
    requests.find((r) => r.id === selectedRequestId) || requests[0];

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesStatus = statusFilter === 'Todos' || req.status === statusFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchesQuery =
        !q ||
        req.protocol.toLowerCase().includes(q) ||
        req.requesterName.toLowerCase().includes(q) ||
        req.serviceLabel.toLowerCase().includes(q) ||
        (req.processNumber || '').toLowerCase().includes(q) ||
        (req.organization || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [requests, statusFilter, searchTerm]);

  const metrics = useMemo(() => {
    const total = requests.length;
    const pendingReview = requests.filter(
      (r) => r.status === 'Nova solicitação' || r.status === 'Em análise'
    ).length;
    const activeExecution = requests.filter(
      (r) => r.status === 'Contratado' || r.status === 'Em execução'
    ).length;
    const totalProposedBRL = requests.reduce(
      (acc, r) => acc + (r.proposal ? r.proposal.amountBRL : 0),
      0
    );
    return { total, pendingReview, activeExecution, totalProposedBRL };
  }, [requests]);

  const clientsDirectory = useMemo(() => {
    const map = new Map<
      string,
      {
        email: string;
        name: string;
        profile: string;
        organization?: string;
        oabOrCnpj?: string;
        phone: string;
        cityState: string;
        protocols: string[];
      }
    >();
    requests.forEach((req) => {
      const key = req.requesterEmail.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.protocols.push(req.protocol);
      } else {
        map.set(key, {
          email: req.requesterEmail,
          name: req.requesterName,
          profile: req.profile,
          organization: req.organization,
          oabOrCnpj: req.oabOrCnpj,
          phone: req.requesterPhone,
          cityState: req.cityState,
          protocols: [req.protocol],
        });
      }
    });
    return Array.from(map.values());
  }, [requests]);

  const scheduledRequests = useMemo(
    () => requests.filter((r) => Boolean(r.schedule)),
    [requests]
  );

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleSelectRequest = (req: ServiceRequest) => {
    setSelectedRequestId(req.id);
    setInternalNoteDraft(req.internalNotes || '');
    if (req.proposal) {
      setPropAmount(String(req.proposal.amountBRL));
      setPropDays(String(req.proposal.estimatedDays));
      setPropScope(req.proposal.scopeSummary);
    } else {
      setPropAmount('3500');
      setPropDays('10');
      setPropScope(
        `Atuação em ${req.serviceLabel}: análise documental completa, diligência pericial e entrega de parecer técnico fundamentado.`
      );
    }
    if (req.schedule) {
      setSchedDate(req.schedule.date);
      setSchedTime(req.schedule.time);
      setSchedModality(req.schedule.modality);
      setSchedLocation(req.schedule.locationOrLink);
      setSchedExpert(req.schedule.expertName);
      setSchedNotes(req.schedule.notes || '');
    } else {
      setSchedLocation(req.cityState);
      setSchedNotes('');
    }
  };

  const handleSaveProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;
    const amount = Number(propAmount);
    const days = Number(propDays);
    if (!amount || amount <= 0 || !days || days <= 0 || propScope.trim().length < 10) return;

    saveProposal(selectedRequest.id, {
      amountBRL: amount,
      estimatedDays: days,
      scopeSummary: propScope.trim(),
    });
    showToast(`Proposta registrada para o protocolo ${selectedRequest.protocol}.`);
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest || !schedDate || !schedTime || !schedLocation.trim()) return;

    saveSchedule(selectedRequest.id, {
      date: schedDate,
      time: schedTime,
      modality: schedModality,
      locationOrLink: schedLocation.trim(),
      expertName: schedExpert.trim() || 'Equipe Médica Pericial',
      notes: schedNotes.trim() || undefined,
    });
    showToast(`Agendamento salvo para ${selectedRequest.protocol}.`);
  };

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = docRequestId || selectedRequest?.id;
    if (!targetId || docName.trim().length < 3) return;
    const cleanFileName = docName.trim().endsWith('.pdf')
      ? docName.trim()
      : `${docName.trim()}.pdf`;

    addDocument(targetId, {
      fileName: cleanFileName,
      category: docCategory,
      uploadedBy: 'Equipe Celimed Perícias Médicas',
      sizeLabel: '1.2 MB',
      visibleInPortal: docVisible,
    });
    setDocName('');
    showToast(`Documento ${cleanFileName} adicionado ao cofre privado LGPD.`);
  };

  const handleExportCsv = () => {
    const header = [
      'Protocolo',
      'Servico',
      'Perfil',
      'Solicitante',
      'Email',
      'Cidade/UF',
      'Status',
      'Honorarios_BRL',
      'Data_Criacao',
    ].join(';');
    const rows = requests.map((r) =>
      [
        r.protocol,
        r.serviceLabel,
        r.profile,
        `"${r.requesterName}"`,
        r.requesterEmail,
        `"${r.cityState}"`,
        r.status,
        r.proposal ? r.proposal.amountBRL : 0,
        r.createdAt.slice(0, 10),
      ].join(';')
    );
    const csvContent = '\uFEFF' + [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `celimed-pericias-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Relatório CSV exportado.');
  };

  const sidebarItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'requests', label: 'Solicitações', icon: FileText },
    { id: 'clients', label: 'Clientes e Parceiros', icon: Users },
    { id: 'schedule', label: 'Agenda de Perícias', icon: Calendar },
    { id: 'documents', label: 'Cofre Documental', icon: FolderLock },
    { id: 'reports', label: 'Relatórios', icon: Download },
  ];

  const breadcrumbMap: Record<AdminTab, string> = {
    dashboard: 'Visão Geral',
    requests: 'Gestão de Solicitações',
    clients: 'Cadastro de Clientes e Parceiros',
    schedule: 'Agenda de Perícias',
    documents: 'Gestão Documental (LGPD)',
    reports: 'Relatórios Gerenciais',
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#142B45] flex flex-col lg:flex-row">
      {/* Sidebar (260px on desktop) */}
      <aside className="w-full lg:w-[260px] bg-[#142B45] text-white shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
        <div>
          <div className="h-16 px-6 flex items-center justify-between border-b border-white/10">
            <span className="font-display text-base font-bold tracking-tight leading-tight">Celimed Perícias Médicas</span>
            <span className="font-mono text-[11px] text-[#D5B77A]">Admin</span>
          </div>

          <nav aria-label="Menu administrativo" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#286A78] text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => setEnvironment('portal')}
            className="w-full px-3.5 py-2 text-xs font-semibold text-[#142B45] bg-[#D5B77A] hover:bg-white rounded-lg transition-colors text-center"
          >
            Abrir Portal do Cliente
          </button>
          <button
            type="button"
            onClick={() => setEnvironment('public')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar ao Site Público
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar with Breadcrumbs */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm min-w-0">
            <span className="text-slate-500 hidden sm:inline">Painel Administrativo</span>
            <span className="text-slate-400 hidden sm:inline">/</span>
            <span className="font-display font-bold text-[#142B45] truncate">
              {breadcrumbMap[activeTab]}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                showToast('Dados demonstrativos restaurados.');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#142B45] bg-[#F4F6F8] border border-slate-200 rounded-lg whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar demo
            </button>
            <button
              type="button"
              onClick={() => setEnvironment('public')}
              className="lg:hidden px-3 py-1.5 text-xs font-semibold text-white bg-[#142B45] rounded-lg whitespace-nowrap"
            >
              Site Público
            </button>
          </div>
        </header>

        {/* Demo notice + toast */}
        <div className="px-4 sm:px-6 pt-4 space-y-3">
          <div className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#286A78] shrink-0" />
              <span>
                <strong>Ambiente demonstrativo:</strong> registros iniciais são ilustrativos.
                Solicitações enviadas pelo site e alterações ficam salvas neste navegador.
              </span>
            </div>
            <span className="font-mono text-slate-500 shrink-0">LGPD · Acesso Restrito</span>
          </div>

          {feedbackMsg && (
            <div
              role="status"
              className="bg-[#142B45] text-white text-xs font-medium px-4 py-2.5 rounded-lg flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#D5B77A] shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        <main className="p-4 sm:p-6 space-y-6">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <span className="text-xs text-slate-500">Total de Solicitações</span>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#142B45]">
                    {metrics.total}
                  </div>
                  <span className="text-xs text-slate-500">Protocolos ativos e concluídos</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <span className="text-xs text-slate-500">Triagem / Em Análise</span>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#286A78]">
                    {metrics.pendingReview}
                  </div>
                  <span className="text-xs text-slate-500">Aguardando proposta técnica</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <span className="text-xs text-slate-500">Contratadas / Em Execução</span>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#142B45]">
                    {metrics.activeExecution}
                  </div>
                  <span className="text-xs text-slate-500">Perícias e pareceres em curso</span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
                  <span className="text-xs text-slate-500">Honorários Propostos</span>
                  <div className="font-mono text-2xl font-bold tabular-nums text-[#142B45]">
                    R$ {metrics.totalProposedBRL.toLocaleString('pt-BR')}
                  </div>
                  <span className="text-xs text-slate-500">Soma das propostas registradas</span>
                </div>
              </div>

              {/* Funil por Status */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-[#142B45]">
                  Fluxo de Solicitações por Etapa
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {REQUEST_STATUS_FLOW.map((status, idx) => {
                    const count = requests.filter((r) => r.status === status).length;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => {
                          setStatusFilter(status);
                          setActiveTab('requests');
                        }}
                        className="text-left p-3.5 bg-[#F4F6F8] hover:border-[#286A78] border border-slate-200 rounded-lg transition-colors space-y-1"
                      >
                        <div className="font-mono text-[11px] text-slate-500">0{idx + 1}</div>
                        <div className="text-xs font-semibold text-[#142B45] truncate">
                          {status}
                        </div>
                        <div className="font-mono text-xl font-bold tabular-nums text-[#286A78]">
                          {count}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tabela resumida */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-[#142B45]">
                    Solicitações Recentes
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('requests')}
                    className="text-xs font-semibold text-[#286A78] hover:text-[#142B45]"
                  >
                    Gerenciar todas
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs text-slate-500 bg-[#F4F6F8]">
                        <th className="py-3 px-4 font-semibold">Protocolo</th>
                        <th className="py-3 px-4 font-semibold">Solicitante</th>
                        <th className="py-3 px-4 font-semibold">Serviço</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                        <th className="py-3 px-4 font-semibold text-right">Honorários</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {requests.slice(0, 6).map((req) => (
                        <tr
                          key={req.id}
                          onClick={() => {
                            handleSelectRequest(req);
                            setActiveTab('requests');
                          }}
                          className="hover:bg-slate-50 cursor-pointer"
                        >
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-[#286A78] tabular-nums whitespace-nowrap">
                            {req.protocol}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-[#142B45]">{req.requesterName}</div>
                            <div className="text-xs text-slate-500">{req.profile}</div>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-700">{req.serviceLabel}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2 py-0.5 text-xs font-medium rounded border whitespace-nowrap ${STATUS_STYLE[req.status]}`}
                            >
                              {req.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-slate-700">
                            {req.proposal
                              ? `R$ ${req.proposal.amountBRL.toLocaleString('pt-BR')}`
                              : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: REQUESTS MANAGEMENT */}
          {activeTab === 'requests' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-slate-200 space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Buscar por protocolo, solicitante, serviço ou processo..."
                      className="w-full h-10 pl-9 pr-3 text-sm bg-[#F4F6F8] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['Todos', ...REQUEST_STATUS_FLOW] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors ${
                          statusFilter === st
                            ? 'bg-[#142B45] text-white border-[#142B45]'
                            : 'bg-[#F4F6F8] text-slate-600 border-slate-200 hover:border-[#286A78]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredRequests.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    Nenhuma solicitação encontrada para os filtros selecionados.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredRequests.map((req) => {
                      const isSelected = selectedRequest?.id === req.id;
                      return (
                        <button
                          key={req.id}
                          type="button"
                          onClick={() => handleSelectRequest(req)}
                          className={`w-full text-left p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isSelected ? 'bg-[#286A78]/5' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-mono font-semibold text-[#286A78] tabular-nums">
                                {req.protocol}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-500">{req.profile}</span>
                              {req.isDemo && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-slate-400">Demo</span>
                                </>
                              )}
                            </div>
                            <div className="font-display text-sm font-bold text-[#142B45]">
                              {req.requesterName}
                            </div>
                            <div className="text-xs text-slate-600">
                              {req.serviceLabel} · {req.cityState}
                            </div>
                          </div>

                          <div className="flex flex-col sm:items-end gap-1 shrink-0">
                            <span
                              className={`px-2 py-0.5 text-xs font-medium rounded border whitespace-nowrap ${STATUS_STYLE[req.status]}`}
                            >
                              {req.status}
                            </span>
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                              {req.createdAt.slice(0, 10)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Detail & Actions Panel */}
              <div className="xl:col-span-5 space-y-4">
                {selectedRequest ? (
                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-6">
                    <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#286A78]">
                          {selectedRequest.protocol}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#142B45]">
                          {selectedRequest.requesterName}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {selectedRequest.requesterEmail} · {selectedRequest.requesterPhone}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPortalActiveProtocol(selectedRequest.protocol);
                          setEnvironment('portal');
                        }}
                        className="px-2.5 py-1.5 text-xs font-semibold text-[#286A78] border border-[#286A78]/30 rounded-lg hover:bg-[#286A78] hover:text-white transition-colors whitespace-nowrap"
                      >
                        Ver no Portal
                      </button>
                    </div>

                    <div className="space-y-2 text-xs text-slate-700">
                      <div>
                        <strong>Serviço:</strong> {selectedRequest.serviceLabel} (
                        {selectedRequest.modalityPreference})
                      </div>
                      {selectedRequest.processNumber && (
                        <div className="font-mono">
                          <strong>Processo:</strong> {selectedRequest.processNumber}
                        </div>
                      )}
                      {selectedRequest.courtOrJurisdiction && (
                        <div>
                          <strong>Juízo/Vara:</strong> {selectedRequest.courtOrJurisdiction}
                        </div>
                      )}
                      <div className="pt-1 text-slate-600 leading-relaxed">
                        {selectedRequest.description}
                      </div>
                    </div>

                    {/* Controle de Status */}
                    <div className="space-y-2.5 pt-4 border-t border-slate-200">
                      <label className="block text-xs font-semibold text-[#142B45]">
                        Controle de Status do Atendimento
                      </label>
                      <select
                        value={selectedRequest.status}
                        onChange={(e) => {
                          updateRequestStatus(
                            selectedRequest.id,
                            e.target.value as RequestStatus,
                            internalNoteDraft
                          );
                          showToast(`Status atualizado para "${e.target.value}".`);
                        }}
                        className="w-full h-10 px-3 text-sm bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78]"
                      >
                        {REQUEST_STATUS_FLOW.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      <textarea
                        rows={2}
                        value={internalNoteDraft}
                        onChange={(e) => setInternalNoteDraft(e.target.value)}
                        placeholder="Anotação interna da triagem técnica..."
                        className="w-full p-2.5 text-xs bg-[#F4F6F8] border border-slate-200 rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          updateRequestStatus(
                            selectedRequest.id,
                            selectedRequest.status,
                            internalNoteDraft
                          );
                          showToast('Observação interna salva.');
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-[#142B45] bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-md"
                      >
                        Salvar anotação interna
                      </button>
                    </div>

                    {/* Registro de Proposta e Honorários */}
                    <form
                      onSubmit={handleSaveProposal}
                      className="space-y-3 pt-4 border-t border-slate-200"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#142B45]">
                          Proposta e Honorários
                        </span>
                        {selectedRequest.proposal && (
                          <span className="text-xs font-medium text-[#286A78]">
                            Cliente: {selectedRequest.proposal.clientDecision}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] text-slate-500 mb-1">
                            Valor (R$)
                          </label>
                          <input
                            type="number"
                            min={100}
                            value={propAmount}
                            onChange={(e) => setPropAmount(e.target.value)}
                            className="w-full h-9 px-2.5 text-xs font-mono bg-[#F4F6F8] border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-500 mb-1">
                            Prazo (dias úteis)
                          </label>
                          <input
                            type="number"
                            min={1}
                            value={propDays}
                            onChange={(e) => setPropDays(e.target.value)}
                            className="w-full h-9 px-2.5 text-xs font-mono bg-[#F4F6F8] border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={propScope}
                        onChange={(e) => setPropScope(e.target.value)}
                        placeholder="Escopo resumido da proposta..."
                        className="w-full p-2.5 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 text-xs font-semibold text-white bg-[#286A78] hover:bg-[#142B45] rounded-lg transition-colors"
                      >
                        Enviar Proposta ao Portal do Cliente
                      </button>
                    </form>

                    {/* Agenda da Perícia */}
                    <form
                      onSubmit={handleSaveSchedule}
                      className="space-y-3 pt-4 border-t border-slate-200"
                    >
                      <span className="block text-xs font-semibold text-[#142B45]">
                        Agendar Perícia / Reunião Técnica
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="date"
                          value={schedDate}
                          onChange={(e) => setSchedDate(e.target.value)}
                          className="h-9 px-2.5 text-xs font-mono bg-[#F4F6F8] border border-slate-300 rounded-lg"
                        />
                        <input
                          type="time"
                          value={schedTime}
                          onChange={(e) => setSchedTime(e.target.value)}
                          className="h-9 px-2.5 text-xs font-mono bg-[#F4F6F8] border border-slate-300 rounded-lg"
                        />
                      </div>
                      <select
                        value={schedModality}
                        onChange={(e) =>
                          setSchedModality(
                            e.target.value as 'Presencial' | 'Remota (Teleperícia)'
                          )
                        }
                        className="w-full h-9 px-2.5 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                      >
                        <option value="Presencial">Presencial</option>
                        <option value="Remota (Teleperícia)">Remota (Teleperícia)</option>
                      </select>
                      <input
                        type="text"
                        value={schedLocation}
                        onChange={(e) => setSchedLocation(e.target.value)}
                        placeholder="Endereço do fórum/clínica ou link da sala segura"
                        className="w-full h-9 px-2.5 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
                      >
                        Registrar na Agenda de Perícias
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-500">
                    Selecione uma solicitação ao lado para gerenciar.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CLIENTS */}
          {activeTab === 'clients' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#142B45]">
                  Clientes, Advogados, Empresas e Seguradoras
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {clientsDirectory.length} cadastros
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500 bg-[#F4F6F8]">
                      <th className="py-3 px-4 font-semibold">Nome / Contato</th>
                      <th className="py-3 px-4 font-semibold">Perfil</th>
                      <th className="py-3 px-4 font-semibold">Organização / Registro</th>
                      <th className="py-3 px-4 font-semibold">Localidade</th>
                      <th className="py-3 px-4 font-semibold">Protocolos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {clientsDirectory.map((c) => (
                      <tr key={c.email} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#142B45]">{c.name}</div>
                          <div className="text-xs text-slate-500">
                            {c.email} · {c.phone}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">{c.profile}</td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          <div>{c.organization || '—'}</div>
                          {c.oabOrCnpj && <div className="font-mono">{c.oabOrCnpj}</div>}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">{c.cityState}</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#286A78]">
                          {c.protocols.join(', ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: SCHEDULE */}
          {activeTab === 'schedule' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#142B45]">
                  Agenda de Perícias Presenciais e Remotas
                </h2>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {scheduledRequests.length} agendamentos
                </span>
              </div>
              {scheduledRequests.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Nenhuma perícia agendada no momento. Selecione uma solicitação para agendar.
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {scheduledRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-[#286A78]">
                            {req.protocol}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{req.schedule?.modality}</span>
                          <span aria-hidden="true">·</span>
                          <span>{req.serviceLabel}</span>
                        </div>
                        <div className="font-display text-base font-bold text-[#142B45]">
                          {req.requesterName}
                        </div>
                        <div className="text-xs text-slate-600">
                          Local/Sala: {req.schedule?.locationOrLink}
                        </div>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <div className="font-mono text-sm font-bold text-[#142B45] tabular-nums">
                          {req.schedule?.date} · {req.schedule?.time}
                        </div>
                        <div className="text-xs text-slate-500">{req.schedule?.expertName}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: DOCUMENTS VAULT & LGPD AUDIT */}
          {activeTab === 'documents' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-[#142B45]">
                      Cofre Documental Privado (Art. 11 LGPD)
                    </h2>
                    <span className="text-xs text-slate-500">Sem acesso público</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {documents.map((doc) => {
                      const req = requests.find((r) => r.id === doc.requestId);
                      return (
                        <div
                          key={doc.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="font-mono text-xs font-semibold text-[#142B45] truncate">
                              {doc.fileName}
                            </div>
                            <div className="text-xs text-slate-500">
                              {req?.protocol || '—'} · {doc.category} · {doc.uploadedBy} ·{' '}
                              {doc.sizeLabel}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleDocumentVisibility(doc.id)}
                              className={`px-2.5 py-1 text-xs font-medium rounded border ${
                                doc.visibleInPortal
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                  : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}
                            >
                              {doc.visibleInPortal ? 'Visível no Portal' : 'Restrito Interno'}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (req) {
                                  logDocumentAccess(
                                    req.protocol,
                                    doc.fileName,
                                    'Coordenação Administrativa'
                                  );
                                  showToast(
                                    `Link temporário (15 min) registrado para ${doc.fileName}.`
                                  );
                                }
                              }}
                              className="px-2.5 py-1 text-xs font-semibold text-[#286A78] border border-slate-200 rounded hover:border-[#286A78]"
                            >
                              Link Temporário
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Upload Document Form */}
                <form
                  onSubmit={handleAddDocument}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <h3 className="font-display text-sm font-bold text-[#142B45]">
                    Publicar Laudo / Parecer no Cofre Privado
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={docRequestId}
                      onChange={(e) => setDocRequestId(e.target.value)}
                      className="h-10 px-3 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                    >
                      {requests.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.protocol} — {r.requesterName}
                        </option>
                      ))}
                    </select>
                    <select
                      value={docCategory}
                      onChange={(e) =>
                        setDocCategory(e.target.value as PrivateDocument['category'])
                      }
                      className="h-10 px-3 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                    >
                      <option value="Laudo / Parecer">Laudo / Parecer</option>
                      <option value="Quesitos">Quesitos</option>
                      <option value="Prontuário Médico">Prontuário Médico</option>
                      <option value="Exame Complementar">Exame Complementar</option>
                    </select>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                      placeholder="Nome do arquivo (ex.: Parecer_Tecnico_MP20261042.pdf)"
                      className="flex-1 h-10 px-3 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg whitespace-nowrap"
                    >
                      Registrar no Cofre
                    </button>
                  </div>
                  <label className="flex items-center gap-2 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={docVisible}
                      onChange={(e) => setDocVisible(e.target.checked)}
                    />
                    <span>Autorizar visualização imediata no Portal do Cliente</span>
                  </label>
                </form>
              </div>

              {/* LGPD Audit Log */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h3 className="font-display text-base font-bold text-[#142B45]">
                    Registro de Atividades e Acessos (LGPD)
                  </h3>
                </div>
                <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="p-4 space-y-1 text-xs">
                      <div className="flex items-center justify-between text-slate-500">
                        <span className="font-mono font-semibold text-[#286A78]">
                          {log.targetProtocol}
                        </span>
                        <span className="font-mono tabular-nums">
                          {log.timestamp.replace('T', ' ').slice(0, 16)}
                        </span>
                      </div>
                      <div className="font-semibold text-[#142B45]">
                        {log.action} — {log.actor}
                      </div>
                      <div className="text-slate-600">{log.details}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: REPORTS */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#142B45]">
                    Relatórios Gerenciais
                  </h2>
                  <p className="text-xs text-slate-600">
                    Consolidado operacional calculado sobre os protocolos registrados nesta sessão.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  Exportar CSV
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-[#142B45]">
                    Demanda por Tipo de Serviço
                  </h3>
                  <div className="space-y-3">
                    {Array.from(
                      requests.reduce((acc, r) => {
                        acc.set(r.serviceLabel, (acc.get(r.serviceLabel) || 0) + 1);
                        return acc;
                      }, new Map<string, number>())
                    ).map(([label, count]) => (
                      <div key={label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-slate-700">{label}</span>
                          <span className="font-mono font-bold tabular-nums text-[#142B45]">
                            {count}
                          </span>
                        </div>
                        <div className="h-2 bg-[#F4F6F8] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#286A78]"
                            style={{ width: `${Math.round((count / Math.max(1, requests.length)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h3 className="font-display text-base font-bold text-[#142B45]">
                    Demanda por Perfil de Solicitante
                  </h3>
                  <div className="space-y-3">
                    {Array.from(
                      requests.reduce((acc, r) => {
                        acc.set(r.profile, (acc.get(r.profile) || 0) + 1);
                        return acc;
                      }, new Map<string, number>())
                    ).map(([profile, count]) => (
                      <div key={profile} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-slate-700">{profile}</span>
                          <span className="font-mono font-bold tabular-nums text-[#142B45]">
                            {count}
                          </span>
                        </div>
                        <div className="h-2 bg-[#F4F6F8] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#142B45]"
                            style={{ width: `${Math.round((count / Math.max(1, requests.length)) * 100)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
