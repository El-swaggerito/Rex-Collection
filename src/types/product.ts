export type ProductCategory = 'Tops' | 'Bottoms' | 'Outerwear' | 'Accessories';
export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  description: string;
  sizes: string[];
  isNew?: boolean;
  imageFit?: 'cover' | 'contain';
  colors?: string[];
}
export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const ONE_SIZE = ['One size'];
