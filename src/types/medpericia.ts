export type EnvironmentMode = 'public' | 'admin' | 'portal';

export type PublicPage =
  | 'home'
  | 'sobre'
  | 'servicos'
  | 'servico-detalhe'
  | 'para-advogados'
  | 'para-empresas'
  | 'artigos'
  | 'solicitar'
  | 'contato'
  | 'lgpd';

export type ServiceSlug =
  | 'judicial'
  | 'assistencia-tecnica'
  | 'trabalhista'
  | 'previdenciaria'
  | 'pareceres';

export type RequesterProfile =
  | 'Advogado'
  | 'Escritório de advocacia'
  | 'Empresa'
  | 'Seguradora'
  | 'Pessoa física';

export type RequestStatus =
  | 'Nova solicitação'
  | 'Em análise'
  | 'Proposta enviada'
  | 'Contratado'
  | 'Em execução'
  | 'Concluído';

export const REQUEST_STATUS_FLOW: RequestStatus[] = [
  'Nova solicitação',
  'Em análise',
  'Proposta enviada',
  'Contratado',
  'Em execução',
  'Concluído',
];

export interface ProposalInfo {
  amountBRL: number;
  estimatedDays: number;
  scopeSummary: string;
  sentAt: string;
  clientDecision: 'Pendente' | 'Aprovada' | 'Revisão solicitada';
  decidedAt?: string;
}

export interface PericiaSchedule {
  date: string;
  time: string;
  modality: 'Presencial' | 'Remota (Teleperícia)';
  locationOrLink: string;
  expertName: string;
  notes?: string;
}

export interface PrivateDocument {
  id: string;
  requestId: string;
  fileName: string;
  category: 'Prontuário Médico' | 'Quesitos' | 'Laudo / Parecer' | 'Exame Complementar' | 'Procuração / Contrato';
  uploadedBy: 'Cliente' | 'Equipe Celimed Perícias Médicas';
  uploadedAt: string;
  sizeLabel: string;
  visibleInPortal: boolean;
  confidentialityLevel: 'Restrito LGPD Art. 11';
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  targetProtocol: string;
  details: string;
}

export interface ServiceRequest {
  id: string;
  protocol: string;
  serviceSlug: ServiceSlug;
  serviceLabel: string;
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
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  lgpdConsentAt: string;
  isDemo?: boolean;
  internalNotes?: string;
  proposal?: ProposalInfo;
  schedule?: PericiaSchedule;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  indexLabel: string;
  title: string;
  shortTitle: string;
  seoKeyword: string;
  summary: string;
  heroDescription: string;
  targetAudiences: RequesterProfile[];
  deliverables: string[];
  requiredDocuments: string[];
  methodologySteps: string[];
  imagePath: string;
  imageAlt: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  category: 'Direito & Medicina' | 'Trabalhista' | 'Previdenciário' | 'Compliance LGPD';
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  authorLabel: string;
  keywords: string[];
  sections: { heading: string; body: string }[];
}
