export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'clothing' | 'jewelry' | 'home-decor' | 'sale';
  tags: string[];
  sizes?: string[];
  colors?: string[];
}
