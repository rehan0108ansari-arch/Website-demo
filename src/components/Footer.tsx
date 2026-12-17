import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function Footer() {
  return (
    <footer className="bg-[#2A1C16] text-[#EFE6DA] pt-12 pb-20 sm:py-12 border-t border-[#3D2B22]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#3D2B22]">
          <div>
            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-tight text-[#FAF7F2]"
            >
              {CAFE_INFO.name}
            </a>
            <p className="text-sm text-[#D5C3B0] mt-1.5">
              {CAFE_INFO.addressLine1}, {CAFE_INFO.city}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#about" className="hover:text-[#FAF7F2] transition-colors">
              Story
            </a>
            <a href="#menu" className="hover:text-[#FAF7F2] transition-colors">
              Menu
            </a>
            <a href="#signatures" className="hover:text-[#FAF7F2] transition-colors">
              Signatures
            </a>
            <a href="#gallery" className="hover:text-[#FAF7F2] transition-colors">
              Gallery
            </a>
            <a href="#visit" className="hover:text-[#FAF7F2] transition-colors">
              Hours &amp; Map
            </a>
            <a href="#reserve" className="hover:text-[#FAF7F2] transition-colors">
              Reserve
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Veranda Roasters on Instagram"
              className="w-10 h-10 rounded-xl border border-[#4A352A] inline-flex items-center justify-center text-[#EFE6DA] hover:bg-[#3D2B22] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Veranda Roasters on WhatsApp"
              className="w-10 h-10 rounded-xl border border-[#4A352A] inline-flex items-center justify-center text-[#EFE6DA] hover:bg-[#3D2B22] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="mailto:hello@verandaroasters.in"
              aria-label="Email Veranda Roasters"
              className="w-10 h-10 rounded-xl border border-[#4A352A] inline-flex items-center justify-center text-[#EFE6DA] hover:bg-[#3D2B22] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C7B39E]">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
          <p>
            Embedded location maps powered by Google Maps{' '}
            <span aria-hidden="true">·</span>{' '}
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#FAF7F2]"
            >
              Maps Terms
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
