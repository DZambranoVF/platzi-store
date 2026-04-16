'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { motion } from 'framer-motion';

interface Props {
  product: Product;
}

const tabs = ['descripción', 'materiales', 'cuidados'];

export default function ProductTabs({ product }: Props) {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const content: Record<string, string> = {
    descripción: product.fullDescription,
    materiales: product.materials || 'Información no disponible',
    cuidados: product.careInstructions || 'Información no disponible',
  };

  return (
    <div className="border-t border-platzi-muted pt-8">
      {/* Tab buttons */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <motion.button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`capitalize pb-2 border-b-2 transition-colors text-sm font-semibold ${
              activeTab === tab
                ? 'border-platzi-green text-platzi-green'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab}
          </motion.button>
        ))}
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-gray-300 leading-relaxed max-w-2xl whitespace-pre-line"
      >
        {content[activeTab]}
      </motion.div>
    </div>
  );
}
