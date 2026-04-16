'use client';

import { useState } from 'react';
import { Product, ProductColor, ProductSize } from '@/types';
import { formatCOP } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ShoppingBag, Zap } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

interface Props {
  product: Product;
  selectedColor: ProductColor;
}

export default function ProductInfo({ product, selectedColor }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<ProductSize | undefined>(
    product.sizes?.[1] || undefined
  );
  const { addItem } = useCart();

  const currentVariant = product.variants.find((v) => v.color === selectedColor);
  const availableSizes = currentVariant?.availableSizes || product.sizes || [];

  const handleAddToCart = () => {
    addItem(product.id, selectedColor, selectedSize, quantity);
  };

  return (
    <div className="space-y-8">
      {/* Title & Price */}
      <div>
        <motion.h1
          className="font-display font-bold text-5xl mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {product.name}
        </motion.h1>
        <p className="text-gray-400 mb-4">{product.shortDescription}</p>
        <motion.p
          className="text-4xl font-bold text-platzi-green"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {formatCOP(product.price)}
        </motion.p>
      </div>

      {/* Size selector */}
      {availableSizes.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-3">TALLA</p>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <motion.button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm transition-all ${
                  selectedSize === size
                    ? 'border-platzi-green bg-platzi-green/10 text-platzi-green'
                    : 'border-platzi-muted text-gray-400 hover:border-platzi-green'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {size}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <p className="text-xs font-semibold text-gray-400 mb-3">CANTIDAD</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center border border-platzi-green rounded-lg overflow-hidden">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 py-2 text-platzi-green hover:bg-platzi-green/10"
            >
              −
            </motion.button>
            <span className="px-6 py-2 font-semibold text-white border-l border-r border-platzi-green/30">
              {quantity}
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuantity(quantity + 1)}
              className="px-4 py-2 text-platzi-green hover:bg-platzi-green/10"
            >
              +
            </motion.button>
          </div>
        </div>
      </div>

      {/* CTAs */}
      <div className="space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full py-4 bg-platzi-green text-platzi-dark font-bold rounded-full flex items-center justify-center gap-3 hover:shadow-glow-green transition-all text-lg"
        >
          <ShoppingBag className="w-6 h-6" />
          Agregar al carrito
        </motion.button>

        <Link href="/carrito" className="block">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 border-2 border-platzi-pink text-platzi-pink font-bold rounded-full flex items-center justify-center gap-3 hover:bg-platzi-pink/10 transition-all text-lg"
          >
            <Zap className="w-6 h-6" />
            Comprar ahora
          </motion.button>
        </Link>
      </div>

      {/* Info Pills */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-platzi-muted/50 rounded-lg text-center">
          <p className="text-xs text-gray-400 mb-1">Envío</p>
          <p className="text-sm font-semibold">Gratis desde $150k</p>
        </div>
        <div className="p-3 bg-platzi-muted/50 rounded-lg text-center">
          <p className="text-xs text-gray-400 mb-1">Devolución</p>
          <p className="text-sm font-semibold">30 días</p>
        </div>
      </div>
    </div>
  );
}
