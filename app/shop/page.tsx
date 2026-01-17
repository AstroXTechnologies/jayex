'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { useStore, Product } from '@/context/StoreContext'; // Fixed Import
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Shop() {
  const { addToCart, products, loading } = useStore();
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Men", "Women", "Unisex", "Exclusive"];
  
  const filteredProducts = filter === "All" 
    ? products 
    : products.filter((p: Product) => p.category === filter);

  return (
    <main className="min-h-screen bg-dark text-white">
      <Navbar />
      
      <div className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <Image src="/jay2.jpg" alt="Shop Banner" fill className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-linear-to-t from-dark to-transparent" />
        <div className="relative z-10 text-center mt-20">
          <h1 className="text-5xl md:text-7xl font-serif mb-4">The Collection</h1>
          <p className="text-gold-400 tracking-widest text-xs uppercase">Curated Excellence</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 pb-20">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16 border-b border-white/10 pb-6">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm tracking-widest uppercase transition-colors ${filter === cat ? 'text-gold-400 border-b border-gold-400 pb-1' : 'text-neutral-500 hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
           <div className="h-60 flex items-center justify-center text-gold-400">Loading products...</div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product: Product) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={product.id}
                  className="group"
                >
                  <div className="relative aspect-3/4 overflow-hidden bg-neutral-900 mb-6 border border-white/5">
                    <Image 
                      src={product.image || '/jay5.jpg'} 
                      alt={product.name} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  <div className="text-center flex flex-col items-center gap-2">
                    <p className="text-neutral-500 text-[10px] tracking-widest uppercase">{product.category}</p>
                    <h3 className="text-lg font-serif">{product.name}</h3>
                    <p className="text-gold-400 font-medium">₦{product.price.toLocaleString()}</p>
                    
                    <button 
                      onClick={() => addToCart(product)}
                      className="mt-3 w-full border border-white/20 hover:border-gold-500 hover:bg-gold-500 hover:text-black text-white text-xs font-bold tracking-[0.2em] uppercase py-3 transition-all duration-300"
                    >
                      Add To Cart
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
               <div className="col-span-full text-center text-neutral-500 py-20">
                  No items found in this category.
               </div>
            )}
          </motion.div>
        )}
      </div>
    </main>
  );
}