import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/data/products';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const q = searchParams.get('q');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');

  let results = [...PRODUCTS];

  if (category && category !== 'todo') {
    results = results.filter((p) => p.category === category);
  }

  if (featured === 'true') {
    results = results.filter((p) => p.featured === true);
  }

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }

  if (minPrice) {
    results = results.filter((p) => p.price >= parseInt(minPrice));
  }

  if (maxPrice) {
    results = results.filter((p) => p.price <= parseInt(maxPrice));
  }

  return NextResponse.json(
    {
      total: results.length,
      products: results,
    },
    { headers: CORS }
  );
}
