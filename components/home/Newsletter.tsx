'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative rounded-2xl overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-platzi-green/20 via-platzi-pink/20 to-platzi-green/20 blur-3xl" />

        {/* Content */}
        <div className="relative z-10 px-8 sm:px-12 py-16 bg-platzi-darker/50 backdrop-blur border border-platzi-green/30">
          <div className="text-center">
            <motion.h2
              className="font-display font-bold text-3xl sm:text-4xl mb-4"
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Únete al Drop List
            </motion.h2>

            <motion.p
              className="text-gray-400 mb-8 max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Recibe notificaciones de nuevas colecciones, ofertas exclusivas y acceso early-bird a
              los drops.
            </motion.p>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-full bg-platzi-muted border border-platzi-green/30 text-white placeholder-gray-500 focus:outline-none focus:border-platzi-green focus:shadow-glow-green transition-all"
                disabled={submitted}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 rounded-full bg-platzi-green text-platzi-dark font-semibold flex items-center justify-center gap-2 hover:shadow-glow-green transition-all disabled:opacity-50"
                disabled={submitted}
              >
                {submitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    ¡Listo!
                  </>
                ) : (
                  <>
                    Suscribir
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </motion.form>

            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-platzi-green text-sm mt-4"
              >
                ✓ Gracias por tu interés. Revisa tu email.
              </motion.p>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
