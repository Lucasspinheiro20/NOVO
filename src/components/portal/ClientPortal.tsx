import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FileText,
  Lock,
  Search,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useMedPericia } from '../../context/MedPericiaContext';
import { PrivateDocument, REQUEST_STATUS_FLOW } from '../../types/medpericia';

export const ClientPortal: React.FC = () => {
  const {
    setEnvironment,
    requests,
    documents,
    portalActiveProtocol,
    setPortalActiveProtocol,
    respondToProposal,
    addDocument,
    logDocumentAccess,
  } = useMedPericia();

  const [protocolInput, setProtocolInput] = useState(
    portalActiveProtocol || requests[0]?.protocol || ''
  );
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadCategory, setUploadCategory] =
    useState<PrivateDocument['category']>('Prontuário Médico');
  const [portalNotice, setPortalNotice] = useState<string | null>(null);
  const [tempLinkDoc, setTempLinkDoc] = useState<{
    fileName: string;
    token: string;
    expiresAt: string;
  } | null>(null);

  const activeRequest =
    requests.find((r) => r.protocol.toUpperCase() === (portalActiveProtocol || '').toUpperCase()) ||
    requests[0];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const match = requests.find(
      (r) => r.protocol.toUpperCase() === protocolInput.trim().toUpperCase()
    );
    if (!match) {
      setLookupError('Protocolo não localizado. Confira o número ou selecione um exemplo abaixo.');
      return;
    }
    setLookupError(null);
    setPortalActiveProtocol(match.protocol);
  };

  const notify = (msg: string) => {
    setPortalNotice(msg);
    setTimeout(() => setPortalNotice(null), 4000);
  };

  const handleClientUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRequest || uploadFileName.trim().length < 3) return;
    const cleanName = uploadFileName.trim().endsWith('.pdf')
      ? uploadFileName.trim()
      : `${uploadFileName.trim()}.pdf`;

    addDocument(activeRequest.id, {
      fileName: cleanName,
      category: uploadCategory,
      uploadedBy: 'Cliente',
      sizeLabel: '2.1 MB',
      visibleInPortal: true,
    });
    setUploadFileName('');
    notify(`Arquivo ${cleanName} enviado ao cofre privado com criptografia LGPD.`);
  };

  const handleGenerateTempLink = (doc: PrivateDocument) => {
    if (!activeRequest) return;
    logDocumentAccess(activeRequest.protocol, doc.fileName, activeRequest.requesterName);
    const token = Math.random().toString(36).slice(2, 10).toUpperCase();
    const expires = new Date(Date.now() + 15 * 60 * 1000).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setTempLinkDoc({
      fileName: doc.fileName,
      token,
      expiresAt: expires,
    });
  };

  const visibleDocuments = activeRequest
    ? documents.filter((d) => d.requestId === activeRequest.id && d.visibleInPortal)
    : [];

  const currentStageIndex = activeRequest
    ? REQUEST_STATUS_FLOW.indexOf(activeRequest.status)
    : 0;

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#142B45]">
      {/* Portal Top Bar */}
      <header className="bg-[#142B45] text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              Celimed Perícias Médicas
            </span>
            <span className="text-slate-400" aria-hidden="true">
              /
            </span>
            <span className="text-sm font-medium text-[#D5B77A] whitespace-nowrap">
              Portal do Advogado e Cliente
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setEnvironment('admin')}
              className="hidden sm:inline-flex px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white bg-white/10 rounded-lg whitespace-nowrap"
            >
              Painel Administrativo
            </button>
            <button
              type="button"
              onClick={() => setEnvironment('public')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#142B45] bg-white hover:bg-[#D5B77A] rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Site Público
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Protocol Lookup Bar */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl font-bold text-[#142B45]">
                Acompanhamento de Solicitação e Cofre Documental
              </h1>
              <p className="text-xs text-slate-600 mt-0.5">
                Consulte um protocolo enviado pelo site ou selecione um registro demonstrativo para
                visualizar o fluxo completo.
              </p>
            </div>

            <form onSubmit={handleLookup} className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={protocolInput}
                  onChange={(e) => setProtocolInput(e.target.value)}
                  placeholder="Ex.: MP-2026-1042"
                  className="h-10 pl-9 pr-3 text-xs font-mono bg-[#F4F6F8] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#286A78]"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-4 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg whitespace-nowrap"
              >
                Consultar
              </button>
            </form>
          </div>

          {lookupError && <p className="text-xs text-red-700">{lookupError}</p>}

          {/* Quick selector for active protocols */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 mr-1">Protocolos disponíveis:</span>
            {requests.slice(0, 5).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setProtocolInput(r.protocol);
                  setPortalActiveProtocol(r.protocol);
                  setLookupError(null);
                }}
                className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors ${
                  activeRequest?.protocol === r.protocol
                    ? 'bg-[#286A78] text-white border-[#286A78]'
                    : 'bg-[#F4F6F8] text-slate-700 border-slate-200 hover:border-[#286A78]'
                }`}
              >
                {r.protocol} ({r.status})
              </button>
            ))}
          </div>
        </section>

        {portalNotice && (
          <div
            role="status"
            className="bg-[#142B45] text-white text-xs font-medium px-4 py-3 rounded-lg flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D5B77A]" />
            <span>{portalNotice}</span>
          </div>
        )}

        {activeRequest && (
          <>
            {/* Status Timeline (6 Etapas do PRD) */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-bold text-[#286A78]">
                      {activeRequest.protocol}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRequest.serviceLabel}</span>
                    {activeRequest.isDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Registro Demonstrativo</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#142B45] mt-1">
                    {activeRequest.requesterName}
                  </h2>
                </div>
                <div className="text-xs text-slate-600 sm:text-right">
                  <div>
                    <strong>Perfil:</strong> {activeRequest.profile}
                  </div>
                  <div>
                    <strong>Localidade:</strong> {activeRequest.cityState}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {REQUEST_STATUS_FLOW.map((stage, idx) => {
                  const completed = idx <= currentStageIndex;
                  const current = idx === currentStageIndex;
                  return (
                    <div
                      key={stage}
                      className={`p-3 rounded-lg border text-xs space-y-1 ${
                        current
                          ? 'bg-[#142B45] text-white border-[#142B45]'
                          : completed
                            ? 'bg-[#286A78]/10 text-[#142B45] border-[#286A78]/30'
                            : 'bg-[#F4F6F8] text-slate-400 border-slate-200'
                      }`}
                    >
                      <div className="font-mono text-[11px]">Etapa 0{idx + 1}</div>
                      <div className="font-semibold">{stage}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Proposta + Agenda + Cofre */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-6">
                {/* Proposta de Honorários */}
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h3 className="font-display text-lg font-bold text-[#142B45]">
                    Proposta Técnica e Honorários
                  </h3>
                  {activeRequest.proposal ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 p-4 bg-[#F4F6F8] rounded-lg border border-slate-200">
                        <div>
                          <span className="block text-xs text-slate-500">Valor Proposto</span>
                          <span className="font-mono text-xl font-bold tabular-nums text-[#142B45]">
                            R$ {activeRequest.proposal.amountBRL.toLocaleString('pt-BR')}
                          </span>
                        </div>
                        <div>
                          <span className="block text-xs text-slate-500">Prazo Estimado</span>
                          <span className="font-mono text-xl font-bold tabular-nums text-[#286A78]">
                            {activeRequest.proposal.estimatedDays} dias
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {activeRequest.proposal.scopeSummary}
                      </p>
                      <div className="text-xs font-semibold text-[#142B45]">
                        Situação da proposta: {activeRequest.proposal.clientDecision}
                      </div>

                      {activeRequest.proposal.clientDecision === 'Pendente' && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              respondToProposal(activeRequest.id, 'Aprovada');
                              notify(
                                'Proposta aprovada! O atendimento avançou para Contratado.'
                              );
                            }}
                            className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-[#286A78] hover:bg-[#142B45] rounded-lg transition-colors"
                          >
                            Aprovar Proposta e Contratar
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              respondToProposal(activeRequest.id, 'Revisão solicitada');
                              notify('Solicitação de revisão registrada para a equipe técnica.');
                            }}
                            className="py-2.5 px-4 text-xs font-semibold text-slate-700 bg-[#F4F6F8] hover:bg-slate-200 border border-slate-200 rounded-lg"
                          >
                            Solicitar Revisão
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 leading-relaxed">
                      Sua solicitação encontra-se em triagem técnica. Assim que a equipe finalizar
                      a análise preliminar, a proposta formal aparecerá aqui.
                    </p>
                  )}
                </section>

                {/* Agendamento */}
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#142B45]">
                    <Calendar className="w-5 h-5 text-[#286A78]" />
                    <h3 className="font-display text-lg font-bold">Agendamento da Perícia</h3>
                  </div>
                  {activeRequest.schedule ? (
                    <div className="space-y-2 text-sm text-slate-700">
                      <div className="font-mono font-bold text-[#286A78] tabular-nums">
                        {activeRequest.schedule.date} às {activeRequest.schedule.time}
                      </div>
                      <div>
                        <strong>Modalidade:</strong> {activeRequest.schedule.modality}
                      </div>
                      <div>
                        <strong>Local / Acesso:</strong> {activeRequest.schedule.locationOrLink}
                      </div>
                      <div>
                        <strong>Responsável:</strong> {activeRequest.schedule.expertName}
                      </div>
                      {activeRequest.schedule.notes && (
                        <p className="text-xs text-slate-500 pt-1">{activeRequest.schedule.notes}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Nenhuma data agendada ainda para este protocolo.
                    </p>
                  )}
                </section>
              </div>

              {/* Cofre Documental Seguro */}
              <div className="lg:col-span-7 space-y-6">
                <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                      <div className="flex items-center gap-2 text-[#142B45]">
                        <Lock className="w-5 h-5 text-[#286A78]" />
                        <h3 className="font-display text-lg font-bold">
                          Documentos e Laudos Autorizados
                        </h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Armazenamento em ambiente privado conforme Art. 11 da LGPD. Acessos geram
                        link temporário e registro de auditoria.
                      </p>
                    </div>
                  </div>

                  {tempLinkDoc && (
                    <div className="bg-[#F4F6F8] border border-[#286A78]/30 rounded-lg p-4 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#142B45]">
                        <ShieldCheck className="w-4 h-4 text-[#286A78]" />
                        Link Temporário Autorizado ({tempLinkDoc.fileName})
                      </div>
                      <div className="font-mono text-slate-600 break-all">
                        vault.celimedpericias.privado/doc/{tempLinkDoc.token}?exp={tempLinkDoc.expiresAt}
                      </div>
                      <p className="text-slate-500">
                        Válido até {tempLinkDoc.expiresAt}. Acesso registrado na trilha de auditoria
                        LGPD.
                      </p>
                    </div>
                  )}

                  {visibleDocuments.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      Nenhum documento liberado neste protocolo até o momento.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {visibleDocuments.map((doc) => (
                        <div
                          key={doc.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <FileText className="w-5 h-5 text-[#286A78] shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <div className="font-mono text-xs font-semibold text-[#142B45] truncate">
                                {doc.fileName}
                              </div>
                              <div className="text-xs text-slate-500">
                                {doc.category} · {doc.uploadedBy} · {doc.sizeLabel}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleGenerateTempLink(doc)}
                            className="px-3 py-1.5 text-xs font-semibold text-[#286A78] hover:text-white hover:bg-[#286A78] border border-[#286A78]/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            Acessar (Link Temporário)
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Envio de novo documento pelo cliente */}
                  <form
                    onSubmit={handleClientUpload}
                    className="pt-4 border-t border-slate-200 space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#142B45]">
                      <Upload className="w-4 h-4 text-[#286A78]" />
                      <span>Enviar Novo Documento para o Protocolo</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={uploadFileName}
                        onChange={(e) => setUploadFileName(e.target.value)}
                        placeholder="Ex.: Ressonancia_Coluna_2026.pdf"
                        className="sm:col-span-2 h-10 px-3 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                      />
                      <select
                        value={uploadCategory}
                        onChange={(e) =>
                          setUploadCategory(e.target.value as PrivateDocument['category'])
                        }
                        className="h-10 px-3 text-xs bg-[#F4F6F8] border border-slate-300 rounded-lg"
                      >
                        <option value="Prontuário Médico">Prontuário Médico</option>
                        <option value="Exame Complementar">Exame Complementar</option>
                        <option value="Quesitos">Quesitos</option>
                        <option value="Procuração / Contrato">Procuração / Contrato</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#142B45] hover:bg-[#286A78] rounded-lg transition-colors"
                    >
                      Anexar ao Cofre Privado
                    </button>
                  </form>
                </section>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};
