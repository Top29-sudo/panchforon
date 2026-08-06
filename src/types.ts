export type DietTag = 'veg' | 'non-veg' | 'egg';

export type SpiceLevel = 1 | 2 | 3;

export type Category =
  | 'veg-meals'
  | 'fish'
  | 'chicken-mutton'
  | 'snacks'
  | 'sweets'
  | 'beverages';

export interface MenuItem {
  id: string;
  name: string;
  bengaliName: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  tag: DietTag;
  spiceLevel: SpiceLevel;
  isSpecial?: boolean;
  isBestSeller?: boolean;
  available: boolean;
  nutritionalInfo?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Page = 'home' | 'menu' | 'gallery' | 'about' | 'contact' | 'checkout';
