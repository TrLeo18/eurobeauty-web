import { PRODUCTS } from '../src/data/products';

interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
}

interface HTMLRewriterElement {
  getAttribute(name: string): string | null;
  setAttribute(name: string, value: string): void;
  setInnerContent(content: string): void;
}

declare class HTMLRewriter {
  on(
    selector: string,
    handlers: { element?: (el: HTMLRewriterElement) => void }
  ): HTMLRewriter;
  transform(response: Response): Response;
}

interface ProductPreview {
  slug: string;
  brand: string;
  name: string;
  subtitle?: string;
  categoryLabel: string;
  content: string;
  image: string;
}

const DEFAULT_SHEET_ID = '1eY_5RdyqPLvgw8LOy-WK-WWCKZr7mg-rLOvEgbaL4jc';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeImageUrl(raw: string, origin: string): string {
  const url = raw.trim();
  if (!url) return `${origin}/og-eurobeauty.jpg`;

  // Convert Google Drive share links to direct image URL
  const driveFile = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveFile?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveFile[1]}`;
  }
  const driveOpen = url.match(/drive\.google\.com\/(?:open|uc)\?.*id=([a-zA-Z0-9_-]+)/);
  if (driveOpen?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveOpen[1]}`;
  }

  // WhatsApp link previews do not render SVG images; fall back to EuroBeauty JPG banner
  if (/\.svg(\?.*)?$/i.test(url)) {
    return `${origin}/og-eurobeauty.jpg`;
  }

  if (/^https?:\/\//i.test(url)) {
    return url;
  }

  return `${origin}${url.startsWith('/') ? url : `/${url}`}`;
}

function parseCsvSimple(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const clean = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

async function findProductInSheet(slug: string): Promise<ProductPreview | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2200);
    const res = await fetch(
      `https://docs.google.com/spreadsheets/d/${DEFAULT_SHEET_ID}/gviz/tq?tqx=out:csv&gid=0`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!res.ok) return null;

    const csv = await res.text();
    const rows = parseCsvSimple(csv);
    if (rows.length < 2) return null;

    const norm = (s: string) =>
      s
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '');

    const headers = rows[0].map(norm);
    const col = (names: string[]) => headers.findIndex((h) => names.includes(h));

    const iBrand = col(['marca', 'brand']);
    const iName = col(['nombre', 'producto', 'name']);
    const iSub = col(['subtitulo', 'subtitle']);
    const iCat = col(['categoria', 'category']);
    const iContent = col(['contenido', 'content']);
    const iImg = col(['imagen', 'foto', 'image']);
    const iSlug = col(['slug', 'enlace']);

    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const brand = iBrand >= 0 ? (row[iBrand] ?? '').trim() : '';
      const name = iName >= 0 ? (row[iName] ?? '').trim() : '';
      if (!brand || !name) continue;

      const rawSlug = iSlug >= 0 ? (row[iSlug] ?? '').trim() : '';
      const rowSlug = rawSlug ? slugify(rawSlug) : slugify(`${brand}-${name}`);
      if (rowSlug === slug) {
        return {
          slug: rowSlug,
          brand,
          name,
          subtitle: iSub >= 0 ? (row[iSub] ?? '').trim() : undefined,
          categoryLabel: iCat >= 0 ? (row[iCat] ?? '').trim() : 'Catálogo EuroBeauty',
          content: iContent >= 0 ? (row[iContent] ?? '').trim() : '',
          image: iImg >= 0 ? (row[iImg] ?? '').trim() : '',
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/producto\/([^/]+)\/?$/);

    if (!match) {
      return env.ASSETS.fetch(request);
    }

    const slug = decodeURIComponent(match[1]);

    // Fast static lookup first; fall back to live Google Sheet for newly added products
    const staticMatch = PRODUCTS.find((p) => p.slug === slug);
    const product: ProductPreview | null = staticMatch
      ? {
          slug: staticMatch.slug,
          brand: staticMatch.brand,
          name: staticMatch.name,
          subtitle: staticMatch.subtitle,
          categoryLabel: staticMatch.categoryLabel,
          content: staticMatch.content,
          image: staticMatch.image,
        }
      : await findProductInSheet(slug);

    const indexResponse = await env.ASSETS.fetch(
      new Request(new URL('/index.html', url.origin).toString())
    );

    if (!product) {
      return indexResponse;
    }

    const ogTitle = `${product.brand} — ${product.name}`;
    const descParts = [product.subtitle || product.categoryLabel, product.content, 'EuroBeauty · Lima, Perú'].filter(Boolean);
    const ogDesc = descParts.join(' · ');
    const ogImage = normalizeImageUrl(product.image, url.origin);
    const ogUrl = `${url.origin}/producto/${product.slug}`;

    return new HTMLRewriter()
      .on('title', {
        element(el) {
          el.setInnerContent(`${ogTitle} | EuroBeauty`);
        },
      })
      .on('meta', {
        element(el) {
          const prop = el.getAttribute('property');
          const name = el.getAttribute('name');

          if (prop === 'og:title' || name === 'twitter:title') {
            el.setAttribute('content', ogTitle);
          } else if (
            prop === 'og:description' ||
            name === 'twitter:description' ||
            name === 'description'
          ) {
            el.setAttribute('content', ogDesc);
          } else if (prop === 'og:image' || name === 'twitter:image') {
            el.setAttribute('content', ogImage);
          } else if (prop === 'og:url') {
            el.setAttribute('content', ogUrl);
          }
        },
      })
      .transform(indexResponse);
  },
};
