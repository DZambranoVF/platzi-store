import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { CheckoutProvider } from '@/context/CheckoutContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Platzi Store | Viste el Conocimiento',
  description: 'Tienda oficial de Platzi. Ropa, accesorios y merchandising premium para la comunidad tech.',
  openGraph: {
    title: 'Platzi Store',
    description: 'Tienda oficial de Platzi. Viste el conocimiento.',
    type: 'website',
    locale: 'es_CO',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-platzi-dark text-white flex flex-col min-h-screen">
        <CartProvider>
          <CheckoutProvider>
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </CheckoutProvider>
        </CartProvider>
      </body>
    </html>
  );
}
