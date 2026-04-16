'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart } from 'lucide-react';
import { getFeaturedProducts } from '@/data/products';
import { formatCOP } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

export default function FeaturedProducts() {
  const products = getFeaturedProducts();
  const { addItem } = useCart();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <p className="text-platzi-green font-semibold text-sm mb-2">DESTACADO</p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4">
            Productos Destacados
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Las piezas que definen el estilo de la comunidad Platzi
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group relative rounded-lg overflow-hidden"
            >
              {/* Card Background */}
              <div className="relative bg-platzi-muted rounded-lg overflow-hidden aspect-square">
                {/* Image */}
                <img
                  src={product.variants[0].image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-platzi-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {/* Quick Actions */}
                  <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        addItem(product.id, product.variants[0].color, 'M', 1);
                      }}
                      className="w-full mx-4 py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full flex items-center justify-center gap-2 hover:shadow-glow-green transition-all"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Agregar
                    </motion.button>
                  </div>
                </div>

                {/* Wishlist */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute top-4 right-4 p-2 rounded-full bg-platzi-dark/80 hover:bg-platzi-pink text-white transition-colors z-10"
                >
                  <Heart className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Info */}
              <Link href={`/producto/${product.id}`}>
                <motion.div
                  className="pt-4 cursor-pointer group/info"
                  whileHover={{ x: 4 }}
                >
                  <h3 className="font-semibold text-white group-hover/info:text-platzi-green transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">{product.shortDescription}</p>
                  <p className="text-lg font-bold text-platzi-green">{formatCOP(product.price)}</p>

                  {/* Color preview */}
                  <div className="flex gap-2 mt-3">
                    {product.variants.map((variant) => (
                      <div
                        key={variant.color}
                        className="w-4 h-4 rounded-full border border-gray-600 hover:border-platzi-green transition-colors"
                        style={{ backgroundColor: variant.hex }}
                        title={variant.color}
                      />
                    ))}
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
