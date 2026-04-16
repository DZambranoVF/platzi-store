'use client';

import { useCart } from '@/context/CartContext';
import { formatCOP } from '@/lib/utils';

export default function CartSummary() {
  const { getCartTotal, getShippingCost, getTotalWithShipping } = useCart();

  const subtotal = getCartTotal();
  const shipping = getShippingCost();
  const total = getTotalWithShipping();

  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-between text-gray-300">
        <span>Subtotal</span>
        <span>{formatCOP(subtotal)}</span>
      </div>
      <div className="flex justify-between text-gray-300">
        <span>Envío</span>
        <span>{shipping === 0 ? '¡Gratis!' : formatCOP(shipping)}</span>
      </div>
      {shipping === 0 && (
        <p className="text-xs text-platzi-green italic">Envío gratis en compras mayores a $150.000</p>
      )}
      <div className="border-t border-platzi-muted pt-3 flex justify-between font-bold text-white">
        <span>Total</span>
        <span className="text-platzi-green text-lg">{formatCOP(total)}</span>
      </div>
    </div>
  );
}
