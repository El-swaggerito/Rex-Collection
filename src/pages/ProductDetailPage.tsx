import { NewBadge } from '../components/NewBadge';
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { priceListProducts } from '../data/pricelist';
import { pricelistImages } from '../data/pricelistImages';
import { formatNGN } from '../utils/currency';
import { PolicyText } from '../components/PolicyText';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/ToastProvider';
export function ProductDetailPage() {
  const {
    id
  } = useParams();
  const product = priceListProducts.find(p => p.id === id) || priceListProducts[0];
  const colorImages = product.colorImages;
  const images = colorImages
    ? Array.from(new Set([product.image, ...Object.values(colorImages)]))
    : pricelistImages[product.id] || [product.image];
  const [selectedImageIdx, setSelectedImageIdx] = useState<number>(0);
  const sizes = product.sizes;
  const isOneSize = sizes.length === 1;
  const [selectedSize, setSelectedSize] = useState<string>(isOneSize ? sizes[0] : '');
  const [selectedColor, setSelectedColor] = useState<string>('');
  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedSize(product.sizes.length === 1 ? product.sizes[0] : '');
    setSelectedColor('');
  }, [product.id, product.sizes]);
  const needsColor = !!product.colors && product.colors.length > 0;
  const ready = !!selectedSize && (!needsColor || !!selectedColor);
  const missing = [!selectedSize && 'Size', needsColor && !selectedColor && 'Color'].filter(Boolean).join(' & ');
  const { addItem } = useCart();
  const { show } = useToast();
  const fit = product.imageFit ?? 'cover';
  const imageColors = colorImages
    ? images.map(image => Object.keys(colorImages).find(color => colorImages[color] === image))
    : null;
  const labels = imageColors ? imageColors.map(color => color ?? 'All colours') : product.id === 'relentless-tee' ? ['Front View', 'Back View'] : null;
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
              {product.isNew && <NewBadge />}
              {labels && <span className="absolute top-3 left-3 bg-black text-white text-xs font-semibold px-2 py-1 rounded">{labels[selectedImageIdx]}</span>}
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => <button key={i} onClick={() => {
                  setSelectedImageIdx(i);
                  if (imageColors) setSelectedColor(imageColors[i] ?? '');
                }} className={`relative aspect-square bg-gray-100 cursor-pointer hover:opacity-80 transition-opacity ${selectedImageIdx === i ? 'ring-2 ring-black' : ''}`}>
                  <img loading="lazy" decoding="async" src={img} alt={labels ? labels[i] : `Preview ${i + 1}`} className={`h-full w-full ${fit === 'contain' ? 'object-contain p-2 bg-white' : 'object-cover'}`} />
                  {labels && <span className="absolute top-2 left-2 bg-black text-white text-[10px] px-2 py-0.5 rounded">{labels[i]}</span>}
                </button>)}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-medium">{formatNGN(product.price)}</p>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description} Designed with precision and crafted from
              premium materials to ensure longevity and comfort. A staple piece
              for any modern wardrobe.
            </p>

            <div className="mb-8">
              <div className="flex justify-between mb-4">
                <span className="font-medium">{isOneSize ? 'Size' : 'Select Size'}</span>
                {!isOneSize && <button className="text-sm text-gray-500 underline hover:text-black">
                  Size Guide
                </button>}
              </div>
              <div className={`grid gap-3 ${isOneSize ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-6'}`}>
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
                  {product.colors.map(color => <button key={color} aria-pressed={selectedColor === color} onClick={() => {
                    setSelectedColor(color);
                    if (colorImages?.[color]) setSelectedImageIdx(images.indexOf(colorImages[color]));
                  }} className={`h-12 flex items-center justify-center border transition-all ${selectedColor === color ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black text-gray-900'}`}>
                      {color}
                    </button>)}
                </div>
              </div>}

            <Button size="lg" fullWidth className="mb-6" disabled={!ready} onClick={() => {
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: colorImages?.[selectedColor] ?? product.image,
              imageFit: product.imageFit,
              category: product.category,
              variant: `${selectedSize}${selectedColor ? ` · ${selectedColor}` : ''}`
            }, 1);
            show('Added to cart');
          }}>
              {ready ? 'Add to Cart' : `Select ${missing}`}
            </Button>

            {/* Accordion Details */}
            <div className="mt-12 space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-medium mb-2">Fabric & Care</h3>
                <p className="text-sm text-gray-500">
                  {product.fabricCare ?? '100% Cotton. Machine wash cold, tumble dry low.'}
                </p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-medium mb-2">Shipping & Returns</h3>
                <div className="space-y-4">
                  <PolicyText headingClassName="text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1" paragraphClassName="text-sm text-gray-500 leading-relaxed mb-2 last:mb-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
