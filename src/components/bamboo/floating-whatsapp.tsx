import { DEFAULT_WHATSAPP_URL } from "@/data/bamboo-catalogue";

export function FloatingWhatsApp() {
  return (
    <a
      href={DEFAULT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-3 right-3 min-[651px]:bottom-5 min-[651px]:right-5 bg-[#197449] hover:bg-[#145d3c] text-white px-[17px] py-[11px] min-[651px]:px-[22px] min-[651px]:py-[13px] rounded-[30px] z-[9] font-bold text-[14px] shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-colors"
    >
      WhatsApp
    </a>
  );
}
