import { NextResponse } from 'next/server';

import { products } from '@/lib/mock-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const data =
    category && category !== 'all'
      ? products.filter((product) => product.category === category)
      : products;

  return NextResponse.json(data);
}
