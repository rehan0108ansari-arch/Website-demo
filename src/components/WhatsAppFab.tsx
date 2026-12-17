import { MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function WhatsAppFab() {
  const href = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${CAFE_INFO.name}, I have a question about visiting today.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Veranda Roasters on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 rounded-full bg-[#2E5A44] text-[#FAF7F2] shadow-lg inline-flex items-center justify-center hover:bg-[#234735] hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
    >
      <MessageCircle className="w-5 h-5" />
    </a>
  );
}
