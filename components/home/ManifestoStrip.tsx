'use client';

import { motion } from 'framer-motion';

export default function ManifestoStrip() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-r from-platzi-dark via-platzi-darker to-platzi-dark overflow-hidden">
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      >
        <div className="absolute inset-0 bg-glow-green" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-tight"
        >
          <span className="block text-white mb-4">Aprende.</span>
          <span className="block text-platzi-green mb-4">Construye.</span>
          <span className="block text-white">Úsalo.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto"
        >
          Cada prenda cuenta una historia. Tu uniforme de desarrollador. Tu comunidad. Tu identidad.
        </motion.p>
      </div>
    </section>
  );
}
