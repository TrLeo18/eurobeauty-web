import { PRODUCTS } from '../data/products';
import type { CategoryId, Product, ProductVariant } from '../types/product';

type ProductCategory = Exclude<CategoryId, 'todos'>;

const CATEGORY_MAP: Record<string, { id: ProductCategory; label: string }> = {
  'cremas faciales': { id: 'cremas-faciales', label: 'Cremas Faciales' },
  'cremas-faciales': { id: 'cremas-faciales', label: 'Cremas Faciales' },
  'serums faciales': { id: 'serums-faciales', label: 'Sérums Faciales' },
  'serums-faciales': { id: 'serums-faciales', label: 'Sérums Faciales' },
  'contorno de ojos': { id: 'contorno-de-ojos', label: 'Contorno de Ojos' },
  'contorno-de-ojos': { id: 'contorno-de-ojos', label: 'Contorno de Ojos' },
  'brumas y labios': { id: 'brumas-y-labios', label: 'Brumas y Labios' },
  'brumas-y-labios': { id: 'brumas-y-labios', label: 'Brumas y Labios' },
  'capilar y suplementos': { id: 'capilar-y-suplementos', label: 'Capilar y Suplementos' },
  'capilar-y-suplementos': { id: 'capilar-y-suplementos', label: 'Capilar y Suplementos' },
  'manos y cuerpo': { id: 'manos-y-cuerpo', label: 'Manos y Cuerpo' },
  'manos-y-cuerpo': { id: 'manos-y-cuerpo', label: 'Manos y Cuerpo' },
  unas: { id: 'unas', label: 'Uñas' },
  'cuidado masculino': { id: 'cuidado-masculino', label: 'Cuidado Masculino' },
  'cuidado-masculino': { id: 'cuidado-masculino', label: 'Cuidado Masculino' },
};

function normalizeKey(str: string): string {
  return str
    .replace(/^\uFEFF/, '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

function normalizeCategory(raw: string): { id: ProductCategory; label: string } {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  return CATEGORY_MAP[cleaned] ?? { id: 'cremas-faciales', label: 'Cremas Faciales' };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseBool(raw: string, defaultVal = true): boolean {
  const v = raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (!v) return defaultVal;
  if (['si', 'yes', 'true', '1', 'disponible', 'activo'].includes(v)) return true;
  if (['no', 'false', '0', 'agotado', 'inactivo', 'sobre pedido'].includes(v)) return false;
  return defaultVal;
}

function parsePrice(raw: string): number {
  const cleaned = raw
    .replace(/s\/?/gi, '')
    .replace(/\s+/g, '')
    .replace(',', '.');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) && num >= 0 ? num : 0;
}

function splitPipeList(raw: string): string[] {
  return raw
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Converts Google Drive share links into direct embeddable image URLs
 * so Mom can paste a Drive photo link directly in the Sheet.
 */
export function normalizeImageUrl(raw: string): string {
  const url = raw.trim();
  if (!url) return '/images/products/cien-q10-intense-crema-dia.jpg';

  const driveFileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveFileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveFileMatch[1]}`;
  }

  const driveOpenMatch = url.match(/drive\.google\.com\/(?:open|uc)\?.*id=([a-zA-Z0-9_-]+)/);
  if (driveOpenMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveOpenMatch[1]}`;
  }

  return url;
}

/**
 * Parses variants string formatted as:
 * "Ready To Go: Lemongrass y Guaraná: SI | Nature Feeling: Pino y Musgo de Islandia: NO"
 */
function parseVariants(raw: string, fallbackProduct?: Product): ProductVariant[] | undefined {
  const parts = splitPipeList(raw);
  if (parts.length === 0) return undefined;

  return parts.map((entry, idx) => {
    const segments = entry.split(':').map((s) => s.trim());
    const name = segments[0] || `Variante ${idx + 1}`;
    const subtitle = segments[1] || '';
    const inStock = segments[2] !== undefined ? parseBool(segments[2], true) : true;
    const id = slugify(name) || `var-${idx + 1}`;

    const matchedStatic = fallbackProduct?.variants?.find(
      (v) => v.id === id || normalizeKey(v.name) === normalizeKey(name)
    );

    return {
      id,
      name,
      subtitle,
      inStock,
      benefits: matchedStatic?.benefits,
      ingredients: matchedStatic?.ingredients,
    };
  });
}

/**
 * RFC-4180 compliant CSV parser (handles quoted cells, commas, escaped quotes, newlines).
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentCell);
        currentCell = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentCell);
        rows.push(currentRow);
        currentRow = [];
        currentCell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentCell);
        rows.push(currentRow);
        currentRow = [];
        currentCell = '';
      } else {
        currentCell += ch;
      }
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

export const DEFAULT_GOOGLE_SHEET_ID = '1eY_5RdyqPLvgw8LOy-WK-WWCKZr7mg-rLOvEgbaL4jc';

export function getConfiguredSheetCsvUrl(): string | null {
  const directCsvUrl = import.meta.env.VITE_GOOGLE_SHEET_CSV_URL?.trim();
  if (directCsvUrl) return directCsvUrl;

  const sheetId = import.meta.env.VITE_GOOGLE_SHEET_ID?.trim() || DEFAULT_GOOGLE_SHEET_ID;
  if (sheetId) {
    const gid = import.meta.env.VITE_GOOGLE_SHEET_GID?.trim() || '0';
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&gid=${gid}`;
  }

  return null;
}

export async function fetchProductsFromGoogleSheet(): Promise<{
  products: Product[];
  source: 'sheets' | 'local';
}> {
  const baseUrl = getConfiguredSheetCsvUrl();
  if (!baseUrl) {
    return { products: PRODUCTS, source: 'local' };
  }

  try {
    const separator = baseUrl.includes('?') ? '&' : '?';
    const response = await fetch(`${baseUrl}${separator}_cb=${Date.now()}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const csvText = await response.text();
    const rows = parseCsv(csvText);
    if (rows.length < 2) {
      return { products: PRODUCTS, source: 'local' };
    }

    const headers = rows[0].map(normalizeKey);
    const colIndex = (aliases: string[]): number =>
      headers.findIndex((h) => aliases.includes(h));

    const idxId = colIndex(['id', 'codigo', 'num']);
    const idxActive = colIndex(['activo', 'visible', 'mostrar']);
    const idxSlug = colIndex(['slug', 'enlace']);
    const idxCategory = colIndex(['categoria', 'category']);
    const idxBrand = colIndex(['marca', 'brand']);
    const idxOrigin = colIndex(['origen', 'pais', 'origin']);
    const idxName = colIndex(['nombre', 'producto', 'name']);
    const idxSubtitle = colIndex(['subtitulo', 'descripcioncorta', 'subtitle']);
    const idxContent = colIndex(['contenido', 'contenidoneto', 'tamano', 'content']);
    const idxPrice = colIndex(['precio', 'precios', 'preciosoles', 'price']);
    const idxPricePrefix = colIndex(['prefijoprecio', 'priceprefix']);
    const idxPriceSuffix = colIndex(['sufijoprecio', 'pricesuffix']);
    const idxInStock = colIndex(['disponible', 'stock', 'instock']);
    const idxImage = colIndex(['imagen', 'foto', 'urlimagen', 'image']);
    const idxBadges = colIndex(['etiquetas', 'badges', 'destacados']);
    const idxBenefits = colIndex(['beneficios', 'benefits']);
    const idxSkinType = colIndex(['tipopielcabello', 'tipodepiel', 'tipopiel', 'skinorhairtype']);
    const idxAge = colIndex(['edadrecomendada', 'edad', 'recommendedage']);
    const idxUsage = colIndex(['modouso', 'mododeuso', 'uso', 'usage']);
    const idxNotice = colIndex(['notaimportante', 'nota', 'extranotice']);
    const idxKit = colIndex(['kitincluye', 'elkitincluye', 'kitincludes']);
    const idxIngredients = colIndex(['ingredientes', 'ingredientesclave', 'ingredients']);
    const idxVariants = colIndex(['variantes', 'variants']);

    const getCell = (row: string[], idx: number): string =>
      idx >= 0 && idx < row.length ? row[idx].trim() : '';

    const staticBySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));
    const parsedProducts: Product[] = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const name = getCell(row, idxName);
      const brand = getCell(row, idxBrand);
      if (!name || !brand) continue;

      const isActive = idxActive >= 0 ? parseBool(getCell(row, idxActive), true) : true;
      if (!isActive) continue;

      const rawSlug = getCell(row, idxSlug);
      const slug = rawSlug ? slugify(rawSlug) : slugify(`${brand}-${name}`);
      const fallback = staticBySlug.get(slug);

      const cat = normalizeCategory(getCell(row, idxCategory));
      const variants = parseVariants(getCell(row, idxVariants), fallback);
      const rawInStock = parseBool(getCell(row, idxInStock), true);
      const inStock = variants ? variants.some((v) => v.inStock) : rawInStock;

      const rawImage = getCell(row, idxImage);
      const image = rawImage
        ? normalizeImageUrl(rawImage)
        : (fallback?.image ?? '/images/products/cien-q10-intense-crema-dia.jpg');

      const benefits = splitPipeList(getCell(row, idxBenefits));
      const ingredients = splitPipeList(getCell(row, idxIngredients));
      const badges = splitPipeList(getCell(row, idxBadges));
      const kitIncludes = splitPipeList(getCell(row, idxKit));

      const rawId = Number.parseInt(getCell(row, idxId), 10);

      parsedProducts.push({
        id: Number.isFinite(rawId) ? rawId : i,
        slug,
        category: cat.id,
        categoryLabel: cat.label,
        brand,
        origin: getCell(row, idxOrigin) || undefined,
        name,
        subtitle: getCell(row, idxSubtitle) || undefined,
        content: getCell(row, idxContent) || fallback?.content || '',
        price: parsePrice(getCell(row, idxPrice)),
        pricePrefix: getCell(row, idxPricePrefix) || undefined,
        priceSuffix: getCell(row, idxPriceSuffix) || undefined,
        inStock,
        image,
        badges: badges.length > 0 ? badges : undefined,
        benefits: benefits.length > 0 ? benefits : (fallback?.benefits ?? []),
        skinOrHairType: getCell(row, idxSkinType) || undefined,
        skinOrHairLabel: fallback?.skinOrHairLabel,
        recommendedAge: getCell(row, idxAge) || undefined,
        usage: getCell(row, idxUsage) || undefined,
        extraNotice: getCell(row, idxNotice) || undefined,
        kitIncludes: kitIncludes.length > 0 ? kitIncludes : undefined,
        ingredients: ingredients.length > 0 ? ingredients : (fallback?.ingredients ?? []),
        ingredientsLabel: fallback?.ingredientsLabel,
        variants,
        featured: fallback?.featured,
      });
    }

    if (parsedProducts.length === 0) {
      return { products: PRODUCTS, source: 'local' };
    }

    return { products: parsedProducts, source: 'sheets' };
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[EuroBeauty] No se pudo cargar Google Sheets; usando catálogo local:', err);
    }
    return { products: PRODUCTS, source: 'local' };
  }
}
