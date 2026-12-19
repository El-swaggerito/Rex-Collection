import { NewBadge } from '../components/NewBadge';
import { cosmicLongSleeve, alienWearTee, reigningKingsSet, skullCap, tanktop } from '../data/pricelist';
import { motion } from 'framer-motion';
import { formatNGN } from '../utils/currency';
import { asset } from '../utils/assets';
export function PriceListPage() {
  const items = [
    cosmicLongSleeve,
    alienWearTee,
    reigningKingsSet,
    skullCap,
    { name: 'Roundneck', price: 35000, image: asset('rex-apex-orange.jpeg') },
    { name: 'Joggers', price: 25000, image: asset('Joggers.webp') },
    { name: 'Short', price: 20000, image: asset('Short.webp') },
    tanktop,
    { name: 'Croptop', price: 20000, image: asset('Croptop.webp') },
    { name: 'Facecap', price: 15000, image: asset('Facecap.webp') },
    { name: 'Headwarmer', price: 10000, image: asset('Headwarmers.webp') },
    { name: 'Bucket Hat', price: 15000, image: asset('Bucket Hat.webp') }
  ];
  return <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-4">Price List</h1>
            <p className="text-gray-500">All items with current NGN pricing</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => <motion.div key={item.name} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.4,
          delay: i * 0.05
        }} className="group relative">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                <img loading="lazy" decoding="async" src={item.image} alt={item.name} className={`h-full w-full ${'imageFit' in item && item.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover object-center transition-transform duration-700 group-hover:scale-105'}`} />
                {'isNew' in item && item.isNew && <NewBadge />}
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 transition-colors">
                    {item.name}
                  </h3>
                </div>
                <p className="text-sm font-medium text-gray-900">{formatNGN(item.price)}</p>
              </div>
            </motion.div>)}
        </div>
      </div>
    </div>;
}
