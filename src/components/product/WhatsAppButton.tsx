import type { Product, ProductVariant } from '../../types/product';
import {
  WHATSAPP_DISPLAY_PHONE,
  buildProductWhatsAppMessage,
  buildProductWhatsAppUrl,
} from '../../utils/whatsapp';
import { analytics } from '../../utils/analytics';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

interface WhatsAppButtonProps {
  product: Product;
  selectedVariant?: ProductVariant | null;
}

export function WhatsAppButton({ product, selectedVariant }: WhatsAppButtonProps) {
  const isAvailable = selectedVariant ? selectedVariant.inStock : product.inStock;
  const href = buildProductWhatsAppUrl(product, selectedVariant);
  const messagePreview = buildProductWhatsAppMessage(product, selectedVariant);

  return (
    <div className="flex flex-col gap-3 pt-1">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => analytics.trackWhatsAppClick(product, selectedVariant, 'product_detail')}
        className={`w-full inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm sm:text-[15px] font-semibold text-white transition-all duration-200 ${
          isAvailable
            ? 'bg-[#25D366] hover:bg-[#1EBE5D] shadow-[0_6px_16px_rgba(37,211,102,0.24)] hover:shadow-[0_8px_22px_rgba(37,211,102,0.34)]'
            : 'bg-[#C59B38] hover:bg-[#A97F22] shadow-[0_6px_16px_rgba(197,155,56,0.24)]'
        }`}
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>
          {isAvailable
            ? 'Pedir por WhatsApp'
            : 'Consultar sobre pedido por WhatsApp'}
        </span>
      </a>

      <div
        className={`rounded-xl px-4 py-3 border text-xs leading-relaxed ${
          isAvailable
            ? 'bg-[#FAF7F2] border-[#EAE2D6] text-[#6E584A]'
            : 'bg-[#FBF2E1] border-[#DFC88E] text-[#6E584A]'
        }`}
      >
        <p className="font-medium text-[#3B2314] mb-0.5">
          Mensaje listo para WhatsApp ({WHATSAPP_DISPLAY_PHONE}):
        </p>
        <p className="italic">“{messagePreview}”</p>
      </div>
    </div>
  );
}
