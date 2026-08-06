import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Shorshe Ilish',
    bengaliName: 'সর্ষে ইলিশ',
    category: 'fish',
    price: 220,
    description: 'Hilsa fish steamed in a bold mustard-poppy seed gravy with green chilli. The crown jewel of Bengali cuisine.',
    image: 'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'non-veg',
    spiceLevel: 2,
    isSpecial: true,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 420, protein: 32, carbs: 15, fat: 24 },
  },
  {
    id: '2',
    name: 'Kosha Mangsho',
    bengaliName: 'কষা মাংস',
    category: 'chicken-mutton',
    price: 280,
    description: 'Slow-cooked mutton in a deeply caramelised onion-ginger gravy. Sunday ritual on a plate.',
    image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'non-veg',
    spiceLevel: 3,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 580, protein: 42, carbs: 12, fat: 38 },
  },
  {
    id: '3',
    name: 'Alu Posto',
    bengaliName: 'আলু পোস্ত',
    category: 'veg-meals',
    price: 120,
    description: 'Cubed potatoes tossed with poppy seed paste and mustard oil. A quintessential Bengali comfort dish.',
    image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 280, protein: 8, carbs: 32, fat: 14 },
  },
  {
    id: '4',
    name: 'Luchi & Dal',
    bengaliName: 'লুচি ও ডাল',
    category: 'veg-meals',
    price: 110,
    description: 'Fluffy deep-fried flatbreads with aromatic chana dal. A beloved Bengali breakfast and tiffin.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    isSpecial: true,
    available: true,
    nutritionalInfo: { calories: 340, protein: 14, carbs: 48, fat: 12 },
  },
  {
    id: '5',
    name: 'Macher Jhol',
    bengaliName: 'মাছের ঝোল',
    category: 'fish',
    price: 180,
    description: 'Light, aromatic fish curry with potato and turmeric. The everyday Bengali lunch staple.',
    image: 'https://images.pexels.com/photos/2741458/pexels-photo-2741458.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'non-veg',
    spiceLevel: 2,
    available: true,
    nutritionalInfo: { calories: 320, protein: 28, carbs: 25, fat: 12 },
  },
  {
    id: '6',
    name: 'Chingri Malaikari',
    bengaliName: 'চিংড়ি মালাইকারি',
    category: 'fish',
    price: 260,
    description: 'Prawns in a silky coconut milk gravy, fragrant with whole spices. Festive elegance in a bowl.',
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'non-veg',
    spiceLevel: 2,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 380, protein: 30, carbs: 14, fat: 22 },
  },
  {
    id: '7',
    name: 'Chicken Kosha',
    bengaliName: 'চিকেন কষা',
    category: 'chicken-mutton',
    price: 220,
    description: 'Tender chicken dry-cooked in onion-tomato masala with whole spices. Rich, bold, unforgettable.',
    image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'non-veg',
    spiceLevel: 3,
    available: true,
    nutritionalInfo: { calories: 420, protein: 36, carbs: 10, fat: 26 },
  },
  {
    id: '8',
    name: 'Niramish Tarkari',
    bengaliName: 'নিরামিষ তরকারি',
    category: 'veg-meals',
    price: 130,
    description: 'Seasonal vegetables cooked without onion or garlic — pure, sattvic, deeply nourishing.',
    image: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    available: true,
    nutritionalInfo: { calories: 220, protein: 6, carbs: 30, fat: 8 },
  },
  {
    id: '9',
    name: 'Mochar Ghonto',
    bengaliName: 'মোচার ঘন্ট',
    category: 'veg-meals',
    price: 150,
    description: 'Banana blossom cooked with coconut and spices. A forgotten masterpiece of Bengali vegetarian cooking.',
    image: 'https://images.pexels.com/photos/4117545/pexels-photo-4117545.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 2,
    isSpecial: true,
    available: true,
    nutritionalInfo: { calories: 260, protein: 5, carbs: 34, fat: 11 },
  },
  {
    id: '10',
    name: 'Singara',
    bengaliName: 'সিঙাড়া',
    category: 'snacks',
    price: 40,
    description: 'Crispy Bengali samosa filled with spiced potato and cauliflower. Best with afternoon cha.',
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 220, protein: 4, carbs: 28, fat: 10 },
  },
  {
    id: '11',
    name: 'Mishti Doi',
    bengaliName: 'মিষ্টি দই',
    category: 'sweets',
    price: 70,
    description: 'Sweet baked yogurt set in earthen pots. Creamy, caramelised, uniquely Bengali.',
    image: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    isBestSeller: true,
    available: true,
    nutritionalInfo: { calories: 180, protein: 6, carbs: 28, fat: 6 },
  },
  {
    id: '12',
    name: 'Rosogolla',
    bengaliName: 'রসগোল্লা',
    category: 'sweets',
    price: 60,
    description: 'Soft spongy chhena balls soaked in light sugar syrup. The pride of Bengal.',
    image: 'https://images.pexels.com/photos/8697547/pexels-photo-8697547.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    available: true,
    nutritionalInfo: { calories: 160, protein: 3, carbs: 32, fat: 1 },
  },
  {
    id: '13',
    name: 'Aam Panna',
    bengaliName: 'আম পান্না',
    category: 'beverages',
    price: 50,
    description: 'Raw mango cooler with roasted spices. Tart, refreshing, pure summer Bengal.',
    image: 'https://images.pexels.com/photos/1028637/pexels-photo-1028637.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 1,
    available: true,
    nutritionalInfo: { calories: 80, protein: 0, carbs: 20, fat: 0 },
  },
  {
    id: '14',
    name: 'Shorshe Bata Begun',
    bengaliName: 'সর্ষে বাটা বেগুন',
    category: 'veg-meals',
    price: 140,
    description: 'Roasted eggplant in mustard paste. Smoky, pungent, gloriously simple.',
    image: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'veg',
    spiceLevel: 2,
    available: true,
    nutritionalInfo: { calories: 180, protein: 3, carbs: 18, fat: 10 },
  },
];

export const categories = [
  { id: 'all', label: 'All Items', bengali: 'সব' },
  { id: 'veg-meals', label: 'Veg Meals', bengali: 'নিরামিষ' },
  { id: 'fish', label: 'Fish Items', bengali: 'মাছ' },
  { id: 'chicken-mutton', label: 'Chicken / Mutton', bengali: 'মাংস' },
  { id: 'snacks', label: 'Snacks', bengali: 'নাস্তা' },
  { id: 'sweets', label: 'Sweets', bengali: 'মিষ্টি' },
  { id: 'beverages', label: 'Beverages', bengali: 'পানীয়' },
] as const;

/**
 * Returns today's date-based special (deterministic based on day-of-year).
 * This allows the "Daily Special" badge to show a different featured item each day.
 */
export const getDailySpecial = (): MenuItem => {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const specials = menuItems.filter(i => i.isSpecial);
  return specials[dayOfYear % specials.length];
};

/**
 * Returns menu items with optional filtering.
 */
export const getFilteredMenu = (category: string): MenuItem[] => {
  if (category === 'all') return menuItems;
  return menuItems.filter(i => i.category === category);
};

/**
 * Returns bestseller items for homepage display.
 */
export const getBestSellers = (): MenuItem[] => {
  return menuItems.filter(i => i.isBestSeller);
};

/**
 * Returns available items only.
 */
export const getAvailableItems = (): MenuItem[] => {
  return menuItems.filter(i => i.available);
};
