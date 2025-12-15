export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Tops' | 'Bottoms' | 'Outerwear';
  image: string;
  description: string;
}
export const products: Product[] = [{
  id: '1',
  name: 'Essential Oversized Tee',
  price: 45,
  category: 'Tops',
  image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
  description: 'Crafted from heavyweight cotton for a structured yet relaxed fit. The essential tee defines modern comfort.'
}, {
  id: '2',
  name: 'Structured Cargo Pant',
  price: 120,
  category: 'Bottoms',
  image: 'https://images.unsplash.com/photo-1517445312882-56fd69f279f0?auto=format&fit=crop&q=80&w=800',
  description: 'Utility meets luxury. Featuring multiple pockets and a tapered silhouette for the urban explorer.'
}, {
  id: '3',
  name: 'Merino Wool Bomber',
  price: 280,
  category: 'Outerwear',
  image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
  description: 'A timeless classic reimagined in premium merino wool. Perfect for transitional weather.'
}, {
  id: '4',
  name: 'Minimalist Hoodie',
  price: 85,
  category: 'Tops',
  image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800',
  description: 'Clean lines and zero branding. Just pure, high-quality fleece for everyday wear.'
}, {
  id: '5',
  name: 'Pleated Trouser',
  price: 110,
  category: 'Bottoms',
  image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
  description: 'Tailored specifically for a relaxed drape. Versatile enough for the office or the street.'
}, {
  id: '6',
  name: 'Technical Parka',
  price: 350,
  category: 'Outerwear',
  image: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&q=80&w=800',
  description: 'Water-resistant and windproof. Designed to withstand the elements without sacrificing style.'
}, {
  id: '7',
  name: 'Signature Denim Jacket',
  price: 150,
  category: 'Outerwear',
  image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=800',
  description: 'Japanese selvedge denim, cut in a boxy fit. Ages beautifully with every wear.'
}, {
  id: '8',
  name: 'Relaxed Fit Chino',
  price: 95,
  category: 'Bottoms',
  image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800',
  description: 'Soft cotton twill with a hint of stretch. The ultimate weekend pant.'
}];