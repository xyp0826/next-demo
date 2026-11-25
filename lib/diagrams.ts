export const architectureDiagram = `flowchart LR
  U["浏览器 / Client"] --> N["Next.js App Router"]
  N --> RSC["Server Components"]
  N --> C["Client Components"]
  C --> Z["Zustand 本地状态"]
  C --> RQ["React Query 缓存"]
  C --> SWR["SWR 轮询"]
  RQ --> API["Route Handlers"]
  SWR --> API
  API --> M["Mock 数据源"]
  C --> V["ECharts / Mermaid 可视化"]
  RSC --> V
`;

export const dataFlowDiagram = `sequenceDiagram
  autonumber
  participant UI as 看板组件
  participant RQ as React Query
  participant SWR as SWR
  participant API as /api 路由
  participant ST as Zustand

  UI->>ST: 选择时间范围
  ST-->>UI: 更新图表数据
  UI->>RQ: 请求商品列表
  RQ->>API: GET /api/products
  API-->>RQ: 商品数据
  RQ-->>UI: 渲染表格
  loop 每 5 秒
    UI->>SWR: 订阅实时指标
    SWR->>API: GET /api/metrics
    API-->>SWR: 最新快照
    SWR-->>UI: 更新指标卡
  end
`;
