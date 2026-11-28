import { fetcher } from '@/lib/fetcher';

const fetchMock = jest.fn();

describe('fetcher', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  it('返回解析后的 JSON', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ id: 1 }) } as Response);

    await expect(fetcher<{ id: number }>('/api/demo')).resolves.toEqual({ id: 1 });
  });

  it('响应非 2xx 时抛出带状态码的错误', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);

    await expect(fetcher('/api/demo')).rejects.toThrow(
      '请求失败 (500 Internal Server Error)',
    );
  });
});
