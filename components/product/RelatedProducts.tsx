'use client';

import { getRelatedProducts } from '@/data/products';
import ProductCard from '@/components/catalog/ProductCard';
import { motion } from 'framer-motion';

interface Props {
  productId: string;
}

export default function RelatedProducts({ productId }: Props) {
  const related = getRelatedProducts(productId, 4);

  if (related.length === 0) return null;

  return (
    <motion.div
      className="mt-20 pt-20 border-t border-platzi-muted"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="font-display font-bold text-3xl mb-8">Productos Relacionados</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </motion.div>
  );
}
