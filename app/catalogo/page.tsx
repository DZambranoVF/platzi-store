'use client';

import { useState, useMemo } from 'react';
import { PRODUCTS } from '@/data/products';
import { motion } from 'framer-motion';
import ProductGrid from '@/components/catalog/ProductGrid';
import FilterSidebar from '@/components/catalog/FilterSidebar';

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState('todo');
  const [selectedColor, setSelectedColor] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = useMemo(() => {
    let products = PRODUCTS;

    // Category filter
    if (selectedCategory !== 'todo') {
      products = products.filter((p) => p.category === selectedCategory);
    }

    // Color filter
    if (selectedColor) {
      products = products.filter((p) =>
        p.variants.some((v) => v.color === selectedColor)
      );
    }

    // Price filter
    products = products.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Keep original order
        break;
    }

    return products;
  }, [selectedCategory, selectedColor, priceRange, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-12"
      >
        <h1 className="font-display font-bold text-5xl mb-4">Catálogo</h1>
        <p className="text-gray-400 max-w-2xl">
          Explora nuestra colección premium de merchandising para desarrolladores.
        </p>
      </motion.div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div>
          <FilterSidebar
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
          />
        </div>

        {/* Main */}
        <div className="lg:col-span-3">
          {/* Sort */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between items-center mb-6"
          >
            <p className="text-sm text-gray-400">
              Mostrando {filteredProducts.length} productos
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-platzi-muted border border-platzi-muted rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-platzi-green"
            >
              <option value="newest">Más nuevo</option>
              <option value="price-low">Menor precio</option>
              <option value="price-high">Mayor precio</option>
            </select>
          </motion.div>

          {/* Grid */}
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  );
}
