import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { RangeSelect } from '@/components/ui/range-select';

describe('RangeSelect', () => {
  it('展示当前选中项', () => {
    render(<RangeSelect value="30d" onChange={jest.fn()} />);

    expect(screen.getByRole('button', { name: /近 30 天/ })).toBeInTheDocument();
  });

  it('选择其他范围时回调新的值', async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(<RangeSelect value="7d" onChange={onChange} />);
    await user.click(screen.getByRole('button', { name: /近 7 天/ }));
    await user.click(await screen.findByRole('option', { name: '近 90 天' }));

    expect(onChange).toHaveBeenCalledWith('90d');
  });
});
