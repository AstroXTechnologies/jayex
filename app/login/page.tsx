'use client';
import { useState, useEffect } from 'react';
import { useStore } from '@/context/StoreContext';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const { login, user } = useStore();
  const router = useRouter();

  // If already logged in, redirect to admin immediately
  useEffect(() => {
    if (user) {
      router.push('/admin');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');

    try {
      await login(email, password);
      router.push('/admin'); 
    } catch (error) {
      // Fixed: Log the error to console so the variable is 'used'
      console.error("Login failed:", error); 
      setError('Invalid credentials. Please try again.');
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark text-white p-6">
      <div className="w-full max-w-md p-8 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif text-gold-400 mb-2">Admin Portal</h1>
          <p className="text-neutral-500 text-sm tracking-widest uppercase">Jayex Fashion House</p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded text-sm text-center mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-[10px] tracking-[0.2em] text-gold-400 block mb-2">EMAIL ADDRESS</label>
            <input 
              type="email" 
              required
              className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-gold-500 transition-colors placeholder-neutral-700"
              placeholder="admin@jayex.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="text-[10px] tracking-[0.2em] text-gold-400 block mb-2">PASSWORD</label>
            <input 
              type="password" 
              required
              className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-gold-500 transition-colors placeholder-neutral-700"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            disabled={isLoggingIn}
            className="w-full bg-gold-500 text-black py-4 font-bold tracking-widest hover:bg-white transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingIn ? 'AUTHENTICATING...' : 'SECURE LOGIN'}
          </button>
        </form>
      </div>
    </div>
  );
}