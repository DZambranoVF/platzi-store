'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useEffect, useState, Suspense } from 'react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'PLZ-XXXX-XXXX';
  const [showConfetti, setShowConfetti] = useState(true);

  // Simulate confetti
  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      {/* Confetti */}
      {showConfetti &&
        Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="fixed w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              backgroundColor: ['#98CA3F', '#FF2D78', '#FFFFFF'][Math.floor(Math.random() * 3)],
            }}
            initial={{ y: -100, opacity: 1 }}
            animate={{ y: window.innerHeight + 100, opacity: 0 }}
            transition={{
              duration: Math.random() * 2 + 1,
              delay: Math.random() * 0.5,
            }}
          />
        ))}

      {/* Content */}
      <motion.div
        className="text-center max-w-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Icon */}
        <motion.div
          className="mb-6 inline-block"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <CheckCircle2 className="w-24 h-24 text-platzi-green" />
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-display font-bold text-5xl mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          ¡Pedido Confirmado!
        </motion.h1>

        {/* Message */}
        <motion.p
          className="text-xl text-gray-300 mb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Gracias por tu compra. Tu pedido ha sido procesado correctamente.
        </motion.p>

        {/* Order ID */}
        <motion.div
          className="inline-block px-6 py-3 bg-platzi-muted/50 rounded-lg border border-platzi-green/30 mb-8 mt-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-xs text-gray-400 mb-1">Número de Pedido</p>
          <p className="font-mono font-bold text-platzi-green text-lg">{orderId}</p>
        </motion.div>

        {/* Details */}
        <motion.div
          className="bg-platzi-muted/20 rounded-lg p-8 border border-platzi-muted mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-400 mb-2">Envío</p>
              <p className="font-semibold text-white">En Procesamiento</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-2">Entrega Estimada</p>
              <p className="font-semibold text-white">5-7 días hábiles</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-2">Rastreo</p>
              <p className="font-semibold text-platzi-green">Próximamente</p>
            </div>
          </div>
        </motion.div>

        {/* Info */}
        <motion.p
          className="text-gray-400 text-sm mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Te hemos enviado un email de confirmación con los detalles de tu pedido y información
          de envío.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            href="/catalogo"
            className="px-6 py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full hover:shadow-glow-green transition-all flex items-center justify-center gap-2"
          >
            Seguir comprando
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/"
            className="px-6 py-3 border border-platzi-green text-platzi-green font-semibold rounded-full hover:bg-platzi-green/10 transition-all"
          >
            Volver al inicio
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
