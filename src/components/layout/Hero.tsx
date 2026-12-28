import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EuroBeautyLogo } from '../ui/EuroBeautyLogo';
import { CATEGORIES } from '../../data/products';
import { useCatalog } from '../../context/CatalogContext';

export function Hero() {
  const { products } = useCatalog();

  const availableCount = products.filter((p) => p.inStock).length;
  const categoryCounts: Record<string, number> = { todos: products.length };
  for (const product of products) {
    categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
  }

  const heroMainProduct =
    products.find((p) => p.slug === 'cien-q10-intense-crema-dia') ?? products[0];
  const heroMini1 =
    products.find((p) => p.slug === 'skin-bliss-bakuchiol-toning-serum') ??
    products[1] ??
    products[0];
  const heroMini2 =
    products.find((p) => p.slug === 'champs-de-provence-botanical-care') ??
    products[2] ??
    products[0];

  const shortcutCategories = CATEGORIES.filter((c) => c.id !== 'todos');

  return (
    <div className="w-full">
      {/* Main Welcome Editorial Hero (Paso 1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 pb-8 sm:pb-10">
        <div className="hero-silk-bg border border-[#DFC88E] rounded-2xl sm:rounded-[24px] px-5 py-7 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Identity + Tagline + Redirect CTAs */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-4 sm:gap-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#DFC88E] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#A97F22]">
                <Sparkles className="w-3.5 h-3.5 text-[#C59B38]" aria-hidden="true" />
                <span>Catálogo 2027 · Lima, Perú</span>
              </div>

              <EuroBeautyLogo variant="hero" />

              <h1 className="font-editorial text-2xl sm:text-[2rem] leading-tight text-[#3B2314] font-semibold max-w-xl">
                La belleza comienza con el placer de cuidarte.
              </h1>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#6E584A] max-w-lg">
                Descubre nuestra selección exclusiva de cremas faciales, sérums, cuidado capilar y
                corporal importados de Europa. Revisa cada producto y coordina tu pedido directo por
                WhatsApp.
              </p>

              {/* Featured mobile packshot preview inside hero */}
              {heroMainProduct && (
                <Link
                  to={`/producto/${heroMainProduct.slug}`}
                  className="lg:hidden w-full bg-white border border-[#EAE2D6] rounded-2xl p-4 flex items-center justify-center shadow-[0_4px_16px_rgba(59,35,20,0.04)]"
                >
                  <img
                    src={heroMainProduct.image}
                    alt={`${heroMainProduct.brand} - ${heroMainProduct.name}`}
                    className="h-40 w-full object-contain"
                  />
                </Link>
              )}

              {/* Primary & Secondary Redirect Buttons */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/catalogo"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#3B2314] hover:bg-[#52321E] text-white px-7 py-3.5 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <span>Explorar Catálogo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/catalogo?disponibles=1"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#FAF7F2] border border-[#C59B38] text-[#3B2314] px-6 py-3.5 text-sm font-semibold transition-colors"
                >
                  <span>Ver disponibles ahora ({availableCount})</span>
                </Link>
              </div>
            </div>

            {/* Right Clean Editorial Showcase (Desktop) */}
            {heroMainProduct && heroMini1 && heroMini2 && (
              <div className="hidden lg:flex lg:col-span-5 flex-col gap-3.5 bg-white border border-[#DFC88E]/80 rounded-[20px] p-5 shadow-[0_4px_16px_rgba(59,35,20,0.05)]">
                <Link
                  to={`/producto/${heroMainProduct.slug}`}
                  className="group relative bg-white rounded-xl p-4 flex flex-col items-center justify-center overflow-hidden hover:bg-[#FAF7F2]/40 transition-colors"
                >
                  <img
                    src={heroMainProduct.image}
                    alt={`${heroMainProduct.brand} ${heroMainProduct.name}`}
                    className="h-52 w-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="mt-2 text-xs font-medium text-[#6E584A] group-hover:text-[#3B2314] transition-colors">
                    {heroMainProduct.brand} · {heroMainProduct.name}
                  </span>
                </Link>

                <div className="grid grid-cols-2 gap-3.5">
                  {[
                    { product: heroMini1, label: 'Sérums Faciales' },
                    { product: heroMini2, label: 'Cremas Botánicas' },
                  ].map(({ product, label }) => (
                    <Link
                      key={product.slug}
                      to={`/producto/${product.slug}`}
                      className="group flex flex-col items-center gap-2 bg-[#FAF7F2] border border-[#EAE2D6] hover:border-[#C59B38] rounded-xl p-2.5 transition-colors"
                    >
                      <div className="w-full bg-white rounded-lg p-2.5 flex items-center justify-center">
                        <img
                          src={product.image}
                          alt={`${product.brand} ${product.name}`}
                          className="h-24 w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-[#6E584A] group-hover:text-[#3B2314]">
                        {label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Direct Category Redirect Cards (Explora directamente por categoría) */}
      <section
        id="categorias-inicio"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-14 sm:pb-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C59B38]">
              Accesos directos al catálogo
            </span>
            <h2 className="font-editorial text-2xl sm:text-[1.75rem] font-medium text-[#3B2314] mt-0.5">
              Explora directamente por categoría
            </h2>
          </div>

          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A97F22] hover:text-[#3B2314] transition-colors self-start sm:self-auto"
          >
            <span>Ver todo el catálogo ({products.length})</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {shortcutCategories.map((cat) => {
            const count = categoryCounts[cat.id] || 0;
            return (
              <Link
                key={cat.id}
                to={`/catalogo?categoria=${cat.id}`}
                className="group bg-white border border-[#EAE2D6] hover:border-[#C59B38] rounded-xl sm:rounded-2xl p-4 sm:p-5 flex flex-col gap-1.5 shadow-[0_4px_16px_rgba(59,35,20,0.04)] hover:shadow-[0_10px_24px_rgba(59,35,20,0.08)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#C59B38]">
                    {count} {count === 1 ? 'producto' : 'productos'}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#C59B38] group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-sans text-sm sm:text-base font-semibold text-[#3B2314] group-hover:text-[#A97F22] transition-colors">
                  {cat.label}
                </h3>
                <p className="text-[11px] sm:text-xs text-[#9A8678] line-clamp-2">
                  {cat.shortDesc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
