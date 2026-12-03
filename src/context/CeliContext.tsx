import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  CELI_CONFIG,
  INITIAL_DEMO_QUOTES,
  ROUTE_META_MAP,
} from '../data/celiData';
import {
  BrandCustomization,
  BrandGalleryPhoto,
  CeliRoutePath,
  CeliWorkspaceView,
  GoogleReviewItem,
  QuoteRequest,
  QuoteStatus,
} from '../types/celi';

const QUOTES_STORAGE_KEY = 'celi_b2b_quotes_v1';
const BRAND_STORAGE_KEY = 'celi_brand_media_v1';
const REVIEWS_STORAGE_KEY = 'celi_google_reviews_v1';

export interface NewQuoteInput {
  name: string;
  company: string;
  phone: string;
  email: string;
  employeeRange: string;
  service: string;
  message: string;
}

interface CeliContextValue {
  route: CeliRoutePath;
  workspaceView: CeliWorkspaceView;
  setWorkspaceView: (view: CeliWorkspaceView) => void;
  navigate: (path: CeliRoutePath, prefillService?: string) => void;
  prefillService: string;
  setPrefillService: (service: string) => void;
  quotes: QuoteRequest[];
  submitQuote: (input: NewQuoteInput) => QuoteRequest;
  updateQuoteStatus: (id: string, status: QuoteStatus) => void;
  whatsappComposerOpen: boolean;
  setWhatsappComposerOpen: (open: boolean) => void;
  brandCustom: BrandCustomization;
  updateBrandCustom: (patch: Partial<BrandCustomization>) => void;
  addGalleryPhoto: (photo: Omit<BrandGalleryPhoto, 'id'>) => void;
  removeGalleryPhoto: (id: string) => void;
  googleReviews: GoogleReviewItem[];
  addGoogleReview: (review: Omit<GoogleReviewItem, 'id'>) => void;
  updateGoogleReview: (id: string, patch: Omit<GoogleReviewItem, 'id'>) => void;
  removeGoogleReview: (id: string) => void;
}

const VALID_PATHS = new Set<string>(Object.keys(ROUTE_META_MAP));

const DEFAULT_BRAND_CUSTOM: BrandCustomization = {
  logoDataUrl: '',
  heroPhotoDataUrl: '',
  aboutPhotoDataUrl: '',
  galleryPhotos: [],
};

function getInitialRoute(): CeliRoutePath {
  const pathname = window.location.pathname;
  if (VALID_PATHS.has(pathname)) {
    return pathname as CeliRoutePath;
  }
  return '/';
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // Fallback cleanly
  }
  return fallback;
}

const CeliContext = createContext<CeliContextValue | undefined>(undefined);

export const CeliProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<CeliRoutePath>(getInitialRoute);
  const [workspaceView, setWorkspaceView] = useState<CeliWorkspaceView>('site');
  const [prefillService, setPrefillService] = useState<string>(
    'Pacote completo (PGR + PCMSO + Exames)'
  );
  const [quotes, setQuotes] = useState<QuoteRequest[]>(() =>
    loadJson<QuoteRequest[]>(QUOTES_STORAGE_KEY, INITIAL_DEMO_QUOTES)
  );
  const [brandCustom, setBrandCustom] = useState<BrandCustomization>(() =>
    loadJson<BrandCustomization>(BRAND_STORAGE_KEY, DEFAULT_BRAND_CUSTOM)
  );
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewItem[]>(() =>
    loadJson<GoogleReviewItem[]>(REVIEWS_STORAGE_KEY, [])
  );
  const [whatsappComposerOpen, setWhatsappComposerOpen] = useState(false);
  const hasTrackedInitialRoute = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getInitialRoute());
      setWorkspaceView('site');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META_MAP[route] || ROUTE_META_MAP['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', meta.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${CELI_CONFIG.domain}${route === '/' ? '/' : route}`);
    }

    if (hasTrackedInitialRoute.current) {
      const w = window as Window & {
        gtag?: (...args: unknown[]) => void;
      };
      if (typeof w.gtag === 'function') {
        w.gtag('config', 'AW-17988760900', {
          page_path: route,
          page_title: meta.title,
        });
      }
    } else {
      hasTrackedInitialRoute.current = true;
    }
  }, [route]);

  useEffect(() => {
    try {
      localStorage.setItem(QUOTES_STORAGE_KEY, JSON.stringify(quotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [quotes]);

  useEffect(() => {
    try {
      localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(brandCustom));
    } catch {
      // Ignore storage quota errors
    }
  }, [brandCustom]);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(googleReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [googleReviews]);

  const navigate = (path: CeliRoutePath, nextPrefillService?: string) => {
    if (nextPrefillService) {
      setPrefillService(nextPrefillService);
    }
    setWorkspaceView('site');
    setRoute(path);
    try {
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path);
      }
    } catch {
      // Ignore pushState restrictions
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitQuote = (input: NewQuoteInput): QuoteRequest => {
    const protocol = `CELI-2026-${Math.floor(200 + Math.random() * 799)}`;
    const newQuote: QuoteRequest = {
      id: `quote-${Date.now()}`,
      protocol,
      name: input.name.trim(),
      company: input.company.trim(),
      phone: input.phone.trim(),
      email: input.email.trim().toLowerCase(),
      employeeRange: input.employeeRange,
      service: input.service,
      message: input.message.trim(),
      status: 'Novo orçamento',
      createdAt: new Date().toISOString(),
      isDemo: false,
    };
    setQuotes((prev) => [newQuote, ...prev]);
    return newQuote;
  };

  const updateQuoteStatus = (id: string, status: QuoteStatus) => {
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
  };

  const updateBrandCustom = (patch: Partial<BrandCustomization>) => {
    setBrandCustom((prev) => ({ ...prev, ...patch }));
  };

  const addGalleryPhoto = (photo: Omit<BrandGalleryPhoto, 'id'>) => {
    setBrandCustom((prev) => ({
      ...prev,
      galleryPhotos: [
        ...prev.galleryPhotos,
        { id: `gal-${Date.now()}`, ...photo },
      ],
    }));
  };

  const removeGalleryPhoto = (id: string) => {
    setBrandCustom((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== id),
    }));
  };

  const addGoogleReview = (review: Omit<GoogleReviewItem, 'id'>) => {
    setGoogleReviews((prev) => [{ id: `rev-${Date.now()}`, ...review }, ...prev]);
  };

  const updateGoogleReview = (id: string, patch: Omit<GoogleReviewItem, 'id'>) => {
    setGoogleReviews((prev) =>
      prev.map((r) => (r.id === id ? { id, ...patch } : r))
    );
  };

  const removeGoogleReview = (id: string) => {
    setGoogleReviews((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <CeliContext.Provider
      value={{
        route,
        workspaceView,
        setWorkspaceView,
        navigate,
        prefillService,
        setPrefillService,
        quotes,
        submitQuote,
        updateQuoteStatus,
        whatsappComposerOpen,
        setWhatsappComposerOpen,
        brandCustom,
        updateBrandCustom,
        addGalleryPhoto,
        removeGalleryPhoto,
        googleReviews,
        addGoogleReview,
        updateGoogleReview,
        removeGoogleReview,
      }}
    >
      {children}
    </CeliContext.Provider>
  );
};

export function useCeli() {
  const ctx = useContext(CeliContext);
  if (!ctx) {
    throw new Error('useCeli deve ser usado dentro de CeliProvider.');
  }
  return ctx;
}
