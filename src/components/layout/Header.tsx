import { Search, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { EuroBeautyLogo } from '../ui/EuroBeautyLogo';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { analytics } from '../../utils/analytics';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const isCatalog = location.pathname === '/catalogo';

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (!isCatalog && value.trim().length > 0) {
      navigate('/catalogo');
    }
  };

  const handleCategoriesClick = () => {
    if (isHome) {
      document.getElementById('categorias-inicio')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#categorias-inicio');
    }
  };

  const handleContactClick = () => {
    document.getElementById('footer-contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE2D6] shadow-[0_2px_10px_rgba(59,35,20,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Row */}
        <div className="h-[68px] sm:h-20 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B38] rounded-lg"
            aria-label="EuroBeauty — Inicio"
          >
            <EuroBeautyLogo variant="header" />
          </Link>

          {/* Desktop Navigation & Real-Time Search */}
          <div className="hidden md:flex items-center gap-6 flex-1 justify-center max-w-2xl">
            <nav className="flex items-center gap-6 shrink-0" aria-label="Navegación principal">
              <Link
                to="/"
                className={`text-sm font-semibold transition-colors ${
                  isHome ? 'text-[#A97F22]' : 'text-[#6E584A] hover:text-[#3B2314]'
                }`}
              >
                Inicio
              </Link>
              <Link
                to="/catalogo"
                className={`text-sm font-semibold transition-colors ${
                  isCatalog || location.pathname.startsWith('/producto/')
                    ? 'text-[#A97F22]'
                    : 'text-[#6E584A] hover:text-[#3B2314]'
                }`}
              >
                Catálogo
              </Link>
              {isHome && (
                <>
                  <button
                    type="button"
                    onClick={handleCategoriesClick}
                    className="text-sm font-semibold text-[#6E584A] hover:text-[#3B2314] transition-colors cursor-pointer"
                  >
                    Categorías
                  </button>
                  <button
                    type="button"
                    onClick={handleContactClick}
                    className="text-sm font-semibold text-[#6E584A] hover:text-[#3B2314] transition-colors cursor-pointer"
                  >
                    Contacto
                  </button>
                </>
              )}
            </nav>

            {/* Quick Search Input (visible always on desktop catalog/detail, compact on home) */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#9A8678] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Buscar producto, marca o ingrediente..."
                aria-label="Buscar por producto, marca o ingrediente"
                className="w-full h-10 pl-10 pr-9 rounded-full bg-[#FAF7F2] border border-[#EAE2D6] text-sm text-[#3B2314] placeholder:text-[#9A8678] focus:outline-none focus:border-[#C59B38] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8678] hover:text-[#3B2314] p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick WhatsApp Consultation Button */}
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.trackWhatsAppClick(undefined, null, 'header')}
            className="inline-flex items-center gap-2 rounded-full bg-[#EAF5EE] border border-[#25D366]/60 text-[#1E6F43] hover:bg-[#25D366] hover:text-white px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Search Bar (shown on Catalog & Home for immediate searchability) */}
        {!location.pathname.startsWith('/producto/') && (
          <div className="md:hidden pb-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#9A8678] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Buscar producto, marca o ingrediente..."
                aria-label="Buscar producto, marca o ingrediente"
                className="w-full h-10 pl-10 pr-9 rounded-full bg-[#FAF7F2] border border-[#EAE2D6] text-sm text-[#3B2314] placeholder:text-[#9A8678] focus:outline-none focus:border-[#C59B38] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8678] hover:text-[#3B2314] p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
