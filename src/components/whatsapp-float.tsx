import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./whatsapp-icon";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(site.whatsapp, site.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="bg-cta text-cta-foreground hover:bg-cta-hover fixed right-5 bottom-5 z-20 grid size-14 place-items-center rounded-full shadow-lg transition-colors"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
