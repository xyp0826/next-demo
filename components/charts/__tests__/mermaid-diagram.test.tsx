import { render, screen, waitFor } from '@testing-library/react';
import mermaid from 'mermaid';

import { MermaidDiagram } from '@/components/charts/mermaid-diagram';

jest.mock('mermaid', () => ({
  __esModule: true,
  default: {
    initialize: jest.fn(),
    render: jest.fn(),
  },
}));

const mockedMermaid = jest.mocked(mermaid);

describe('MermaidDiagram', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('渲染成功后注入 SVG', async () => {
    mockedMermaid.render.mockResolvedValue({
      svg: '<svg data-testid="diagram"></svg>',
      diagramType: 'flowchart',
    } as Awaited<ReturnType<typeof mermaid.render>>);

    render(<MermaidDiagram chart="flowchart LR" ariaLabel="流程图示例" />);

    await waitFor(() =>
      expect(screen.getByRole('img', { name: '流程图示例' }).innerHTML).toContain('<svg'),
    );
    expect(mockedMermaid.initialize).toHaveBeenCalled();
    expect(mockedMermaid.render).toHaveBeenCalledWith(expect.stringMatching(/^mermaid-/), 'flowchart LR');
  });

  it('渲染失败时展示错误提示', async () => {
    mockedMermaid.render.mockRejectedValue(new Error('语法错误'));

    render(<MermaidDiagram chart="invalid" />);

    expect(await screen.findByRole('alert')).toHaveTextContent('图表渲染失败：语法错误');
  });
});
