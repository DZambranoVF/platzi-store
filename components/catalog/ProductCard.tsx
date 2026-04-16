'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { formatCOP } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();

  return (
    <motion.div
      className="group"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative bg-platzi-muted rounded-lg overflow-hidden aspect-square mb-4">
        {/* Image */}
        <img
          src={product.variants[0].image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-platzi-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                addItem(product.id, product.variants[0].color, product.sizes?.[0], 1);
              }}
              className="w-4/5 py-2.5 bg-platzi-green text-platzi-dark font-semibold rounded-full flex items-center justify-center gap-2 hover:shadow-glow-green transition-all text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              Agregar
            </motion.button>
          </div>
        </div>
      </div>

      {/* Info */}
      <Link href={`/producto/${product.id}`}>
        <motion.div whileHover={{ x: 2 }}>
          <h3 className="font-semibold text-sm text-white group-hover:text-platzi-green transition-colors mb-1">
            {product.name}
          </h3>
          <p className="text-xs text-gray-400 mb-2 line-clamp-1">
            {product.shortDescription}
          </p>
          <p className="text-lg font-bold text-platzi-green">{formatCOP(product.price)}</p>

          {/* Color preview */}
          <div className="flex gap-1.5 mt-2">
            {product.variants.slice(0, 3).map((variant) => (
              <div
                key={variant.color}
                className="w-3.5 h-3.5 rounded-full border border-gray-600 hover:border-platzi-green transition-colors"
                style={{ backgroundColor: variant.hex }}
                title={variant.color}
              />
            ))}
            {product.variants.length > 3 && (
              <div className="w-3.5 h-3.5 rounded-full border border-gray-600 flex items-center justify-center text-[8px] text-gray-500">
                +
              </div>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
