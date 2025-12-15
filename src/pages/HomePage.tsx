import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
export function HomePage() {
  const featuredProducts = products.slice(0, 4);
  return <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=2070" alt="Hero Background" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative h-full container mx-auto px-4 md:px-6 flex flex-col justify-center items-start">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }} className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              REDEFINE <br /> YOUR STYLE
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg leading-relaxed">
              Minimalist aesthetics meets premium craftsmanship. Discover the
              new collection designed for the modern individual.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 border-none">
                  Shop Collection
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-black">
                  Our Story
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
            title: 'Tops',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
          }, {
            title: 'Bottoms',
            image: 'https://images.unsplash.com/photo-1517445312882-56fd69f279f0?auto=format&fit=crop&q=80&w=800'
          }, {
            title: 'Outerwear',
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'
          }].map((collection, index) => <motion.div key={collection.title} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1,
            duration: 0.6
          }} className="group relative aspect-[3/4] overflow-hidden cursor-pointer">
                <Link to={`/shop?category=${collection.title}`}>
                  <img src={collection.image} alt={collection.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-3xl font-bold text-white uppercase tracking-widest">
                      {collection.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                New Arrivals
              </h2>
              <p className="text-gray-500">
                The latest additions to our collection.
              </p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-gray-600 transition-colors">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => <ProductCard key={product.id} product={product} />)}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link to="/shop">
              <Button variant="outline" fullWidth>
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Lifestyle / Brand Statement */}
      <section className="py-24 bg-black text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                QUALITY OVER <br /> QUANTITY
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We believe in creating pieces that last. Our commitment to
                sustainable practices and premium materials ensures that every
                garment is not just a purchase, but an investment in your
                wardrobe.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="text-xl font-bold mb-2">Sustainable</h4>
                  <p className="text-gray-500">
                    Ethically sourced materials and responsible production.
                  </p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Durable</h4>
                  <p className="text-gray-500">
                    Built to withstand the test of time and trends.
                  </p>
                </div>
              </div>
              <Link to="/about">
                <Button variant="white" className="bg-white text-black hover:bg-gray-200">
                  Read Our Story
                </Button>
              </Link>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.8
          }} className="relative aspect-square md:aspect-[4/3]">
              <img src="https://images.unsplash.com/photo-1503341455253-b2e72333dbdb?auto=format&fit=crop&q=80&w=1600" alt="Lifestyle" className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>;
}