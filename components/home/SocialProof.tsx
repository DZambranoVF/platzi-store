'use client';

import { motion } from 'framer-motion';
import { Users, ShoppingBag, Zap } from 'lucide-react';

export default function SocialProof() {
  const stats = [
    {
      icon: Users,
      value: '5M+',
      label: 'Estudiantes en comunidad',
    },
    {
      icon: ShoppingBag,
      value: '50K+',
      label: 'Prendas vendidas',
    },
    {
      icon: Zap,
      value: '99%',
      label: 'Satisfacción',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {stats.map(({ icon: Icon, value, label }, idx) => (
          <motion.div
            key={label}
            className="text-center"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-platzi-muted mb-4 mx-auto"
              whileHover={{ scale: 1.1 }}
            >
              <Icon className="w-8 h-8 text-platzi-green" />
            </motion.div>
            <motion.h3
              className="text-4xl sm:text-5xl font-display font-bold text-white mb-2"
              animate={{
                textShadow: [
                  '0 0 0px rgba(152, 202, 63, 0)',
                  '0 0 20px rgba(152, 202, 63, 0.5)',
                  '0 0 0px rgba(152, 202, 63, 0)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {value}
            </motion.h3>
            <p className="text-gray-400">{label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
