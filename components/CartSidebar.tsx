'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/context/StoreContext';
import Image from 'next/image';
import { X, Trash2 } from 'lucide-react';
import { usePaystackPayment } from 'react-paystack';

// Define the Paystack response type to fix "Unexpected any"
interface PaystackReference {
  message: string;
  reference: string;
  status: string;
  trans: string;
  transaction: string;
  trxref: string;
}

export default function CartSidebar() {
  const { cart, removeFromCart, isCartOpen, toggleCart, cartTotal, createOrder, clearCart } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  // Paystack Config
  const config = {
    reference: (new Date()).getTime().toString(),
    email: email,
    amount: cartTotal * 100, // Paystack uses Kobo
    publicKey: 'pk_test_74cc24713fe0fd10a8c93ac95b06b04f143a1921', // REPLACE THIS
  };

  const initializePayment = usePaystackPayment(config);

  // Fixed: typed the reference parameter
  const onSuccess = (reference: PaystackReference) => {
    createOrder({
      customer: { name, email, phone: '0000000000', address },
      items: cart,
      total: cartTotal,
      date: new Date(),
      status: 'Pending',
      paymentRef: reference.reference
    });
    clearCart();
    toggleCart();
    setShowCheckoutForm(false);
    alert("Payment Successful! Order placed.");
  };

  const handleCheckout = () => {
    if(!email || !name || !address) return alert("Please fill details");
    
    initializePayment({ onSuccess, onClose: () => alert("Payment cancelled") });
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Fixed z-index to arbitrary value to ensure it stays on top */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleCart} className="fixed inset-0 bg-black/80 z-[110]" />
          
          {/* Fixed width class to use arbitrary value cleanly */}
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween' }} className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-neutral-900 border-l border-gold-500/20 z-[120] flex flex-col shadow-2xl">
            
            <div className="p-6 flex justify-between items-center border-b border-white/10">
              <h2 className="text-2xl font-serif text-white">Shopping Bag</h2>
              <button onClick={toggleCart} className="text-white hover:text-gold-400"><X /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-neutral-500 text-center mt-10">Your bag is empty.</div>
              ) : (
                cart.map((item, i) => (
                  <div key={`${item.id}-${i}`} className="flex gap-4 items-center bg-white/5 p-4 rounded-sm">
                    <div className="relative w-16 h-20 bg-black border border-white/10">
                        <Image src={item.image || '/jay5.jpg'} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-serif">{item.name}</h4>
                      <p className="text-gold-400 text-sm">₦{item.price.toLocaleString()}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-neutral-500 hover:text-red-500"><Trash2 size={18} /></button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-white/10 bg-black/20">
              <div className="flex justify-between mb-4 text-lg font-serif"><span>Total</span><span className="text-gold-400">₦{cartTotal.toLocaleString()}</span></div>
              
              {!showCheckoutForm ? (
                 <button onClick={() => setShowCheckoutForm(true)} className="w-full bg-gold-500 text-black py-4 font-bold tracking-widest hover:bg-white transition-colors">PROCEED TO CHECKOUT</button>
              ) : (
                 <div className="space-y-3 animation-fade-in">
                    <input type="text" placeholder="Full Name" className="w-full bg-black border border-white/20 p-3 text-white outline-none focus:border-gold-500" onChange={e => setName(e.target.value)} />
                    <input type="email" placeholder="Email" className="w-full bg-black border border-white/20 p-3 text-white outline-none focus:border-gold-500" onChange={e => setEmail(e.target.value)} />
                    <input type="text" placeholder="Address" className="w-full bg-black border border-white/20 p-3 text-white outline-none focus:border-gold-500" onChange={e => setAddress(e.target.value)} />
                    <button onClick={handleCheckout} className="w-full bg-green-600 text-white py-4 font-bold tracking-widest hover:bg-green-500 transition-colors">PAY NOW</button>
                 </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}