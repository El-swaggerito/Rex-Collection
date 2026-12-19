export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Tops' | 'Bottoms' | 'Outerwear' | 'Accessories';
  image: string;
  description: string;
  isNew?: boolean;
  imageFit?: 'cover' | 'contain';
  colors?: string[];
  sizes?: string[];
  colorImages?: Record<string, string>;
  fabricCare?: string;
  disableQuickAdd?: boolean;
}
export const products: Product[] = [{
  id: '1',
  name: 'Essential Oversized Tee',
  price: 45,
  category: 'Tops',
  image: '/tees.jpeg',
  description: 'Crafted from heavyweight cotton for a structured yet relaxed fit. The essential tee defines modern comfort.'
}, {
  id: '2',
  name: 'Structured Cargo Pant',
  price: 120,
  category: 'Bottoms',
  image: '/tees1.jpeg',
  description: 'Utility meets luxury. Featuring multiple pockets and a tapered silhouette for the urban explorer.'
}, {
  id: '3',
  name: 'Merino Wool Bomber',
  price: 280,
  category: 'Outerwear',
  image: '/outerwear.jpeg',
  description: 'A timeless classic reimagined in premium merino wool. Perfect for transitional weather.'
}, {
  id: '4',
  name: 'Minimalist Hoodie',
  price: 85,
  category: 'Tops',
  image: '/tees.jpeg',
  description: 'Clean lines and zero branding. Just pure, high-quality fleece for everyday wear.'
}, {
  id: '5',
  name: 'Pleated Trouser',
  price: 110,
  category: 'Bottoms',
  image: '/tees1.jpeg',
  description: 'Tailored specifically for a relaxed drape. Versatile enough for the office or the street.'
}, {
  id: '6',
  name: 'Technical Parka',
  price: 350,
  category: 'Outerwear',
  image: '/outerwear.jpeg',
  description: 'Water-resistant and windproof. Designed to withstand the elements without sacrificing style.'
}, {
  id: '7',
  name: 'Signature Denim Jacket',
  price: 150,
  category: 'Outerwear',
  image: '/outerwear.jpeg',
  description: 'Japanese selvedge denim, cut in a boxy fit. Ages beautifully with every wear.'
}, {
  id: '8',
  name: 'Relaxed Fit Chino',
  price: 95,
  category: 'Bottoms',
  image: '/tees1.jpeg',
  description: 'Soft cotton twill with a hint of stretch. The ultimate weekend pant.'
}];
