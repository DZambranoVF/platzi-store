'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import CheckoutProgress from '@/components/cart/CheckoutProgress';
import Step1Personal from '@/components/cart/checkout/Step1Personal';
import Step2Address from '@/components/cart/checkout/Step2Address';
import Step3Payment from '@/components/cart/checkout/Step3Payment';
import Step4Review from '@/components/cart/checkout/Step4Review';
import CartSummary from '@/components/cart/CartSummary';
import { generateOrderId } from '@/lib/utils';

export default function CartPage() {
  const { state, clearCart, getCartTotal, getShippingCost, getTotalWithShipping } = useCart();
  const {
    currentStep,
    setCurrentStep,
    formData,
    updateStep1,
    updateStep2,
    updateStep3,
    canAdvance,
    reset,
  } = useCheckout();

  if (state.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Tu carrito está vacío</h1>
        <p className="text-gray-400 mb-8">
          Explora nuestros productos y añade algo que te guste.
        </p>
        <Link
          href="/catalogo"
          className="inline-block px-6 py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full hover:shadow-glow-green transition-all"
        >
          Ir al catálogo
        </Link>
      </div>
    );
  }

  const handleAdvance = () => {
    if (canAdvance(currentStep)) {
      setCurrentStep((currentStep + 1) as any);
    }
  };

  const handleConfirmOrder = () => {
    if (canAdvance(currentStep)) {
      // Simular creación de pedido
      const orderId = generateOrderId();
      clearCart();
      reset();
      // Redirigir a confirmación
      window.location.href = `/confirmacion?orderId=${orderId}`;
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as any);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12">
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-2 text-platzi-green hover:opacity-70 transition-opacity mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Link>
        <h1 className="font-display font-bold text-5xl">Checkout</h1>
      </div>

      {/* Progress */}
      <CheckoutProgress currentStep={currentStep} canAdvance={canAdvance} />

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main */}
        <div className="lg:col-span-2">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-platzi-muted/20 rounded-lg p-8 border border-platzi-muted"
          >
            {currentStep === 1 && (
              <Step1Personal data={formData.step1} onChange={updateStep1} />
            )}
            {currentStep === 2 && (
              <Step2Address data={formData.step2} onChange={updateStep2} />
            )}
            {currentStep === 3 && (
              <Step3Payment data={formData.step3} onChange={updateStep3} />
            )}
            {currentStep === 4 && (
              <Step4Review
                formData={formData}
                items={state.items}
                subtotal={getCartTotal()}
                shipping={getShippingCost()}
                total={getTotalWithShipping()}
              />
            )}
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex-1 py-3 border border-platzi-green text-platzi-green font-semibold rounded-full hover:bg-platzi-green/10 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Atrás
            </button>

            {currentStep < 4 ? (
              <motion.button
                whileHover={canAdvance(currentStep) ? { scale: 1.02 } : {}}
                whileTap={canAdvance(currentStep) ? { scale: 0.98 } : {}}
                onClick={handleAdvance}
                disabled={!canAdvance(currentStep)}
                className="flex-1 py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full hover:shadow-glow-green transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Continuar
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirmOrder}
                className="flex-1 py-3 bg-platzi-pink text-white font-semibold rounded-full hover:shadow-glow-pink transition-all flex items-center justify-center gap-2"
              >
                Confirmar Pedido
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:sticky lg:top-24 h-fit">
          <motion.div
            className="bg-platzi-muted/20 rounded-lg p-6 border border-platzi-muted"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="font-semibold text-white mb-6">Resumen de Pedido</h3>

            {/* Items */}
            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
              {state.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    {item.product?.name?.split(' ')[0]} x{item.quantity}
                  </span>
                  <span className="text-white font-semibold">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Summary */}
            <CartSummary />

            {/* Security badge */}
            <div className="mt-6 pt-6 border-t border-platzi-muted">
              <p className="text-xs text-gray-500 text-center">
                🔒 Transacción segura • Tus datos están protegidos
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
