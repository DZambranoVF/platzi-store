'use client';

import { CartItem as CartItemType } from '@/types';
import { motion } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';
import { formatCOP } from '@/lib/utils';

interface Props {
  item: CartItemType;
  onRemove: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export default function CartItem({ item, onRemove, onUpdateQuantity }: Props) {
  return (
    <motion.div
      className="flex gap-4 pb-4 border-b border-platzi-muted"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
    >
      {/* Image */}
      <div className="w-20 h-20 bg-platzi-muted rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.product?.variants[0].image || '/placeholder.png'}
          alt={item.product?.name || 'Producto'}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col">
        <h4 className="font-semibold text-sm text-white mb-1">
          {item.product?.name || 'Producto'}
        </h4>
        <p className="text-xs text-gray-400 capitalize mb-2">
          {item.selectedColor} {item.selectedSize && `· ${item.selectedSize}`}
        </p>
        <p className="text-sm font-bold text-platzi-green">{formatCOP(item.price)}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex flex-col items-end justify-between">
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          onClick={() => onRemove(item.id)}
          className="p-1 hover:bg-platzi-muted rounded transition-colors"
        >
          <X className="w-4 h-4 text-gray-400 hover:text-platzi-pink" />
        </motion.button>

        {/* Quantity */}
        <div className="flex items-center gap-2 bg-platzi-muted rounded px-2 py-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="p-0.5 hover:text-platzi-green transition-colors"
          >
            <Minus className="w-3 h-3" />
          </motion.button>
          <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-0.5 hover:text-platzi-green transition-colors"
          >
            <Plus className="w-3 h-3" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
