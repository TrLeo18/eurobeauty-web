import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CatalogProvider } from './context/CatalogContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetail } from './components/product/ProductDetail';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <CatalogProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#F7F3EC] text-[#3B2314]">
          <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/catalogo"
                element={
                  <CatalogPage
                    searchQuery={searchQuery}
                    onClearSearch={() => setSearchQuery('')}
                  />
                }
              />
              <Route path="/producto/:slug" element={<ProductDetail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CatalogProvider>
  );
}

export default App;
