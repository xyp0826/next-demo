import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';

import type { RangeKey } from '@/types';

import { RangeSelect } from './range-select';

function RangeSelectDemo({ initialValue = '7d' }: { initialValue?: RangeKey }) {
  const [value, setValue] = useState<RangeKey>(initialValue);

  return (
    <div className="flex items-center gap-3">
      <RangeSelect value={value} onChange={setValue} />
      <span className="text-sm text-slate-500">当前：{value}</span>
    </div>
  );
}

const meta = {
  title: 'UI/RangeSelect',
  component: RangeSelect,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    value: { control: 'inline-radio', options: ['7d', '30d', '90d'] },
  },
  args: {
    value: '7d',
    onChange: () => {},
  },
} satisfies Meta<typeof RangeSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <RangeSelectDemo />,
};

export const ThirtyDays: Story = {
  render: () => <RangeSelectDemo initialValue="30d" />,
};
