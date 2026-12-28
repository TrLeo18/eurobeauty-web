export type CategoryId =
  | 'todos'
  | 'cremas-faciales'
  | 'serums-faciales'
  | 'contorno-de-ojos'
  | 'brumas-y-labios'
  | 'capilar-y-suplementos'
  | 'manos-y-cuerpo'
  | 'unas'
  | 'cuidado-masculino';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortDesc: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  subtitle: string;
  inStock: boolean;
  benefits?: string[];
  ingredients?: string[];
}

export interface Product {
  id: number;
  slug: string;
  category: Exclude<CategoryId, 'todos'>;
  categoryLabel: string;
  brand: string;
  origin?: string;
  name: string;
  subtitle?: string;
  content: string;
  price: number;
  pricePrefix?: string;
  priceSuffix?: string;
  inStock: boolean;
  image: string;
  badges?: string[];
  benefits: string[];
  skinOrHairType?: string;
  skinOrHairLabel?: string;
  recommendedAge?: string;
  usage?: string;
  extraNotice?: string;
  kitIncludes?: string[];
  ingredients: string[];
  ingredientsLabel?: string;
  variants?: ProductVariant[];
  featured?: boolean;
}
