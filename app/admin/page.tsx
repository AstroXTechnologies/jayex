'use client';

import React, { useEffect, useState, useMemo, useRef, ReactNode } from 'react';
import { useStore, Product, Order } from '@/context/StoreContext';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, Package, ShoppingBag, LogOut, Plus, Trash2, X, 
  Users, DollarSign, Menu, Edit, UploadCloud
} from 'lucide-react';
import { storage } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Timestamp } from 'firebase/firestore';

/* eslint-disable @next/next/no-img-element */

interface AdminButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
}

const AdminButton = ({ children, onClick, className = '', type = "button", disabled }: AdminButtonProps) => (
  <button 
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`bg-gold-500 text-black hover:bg-white transition-all font-bold tracking-widest text-xs uppercase px-4 py-3 rounded shadow-md disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

const MetricCard = ({ title, value, icon: Icon, color }: MetricCardProps) => (
  <div className="bg-neutral-900 p-6 rounded-xl border border-white/5 flex flex-col justify-between h-full">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-neutral-500 text-xs uppercase font-bold tracking-widest mb-2">{title}</p>
        <h3 className="text-2xl md:text-3xl font-serif text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg bg-white/5 ${color}`}>
        
      </div>
    </div>
  </div>
);

const formatDate = (timestamp: Timestamp | Date | { seconds: number } | string) => {
  if (!timestamp) return 'N/A';
  if (typeof timestamp === 'object' && 'seconds' in timestamp) {
    const date = new Date(timestamp.seconds * 1000);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  const date = new Date(timestamp as string | Date);
  return isNaN(date.getTime()) ? 'Pending' : date.toLocaleDateString();
};

export default function AdminDashboard() {
  const { user, loading, products, orders, deleteProduct, addProduct, updateProduct, logout } = useStore();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(''); 
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: '', category: 'Men', price: '', stock: '', mood: '', image: '' 
  });

  // --- AUTH PROTECTION (UPDATED) ---
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login'); // Changed from /admin/login to /login
    }
  }, [user, loading, router]);

  const stats = useMemo(() => {
    const safeOrders = (orders || []) as Order[];
    const totalRevenue = safeOrders.reduce<number>((acc, curr) => acc + (curr.total || 0), 0);
    const uniqueCustomers = new Set(safeOrders.map(o => o.customer.email)).size;
    const lowStockCount = (products || []).filter(p => p.stock < 5).length;
    
    return { totalRevenue, totalOrders: safeOrders.length, uniqueCustomers, lowStockCount };
  }, [orders, products]);

  const resetForm = () => {
    setFormData({ name: '', category: 'Men', price: '', stock: '', mood: '', image: '' });
    setImageFile(null); setImagePreview(''); setEditingId(null); setIsModalOpen(false);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setFormData({
      name: p.name, category: p.category, price: p.price.toString(),
      stock: p.stock.toString(), mood: p.mood || '', image: p.image
    });
    setImagePreview(p.image); setImageFile(null); setIsModalOpen(true);
  };

  // --- LOGOUT HANDLER (UPDATED) ---
  const handleLogout = async () => {
    await logout();
    router.push('/login'); // Changed from /admin/login to /login
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let imageUrl = formData.image;
      if (imageFile) {
        const imageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(imageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
      }
      const productData = {
        name: formData.name, category: formData.category, price: Number(formData.price),
        stock: Number(formData.stock), mood: formData.mood, image: imageUrl || '/jay5.jpg'
      };
      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await addProduct(productData);
      }
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Error saving product");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className="h-screen bg-dark text-gold-400 flex items-center justify-center animate-pulse">Initializing Admin...</div>;
  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-dark text-white font-sans">
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-neutral-900 border-r border-white/5 flex flex-col p-6 transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
        <div className="mb-10 flex items-center justify-between">
          <span className="font-serif font-bold text-2xl text-gold-400">JAYEX</span>
          <button className="md:hidden" onClick={() => setIsSidebarOpen(false)}><X size={24} /></button>
        </div>
        <nav className="flex-1 space-y-2">
          {['dashboard', 'orders', 'products', 'customers'].map((tab) => (
            <button key={tab} onClick={() => { setActiveTab(tab); setIsSidebarOpen(false); }} 
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-xs uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-gold-500 text-black font-bold' : 'text-neutral-400 hover:text-white'}`}>
              {tab === 'dashboard' && <LayoutDashboard size={18}/>}
              {tab === 'orders' && <ShoppingBag size={18}/>}
              {tab === 'products' && <Package size={18}/>}
              {tab === 'customers' && <Users size={18}/>}
              {tab}
            </button>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 p-3 text-red-400 hover:text-red-300 text-sm"><LogOut size={18}/> Logout</button>
      </div>

      <div className="flex-1 p-6 md:p-8 overflow-y-auto h-screen">
        <div className="flex justify-between items-center mb-8">
           <div className="flex items-center gap-4">
              <button className="md:hidden text-gold-400" onClick={() => setIsSidebarOpen(true)}><Menu/></button>
              <h1 className="text-3xl font-serif capitalize">{activeTab}</h1>
           </div>
           {activeTab === 'products' && (
             <AdminButton onClick={() => { resetForm(); setIsModalOpen(true); }} className="flex items-center gap-2"><Plus size={16}/> Add Product</AdminButton>
           )}
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard title="Revenue" value={`₦${stats.totalRevenue.toLocaleString()}`} icon={DollarSign} color="text-gold-400" />
              <MetricCard title="Orders" value={stats.totalOrders} icon={ShoppingBag} color="text-blue-400" />
              <MetricCard title="Clients" value={stats.uniqueCustomers} icon={Users} color="text-purple-400" />
              <MetricCard title="Low Stock" value={stats.lowStockCount} icon={Package} color="text-red-400" />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
           <div className="bg-neutral-900 rounded-xl border border-white/5 overflow-hidden">
             <table className="w-full text-sm text-left">
                <thead className="bg-black text-neutral-500 uppercase text-xs font-bold tracking-widest border-b border-white/10">
                   <tr><th className="px-6 py-4">Product</th><th className="px-6 py-4">Price</th><th className="px-6 py-4">Stock</th><th className="px-6 py-4 text-right">Action</th></tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {products.map(p => (
                     <tr key={p.id} className="hover:bg-white/5">
                        <td className="px-6 py-4 flex items-center gap-4">
                           <img src={p.image} className="w-10 h-10 object-cover rounded" alt={p.name} />
                           <span className="font-bold">{p.name}</span>
                        </td>
                        <td className="px-6 py-4 text-gold-400">₦{p.price.toLocaleString()}</td>
                        <td className="px-6 py-4">{p.stock}</td>
                        <td className="px-6 py-4 text-right flex justify-end gap-2">
                           <button onClick={() => openEditModal(p)} className="text-blue-400"><Edit size={16}/></button>
                           <button onClick={() => deleteProduct(p.id)} className="text-red-400"><Trash2 size={16}/></button>
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
           </div>
        )}
        
        {activeTab === 'orders' && (
           <div className="bg-neutral-900 rounded-xl border border-white/5 overflow-hidden">
             <table className="w-full text-sm text-left">
                <thead className="bg-black text-neutral-500 uppercase text-xs font-bold tracking-widest border-b border-white/10">
                   <tr><th className="px-6 py-4">Order Ref</th><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Total</th><th className="px-6 py-4">Date</th></tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {orders.map(o => (
                     <tr key={o.id} className="hover:bg-white/5">
                        <td className="px-6 py-4 font-mono text-xs">{o.paymentRef || o.id.slice(0,8)}</td>
                        <td className="px-6 py-4">
                           <div className="font-bold">{o.customer.name}</div>
                           <div className="text-xs text-neutral-500">{o.customer.email}</div>
                        </td>
                        <td className="px-6 py-4 text-gold-400">₦{o.total.toLocaleString()}</td>
                        <td className="px-6 py-4 text-neutral-500">{formatDate(o.date)}</td>
                     </tr>
                   ))}
                </tbody>
             </table>
           </div>
        )}
        
         {/* Customers View */}
         {activeTab === 'customers' && (
          <div className="bg-neutral-900 rounded-xl border border-white/5 overflow-hidden">
             <table className="w-full text-sm text-left">
                <thead className="bg-black text-neutral-500 uppercase text-xs font-bold tracking-widest border-b border-white/10">
                   <tr><th className="px-6 py-4">Customer</th><th className="px-6 py-4">Email</th><th className="px-6 py-4">Phone</th><th className="px-6 py-4">Address</th></tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                   {Array.from(new Set(orders.map(o => o.customer.email))).map((email) => {
                      const order = orders.find(o => o.customer.email === email);
                      if (!order) return null;
                      return (
                        <tr key={email} className="hover:bg-white/5">
                           <td className="px-6 py-4 font-bold">{order.customer.name}</td>
                           <td className="px-6 py-4 text-neutral-400">{order.customer.email}</td>
                           <td className="px-6 py-4 text-neutral-400">{order.customer.phone}</td>
                           <td className="px-6 py-4 text-neutral-400">{order.customer.address}</td>
                        </tr>
                      );
                   })}
                </tbody>
             </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
           <div className="bg-neutral-900 border border-white/10 w-full max-w-lg rounded-xl p-6 relative">
              <h2 className="text-2xl font-serif mb-6">{editingId ? 'Edit Product' : 'Add Product'}</h2>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                 <input name="name" placeholder="Name" className="w-full bg-black border border-white/20 p-3 rounded text-white outline-none focus:border-gold-500" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                 
                 <div className="grid grid-cols-2 gap-4">
                    <select name="category" className="w-full bg-black border border-white/20 p-3 rounded text-white outline-none" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                      <option value="Men">Men</option>
                      <option value="Women">Women</option>
                      <option value="Unisex">Unisex</option>
                      <option value="Exclusive">Exclusive</option>
                    </select>
                    <input name="stock" type="number" placeholder="Stock" className="w-full bg-black border border-white/20 p-3 rounded text-white outline-none" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <input name="price" type="number" placeholder="Price" className="w-full bg-black border border-white/20 p-3 rounded text-white outline-none" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                    <input name="mood" placeholder="Mood/Tag (Optional)" className="w-full bg-black border border-white/20 p-3 rounded text-white outline-none" value={formData.mood} onChange={(e) => setFormData({...formData, mood: e.target.value})} />
                 </div>

                 <div 
                    className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center cursor-pointer hover:border-gold-500"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                       const file = e.target.files?.[0];
                       if(file) { setImageFile(file); setImagePreview(URL.createObjectURL(file)); }
                    }}/>
                    {imagePreview ? <img src={imagePreview} className="h-20 mx-auto object-contain" alt="Preview" /> : <div className="text-neutral-500"><UploadCloud className="mx-auto mb-2"/> Upload Image</div>}
                </div>
                
                <div className="flex gap-4 pt-4">
                   <button type="button" onClick={resetForm} className="flex-1 py-3 border border-white/20 text-white rounded">Cancel</button>
                   <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-gold-500 text-black font-bold rounded">{isSubmitting ? 'Saving...' : 'Save'}</button>
                </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}