'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shirt, Package, Sticker } from 'lucide-react';

export default function QuickCategories() {
  const categories = [
    {
      name: 'Ropa',
      href: '/catalogo?categoria=ropa',
      icon: Shirt,
      color: 'from-platzi-green/20 to-platzi-green/5',
    },
    {
      name: 'Accesorios',
      href: '/catalogo?categoria=accesorios',
      icon: Package,
      color: 'from-platzi-pink/20 to-platzi-pink/5',
    },
    {
      name: 'Stickers',
      href: '/catalogo?categoria=stickers',
      icon: Sticker,
      color: 'from-blue-500/20 to-blue-500/5',
    },
  ];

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
        <motion.h2
          variants={itemVariants}
          className="font-display font-bold text-4xl text-center mb-12"
        >
          Explora por Categoría
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map(({ name, href, icon: Icon, color }) => (
            <motion.div
              key={name}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <Link
                href={href}
                className={`block p-8 rounded-lg bg-gradient-to-br ${color} border border-platzi-muted hover:border-platzi-green transition-all duration-300 group`}
              >
                <Icon className="w-8 h-8 text-platzi-green mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-lg text-white group-hover:text-platzi-green transition-colors">
                  {name}
                </h3>
                <p className="text-sm text-gray-400 mt-2">
                  Descubre nuestras {name.toLowerCase()}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
