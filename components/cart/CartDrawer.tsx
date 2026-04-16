'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatCOP } from '@/lib/utils';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import { useState } from 'react';

export default function CartDrawer() {
  const { state, removeItem, updateQuantity } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Drawer backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Drawer panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed right-0 top-0 h-screen w-full max-w-md bg-platzi-dark border-l border-platzi-muted z-50 flex flex-col overflow-hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-platzi-muted">
              <h2 className="font-display font-bold text-xl">Tu Carrito</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-platzi-muted rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Content */}
            {state.items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <ShoppingBag className="w-12 h-12 text-platzi-green/50 mb-4" />
                <p className="text-gray-400 mb-4">Tu carrito está vacío</p>
                <Link
                  href="/catalogo"
                  onClick={() => setIsOpen(false)}
                  className="text-platzi-green hover:underline flex items-center gap-2"
                >
                  Ir al catálogo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <>
                {/* Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {state.items.map((item) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onRemove={removeItem}
                      onUpdateQuantity={updateQuantity}
                    />
                  ))}
                </div>

                {/* Summary */}
                <div className="border-t border-platzi-muted p-6 space-y-4">
                  <CartSummary />

                  {/* CTAs */}
                  <div className="space-y-3">
                    <Link
                      href="/carrito"
                      onClick={() => setIsOpen(false)}
                      className="block w-full py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full text-center hover:shadow-glow-green transition-all"
                    >
                      Ir al carrito
                    </Link>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full py-3 border border-platzi-green text-platzi-green font-semibold rounded-full hover:bg-platzi-green/10 transition-all"
                    >
                      Continuar comprando
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button (exposed via hook or context if needed) */}
      <div className="hidden" id="cart-drawer-trigger" data-open={isOpen} data-setOpen={setIsOpen.toString()} />
    </>
  );
}
