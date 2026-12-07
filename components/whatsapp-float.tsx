import { WhatsAppIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Honey Badger"
    >
      <WhatsAppIcon className="wa-float-icon" />
    </a>
  );
}
