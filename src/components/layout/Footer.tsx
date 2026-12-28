import { MapPin } from 'lucide-react';
import { EuroBeautyLogo } from '../ui/EuroBeautyLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { WHATSAPP_DISPLAY_PHONE, buildGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { analytics } from '../../utils/analytics';

export function Footer() {
  return (
    <footer
      id="footer-contacto"
      className="bg-[#FAF7F2] border-t border-[#EAE2D6] mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8 text-center md:text-left">
          {/* Brand & Slogan */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <EuroBeautyLogo variant="footer" />
            <p className="text-sm text-[#6E584A] mt-1">
              La belleza comienza con el placer de cuidarte.
            </p>
          </div>

          {/* Contact & Location */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C59B38]">
              Pedidos y consultas
            </span>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analytics.trackWhatsAppClick(undefined, null, 'footer')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B2314] hover:text-[#1E6F43] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>{WHATSAPP_DISPLAY_PHONE}</span>
            </a>
            <div className="inline-flex items-center gap-1.5 text-sm text-[#6E584A]">
              <MapPin className="w-4 h-4 text-[#C59B38]" aria-hidden="true" />
              <span>Lima - Perú</span>
            </div>
          </div>

          {/* Availability Notice */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-xs font-medium text-[#6E584A]">
              Productos sujetos a disponibilidad.
            </p>
            <p className="text-[11px] text-[#9A8678]">
              © 2027 EuroBeauty · Catálogo Digital
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
