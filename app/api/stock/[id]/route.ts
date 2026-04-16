import { NextRequest, NextResponse } from 'next/server';
import { getProductById } from '@/data/products';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404, headers: CORS });
  }

  return NextResponse.json(
    {
      productId: product.id,
      name: product.name,
      inStock: product.inStock,
      stock: product.stock,
      status: product.stock === 0 ? 'agotado' : product.stock <= 5 ? 'últimas unidades' : 'disponible',
    },
    { headers: CORS }
  );
}
