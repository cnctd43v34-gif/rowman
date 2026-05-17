import './globals.css';
import type { Metadata } from 'next';
import { CartProvider } from '@/components/CartProvider';
import { CartDrawer } from '@/components/CartDrawer';

export const metadata: Metadata = {
  title: '+(I AM) ROWMAN™',
  description: 'Wear Purpose. Live Rowman. — Consciously crafted clinical clothing.',
  openGraph: {
    title: '+(I AM) ROWMAN™',
    description: 'Wear Purpose. Live Rowman.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-white">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
