import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';

function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="确认删除" description="该操作不可撤销">
        <p>弹窗内容</p>
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('renders nothing while closed', () => {
    render(<Modal open={false} onClose={jest.fn()} title="标题" />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens with title and content', async () => {
    const user = userEvent.setup();
    render(<ModalDemo />);

    await user.click(screen.getByRole('button', { name: '打开弹窗' }));

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('确认删除')).toBeInTheDocument();
    expect(screen.getByText('该操作不可撤销')).toBeInTheDocument();
    expect(screen.getByText('弹窗内容')).toBeInTheDocument();
  });

  it('calls onClose when the close button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(
      <Modal open onClose={onClose} title="设置">
        <p>内容</p>
      </Modal>,
    );

    await user.click(screen.getByRole('button', { name: '关闭' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
