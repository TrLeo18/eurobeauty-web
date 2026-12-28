import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Info, PackageCheck } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import type { ProductVariant } from '../../types/product';
import { formatPrice } from '../../utils/whatsapp';
import { analytics } from '../../utils/analytics';
import { StockBadge } from '../ui/StockBadge';
import { IngredientChip } from '../ui/IngredientChip';
import { VariantSelector } from './VariantSelector';
import { WhatsAppButton } from './WhatsAppButton';
import { ProductCard } from '../catalog/ProductCard';

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products } = useCatalog();
  const product = slug ? products.find((p) => p.slug === slug) : undefined;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    () => product?.variants?.[0] ?? null
  );

  // Sync variant & scroll top + GA4 view_item when slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (product) {
      setSelectedVariant(product.variants?.[0] ?? null);
      analytics.trackViewItem(product);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center flex flex-col items-center gap-4">
        <h1 className="font-editorial text-3xl text-[#3B2314]">Producto no encontrado</h1>
        <p className="text-sm text-[#6E584A]">
          El producto que buscas no existe o fue retirado del catálogo actual.
        </p>
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 rounded-full bg-[#3B2314] text-white px-6 py-3 text-sm font-semibold hover:bg-[#52321E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al catálogo</span>
        </Link>
      </div>
    );
  }

  const activeInStock = selectedVariant ? selectedVariant.inStock : product.inStock;
  const activeBenefits = selectedVariant?.benefits ?? product.benefits;
  const activeIngredients = selectedVariant?.ingredients ?? product.ingredients;

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const specCards: Array<{ label: string; value: string }> = [];
  if (product.skinOrHairType) {
    specCards.push({
      label: product.skinOrHairLabel ?? 'Tipo de piel',
      value: product.skinOrHairType,
    });
  }
  if (product.recommendedAge) {
    specCards.push({
      label: 'Edad recomendada',
      value: product.recommendedAge,
    });
  }
  if (product.usage) {
    specCards.push({
      label: 'Modo de uso',
      value: product.usage,
    });
  }
  if (product.origin) {
    specCards.push({
      label: 'Origen',
      value: `${product.origin} · Importado de Europa`,
    });
  }

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-16 sm:pb-20">
      {/* Back Button + Breadcrumb */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <button
          type="button"
          onClick={() => navigate('/catalogo')}
          className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EAE2D6] hover:border-[#C59B38] px-4 py-2 text-xs sm:text-[13px] font-medium text-[#3B2314] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Volver al catálogo</span>
        </button>

        <nav
          aria-label="Ruta de navegación"
          className="hidden sm:flex items-center gap-2 text-xs text-[#9A8678]"
        >
          <Link to="/" className="hover:text-[#3B2314] transition-colors">
            Inicio
          </Link>
          <span>/</span>
          <Link to="/catalogo" className="hover:text-[#3B2314] transition-colors">
            Catálogo
          </Link>
          <span>/</span>
          <Link
            to={`/catalogo?categoria=${product.category}`}
            className="hover:text-[#3B2314] transition-colors"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#6E584A] font-medium">{product.brand}</span>
        </nav>
      </div>

      {/* Main 2-Column Product Detail Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left Column: Large Clean Pure White Product Frame */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="aspect-square w-full bg-white border border-[#EAE2D6] rounded-2xl sm:rounded-[22px] p-8 sm:p-12 flex items-center justify-center shadow-[0_4px_16px_rgba(59,35,20,0.05)]">
            <img
              src={product.image}
              alt={`${product.brand} - ${product.name}`}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right Column: Structured Info, Specs, Variants & WhatsApp CTA */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Category + Brand + Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C59B38]">
              {product.categoryLabel} · {product.brand}
              {product.origin ? ` (${product.origin})` : ''}
            </span>
            <StockBadge inStock={activeInStock} detailed />
          </div>

          {/* Product Title & Subtitle */}
          <div>
            <h1 className="font-editorial text-2xl sm:text-[2rem] leading-tight font-semibold text-[#3B2314]">
              {product.name}
            </h1>
            {product.subtitle && (
              <p className="text-sm text-[#6E584A] mt-1.5">{product.subtitle}</p>
            )}
          </div>

          {/* Highlighted Price + Content + Feature Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-[1.75rem] sm:text-[2rem] leading-none font-bold text-[#3B2314]">
              {product.pricePrefix && (
                <span className="text-base font-semibold text-[#6E584A] mr-1.5">
                  {product.pricePrefix}
                </span>
              )}
              S/ {formatPrice(product.price)}
              {product.priceSuffix && (
                <span className="text-base font-medium text-[#6E584A] ml-1.5">
                  {product.priceSuffix}
                </span>
              )}
            </div>

            <span className="inline-flex items-center rounded-full bg-white border border-[#EAE2D6] px-3 py-1 text-xs font-medium text-[#6E584A]">
              Contenido: {product.content}
            </span>

            {product.badges?.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center rounded-full bg-white border border-[#EAE2D6] px-3 py-1 text-xs font-medium text-[#6E584A]"
              >
                {badge}
              </span>
            ))}
          </div>

          <hr className="border-[#EAE2D6]" />

          {/* Interactive Variant Selector (Avibelle Skin, Kneipp MEN) */}
          {product.variants && product.variants.length > 0 && selectedVariant && (
            <VariantSelector
              variants={product.variants}
              selectedVariantId={selectedVariant.id}
              onSelect={setSelectedVariant}
            />
          )}

          {/* Main Benefits */}
          <div className="flex flex-col gap-2.5">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A8678]">
              Beneficios principales
            </h2>
            <ul className="flex flex-col gap-2.5">
              {activeBenefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#6E584A] leading-relaxed">
                  <span
                    className="mt-1 w-4 h-4 rounded-full bg-[#F4ECD8] border border-[#DFC88E] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Check className="w-2.5 h-2.5 text-[#A97F22] stroke-[2.8]" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Structured Specifications Grid */}
          {specCards.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {specCards.map((spec) => (
                <div
                  key={spec.label}
                  className="bg-white border border-[#EAE2D6] rounded-xl px-4 py-3.5 flex flex-col gap-1"
                >
                  <span className="text-[10.5px] font-semibold tracking-[0.11em] uppercase text-[#C59B38]">
                    {spec.label}
                  </span>
                  <p className="text-[13px] leading-relaxed text-[#3B2314]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Extra Notice (e.g., Retinol SPF Warning) */}
          {product.extraNotice && (
            <div className="flex items-start gap-2.5 rounded-xl bg-[#FBF2E1] border border-[#DFC88E] px-4 py-3 text-xs sm:text-[13px] text-[#6E584A]">
              <Info className="w-4 h-4 text-[#A97F22] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{product.extraNotice}</p>
            </div>
          )}

          {/* Kit Contents (KISS imPRESS Color) */}
          {product.kitIncludes && product.kitIncludes.length > 0 && (
            <div className="bg-white border border-[#EAE2D6] rounded-xl p-4 flex flex-col gap-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.11em] uppercase text-[#C59B38]">
                <PackageCheck className="w-4 h-4" aria-hidden="true" />
                <span>El kit incluye</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-[13px] text-[#3B2314]">
                {product.kitIncludes.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59B38]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Ingredients Chips */}
          {activeIngredients.length > 0 && (
            <div className="flex flex-col gap-2.5">
              <h2 className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#9A8678]">
                {product.ingredientsLabel ?? 'Ingredientes clave'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {activeIngredients.map((ingredient) => (
                  <IngredientChip key={ingredient} label={ingredient} />
                ))}
              </div>
            </div>
          )}

          {/* Prominent WhatsApp CTA Button (below specs and price) */}
          <WhatsAppButton product={product} selectedVariant={selectedVariant} />
        </div>
      </div>

      {/* Related Products in Same Category */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-10 border-t border-[#EAE2D6]">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C59B38]">
                Más en {product.categoryLabel}
              </span>
              <h2 className="font-editorial text-xl sm:text-2xl font-medium text-[#3B2314] mt-0.5">
                También te puede interesar
              </h2>
            </div>
            <Link
              to={`/catalogo?categoria=${product.category}`}
              className="text-xs sm:text-sm font-semibold text-[#A97F22] hover:text-[#3B2314] transition-colors shrink-0"
            >
              Ver categoría →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
