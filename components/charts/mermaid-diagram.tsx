'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

export interface MermaidDiagramProps {
  chart: string;
  className?: string;
  ariaLabel?: string;
}

export function MermaidDiagram({ chart, className, ariaLabel = '流程图' }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const id = `mermaid-${Math.random().toString(36).slice(2)}`;

    const render = async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            primaryColor: '#eef2ff',
            primaryTextColor: '#312e81',
            primaryBorderColor: '#a5b4fc',
            lineColor: '#94a3b8',
            fontSize: '14px',
          },
        });

        const { svg } = await mermaid.render(id, chart);
        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch (cause) {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : '图表渲染失败');
        }
      }
    };

    void render();

    return () => {
      cancelled = true;
    };
  }, [chart]);

  if (error) {
    return (
      <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">
        图表渲染失败：{error}
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className={cn('flex justify-center overflow-x-auto [&_svg]:h-auto [&_svg]:max-w-full', className)}
    />
  );
}
