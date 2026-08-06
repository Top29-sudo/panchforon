export type DietTag = 'veg' | 'non-veg' | 'egg';

export interface MenuItem {
  id: string;
  name: string;
  bengaliName: string;
  category: 'veg-meals' | 'fish' | 'chicken-mutton' | 'snacks' | 'sweets' | 'beverages';
  price: number;
  description: string;
  image: string;
  tag: DietTag;
  spiceLevel: 1 | 2 | 3;
  isSpecial?: boolean;
  isBestSeller?: boolean;
  available: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Page = 'home' | 'menu' | 'gallery' | 'about' | 'contact' | 'checkout';
