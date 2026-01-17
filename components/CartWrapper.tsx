'use client';

import dynamic from 'next/dynamic';

// Import CartSidebar dynamically with SSR disabled
// This prevents the "window is not defined" error from Paystack
const CartSidebar = dynamic(() => import('@/components/CartSidebar'), {
  ssr: false,
});

export default function CartWrapper() {
  return <CartSidebar />;
}