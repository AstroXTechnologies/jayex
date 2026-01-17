'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-10 md:py-12 bg-dark border-t border-white/5 relative z-40">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-serif text-gold-400">JAYEX</h3>
          <p className="text-neutral-500 text-xs leading-5">
            Redefining luxury fashion in Abuja. Where tradition meets modern elegance.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white text-xs tracking-widest mb-4">EXPLORE</h4>
          <ul className="space-y-2 text-neutral-500 text-xs">
            <li><Link href="/shop" className="hover:text-gold-400 transition">Collections</Link></li>
            <li><Link href="/about" className="hover:text-gold-400 transition">The Founder</Link></li>
            <li><Link href="/contact" className="hover:text-gold-400 transition">Contact Atelier</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white text-xs tracking-widest mb-4">CONTACT</h4>
          <ul className="space-y-2 text-neutral-500 text-xs">
            <li>Wuse 2, Abuja, Nigeria</li>
            <li>+234 800 JAYEX NG</li>
            <li>hello@jayexfashion.com</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white text-xs tracking-widest mb-4">NEWSLETTER</h4>
          <div className="flex border-b border-white/20 pb-2">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-transparent outline-none w-full text-white text-xs placeholder-neutral-600" 
            />
            <button className="text-gold-400 text-[10px] uppercase hover:text-white transition">Join</button>
          </div>
        </div>
      </div>
      
      <div className="text-center mt-10 text-neutral-800 text-[10px] tracking-[0.3em] uppercase">
        © 2025 Jayex Fashion House. Built for Luxury.
      </div>
    </footer>
  );
}