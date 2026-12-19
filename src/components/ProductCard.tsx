import { NewBadge } from './NewBadge';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../types/product';
import { toNGN, formatNGN } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useToast } from './ToastProvider';
interface ProductCardProps {
  product: Product;
  disableQuickView?: boolean;
  useRawNGN?: boolean;
}
export function ProductCard({
  product,
  disableQuickView = false,
  useRawNGN = false
}: ProductCardProps) {
  const { addItem } = useCart();
  const { show } = useToast();
  const priceNGN = useRawNGN ? product.price : toNGN(product.price);
  const fit = product.imageFit ?? 'cover';
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    duration: 0.5
  }} className="group relative">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <img loading="lazy" decoding="async" src={product.image} alt={product.name} className={`h-full w-full ${fit === 'cover' ? 'object-cover object-center' : 'object-contain p-2 bg-white'} transition-transform duration-700 group-hover:scale-105`} />
        {product.isNew && <NewBadge />}

        {!disableQuickView && !product.colorImages && <>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          <div className="absolute bottom-4 left-0 right-0 px-4 flex justify-between items-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Link to={`/product/${product.id}`} className="flex-1 bg-white text-black py-3 px-4 text-sm font-medium uppercase tracking-wider hover:bg-black hover:text-white transition-colors text-center mr-2">
              Quick View
            </Link>
            {!product.disableQuickAdd && <button className="bg-white text-black p-3 hover:bg-black hover:text-white transition-colors" aria-label="Add to cart" onClick={() => {
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              imageFit: product.imageFit,
              category: product.category
            }, 1);
            show('Added to cart');
          }}>
              <ShoppingBag className="h-5 w-5" />
            </button>}
          </div>
        </>}
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
            <Link to={`/product/${product.id}`}>
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">{formatNGN(priceNGN)}</p>
      </div>
    </motion.div>;
}
