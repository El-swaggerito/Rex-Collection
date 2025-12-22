import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { priceListProducts } from '../data/pricelist';
export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const categories = useMemo(() => {
    const set = new Set(priceListProducts.map(p => p.category));
    return ['All', ...Array.from(set)];
  }, []);
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && categories.includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [searchParams, categories]);
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return priceListProducts;
    return priceListProducts.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);
  return <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl font-bold mb-4">Shop Collection</h1>
            <p className="text-gray-500">
              {filteredProducts.length} products found
            </p>
          </div>
 
          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <button className="md:hidden flex items-center gap-2 text-sm font-medium uppercase tracking-wider" onClick={() => setIsFilterOpen(!isFilterOpen)}>
              <Filter className="h-4 w-4" /> Filters
            </button>
 
            <div className="hidden md:flex items-center gap-8">
              {categories.map(cat => <button key={cat} onClick={() => setSelectedCategory(cat)} className={`text-sm font-medium uppercase tracking-wider transition-colors ${selectedCategory === cat ? 'text-black border-b border-black' : 'text-gray-400 hover:text-black'}`}>
                  {cat}
                </button>)}
            </div>
          </div>
        </div>
 
        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {isFilterOpen && <motion.div initial={{
          height: 0,
          opacity: 0
        }} animate={{
          height: 'auto',
          opacity: 1
        }} exit={{
          height: 0,
          opacity: 0
        }} className="md:hidden overflow-hidden mb-8">
              <div className="flex flex-col gap-4 pb-4">
                {categories.map(cat => <button key={cat} onClick={() => {
              setSelectedCategory(cat);
              setIsFilterOpen(false);
            }} className={`text-left py-2 px-4 ${selectedCategory === cat ? 'bg-black text-white' : 'bg-gray-50 text-gray-800'}`}>
                    {cat}
                  </button>)}
              </div>
            </motion.div>}
        </AnimatePresence>
 
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map(product => <ProductCard key={product.id} product={product} useRawNGN />)}
        </div>
      </div>
    </div>;
}
