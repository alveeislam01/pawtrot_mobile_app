import { ImageSourcePropType } from 'react-native';

export enum Flavor {
  CHICKEN = 'Chicken',
  SALMON = 'Salmon',
  TUNA = 'Tuna',
  BEEF = 'Beef',
}

export interface ProductVariant {
  weight: string;
  price: number;
  sku: string;
}

export interface Product {
  id: string;
  name: string;
  flavor: Flavor;
  description: string;
  price: number;
  imageColor: string; // Tailwind class for background
  weight: string;
  rating: number;
  reviews: number;
  catImage?: string | ImageSourcePropType;
  foodImage?: string | ImageSourcePropType;
  variants?: ProductVariant[];
  sku?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}