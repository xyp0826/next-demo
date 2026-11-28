import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ProductsCard } from '@/components/dashboard/products-card';
import { useProducts } from '@/hooks/use-products';
import type { Product } from '@/types';

jest.mock('@/hooks/use-products', () => ({ useProducts: jest.fn() }));
jest.mock('@xiaoyuepeng/ui', () => {
  const actual = jest.requireActual('@xiaoyuepeng/ui');
  return { ...actual, message: { success: jest.fn() } };
});

const mockedUseProducts = jest.mocked(useProducts);
const mockedMessage = jest.requireMock('@xiaoyuepeng/ui').message as { success: jest.Mock };

const products: Product[] = [
  {
    id: 'PRD-1',
    name: 'Aero 无线降噪耳机',
    category: 'Electronics',
    price: 249,
    stock: 128,
    status: 'active',
    updatedAt: '2026-11-20T09:24:00.000Z',
  },
  {
    id: 'PRD-2',
    name: 'Canvas 双肩背包',
    category: 'Accessories',
    price: 119,
    stock: 0,
    status: 'archived',
    updatedAt: '2026-11-15T13:07:00.000Z',
  },
];

function mockProducts(overrides: Record<string, unknown> = {}) {
  mockedUseProducts.mockReturnValue({
    data: products,
    isPending: false,
    isError: false,
    refetch: jest.fn(),
    isFetching: false,
    ...overrides,
  } as unknown as ReturnType<typeof useProducts>);
}

describe('ProductsCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('以表格形式渲染商品、价格、库存与状态', () => {
    mockProducts();
    render(<ProductsCard />);

    expect(screen.getByText('Aero 无线降噪耳机')).toBeInTheDocument();
    expect(screen.getByText('$249')).toBeInTheDocument();
    expect(screen.getByText('128')).toBeInTheDocument();
    expect(screen.getByText('在售')).toBeInTheDocument();
    expect(screen.getByText('已归档')).toBeInTheDocument();
    expect(screen.getByText('共 2 件商品 · 全部')).toBeInTheDocument();
  });

  it('切换分类时携带新的筛选条件', async () => {
    mockProducts();
    const user = userEvent.setup();

    render(<ProductsCard />);
    await user.click(screen.getByRole('button', { name: '电子产品' }));

    expect(mockedUseProducts).toHaveBeenLastCalledWith('Electronics');
    expect(screen.getByText('共 2 件商品 · 电子产品')).toBeInTheDocument();
  });

  it('点击刷新时触发 refetch 并提示成功', async () => {
    const refetch = jest.fn();
    mockProducts({ refetch });
    const user = userEvent.setup();

    render(<ProductsCard />);
    await user.click(screen.getByRole('button', { name: '刷新商品列表' }));

    expect(refetch).toHaveBeenCalledTimes(1);
    expect(mockedMessage.success).toHaveBeenCalledWith('商品列表已刷新');
  });

  it('请求失败时展示错误提示', () => {
    mockProducts({ data: undefined, isError: true });
    render(<ProductsCard />);

    expect(screen.getByRole('alert')).toHaveTextContent('商品列表加载失败');
  });

  it('空数据时展示空状态文案', () => {
    mockProducts({ data: [] });
    render(<ProductsCard />);

    expect(screen.getByText('该分类下暂无商品。')).toBeInTheDocument();
  });
});
