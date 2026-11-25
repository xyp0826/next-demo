import type { Meta, StoryObj } from '@storybook/react';

import { buildRevenueOption } from '@/lib/chart-options';
import { revenueByRange } from '@/lib/mock-data';

import { EChart } from './echart';

const meta = {
  title: 'Charts/EChart',
  component: EChart,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    option: buildRevenueOption(revenueByRange['30d']),
    height: 320,
    ariaLabel: '营收与订单量趋势图',
  },
  argTypes: {
    option: { control: false },
    height: { control: 'number' },
  },
} satisfies Meta<typeof EChart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Revenue: Story = {};

export const Loading: Story = {
  args: { loading: true },
};

export const Compact: Story = {
  args: { height: 200 },
};
