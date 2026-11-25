'use client';

import { ArrowsRightLeftIcon } from '@heroicons/react/24/outline';

import { Button, Modal } from '@xiaoyuepeng/ui';

import { MermaidDiagram } from '@/components/charts/mermaid-diagram';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { architectureDiagram, dataFlowDiagram } from '@/lib/diagrams';
import { useDashboardStore } from '@/stores/dashboard-store';

export function ArchitectureCard() {
  const isOpen = useDashboardStore((state) => state.architectureDialogOpen);
  const openDialog = useDashboardStore((state) => state.openArchitectureDialog);
  const closeDialog = useDashboardStore((state) => state.closeArchitectureDialog);

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>系统架构</CardTitle>
          <CardDescription>Mermaid 渲染的数据流与状态管理协作</CardDescription>
        </div>
        <Button
          variant="default"
          size="small"
          icon={<ArrowsRightLeftIcon className="h-4 w-4" aria-hidden="true" />}
          onClick={openDialog}
        >
          查看数据流
        </Button>
      </CardHeader>

      <CardContent className="flex flex-1 items-center justify-center">
        <MermaidDiagram
          chart={architectureDiagram}
          ariaLabel="Next.js 数据看板系统架构图"
          className="w-full"
        />
      </CardContent>

      <Modal
        open={isOpen}
        onCancel={closeDialog}
        title="数据流时序"
        footer={
          <Button variant="default" onClick={closeDialog}>
            关闭
          </Button>
        }
      >
        <p className="mb-3 text-sm text-slate-500">Zustand、React Query 与 SWR 在页面中的协作方式</p>
        <MermaidDiagram chart={dataFlowDiagram} ariaLabel="数据流时序图" />
      </Modal>
    </Card>
  );
}
