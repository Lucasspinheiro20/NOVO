import React from 'react';
import { MessageSquare } from 'lucide-react';
import { CELI_CONFIG, getCeliWhatsAppUrl } from '../../data/celiData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <a
        href={getCeliWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar pelo WhatsApp ${CELI_CONFIG.phoneDisplay}`}
        className="h-12 px-4 inline-flex items-center gap-2.5 bg-[#176B78] hover:bg-[#102A43] text-white text-sm font-semibold rounded-lg shadow-lg border border-white/15 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B78] focus-visible:ring-offset-2"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp Comercial</span>
      </a>
    </div>
  );
};
