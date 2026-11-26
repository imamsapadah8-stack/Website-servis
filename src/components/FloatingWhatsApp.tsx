import { MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/repairLogic';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    BUSINESS_CONFIG.defaultWhatsappGreeting,
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Kawula"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 h-12 px-4 sm:px-5 rounded-full bg-teal-900 hover:bg-teal-800 text-white text-sm font-semibold shadow-lg transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 whitespace-nowrap"
    >
      <MessageCircle className="w-5 h-5 text-orange-400 shrink-0" aria-hidden="true" />
      <span>Chat WhatsApp</span>
    </a>
  );
}
