'use client';

import { AuthProvider } from '@/lib/store/authStore';
import { CartProvider } from '@/lib/store/cartStore';
import { WishlistProvider } from '@/lib/store/wishlistStore';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}
