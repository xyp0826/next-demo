import { render, waitFor } from '@testing-library/react';

import { EChart } from '@/components/charts/echart';

const mockChart = {
  setOption: jest.fn(),
  resize: jest.fn(),
  dispose: jest.fn(),
  showLoading: jest.fn(),
  hideLoading: jest.fn(),
};

jest.mock('echarts', () => ({
  init: jest.fn(() => mockChart),
}));

describe('EChart', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('初始化图表并写入配置', async () => {
    const { unmount } = render(<EChart option={{ series: [] }} ariaLabel="测试图表" />);

    await waitFor(() => expect(mockChart.setOption).toHaveBeenCalled());

    expect(mockChart.setOption).toHaveBeenCalledWith({ series: [] }, { notMerge: true });

    unmount();
    expect(mockChart.dispose).toHaveBeenCalled();
  });

  it('按 loading 状态切换加载遮罩', async () => {
    const { rerender } = render(<EChart option={{ series: [] }} loading />);

    await waitFor(() => expect(mockChart.showLoading).toHaveBeenCalled());

    rerender(<EChart option={{ series: [] }} loading={false} />);
    await waitFor(() => expect(mockChart.hideLoading).toHaveBeenCalled());
  });

  it('使用自定义高度渲染容器', () => {
    const { container } = render(<EChart option={{}} height={200} className="my-chart" />);

    const element = container.firstElementChild as HTMLElement;
    expect(element).toHaveStyle({ height: '200px', width: '100%' });
    expect(element).toHaveClass('my-chart');
  });
});
