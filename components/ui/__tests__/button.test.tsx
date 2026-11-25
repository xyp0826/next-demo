import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>保存</Button>);

    expect(screen.getByRole('button', { name: '保存' })).toBeInTheDocument();
  });

  it('applies the requested variant classes', () => {
    render(<Button variant="danger">删除</Button>);

    expect(screen.getByRole('button', { name: '删除' })).toHaveClass('bg-rose-600');
  });

  it('calls onClick when pressed', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(<Button onClick={onClick}>提交</Button>);

    await user.click(screen.getByRole('button', { name: '提交' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup();
    const onClick = jest.fn();
    render(
      <Button disabled onClick={onClick}>
        提交
      </Button>,
    );

    await user.click(screen.getByRole('button', { name: '提交' }));

    expect(onClick).not.toHaveBeenCalled();
  });
});
