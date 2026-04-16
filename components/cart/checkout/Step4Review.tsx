'use client';

import { CheckoutFormData, CartItem } from '@/types';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { formatCOP } from '@/lib/utils';

interface Props {
  formData: CheckoutFormData;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export default function Step4Review({ formData, items, subtotal, shipping, total }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Order Items */}
      <div>
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-platzi-green" />
          Productos
        </h3>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center p-3 bg-platzi-muted/30 rounded-lg">
              <div>
                <p className="font-semibold text-white">{item.product?.name}</p>
                <p className="text-xs text-gray-400">
                  {item.selectedColor} {item.selectedSize && `• ${item.selectedSize}`} • x{item.quantity}
                </p>
              </div>
              <p className="font-bold text-platzi-green">{formatCOP(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="border-t border-platzi-muted pt-6 space-y-3">
        <div className="flex justify-between text-gray-300">
          <span>Subtotal</span>
          <span>{formatCOP(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Envío</span>
          <span>{shipping === 0 ? '¡Gratis!' : formatCOP(shipping)}</span>
        </div>
        <div className="border-t border-platzi-muted pt-3 flex justify-between font-bold text-white">
          <span>Total</span>
          <span className="text-2xl text-platzi-green">{formatCOP(total)}</span>
        </div>
      </div>

      {/* Personal Info */}
      <div>
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-platzi-green" />
          Datos Personales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-platzi-muted/30 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">Nombre</p>
            <p className="font-semibold text-white">{formData.step1.name}</p>
          </div>
          <div className="p-3 bg-platzi-muted/30 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">Email</p>
            <p className="font-semibold text-white">{formData.step1.email}</p>
          </div>
          <div className="p-3 bg-platzi-muted/30 rounded-lg">
            <p className="text-xs text-gray-400 mb-1">Teléfono</p>
            <p className="font-semibold text-white">{formData.step1.phone}</p>
          </div>
        </div>
      </div>

      {/* Address */}
      <div>
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-platzi-green" />
          Dirección de Envío
        </h3>
        <div className="p-4 bg-platzi-muted/30 rounded-lg">
          <p className="text-gray-300 leading-relaxed">
            <span className="block font-semibold text-white mb-1">
              {formData.step2.department}, {formData.step2.city}
            </span>
            {formData.step2.address}
            {formData.step2.complement && <span className="block mt-1 text-sm">{formData.step2.complement}</span>}
          </p>
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-platzi-green" />
          Método de Pago
        </h3>
        <div className="p-4 bg-platzi-muted/30 rounded-lg">
          <p className="text-gray-300">
            <span className="block font-semibold text-white mb-2">Tarjeta de Crédito</span>
            <span className="font-mono">**** **** **** {formData.step3.cardNumber.slice(-4)}</span>
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 bg-platzi-pink/10 border border-platzi-pink/30 rounded-lg">
        <p className="text-xs text-gray-300">
          Al confirmar tu pedido, aceptas nuestros términos de servicio y política de privacidad.
        </p>
      </div>
    </motion.div>
  );
}
