export type MenuCategory = 'Main dishes' | 'Soups' | 'Salads' | 'Sides';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: MenuCategory;
  photoUri: string;
  priceUZS: number;
  isAvailable: boolean;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'Main dishes',
  'Soups',
  'Salads',
  'Sides',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'plov',
    name: 'Plov',
    description: 'Uzbek rice pilaf cooked with carrots, onions, and tender meat.',
    category: 'Main dishes',
    photoUri: 'assets/images/plov.jpg',
    priceUZS: 45000,
    isAvailable: true,
  },
  {
    id: 'samsa',
    name: 'Samsa',
    description: 'Golden baked pastry filled with seasoned meat and onion.',
    category: 'Sides',
    photoUri: 'assets/images/samsa.jpg',
    priceUZS: 15000,
    isAvailable: true,
  },
  {
    id: 'manti',
    name: 'Manti',
    description: 'Steamed dumplings filled with seasoned meat and onion.',
    category: 'Main dishes',
    photoUri: 'assets/images/manti.jpg',
    priceUZS: 35000,
    isAvailable: true,
  },
  {
    id: 'lagman',
    name: 'Lagman',
    description: 'Hearty noodle soup with vegetables and tender meat.',
    category: 'Soups',
    photoUri: 'assets/images/lagman.jpg',
    priceUZS: 38000,
    isAvailable: true,
  },
  {
    id: 'shashlik',
    name: 'Shashlik',
    description: 'Grilled skewers of marinated meat, served hot.',
    category: 'Main dishes',
    photoUri: 'assets/images/shashlik.jpg',
    priceUZS: 30000,
    isAvailable: true,
  },
  {
    id: 'achichuk-salad',
    name: 'Achichuk salad',
    description: 'Fresh tomato and onion salad with herbs.',
    category: 'Salads',
    photoUri: 'assets/images/achichuk-salad.jpg',
    priceUZS: 18000,
    isAvailable: true,
  },
  {
    id: 'uzbek-bread',
    name: 'Uzbek bread',
    description: 'Traditional round bread with a soft center and golden crust.',
    category: 'Sides',
    photoUri: 'assets/images/uzbek-bread.jpg',
    priceUZS: 8000,
    isAvailable: true,
  },
];

export function formatPrice(priceUZS: number): string {
  return `${priceUZS.toLocaleString('en-US')} UZS`;
}
