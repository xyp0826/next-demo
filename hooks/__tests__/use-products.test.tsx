import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';

import { useProducts } from '@/hooks/use-products';
import type { Product } from '@/types';

const fetchMock = jest.fn();

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
  };
}

const rows: Product[] = [
  {
    id: 'PRD-1',
    name: '测试商品',
    category: 'Electronics',
    price: 100,
    stock: 3,
    status: 'active',
    updatedAt: '2026-11-20T09:24:00.000Z',
  },
];

describe('useProducts', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    global.fetch = fetchMock as unknown as typeof fetch;
    fetchMock.mockResolvedValue({ ok: true, json: async () => rows } as Response);
  });

  it('category 为 all 时请求完整列表', async () => {
    const { result } = renderHook(() => useProducts('all'), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(fetchMock).toHaveBeenCalledWith('/api/products');
    expect(result.current.data).toEqual(rows);
  });

  it('指定分类时拼接查询参数', async () => {
    const { result } = renderHook(() => useProducts('Furniture'), { wrapper: createWrapper() });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(fetchMock).toHaveBeenCalledWith('/api/products?category=Furniture');
  });
});
