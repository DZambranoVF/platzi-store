import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/data/products';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET() {
  const categoryCounts = PRODUCTS.reduce(
    (acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );

  const categories = [
    { id: 'todo', label: 'Todo', count: PRODUCTS.length },
    { id: 'ropa', label: 'Ropa', count: categoryCounts['ropa'] || 0 },
    { id: 'accesorios', label: 'Accesorios', count: categoryCounts['accesorios'] || 0 },
    { id: 'stickers', label: 'Stickers', count: categoryCounts['stickers'] || 0 },
  ];

  return NextResponse.json({ categories }, { headers: CORS });
}
