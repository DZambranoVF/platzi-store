'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FilterSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedColor?: string;
  onColorChange?: (color: string) => void;
  priceRange?: [number, number];
  onPriceChange?: (range: [number, number]) => void;
}

const categories = [
  { id: 'todo', label: 'Todo' },
  { id: 'ropa', label: 'Ropa' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'stickers', label: 'Stickers' },
];

const colors = [
  { id: 'negro', label: 'Negro', hex: '#0A0A0A' },
  { id: 'blanco', label: 'Blanco', hex: '#FFFFFF' },
  { id: 'verde', label: 'Verde', hex: '#98CA3F' },
  { id: 'gris', label: 'Gris', hex: '#808080' },
];

export default function FilterSidebar({
  selectedCategory,
  onCategoryChange,
  selectedColor,
  onColorChange,
  priceRange,
  onPriceChange,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    color: true,
    price: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <motion.div
      className="bg-platzi-muted/30 rounded-lg p-6 border border-platzi-muted h-fit"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="font-display font-bold text-lg mb-6">Filtros</h3>

      {/* Category */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between py-2 text-sm font-semibold hover:text-platzi-green transition-colors"
        >
          <span>Categoría</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.category ? 'rotate-180' : ''
            }`}
          />
        </button>

        {expandedSections.category && (
          <div className="mt-3 space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={cat.id}
                  checked={selectedCategory === cat.id}
                  onChange={() => onCategoryChange(cat.id)}
                  className="w-4 h-4 accent-platzi-green"
                />
                <span className="text-sm text-gray-400 hover:text-white transition-colors">
                  {cat.label}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color */}
      {onColorChange && (
        <div className="mb-6">
          <button
            onClick={() => toggleSection('color')}
            className="w-full flex items-center justify-between py-2 text-sm font-semibold hover:text-platzi-green transition-colors"
          >
            <span>Color</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.color ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expandedSections.color && (
            <div className="mt-3 space-y-2">
              {colors.map((color) => (
                <div key={color.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id={`color-${color.id}`}
                    checked={selectedColor === color.id}
                    onChange={() =>
                      onColorChange(selectedColor === color.id ? '' : color.id)
                    }
                    className="w-4 h-4 accent-platzi-green"
                  />
                  <div
                    className="w-6 h-6 rounded-full border-2 border-gray-600 hover:border-platzi-green transition-colors"
                    style={{ backgroundColor: color.hex }}
                    title={color.label}
                  />
                  <label
                    htmlFor={`color-${color.id}`}
                    className="text-sm text-gray-400 cursor-pointer hover:text-white transition-colors"
                  >
                    {color.label}
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price Range */}
      {onPriceChange && priceRange && (
        <div>
          <button
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between py-2 text-sm font-semibold hover:text-platzi-green transition-colors"
          >
            <span>Precio</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedSections.price ? 'rotate-180' : ''
              }`}
            />
          </button>

          {expandedSections.price && (
            <div className="mt-3 space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Mín: ${priceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) =>
                    onPriceChange([Number(e.target.value), priceRange[1]])
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Máx: ${priceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) =>
                    onPriceChange([priceRange[0], Number(e.target.value)])
                  }
                  className="w-full"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
