import { PlusIcon } from '@heroicons/react/20/solid';
import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './button';

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'ghost', 'danger'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: {
    children: '按钮',
    variant: 'primary',
    size: 'md',
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: '删除' },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <PlusIcon className="h-4 w-4" aria-hidden="true" />
        新建报表
      </>
    ),
  },
};

export const Disabled: Story = {
  args: { disabled: true, children: '不可用' },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">
        小号
      </Button>
      <Button {...args} size="md">
        中号
      </Button>
      <Button {...args} size="lg">
        大号
      </Button>
    </div>
  ),
};
