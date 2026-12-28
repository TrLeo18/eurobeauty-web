import type { Product, ProductVariant } from '../types/product';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type AnalyticsEventName =
  | 'view_item'
  | 'whatsapp_click'
  | 'filter_category'
  | 'search_product';

function dispatchGA4Event(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }

  if (import.meta.env.DEV) {
    console.info(`[EuroBeauty GA4] ${eventName}`, params);
  }
}

export const analytics = {
  trackViewItem(product: Product): void {
    dispatchGA4Event('view_item', {
      currency: 'PEN',
      value: product.price,
      item_id: product.slug,
      item_name: product.name,
      item_brand: product.brand,
      item_category: product.categoryLabel,
      in_stock: product.inStock,
    });
  },

  trackWhatsAppClick(
    product?: Product,
    selectedVariant?: ProductVariant | null,
    source: 'product_detail' | 'header' | 'footer' | 'hero' = 'product_detail'
  ): void {
    if (!product) {
      dispatchGA4Event('whatsapp_click', {
        source,
        product_name: 'Consulta general',
        category: 'General',
        price: 0,
        stock_status: 'general',
      });
      return;
    }

    const isAvailable = selectedVariant ? selectedVariant.inStock : product.inStock;
    dispatchGA4Event('whatsapp_click', {
      source,
      currency: 'PEN',
      product_name: selectedVariant
        ? `${product.brand} - ${product.name} (${selectedVariant.name})`
        : `${product.brand} - ${product.name}`,
      category: product.categoryLabel,
      price: product.price,
      stock_status: isAvailable ? 'disponible' : 'solo_sobre_pedido',
    });
  },

  trackFilterCategory(categoryLabel: string, onlyAvailable: boolean): void {
    dispatchGA4Event('filter_category', {
      category: categoryLabel,
      only_available: onlyAvailable,
    });
  },

  trackSearchProduct(query: string, resultsCount: number): void {
    const clean = query.trim();
    if (clean.length < 2) return;
    dispatchGA4Event('search_product', {
      search_term: clean,
      results_count: resultsCount,
    });
  },
};
