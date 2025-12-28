import { Product } from './products';
import { asset } from '../utils/assets';
export const priceListProducts: Product[] = [
  { id: 'roundneck', name: 'Roundneck', price: 35000, category: 'Tops', image: asset('Roundneck.jpg'), description: 'Classic roundneck tee', isNew: true },
  { id: 'joggers', name: 'Joggers', price: 25000, category: 'Bottoms', image: asset('Joggers.jpg'), description: 'Comfort fit joggers' },
  { id: 'short', name: 'Short', price: 20000, category: 'Bottoms', image: asset('Short.jpg'), description: 'Casual shorts' },
  { id: 'tanktop', name: 'Tanktop', price: 25000, category: 'Tops', image: asset('Tanktop.png'), description: 'Sleeveless tank top' },
  { id: 'croptop', name: 'Croptop', price: 20000, category: 'Tops', image: asset('Croptop.jpg'), description: 'Stylish crop top' },
  { id: 'facecap', name: 'Facecap', price: 15000, category: 'Outerwear', image: asset('Facecap.png'), description: 'Classic facecap' },
  { id: 'headwarmer', name: 'Headwarmer', price: 10000, category: 'Outerwear', image: asset('Headwarmers.JPG'), description: 'Warm headwear' },
  { id: 'bucket-hat', name: 'Bucket Hat', price: 15000, category: 'Outerwear', image: asset('Bucket Hat.jpg'), description: 'Bucket hat' },
  { id: 'longsleeve', name: 'Long Sleeve', price: 40000, category: 'Tops', image: asset('Longsleevedisplay.jpg'), description: 'Premium long sleeve top', isNew: true },
  { id: 'tracksuit', name: 'Tracksuit', price: 50000, category: 'Outerwear', image: asset('Joggers.jpg'), description: 'Comfortable tracksuit set', isNew: true }
];
