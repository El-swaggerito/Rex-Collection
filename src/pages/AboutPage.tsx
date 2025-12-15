import React from 'react';
import { motion } from 'framer-motion';
export function AboutPage() {
  return <div className="pt-24 pb-20 w-full bg-white">
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            CRAFTING THE FUTURE OF FASHION
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            REX was born from a desire to strip away the unnecessary. We believe
            in the power of simplicity, quality, and timeless design.
          </p>
        </motion.div>
      </section>

      {/* Image Split */}
      <section className="w-full mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-square md:aspect-auto h-full min-h-[500px]">
            <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1600" alt="Design Studio" className="w-full h-full object-cover" />
          </div>
          <div className="bg-black text-white p-12 md:p-24 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-6">OUR PHILOSOPHY</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              In a world of fast fashion and fleeting trends, we stand for
              permanence. Every stitch is considered, every fabric is tested,
              and every silhouette is refined until it meets our exacting
              standards.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We don't just make clothes. We create uniforms for the modern
              creative class.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">01</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Uncompromising Quality</h3>
            <p className="text-gray-600">
              We source the finest materials from around the globe to ensure
              durability and comfort.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">02</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Sustainable Innovation</h3>
            <p className="text-gray-600">
              We are committed to reducing our footprint through eco-friendly
              production methods.
            </p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">03</span>
            </div>
            <h3 className="text-xl font-bold mb-4">Timeless Design</h3>
            <p className="text-gray-600">
              We create pieces that transcend seasons, designed to be worn for
              years, not months.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-8">OUR VISION</h2>
          <p className="text-xl text-gray-600 italic">
            "To inspire confidence through simplicity, and to set a new standard
            for what it means to be a modern fashion brand."
          </p>
          <div className="mt-8 font-bold text-black">— THE REX TEAM</div>
        </div>
      </section>
    </div>;
}