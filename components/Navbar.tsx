'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cart, toggleCart } = useStore(); // Fixed Hook
  const router = useRouter();

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "SHOP", href: "/shop" },
    { name: "ABOUT", href: "/about" },
    { name: "CONTACT", href: "/contact" }
  ];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSearchOpen(false);
    router.push('/shop');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-col justify-center px-6 py-6 md:px-12 backdrop-blur-md bg-black/40 border-b border-white/5 shadow-lg transition-all duration-300">
        
        <div className="flex items-center justify-between w-full">
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold tracking-widest text-gold-400 z-50 relative">
            JAYEX
          </Link>

          <div className="hidden md:flex gap-12 text-xs font-light tracking-[0.2em] text-white absolute left-1/2 -translate-x-1/2">
            {navLinks.map((item) => (
              <Link key={item.name} href={item.href} className="hover:text-gold-400 transition-colors duration-300 relative group">
                {item.name}
                <span className="absolute -bottom-2 left-0 w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)} 
              className="text-white hover:text-gold-400 transition-colors focus:outline-none"
              aria-label="Toggle Search"
            >
              {isSearchOpen ? <X size={22} /> : <Search size={22} />}
            </button>

            <button onClick={toggleCart} className="relative text-white hover:text-gold-400 transition-colors">
              <ShoppingBag size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden z-50 text-gold-400 hover:text-white transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: 24 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              className="overflow-hidden w-full max-w-2xl mx-auto"
            >
              <form onSubmit={handleSearch} className="relative border-b border-white/30 pb-2">
                <input 
                  type="text" 
                  placeholder="Search for products, collections..." 
                  className="w-full bg-transparent text-xl font-serif text-white placeholder-neutral-600 outline-none"
                  autoFocus
                />
                <button type="submit" className="absolute right-0 top-2 text-gold-400 text-xs tracking-widest uppercase hover:text-white transition-colors">
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-40 bg-dark flex flex-col items-center justify-center"
          >
            <div className="flex flex-col gap-10 text-center">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-serif text-white hover:text-gold-400 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="absolute bottom-12 text-neutral-500 text-xs tracking-widest">ABUJA • NIGERIA</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}