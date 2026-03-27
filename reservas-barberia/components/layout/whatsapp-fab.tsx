import { MessageCircle } from "lucide-react";

import { whatsappConfig, getWhatsAppUrl } from "@/config/site";

export function WhatsAppFab() {
  return (
    <a
      href={getWhatsAppUrl(whatsappConfig.defaultMessage)}
      target="_blank"
      rel="noreferrer"
      aria-label="Hablar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-4 text-sm font-semibold text-white shadow-[0_20px_45px_rgba(37,211,102,0.35)] transition hover:scale-[1.02]"
    >
      <MessageCircle size={18} />
      WhatsApp
    </a>
  );
}
