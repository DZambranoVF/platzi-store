'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProductById } from '@/data/products';
import { ProductColor } from '@/types';
import ProductGallery from '@/components/product/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo';
import ProductTabs from '@/components/product/ProductTabs';
import RelatedProducts from '@/components/product/RelatedProducts';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;
  const product = getProductById(productId);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    (product?.variants[0].color as ProductColor) || 'negro'
  );

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Producto no encontrado</h1>
        <p className="text-gray-400 mb-6">El producto que buscas no existe.</p>
        <Link
          href="/catalogo"
          className="inline-block px-6 py-3 bg-platzi-green text-platzi-dark font-semibold rounded-full hover:shadow-glow-green transition-all"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-platzi-green transition-colors">
          Inicio
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/catalogo" className="hover:text-platzi-green transition-colors">
          Catálogo
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-platzi-green">{product.name}</span>
      </div>

      {/* Product */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Gallery */}
        <ProductGallery
          product={product}
          selectedColor={selectedColor}
          onColorChange={setSelectedColor}
        />

        {/* Info */}
        <ProductInfo product={product} selectedColor={selectedColor} />
      </div>

      {/* Tabs */}
      <ProductTabs product={product} />

      {/* Related */}
      <RelatedProducts productId={productId} />
    </div>
  );
}
