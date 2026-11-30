import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DEMO_AUDIT_LOGS,
  INITIAL_DEMO_DOCUMENTS,
  INITIAL_DEMO_REQUESTS,
  SERVICES_CATALOG,
} from '../data/medpericiaData';
import {
  AuditLogEntry,
  EnvironmentMode,
  PericiaSchedule,
  PrivateDocument,
  ProposalInfo,
  PublicPage,
  RequestStatus,
  RequesterProfile,
  ServiceRequest,
  ServiceSlug,
} from '../types/medpericia';

const STORAGE_KEY = 'celimed_pericias_state_v1';

export interface NewRequestInput {
  serviceSlug: ServiceSlug;
  profile: RequesterProfile;
  requesterName: string;
  requesterEmail: string;
  requesterPhone: string;
  organization?: string;
  oabOrCnpj?: string;
  processNumber?: string;
  courtOrJurisdiction?: string;
  cityState: string;
  modalityPreference: 'Presencial' | 'Remota' | 'A definir';
  urgency: 'Padrão' | 'Prazo processual próximo';
  description: string;
}

interface StoredState {
  requests: ServiceRequest[];
  documents: PrivateDocument[];
  auditLogs: AuditLogEntry[];
}

interface MedPericiaContextValue {
  environment: EnvironmentMode;
  setEnvironment: (env: EnvironmentMode) => void;
  publicPage: PublicPage;
  selectedServiceSlug: ServiceSlug;
  selectedArticleSlug: string | null;
  prefillServiceSlug: ServiceSlug;
  prefillProfile: RequesterProfile;
  portalActiveProtocol: string | null;
  setPortalActiveProtocol: (protocol: string | null) => void;
  navigateToPublic: (
    page: PublicPage,
    options?: {
      serviceSlug?: ServiceSlug;
      articleSlug?: string | null;
      prefillService?: ServiceSlug;
      prefillProfile?: RequesterProfile;
    }
  ) => void;
  requests: ServiceRequest[];
  documents: PrivateDocument[];
  auditLogs: AuditLogEntry[];
  submitRequest: (input: NewRequestInput) => ServiceRequest;
  updateRequestStatus: (requestId: string, status: RequestStatus, internalNotes?: string) => void;
  saveProposal: (
    requestId: string,
    proposal: Omit<ProposalInfo, 'sentAt' | 'clientDecision'>
  ) => void;
  respondToProposal: (
    requestId: string,
    decision: 'Aprovada' | 'Revisão solicitada'
  ) => void;
  saveSchedule: (requestId: string, schedule: PericiaSchedule) => void;
  addDocument: (
    requestId: string,
    doc: Omit<PrivateDocument, 'id' | 'requestId' | 'uploadedAt' | 'confidentialityLevel'>
  ) => void;
  toggleDocumentVisibility: (docId: string) => void;
  logDocumentAccess: (protocol: string, fileName: string, actor: string) => void;
  resetDemoData: () => void;
}

const MedPericiaContext = createContext<MedPericiaContextValue | undefined>(undefined);

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredState;
      if (Array.isArray(parsed.requests) && Array.isArray(parsed.documents)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean demo state if localStorage is unavailable or malformed
  }
  return {
    requests: INITIAL_DEMO_REQUESTS,
    documents: INITIAL_DEMO_DOCUMENTS,
    auditLogs: INITIAL_DEMO_AUDIT_LOGS,
  };
}

export const MedPericiaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stored, setStored] = useState<StoredState>(loadInitialState);
  const [environment, setEnvironment] = useState<EnvironmentMode>('public');
  const [publicPage, setPublicPage] = useState<PublicPage>('home');
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<ServiceSlug>('judicial');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);
  const [prefillServiceSlug, setPrefillServiceSlug] = useState<ServiceSlug>('assistencia-tecnica');
  const [prefillProfile, setPrefillProfile] = useState<RequesterProfile>('Advogado');
  const [portalActiveProtocol, setPortalActiveProtocol] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore quota errors in restricted sandboxes
    }
  }, [stored]);

  const navigateToPublic = (
    page: PublicPage,
    options?: {
      serviceSlug?: ServiceSlug;
      articleSlug?: string | null;
      prefillService?: ServiceSlug;
      prefillProfile?: RequesterProfile;
    }
  ) => {
    setEnvironment('public');
    setPublicPage(page);
    if (options?.serviceSlug) setSelectedServiceSlug(options.serviceSlug);
    if (options?.articleSlug !== undefined) setSelectedArticleSlug(options.articleSlug);
    if (options?.prefillService) setPrefillServiceSlug(options.prefillService);
    if (options?.prefillProfile) setPrefillProfile(options.prefillProfile);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const appendAudit = (
    logs: AuditLogEntry[],
    actor: string,
    action: string,
    targetProtocol: string,
    details: string
  ): AuditLogEntry[] => {
    const entry: AuditLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      actor,
      action,
      targetProtocol,
      details,
    };
    return [entry, ...logs];
  };

  const submitRequest = (input: NewRequestInput): ServiceRequest => {
    const now = new Date().toISOString();
    const serviceObj = SERVICES_CATALOG.find((s) => s.slug === input.serviceSlug);
    const randomNum = Math.floor(2000 + Math.random() * 7999);
    const protocol = `MP-2026-${randomNum}`;
    const newReq: ServiceRequest = {
      id: `req-${Date.now()}`,
      protocol,
      serviceSlug: input.serviceSlug,
      serviceLabel: serviceObj ? serviceObj.title : 'Perícia Médica',
      profile: input.profile,
      requesterName: input.requesterName.trim(),
      requesterEmail: input.requesterEmail.trim().toLowerCase(),
      requesterPhone: input.requesterPhone.trim(),
      organization: input.organization?.trim() || undefined,
      oabOrCnpj: input.oabOrCnpj?.trim() || undefined,
      processNumber: input.processNumber?.trim() || undefined,
      courtOrJurisdiction: input.courtOrJurisdiction?.trim() || undefined,
      cityState: input.cityState.trim(),
      modalityPreference: input.modalityPreference,
      urgency: input.urgency,
      description: input.description.trim(),
      status: 'Nova solicitação',
      createdAt: now,
      updatedAt: now,
      lgpdConsentAt: now,
      isDemo: false,
    };

    setStored((prev) => ({
      ...prev,
      requests: [newReq, ...prev.requests],
      auditLogs: appendAudit(
        prev.auditLogs,
        newReq.requesterName,
        'Solicitação registrada',
        protocol,
        `Nova solicitação (${newReq.serviceLabel}) recebida com aceite LGPD.`
      ),
    }));
    setPortalActiveProtocol(protocol);
    return newReq;
  };

  const updateRequestStatus = (
    requestId: string,
    status: RequestStatus,
    internalNotes?: string
  ) => {
    const now = new Date().toISOString();
    setStored((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      const updated = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status,
              updatedAt: now,
              internalNotes: internalNotes !== undefined ? internalNotes : r.internalNotes,
            }
          : r
      );
      return {
        ...prev,
        requests: updated,
        auditLogs: target
          ? appendAudit(
              prev.auditLogs,
              'Coordenação Administrativa',
              'Atualização de status',
              target.protocol,
              `Status alterado de "${target.status}" para "${status}".`
            )
          : prev.auditLogs,
      };
    });
  };

  const saveProposal = (
    requestId: string,
    proposal: Omit<ProposalInfo, 'sentAt' | 'clientDecision'>
  ) => {
    const now = new Date().toISOString();
    setStored((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      const updated = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'Proposta enviada' as RequestStatus,
              updatedAt: now,
              proposal: {
                ...proposal,
                sentAt: now,
                clientDecision: 'Pendente' as const,
              },
            }
          : r
      );
      return {
        ...prev,
        requests: updated,
        auditLogs: target
          ? appendAudit(
              prev.auditLogs,
              'Coordenação Administrativa',
              'Proposta enviada',
              target.protocol,
              `Honorários de R$ ${proposal.amountBRL.toLocaleString('pt-BR')} e prazo de ${proposal.estimatedDays} dias.`
            )
          : prev.auditLogs,
      };
    });
  };

  const respondToProposal = (
    requestId: string,
    decision: 'Aprovada' | 'Revisão solicitada'
  ) => {
    const now = new Date().toISOString();
    setStored((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      const nextStatus: RequestStatus =
        decision === 'Aprovada' ? 'Contratado' : 'Em análise';
      const updated = prev.requests.map((r) =>
        r.id === requestId && r.proposal
          ? {
              ...r,
              status: nextStatus,
              updatedAt: now,
              proposal: {
                ...r.proposal,
                clientDecision: decision,
                decidedAt: now,
              },
            }
          : r
      );
      return {
        ...prev,
        requests: updated,
        auditLogs: target
          ? appendAudit(
              prev.auditLogs,
              target.requesterName,
              decision === 'Aprovada' ? 'Proposta contratada' : 'Revisão solicitada',
              target.protocol,
              decision === 'Aprovada'
                ? 'Cliente aprovou a proposta de honorários pelo Portal.'
                : 'Cliente solicitou revisão de escopo/honorários pelo Portal.'
            )
          : prev.auditLogs,
      };
    });
  };

  const saveSchedule = (requestId: string, schedule: PericiaSchedule) => {
    const now = new Date().toISOString();
    setStored((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      const updated = prev.requests.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status:
                r.status === 'Nova solicitação' ||
                r.status === 'Em análise' ||
                r.status === 'Proposta enviada' ||
                r.status === 'Contratado'
                  ? ('Em execução' as RequestStatus)
                  : r.status,
              updatedAt: now,
              schedule,
            }
          : r
      );
      return {
        ...prev,
        requests: updated,
        auditLogs: target
          ? appendAudit(
              prev.auditLogs,
              'Coordenação Administrativa',
              'Agendamento registrado',
              target.protocol,
              `Perícia (${schedule.modality}) marcada para ${schedule.date} às ${schedule.time}.`
            )
          : prev.auditLogs,
      };
    });
  };

  const addDocument = (
    requestId: string,
    doc: Omit<PrivateDocument, 'id' | 'requestId' | 'uploadedAt' | 'confidentialityLevel'>
  ) => {
    const now = new Date().toISOString();
    const newDoc: PrivateDocument = {
      ...doc,
      id: `doc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      requestId,
      uploadedAt: now,
      confidentialityLevel: 'Restrito LGPD Art. 11',
    };
    setStored((prev) => {
      const target = prev.requests.find((r) => r.id === requestId);
      return {
        ...prev,
        documents: [newDoc, ...prev.documents],
        auditLogs: target
          ? appendAudit(
              prev.auditLogs,
              doc.uploadedBy === 'Cliente' ? target.requesterName : 'Equipe Celimed Perícias Médicas',
              'Upload no cofre privado',
              target.protocol,
              `Arquivo ${doc.fileName} (${doc.category}) armazenado com restrição LGPD.`
            )
          : prev.auditLogs,
      };
    });
  };

  const toggleDocumentVisibility = (docId: string) => {
    setStored((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === docId ? { ...d, visibleInPortal: !d.visibleInPortal } : d
      ),
    }));
  };

  const logDocumentAccess = (protocol: string, fileName: string, actor: string) => {
    setStored((prev) => ({
      ...prev,
      auditLogs: appendAudit(
        prev.auditLogs,
        actor,
        'Link temporário gerado',
        protocol,
        `Acesso autorizado (validade 15 min) ao documento ${fileName}.`
      ),
    }));
  };

  const resetDemoData = () => {
    const clean: StoredState = {
      requests: INITIAL_DEMO_REQUESTS,
      documents: INITIAL_DEMO_DOCUMENTS,
      auditLogs: INITIAL_DEMO_AUDIT_LOGS,
    };
    setStored(clean);
    setPortalActiveProtocol(null);
  };

  return (
    <MedPericiaContext.Provider
      value={{
        environment,
        setEnvironment,
        publicPage,
        selectedServiceSlug,
        selectedArticleSlug,
        prefillServiceSlug,
        prefillProfile,
        portalActiveProtocol,
        setPortalActiveProtocol,
        navigateToPublic,
        requests: stored.requests,
        documents: stored.documents,
        auditLogs: stored.auditLogs,
        submitRequest,
        updateRequestStatus,
        saveProposal,
        respondToProposal,
        saveSchedule,
        addDocument,
        toggleDocumentVisibility,
        logDocumentAccess,
        resetDemoData,
      }}
    >
      {children}
    </MedPericiaContext.Provider>
  );
};

export function useMedPericia() {
  const ctx = useContext(MedPericiaContext);
  if (!ctx) {
    throw new Error('useMedPericia deve ser usado dentro de MedPericiaProvider.');
  }
  return ctx;
}
