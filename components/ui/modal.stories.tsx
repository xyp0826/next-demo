import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import { Button } from './button';
import { Modal } from './modal';

function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="发布新报表"
        description="发布后，团队成员将收到通知。"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setOpen(false)}>确认发布</Button>
          </>
        }
      >
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-slate-500">数据范围</dt>
            <dd className="mt-1 font-medium text-slate-900">近 30 天</dd>
          </div>
          <div>
            <dt className="text-slate-500">图表数量</dt>
            <dd className="mt-1 font-medium text-slate-900">6 个</dd>
          </div>
        </dl>
      </Modal>
    </>
  );
}

const meta = {
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg', 'xl'] },
  },
  args: {
    open: false,
    onClose: () => {},
    title: '发布新报表',
    description: '发布后，团队成员将收到通知。',
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ModalDemo />,
};
