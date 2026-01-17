'use client';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <main className="min-h-screen bg-dark text-white pt-32">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-8xl font-serif">Our Heritage</h1>
          <div className="h-px w-24 bg-gold-500 mx-auto mt-8" />
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div 
             initial={{ opacity: 0, x: -50 }} 
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="relative aspect-[4/5] border border-gold-500/20 p-4"
          >
            <div className="relative w-full h-full grayscale hover:grayscale-0 transition-all duration-700">
               <Image src="/j8.jpg" alt="Joyce Founder" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }} 
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="space-y-8 text-neutral-300 font-light leading-8"
          >
            <h2 className="text-3xl font-serif text-white">Joyce <span className="text-gold-400 italic">The Founder</span></h2>
            <p>
              Joyce, the visionary founder and creative force behind <strong className="text-white">Jayex Fashion</strong>, is a relentless builder of beauty, purpose, and timeless style. Driven by an unshakable work ethic and a deep passion for excellence, she embodies resilience, creativity, and precision in everything she creates.
            </p>
            <p>
              With a keen eye for detail and an appreciation for refined craftsmanship, Joyce founded Jayex Fashion with a clear mission: to redefine luxury within the African fashion space. Her designs are not driven by trends, but by a desire to create pieces that endure—garments that feel powerful, elegant, and relevant across seasons.
            </p>
            <div className="bg-white/5 p-8 border-l-2 border-gold-500">
              <p className="italic text-gold-400 text-lg">
                Resourceful and dogged in her pursuit of excellence, Joyce has built Jayex Fashion as more than a brand—it is a statement of identity, confidence, and sophistication.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Philosophy */}
        <div className="py-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
                { title: "Precision", desc: "Italian tailoring meets African heritage." },
                { title: "Quality", desc: "Imported fabrics, meticulously sourced." },
                { title: "Timeless", desc: "Designs that transcend seasonal trends." }
            ].map((item, i) => (
                <div key={i} className="space-y-4">
                    <h3 className="text-2xl font-serif text-gold-400">{item.title}</h3>
                    <p className="text-neutral-500 text-sm tracking-widest">{item.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </main>
  );
}