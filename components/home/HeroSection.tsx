'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const floatingVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, delay: 0.4 },
    },
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-platzi-dark">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-glow-green rounded-full blur-3xl"
          animate={{
            x: [0, 40, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-32 right-20 w-80 h-80 bg-glow-pink rounded-full blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Main Title */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold tracking-tight leading-tight"
          >
            <span className="block text-5xl sm:text-7xl lg:text-8xl text-white mb-2">
              PLATZI
            </span>
            <span className="block text-5xl sm:text-7xl lg:text-8xl bg-gradient-to-r from-platzi-green to-platzi-pink bg-clip-text text-transparent">
              STORE
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto font-display font-semibold"
          >
            Viste el conocimiento
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto leading-relaxed"
          >
            Merchandising premium para la comunidad tech. Calidad que dura más que cualquier bootcamp.
            Úsalo en el trabajo, en el stream, en la vida.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <Link
              href="/catalogo"
              className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-platzi-green text-platzi-dark font-semibold hover:shadow-glow-green transition-all duration-300 hover:scale-105"
            >
              Explorar colección
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-platzi-green text-platzi-green font-semibold hover:bg-platzi-green/10 transition-all duration-300 hover:shadow-glow-green">
              Ver oferta
            </button>
          </motion.div>
        </motion.div>

        {/* Floating showcase elements */}
        <motion.div
          variants={floatingVariants}
          initial="hidden"
          animate="visible"
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {['Ropa', 'Accesorios', 'Stickers'].map((category, idx) => (
            <motion.div
              key={category}
              className="p-6 rounded-lg bg-platzi-muted/50 backdrop-blur border border-platzi-green/30 hover:border-platzi-green/80 hover:shadow-glow-green transition-all duration-300"
              whileHover={{ scale: 1.05, y: -10 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                delay: idx * 0.2,
                duration: 4,
                repeat: Infinity,
              }}
            >
              <div className="text-sm font-semibold text-platzi-green mb-2">{category}</div>
              <p className="text-xs text-gray-400">Descubre nuestras colecciones exclusivas</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
