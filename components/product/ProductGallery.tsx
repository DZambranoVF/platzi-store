'use client';

import { useState } from 'react';
import { Product, ProductColor } from '@/types';
import { motion } from 'framer-motion';

interface Props {
  product: Product;
  selectedColor: ProductColor;
  onColorChange: (color: ProductColor) => void;
}

export default function ProductGallery({ product, selectedColor, onColorChange }: Props) {
  const currentVariant = product.variants.find((v) => v.color === selectedColor) ||
    product.variants[0];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const images = currentVariant.image
    ? [currentVariant.image, ...product.images.filter((img) => img !== currentVariant.image)]
    : product.images;

  return (
    <div className="space-y-4">
      {/* Main image */}
      <motion.div
        className="w-full aspect-square bg-platzi-muted rounded-lg overflow-hidden"
        key={selectedColor}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <img
          src={images[selectedImageIdx] || '/placeholder.png'}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Thumbnails */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((img, idx) => (
          <motion.button
            key={idx}
            onClick={() => setSelectedImageIdx(idx)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
              selectedImageIdx === idx
                ? 'border-platzi-green'
                : 'border-platzi-muted hover:border-platzi-green/50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </div>

      {/* Color selector */}
      <div>
        <p className="text-xs font-semibold text-gray-400 mb-3">COLORES DISPONIBLES</p>
        <div className="flex gap-3">
          {product.variants.map((variant) => (
            <motion.button
              key={variant.color}
              onClick={() => onColorChange(variant.color)}
              className={`w-10 h-10 rounded-lg border-2 transition-all ${
                selectedColor === variant.color
                  ? 'border-platzi-green shadow-glow-green scale-110'
                  : 'border-gray-600 hover:border-platzi-green'
              }`}
              style={{ backgroundColor: variant.hex }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={variant.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
