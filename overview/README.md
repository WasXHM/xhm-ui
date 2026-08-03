# XHM UI Overview

组件库的演示与 API 参考站点。页面直接引用 `src` 中的组件实现，用于核对真实交互、公开导出和当前版本限制。

## 本地运行

```bash
npm install --legacy-peer-deps --ignore-scripts
npm run overview
```

安装参数用于兼容项目的 React 17 依赖树，并跳过已经过时的 `node-sass` / Husky 安装脚本；Overview 构建由 Dart Sass 完成。

默认地址为 `http://127.0.0.1:8457/xhm-ui-overview/`。

## 生产构建

```bash
npm run build:overview
```

构建结果位于 `dist/overview-dist`。站点基路径为 `/xhm-ui-overview/`，生产环境需要把未知页面路径回退到 `index.html`；构建同时生成 `404.html`，便于静态托管处理深层链接。

## 内容结构

- `src/data/componentCatalog.js`：组件名称、分类、路径、导出和摘要的唯一数据源。
- `src/modules/routes.js`：将清单条目映射到文档页，并按页面拆包。
- `src/components/DemoPage.js`：概述、功能 Demo 与 Options/API 的统一页面骨架。
- `src/components/SampleBox.js`：真实预览、说明、多文件代码和复制功能。
- `src/components/PropsTable.js`：语义化 API 表格。
- `src/modules/additional/index.js`：此前缺少页面的小型组件与工具组件文档。

新增组件时，应先补充中央清单，再提供至少一个可操作示例和与源码一致的 Options。尚未实现或存在限制的能力需明确说明，不应把历史设想写成可用 API。
