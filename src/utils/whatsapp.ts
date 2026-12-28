import type { Product, ProductVariant } from '../types/product';

export const WHATSAPP_NUMBER = '51946754507';
export const WHATSAPP_DISPLAY_PHONE = '+51 946 754 507';
export const PUBLIC_SITE_URL = 'https://eurobeauty.catalogo-pe.workers.dev';

export function formatPrice(price: number): string {
  return price.toFixed(2);
}

export function getProductPublicUrl(slug: string): string {
  if (
    typeof window !== 'undefined' &&
    window.location.protocol === 'https:' &&
    !window.location.hostname.includes('localhost')
  ) {
    return `${window.location.origin}/producto/${slug}`;
  }
  return `${PUBLIC_SITE_URL}/producto/${slug}`;
}

export function buildProductWhatsAppMessage(
  product: Product,
  selectedVariant?: ProductVariant | null
): string {
  const isAvailable = selectedVariant ? selectedVariant.inStock : product.inStock;
  const variantTag = selectedVariant ? ` (Variante: ${selectedVariant.name})` : '';
  const productUrl = getProductPublicUrl(product.slug);

  if (isAvailable) {
    return `¡Hola EuroBeauty! Me interesa este producto 😊${variantTag}\n¿Me confirman disponibilidad y cómo coordinar la entrega?\n${productUrl}`;
  }

  return `¡Hola EuroBeauty! Me interesa este producto 😊${variantTag}\n¿Podrían indicarme si lo traerán pronto o cómo reservarlo?\n${productUrl}`;
}

export function buildProductWhatsAppUrl(
  product: Product,
  selectedVariant?: ProductVariant | null
): string {
  const message = buildProductWhatsAppMessage(product, selectedVariant);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const message =
    '¡Hola EuroBeauty! Estuve revisando su catálogo digital y quisiera hacer una consulta 😊';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
