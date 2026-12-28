import type { Product, ProductVariant } from '../types/product';

export const WHATSAPP_NUMBER = '51946754507';
export const WHATSAPP_DISPLAY_PHONE = '+51 946 754 507';

export function formatPrice(price: number): string {
  return price.toFixed(2);
}

export function buildProductWhatsAppMessage(
  product: Product,
  selectedVariant?: ProductVariant | null
): string {
  const isAvailable = selectedVariant ? selectedVariant.inStock : product.inStock;
  const priceText = formatPrice(product.price);
  const variantPart = selectedVariant ? `${selectedVariant.name} - ` : '';

  if (isAvailable) {
    return `Hola EuroBeauty, estoy interesado(a) en el producto: ${product.brand} - ${product.name} (${variantPart}${product.content}) de S/ ${priceText}. ¿Podrían confirmarme disponibilidad y cómo coordinar la compra?`;
  }

  const variantParen = selectedVariant ? ` (${selectedVariant.name})` : '';
  return `Hola EuroBeauty, vi que el producto ${product.brand} - ${product.name}${variantParen} de S/ ${priceText} figura como "Solo sobre pedido". ¿Podrían indicarme cómo reservarlo o cuándo llega?`;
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
    'Hola EuroBeauty, estuve revisando su Catálogo Digital 2027 y quisiera hacer una consulta sobre sus productos europeos.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
