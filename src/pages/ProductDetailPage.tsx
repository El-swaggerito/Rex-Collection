import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Truck, Shield, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { priceListProducts } from '../data/pricelist';
import { pricelistImages } from '../data/pricelistImages';
import { formatNGN, toNGN } from '../utils/currency';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/ToastProvider';
export function ProductDetailPage() {
  const {
    id
  } = useParams();
  const product = priceListProducts.find(p => p.id === id) || priceListProducts[0];
  const images = pricelistImages[product.id] || [product.image];
  const [selectedImageIdx, setSelectedImageIdx] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const { addItem } = useCart();
  const { show } = useToast();
  const hasDiscount = !!product.isNew;
  const discountedNGN = hasDiscount ? Math.round(product.price * 0.8) : null;
  const fit = product.imageFit ?? 'cover';
  const labels = product.id === 'relentless-tee' ? ['Front View', 'Back View'] : null;
  return <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="space-y-4">
            <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} className="aspect-[3/4] bg-gray-100 overflow-hidden w-full relative">
              <img src={images[selectedImageIdx]} alt={`${product.name}${labels ? ' - ' + labels[selectedImageIdx] : ''}`} className={`h-full w-full ${fit === 'contain' ? 'object-contain p-4 bg-white' : 'object-cover object-center'}`} />
              {labels && <span className="absolute top-3 left-3 bg-black text-white text-xs font-semibold px-2 py-1 rounded">{labels[selectedImageIdx]}</span>}
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => <button key={i} onClick={() => setSelectedImageIdx(i)} className={`relative aspect-square bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity ${selectedImageIdx === i ? 'ring-2 ring-black' : ''}`}>
                  <img src={img} alt={labels ? labels[i] : `Preview ${i + 1}`} className={`h-full w-full ${fit === 'contain' ? 'object-contain p-2 bg-white' : 'object-cover'}`} />
                  {labels && <span className="absolute top-2 left-2 bg-black text-white text-[10px] px-2 py-0.5 rounded">{labels[i]}</span>}
                </button>)}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {product.name}{hasDiscount && <span className="ml-3 align-middle text-xs font-semibold bg-red-600 text-white px-2 py-1">20% OFF</span>}
              </h1>
              <div className="flex items-center justify-between">
                {!hasDiscount && <p className="text-2xl font-medium">{formatNGN(product.price)}</p>}
                {hasDiscount && <div className="text-right">
                    <p className="text-2xl font-bold text-red-600">{formatNGN(discountedNGN!)}</p>
                    <p className="text-sm text-gray-400 line-through">{formatNGN(product.price)}</p>
                  </div>}
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Star className="h-4 w-4 fill-black text-black" />
                  <span className="font-medium text-black">4.8</span>
                  <span>(120 reviews)</span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description} Designed with precision and crafted from
              premium materials to ensure longevity and comfort. A staple piece
              for any modern wardrobe.
            </p>

            <div className="mb-8">
              <div className="flex justify-between mb-4">
                <span className="font-medium">Select Size</span>
                <button className="text-sm text-gray-500 underline hover:text-black">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {sizes.map(size => <button key={size} onClick={() => setSelectedSize(size)} className={`h-12 flex items-center justify-center border transition-all ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black text-gray-900'}`}>
                    {size}
                  </button>)}
              </div>
            </div>
            {product.colors && product.colors.length > 0 && <div className="mb-8">
                <div className="flex justify-between mb-4">
                  <span className="font-medium">Select Color</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {product.colors.map(color => <button key={color} onClick={() => setSelectedColor(color)} className={`h-12 flex items-center justify-center border transition-all ${selectedColor === color ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black text-gray-900'}`}>
                      {color}
                    </button>)}
                </div>
              </div>}

            <Button size="lg" fullWidth className="mb-6" disabled={!selectedSize || (product.colors && !selectedColor)} onClick={() => {
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              imageFit: product.imageFit,
              category: product.category,
              variant: `${selectedSize}${selectedColor ? ` · ${selectedColor}` : ''}`
            }, 1);
            show('Added to cart');
          }}>
              {(!selectedSize || (product.colors && !selectedColor)) ? 'Select Size & Color' : 'Add to Cart'}
            </Button>

            <div className="space-y-4 border-t border-gray-100 pt-6">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Truck className="h-5 w-5" />
                <span>Free shipping on orders over {formatNGN(toNGN(200))}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Shield className="h-5 w-5" />
                <span>2-year quality guarantee</span>
              </div>
            </div>

            {/* Accordion Details */}
            <div className="mt-12 space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-medium mb-2">Fabric & Care</h3>
                <p className="text-sm text-gray-500">
                  100% Cotton. Machine wash cold, tumble dry low.
                </p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-medium mb-2">Shipping & Returns</h3>
                <p className="text-sm text-gray-500">
                  Free standard shipping. 30-day return policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
