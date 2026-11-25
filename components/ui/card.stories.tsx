import type { Meta, StoryObj } from '@storybook/react';

import { Badge } from './badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';

const meta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: 'w-80',
    children: (
      <>
        <CardHeader>
          <CardTitle>营收趋势</CardTitle>
          <CardDescription>近 7 天累计 $96,420</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-600">
            Card 由 Header / Title / Description / Content / Footer 组合而成，适用于看板与详情页。
          </p>
        </CardContent>
        <CardFooter>
          <Badge variant="success">已更新</Badge>
          <span className="text-xs text-slate-400">2 分钟前</span>
        </CardFooter>
      </>
    ),
  },
};

export const WithTable: Story = {
  args: {
    className: 'w-[420px]',
    children: (
      <>
        <CardHeader>
          <CardTitle>商品列表</CardTitle>
          <CardDescription>React Query 缓存 · GET /api/products</CardDescription>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs text-slate-500">
                <th className="pb-2 font-medium">商品</th>
                <th className="pb-2 font-medium">状态</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2">Aero 无线降噪耳机</td>
                <td className="py-2">
                  <Badge variant="success">在售</Badge>
                </td>
              </tr>
              <tr>
                <td className="py-2">Halo 人体工学椅</td>
                <td className="py-2">
                  <Badge variant="warning">草稿</Badge>
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </>
    ),
  },
};
