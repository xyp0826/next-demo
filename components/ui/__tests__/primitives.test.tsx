import { render, screen } from '@testing-library/react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

describe('Card 家族', () => {
  it('渲染标题、描述、内容与页脚', () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>卡片标题</CardTitle>
          <CardDescription>卡片描述</CardDescription>
        </CardHeader>
        <CardContent>卡片内容</CardContent>
        <CardFooter>卡片页脚</CardFooter>
      </Card>,
    );

    expect(screen.getByTestId('card')).toHaveClass('rounded-2xl');
    expect(screen.getByRole('heading', { name: '卡片标题' })).toBeInTheDocument();
    expect(screen.getByText('卡片描述')).toBeInTheDocument();
    expect(screen.getByText('卡片内容')).toBeInTheDocument();
    expect(screen.getByText('卡片页脚')).toBeInTheDocument();
  });
});

describe('Badge', () => {
  it('按 variant 应用对应配色', () => {
    const { rerender } = render(<Badge variant="success">已连接</Badge>);

    expect(screen.getByText('已连接')).toHaveClass('bg-emerald-50');

    rerender(<Badge>默认</Badge>);
    expect(screen.getByText('默认')).toHaveClass('bg-slate-100');
  });
});
