export type CeliRoutePath =
  | '/'
  | '/sobre'
  | '/servicos'
  | '/servicos/pgr'
  | '/servicos/pcmso'
  | '/servicos/ltcat'
  | '/servicos/aso'
  | '/servicos/exames-ocupacionais'
  | '/servicos/gestao-sst'
  | '/servicos/esocial'
  | '/servicos/laudos-tecnicos'
  | '/servicos/consultoria-sst'
  | '/solucoes-empresas'
  | '/conteudos'
  | '/solicitar-orcamento'
  | '/contato'
  | '/privacidade';

export type CeliWorkspaceView = 'site' | 'admin-quotes' | 'pericias-admin' | 'pericias-portal';

export type CeliServicePageSlug =
  | 'pgr'
  | 'pcmso'
  | 'ltcat'
  | 'aso'
  | 'exames-ocupacionais'
  | 'gestao-sst'
  | 'esocial'
  | 'laudos-tecnicos'
  | 'consultoria-sst';

export interface CeliServiceCardItem {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  iconName:
    | 'ShieldCheck'
    | 'Stethoscope'
    | 'FileSpreadsheet'
    | 'ClipboardCheck'
    | 'UserPlus'
    | 'CalendarCheck'
    | 'UserMinus'
    | 'Activity'
    | 'RefreshCw'
    | 'Database'
    | 'FileCheck2'
    | 'HardHat';
  targetPage: CeliServicePageSlug;
}

export interface CeliServiceDetailPage {
  slug: CeliServicePageSlug;
  route: CeliRoutePath;
  seoTitle: string;
  seoDescription: string;
  title: string;
  subtitle: string;
  normativeReference: string;
  overview: string;
  highlights: string[];
  companyBenefits: string[];
  whenNeeded: string[];
  faqs: { question: string; answer: string }[];
  imagePath: string;
  imageAlt: string;
}

export interface CeliArticle {
  id: string;
  slug: string;
  category: 'Programas Legais' | 'eSocial SST' | 'Exames Ocupacionais' | 'Gestão para RH';
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  sections: { heading: string; body: string }[];
}

export type QuoteStatus = 'Novo orçamento' | 'Em contato' | 'Proposta enviada' | 'Fechado';

export interface QuoteRequest {
  id: string;
  protocol: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  employeeRange: string;
  service: string;
  message: string;
  status: QuoteStatus;
  createdAt: string;
  isDemo?: boolean;
}

export interface GoogleReviewItem {
  id: string;
  author: string;
  companyOrRole?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  dateLabel: string;
  sourceLabel?: string;
}

export interface BrandGalleryPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface BrandCustomization {
  logoDataUrl: string;
  heroPhotoDataUrl: string;
  aboutPhotoDataUrl: string;
  galleryPhotos: BrandGalleryPhoto[];
}
