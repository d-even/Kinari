import { getWhatsAppLink } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink("Hi Kinari! I'd like some help choosing a piece.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Kinari on WhatsApp (opens in a new tab)"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f8a4c] text-white shadow-lift transition hover:scale-105 hover:bg-[#17703d] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
