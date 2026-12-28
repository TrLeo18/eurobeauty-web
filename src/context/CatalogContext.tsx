import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PRODUCTS } from '../data/products';
import type { Product } from '../types/product';
import { fetchProductsFromGoogleSheet } from '../services/sheetsCatalog';

interface CatalogContextValue {
  products: Product[];
  isLoading: boolean;
  source: 'sheets' | 'local';
  refreshCatalog: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextValue>({
  products: PRODUCTS,
  isLoading: false,
  source: 'local',
  refreshCatalog: async () => {},
});

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [source, setSource] = useState<'sheets' | 'local'>('local');

  const refreshCatalog = async () => {
    setIsLoading(true);
    try {
      const result = await fetchProductsFromGoogleSheet();
      setProducts(result.products);
      setSource(result.source);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refreshCatalog();
  }, []);

  return (
    <CatalogContext.Provider value={{ products, isLoading, source, refreshCatalog }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}
