export async function fetcher<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`请求失败 (${response.status} ${response.statusText})`);
  }

  return (await response.json()) as T;
}
