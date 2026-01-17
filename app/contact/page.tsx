'use client';
import Navbar from '@/components/Navbar';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <main className="min-h-screen bg-dark text-white pt-32 pb-20 relative overflow-hidden">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-gold-400 tracking-[0.4em] text-xs uppercase">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif mt-4">Contact Atelier</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border border-white/10 p-8 md:p-16 bg-white/5 backdrop-blur-sm">
          {/* Info */}
          <div className="space-y-10 flex flex-col justify-center">
             <div>
                <h3 className="text-gold-400 tracking-widest text-xs mb-3">VISIT US</h3>
                <p className="text-2xl font-serif text-white">Wuse 2, Adetokunbo<br />Ademola Crescent,<br />Abuja, Nigeria.</p>
             </div>
             <div>
                <h3 className="text-gold-400 tracking-widest text-xs mb-3">INQUIRIES</h3>
                <p className="text-lg text-neutral-300">hello@jayexfashion.com</p>
                <p className="text-lg text-neutral-300">orders@jayexfashion.com</p>
             </div>
             <div>
                <h3 className="text-gold-400 tracking-widest text-xs mb-3">CLIENT SERVICES</h3>
                <p className="text-lg text-neutral-300">+234 800 JAYEX NG</p>
             </div>
          </div>

          {/* Form */}
          <form className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] text-gold-400 tracking-widest uppercase">Full Name</label>
              <input type="text" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-gold-500 transition-colors text-xl font-serif" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gold-400 tracking-widest uppercase">Email Address</label>
              <input type="email" className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-gold-500 transition-colors text-xl font-serif" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gold-400 tracking-widest uppercase">Message</label>
              <textarea rows={3} className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-gold-500 transition-colors text-lg font-serif resize-none" placeholder="Tell us about your bespoke needs..."></textarea>
            </div>
            <button className="w-full bg-gold-500 text-black py-4 font-bold tracking-widest hover:bg-white transition-all uppercase text-xs mt-4">
               Send Request
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}