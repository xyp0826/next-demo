import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Providers } from './providers';
import './globals.css';
import '@xiaoyuepeng/ui/style.css';

export const metadata: Metadata = {
  title: '运营数据看板 | React + Next.js Starter',
  description:
    '基于 Next.js、Tailwind CSS、Headless UI、ECharts、Mermaid、Zustand、React Query 与 SWR 的数据看板示例。',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
