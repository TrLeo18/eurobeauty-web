import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Dynamically import TS via esbuild or parse? Simpler: run with node after reading products via vite/tsx?
// Even cleaner: import the compiled bundle or read TS? No, let's keep a clean standalone exporter that reads
// products.ts via ts transpilation using TypeScript compiler already installed in devDependencies!
import ts from 'typescript';

const tsSource = fs.readFileSync(path.join(rootDir, 'src/data/products.ts'), 'utf8');
const transpiled = ts.transpileModule(tsSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;

const tmpPath = path.join(__dirname, '.tmp-products.mjs');
fs.writeFileSync(tmpPath, transpiled, 'utf8');

const { PRODUCTS } = await import(`file://${tmpPath.replace(/\\/g, '/')}`);
fs.unlinkSync(tmpPath);

const headers = [
  'ID',
  'Activo',
  'Categoria',
  'Marca',
  'Origen',
  'Nombre',
  'Subtitulo',
  'Contenido',
  'Precio',
  'PrefijoPrecio',
  'SufijoPrecio',
  'Disponible',
  'Imagen',
  'Etiquetas',
  'Beneficios',
  'TipoPielCabello',
  'EdadRecomendada',
  'ModoUso',
  'NotaImportante',
  'KitIncluye',
  'Ingredientes',
  'Variantes',
  'Slug',
];

function csvEscape(val) {
  const s = val == null ? '' : String(val);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const rows = [headers.join(',')];

for (const p of PRODUCTS) {
  const variantsStr = Array.isArray(p.variants)
    ? p.variants
        .map((v) => `${v.name}: ${v.subtitle}: ${v.inStock ? 'SI' : 'NO'}`)
        .join(' | ')
    : '';

  const row = [
    p.id,
    'SI',
    p.categoryLabel,
    p.brand,
    p.origin ?? '',
    p.name,
    p.subtitle ?? '',
    p.content,
    p.price.toFixed(2),
    p.pricePrefix ?? '',
    p.priceSuffix ?? '',
    p.inStock ? 'SI' : 'NO',
    p.image,
    (p.badges ?? []).join(' | '),
    (p.benefits ?? []).join(' | '),
    p.skinOrHairType ?? '',
    p.recommendedAge ?? '',
    p.usage ?? '',
    p.extraNotice ?? '',
    (p.kitIncludes ?? []).join(' | '),
    (p.ingredients ?? []).join(' | '),
    variantsStr,
    p.slug,
  ];

  rows.push(row.map(csvEscape).join(','));
}

const outPath = path.join(rootDir, 'catalogo-eurobeauty.csv');
fs.writeFileSync(outPath, '\uFEFF' + rows.join('\r\n') + '\r\n', 'utf8');
console.log(`Exported ${PRODUCTS.length} products to ${outPath}`);
