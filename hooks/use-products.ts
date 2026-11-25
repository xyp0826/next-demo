'use client';

import { useQuery } from '@tanstack/react-query';

import { fetcher } from '@/lib/fetcher';
import type { Product } from '@/types';

export function useProducts(category: string = 'all') {
  const query = category === 'all' ? '' : `?category=${encodeURIComponent(category)}`;

  return useQuery({
    queryKey: ['products', category],
    queryFn: () => fetcher<Product[]>(`/api/products${query}`),
    staleTime: 60_000,
  });
}
