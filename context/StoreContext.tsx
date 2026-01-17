'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, orderBy, query, Timestamp 
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, signOut, onAuthStateChanged, User 
} from 'firebase/auth';
import { auth, db } from '@/lib/firebase';

// --- Types ---
export type Product = {
  id: string; 
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  mood?: string;
  notes?: string[];
};

// Input type for creating/updating (doesn't need ID)
export type ProductInput = Omit<Product, 'id'>;

export type Order = {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  items: Product[];
  total: number;
  date: Timestamp | Date; // Fixed 'any'
  status: 'Pending' | 'Shipped' | 'Delivered';
  paymentRef: string;
};

type StoreContextType = {
  user: User | null;
  loading: boolean;
  products: Product[];
  orders: Order[];
  cart: Product[];
  login: (e: string, p: string) => Promise<void>;
  logout: () => Promise<void>;
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  cartTotal: number;
  isCartOpen: boolean;
  createOrder: (orderData: Omit<Order, 'id'>) => Promise<void>;
  addProduct: (data: ProductInput) => Promise<void>; // Fixed 'any'
  updateProduct: (id: string, data: Partial<ProductInput>) => Promise<void>; // Fixed 'any'
  deleteProduct: (id: string) => Promise<void>;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'products'));
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(items);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'orders'), orderBy('date', 'desc'));
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      setOrders(items);
    });
    return () => unsub();
  }, []);

  const login = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const addToCart = (p: Product) => {
    setCart([...cart, p]);
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const clearCart = () => setCart([]);
  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const cartTotal = cart.reduce((acc, item) => acc + item.price, 0);

  const createOrder = async (orderData: Omit<Order, 'id'>) => {
    await addDoc(collection(db, 'orders'), orderData);
  };

  const addProduct = async (data: ProductInput) => {
    await addDoc(collection(db, 'products'), data);
  };

  const updateProduct = async (id: string, data: Partial<ProductInput>) => {
    await updateDoc(doc(db, 'products', id), data);
  };

  const deleteProduct = async (id: string) => {
    await deleteDoc(doc(db, 'products', id));
  };

  return (
    <StoreContext.Provider value={{
      user, loading, products, orders, cart,
      login, logout, addToCart, removeFromCart, clearCart,
      createOrder, addProduct, updateProduct, deleteProduct,
      cartTotal, isCartOpen, toggleCart
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};