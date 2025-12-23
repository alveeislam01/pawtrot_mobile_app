import { Flavor, Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'chicken-delight',
    name: 'Tender Chicken Delight',
    flavor: Flavor.CHICKEN,
    description: 'Premium quality frozen chicken meat. Halal certified.',
    price: 120, // Starting price
    weight: '300g', // Starting weight
    sku: 'FZN-CHK-300G',
    imageColor: 'bg-pawtrot-yellow',
    rating: 4.9,
    reviews: 128,
    catImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=400&auto=format&fit=crop',
    foodImage: require('./new_menue/chicken.jpeg'),
    variants: [
      { weight: '300 g', price: 120, sku: 'FZN-CHK-300G' },
      { weight: '1.5 kg', price: 475, sku: 'FZN-CHK-1500G' },
      { weight: '3 kg', price: 900, sku: 'FZN-CHK-3000G' }
    ]
  },
  {
    id: 'beef-banquet',
    name: 'Hearty Beef Banquet',
    flavor: Flavor.BEEF,
    description: 'Premium quality frozen beef. Halal certified.',
    price: 155,
    weight: '300g',
    sku: 'FZN-BEF-300G',
    imageColor: 'bg-green-100',
    rating: 4.6,
    reviews: 84,
    catImage: 'https://images.unsplash.com/photo-1519052537078-e6302a4968ef?q=80&w=400&auto=format&fit=crop',
    foodImage: require('./new_menue/beef.jpeg'),
    variants: [
      { weight: '300 g', price: 155, sku: 'FZN-BEF-300G' },
      { weight: '1.5 kg', price: 550, sku: 'FZN-BEF-1500G' },
      { weight: '3 kg', price: 1050, sku: 'FZN-BEF-3000G' }
    ]
  },
  {
    id: 'tuna-treats',
    name: 'Tasty Tuna Treats',
    flavor: Flavor.TUNA,
    description: 'Premium quality frozen tuna. Rich in essential amino acids.',
    price: 220,
    weight: '300g',
    sku: 'FZN-TUN-300G',
    imageColor: 'bg-pawtrot-blue',
    rating: 4.7,
    reviews: 210,
    catImage: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?q=80&w=400&auto=format&fit=crop', 
    foodImage: require('./new_menue/tuna.jpeg'),
    variants: [
      { weight: '300 g', price: 220, sku: 'FZN-TUN-300G' },
      { weight: '1.5 kg', price: 650, sku: 'FZN-TUN-1500G' },
      { weight: '3 kg', price: 1100, sku: 'FZN-TUN-3000G' }
    ]
  },
  {
    id: 'salmon-feast',
    name: 'Succulent Salmon Feast',
    flavor: Flavor.SALMON,
    description: 'Premium quality frozen salmon. Rich in Omega-3.',
    price: 250,
    weight: '300g',
    sku: 'FZN-SAL-300G',
    imageColor: 'bg-pawtrot-pink',
    rating: 4.8,
    reviews: 95,
    catImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400&auto=format&fit=crop',
    foodImage: require('./new_menue/salmon.jpeg'),
    variants: [
      { weight: '300 g', price: 250, sku: 'FZN-SAL-300G' },
      { weight: '1.5 kg', price: 675, sku: 'FZN-SAL-1500G' },
      { weight: '3 kg', price: 1325, sku: 'FZN-SAL-3000G' }
    ]
  },
];

export const BENEFITS = [
  { title: 'Healthy Digestion', icon: 'check-circle' },
  { title: 'Shiny Coat', icon: 'sparkles' },
  { title: 'Strong Muscles', icon: 'biceps' }, 
  { title: 'Immune Support', icon: 'shield' },
];