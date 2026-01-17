'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import Experience from '@/components/Experience';
import Navbar from '@/components/Navbar';
// If you updated context to StoreContext, import from there:
import { useStore } from '@/context/StoreContext';



interface ImageProps {
  src: string;
  title: string;
  desc: string;
}

const galleryImages: ImageProps[] = [
  { src: '/jay1.jpg', title: 'Royal Kaftan', desc: 'Detailed embroidery.' },
  { src: '/jay2.jpg', title: 'Abuja Night', desc: 'Evening elegance.' },
  { src: '/jay3.jpg', title: 'Golden Silk', desc: 'Imported textures.' },
  { src: '/jay4.jpg', title: 'Urban Flow', desc: 'Modern movement.' },
];

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  
  // Use the Store Context to get REAL database products
  const { addToCart, products, loading } = useStore(); 
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  // Get the first 4 products from the database
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="relative min-h-screen bg-dark text-white selection:bg-gold-500 selection:text-black overflow-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/jay5.jpg" alt="Jayex Hero" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-black/75 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-t from-dark via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 z-10 opacity-60 pointer-events-none"><Experience /></div>
        
        <div className="relative z-20 text-center px-4 w-full max-w-6xl mx-auto flex flex-col items-center justify-center h-full pb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: "easeOut" }}>
            <p className="text-gold-400 text-xs md:text-sm tracking-[0.6em] mb-6 uppercase font-medium drop-shadow-lg">Est. Abuja 2025</p>
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif leading-[0.9] tracking-tight text-white drop-shadow-2xl">
              THE ART OF <br /> <span className="italic text-transparent bg-clip-text bg-linear-to-r from-gold-400 to-white font-light">ELEGANCE</span>
            </h1>
            <p className="mt-8 max-w-lg mx-auto text-white text-base md:text-lg font-light tracking-wide leading-relaxed drop-shadow-md">
              Where African heritage meets bespoke Italian craftsmanship.
            </p>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2">
          <Link href="/shop" className="group flex flex-col items-center gap-2 cursor-pointer">
            <span className="text-[10px] tracking-widest text-gold-400 uppercase group-hover:text-white transition-colors">Discover Collection</span>
            <div className="w-px h-12 bg-linear-to-b from-gold-400 to-transparent group-hover:h-16 transition-all duration-300" />
          </Link>
        </motion.div>
      </section>

      {/* --- MARQUEE --- */}
      <div className="bg-gold-500 text-black py-3 overflow-hidden whitespace-nowrap border-y border-white/10 relative z-20">
        <div className="animate-marquee inline-block text-sm md:text-base font-bold tracking-[0.3em]">
          JAYEX FASHION ABUJA • BESPOKE TAILORING • LUXURY FABRICS • TIMELESS DESIGN •
        </div>
        <div className="animate-marquee inline-block text-sm md:text-base font-bold tracking-[0.3em]" aria-hidden="true">
           JAYEX FASHION ABUJA • BESPOKE TAILORING • LUXURY FABRICS • TIMELESS DESIGN •
        </div>
      </div>

      {/* --- FEATURED SHOP (DATABASE CONNECTED) --- */}
      <section className="py-24 px-6 md:px-12 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-serif">Shop The Runway</h2>
            <div className="h-px w-24 bg-gold-500 mx-auto mt-6 mb-4" />
            <p className="text-neutral-400 text-sm tracking-widest uppercase">Best Sellers</p>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="text-center text-gold-400 animate-pulse">Loading Collection...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {featuredProducts.length > 0 ? (
                featuredProducts.map((product) => (
                  <div key={product.id} className="group">
                    <div className="aspect-[3/4] relative overflow-hidden bg-black mb-6 border border-white/5">
                      <Image 
                        src={product.image || '/jay5.jpg'} 
                        alt={product.name} 
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 text-[10px] tracking-widest text-white uppercase">
                        {product.category}
                      </div>
                    </div>
                    
                    <div className="text-center flex flex-col items-center gap-3">
                      <h3 className="text-lg font-serif text-white">{product.name}</h3>
                      <p className="text-gold-400 text-sm font-medium">₦{product.price.toLocaleString()}</p>
                      
                      <button 
                        onClick={() => addToCart(product)}
                        className="mt-2 w-full border border-white/20 hover:border-gold-400 hover:text-gold-400 text-white text-xs tracking-[0.2em] uppercase py-3 transition-all duration-300"
                      >
                        Add To Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                 <div className="col-span-4 text-center text-neutral-500">
                    No products found. Add items via the Admin Panel.
                 </div>
              )}
            </div>
          )}

          <div className="text-center mt-20">
            <Link href="/shop">
              <button className="bg-white text-black px-10 py-4 font-serif italic text-lg hover:bg-gold-500 transition-colors">
                View All Products
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section ref={containerRef} className="py-24 px-6 md:px-12 bg-neutral-950">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 max-w-7xl mx-auto border-b border-white/10 pb-8">
          <div><h2 className="text-4xl md:text-5xl font-serif">Visual Diary</h2></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 max-w-7xl mx-auto">
          <motion.div style={{ y: y1 }} className="flex flex-col gap-16 md:gap-32">
            {galleryImages.slice(0, 2).map((img, idx) => (<GalleryItem key={idx} img={img} index={idx + 1} />))}
          </motion.div>
          <motion.div style={{ y: y2 }} className="flex flex-col gap-16 md:gap-32 md:mt-32">
            {galleryImages.slice(2, 4).map((img, idx) => (<GalleryItem key={idx + 3} img={img} index={idx + 3} />))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function GalleryItem({ img, index }: { img: ImageProps, index: number }) {
  return (
    <Link href="/shop">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="group cursor-pointer">
        <div className="relative overflow-hidden aspect-3/4 mb-6">
          <Image src={img.src} alt={img.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
        </div>
        <div className="flex justify-between items-start border-t border-white/10 pt-4 gap-4">
          <div className="flex-1"><h3 className="text-xl md:text-2xl font-serif group-hover:text-gold-400 transition-colors">{img.title}</h3></div>
          <span className="text-xs font-mono text-neutral-600">0{index}</span>
        </div>
      </motion.div>
    </Link>
  );
}