'use client';

import { Product } from '@/types';
import ProductCard from './ProductCard';
import { motion } from 'framer-motion';

interface Props {
  products: Product[];
  isLoading?: boolean;
}

export default function ProductGrid({ products, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-square bg-platzi-muted rounded-lg mb-4" />
            <div className="h-4 bg-platzi-muted rounded mb-2 w-2/3" />
            <div className="h-3 bg-platzi-muted rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <p className="text-gray-400 mb-4">No encontramos productos para tu búsqueda</p>
        <p className="text-sm text-gray-500">Intenta con otros filtros</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
