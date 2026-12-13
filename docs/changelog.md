---
title: 更新日志
order: 3
toc: content
---

# 更新日志

## gz-cli-front 1.0.7 - 2026-12-13

- 内置模板支持[统一端口部署](/getting-started/deployment)。主应用使用 `/`，子应用默认按项目名部署到 `/项目名/`。本地开发和 Mock 仍使用 `/`。
- 内置主、子应用接入资源更新提醒。新版本上线后可选择立即刷新，或先保存工作再刷新。
- 修复自动安装依赖时的终端闪烁。安装期间显示日志和耗时，失败后可在保留的项目目录中重试。
- 修复子应用生产构建加载共享依赖时可能出现的 `default is not a function` 和 `require is not defined`。已有项目可同步 `scripts/micro-app-runtime.ts` 并重新构建。

## gz-cli-front 1.0.6 - 2026-11-18

- 内置主应用支持多标签路由同步、最近使用的面板保活和关闭时的资源清理，完善登录回跳和异常恢复。

## gz-cli-front 1.0.5 - 2026-11-11

- 更新内置微应用模板：关闭时清理 React Root、Router、请求和会话状态，降低反复打开关闭页面时的资源累积风险。
- 生产构建使用稳定 URL 的共享依赖运行时，保留 React、AntD、ECharts 库级分包及 JS/CSS 分类输出；新增构建产物校验脚本。
- 生产业务动态导入会内联到页面 IIFE，已有项目迁移时需评估原有路由分包；部署须包含同次构建的完整 `dist/`。
- 模板更新仅影响新生成的项目，已有项目需手动同步相关代码和构建配置。

## gz-cli-front 1.0.2 - 2026-10-16

- `gz-cli-front` 新增 `gz-cli init --internal`（简写 `-i`），使用随 CLI 发布的微应用模板，无需访问 GitHub；依赖安装仍需可用的 npm 源。

## gg-cli-template-micro-app - 2026-10-15

- 模板升级 `gz-pc@0.2` 和 `gz-ui-web`。
- 模板增加开发阶段的壳子能力。

## gz-pc 0.2.0 - 2026-10-15

- 反馈组件依赖由 `@chenhui996/gg-ui` 切换为 `gz-ui-web`，宿主需使用 React 19 和 `gz-ui-web@^1.0.1`。
- 新增实例级配置 `preserveNumberPrecision`（默认关闭），可通过 `configureGzFetch` 全局开启；超出安全范围的整数和转换时会丢失精度的小数保留为原始字符串，普通数字与已有字符串不变。
- 精度保护同时适用于成功和 HTTP 错误响应；显式文本和 Blob 下载不参与转换。

## gz-cli-front 1.0.1 - 2026-10-15

- 新增 `gz-cli` 主命令，支持 `gz-cli init` 和 `gz-cli create`，保留 `gz-cli-front` 兼容入口。
- 更新安装与旧包迁移说明；安装包名仍为 `gz-cli-front`，不注册旧的 `gg-cli` 命令。

## gz-cli-front 1.0.0 - 2026-10-10

- 以 `gz-cli-front` 独立包正式发布，通过远程模板创建项目。

## gz-pc 0.1.2 - 2026-09-11

### Changes

- `gzFetch` 的 DELETE 请求现在默认将 `params` 放入 Request Body；GET 仍使用 URL Query，POST、PUT 仍使用 Request Body。
- 对明确依赖 DELETE Query 参数的历史或特殊接口，可设置 `paramsInUrl: true`，此时参数只发送到 URL Query，不再重复发送 Request Body。
- 这是 DELETE 默认参数位置的行为变更。已有项目升级前需检查现有 DELETE 接口，并为仍要求 Query 的调用显式增加 `paramsInUrl: true`。

## gz-pc 0.1.1 - 2026-09-07

### Changes

- 新增可选的 HTTP 401 登录失效弹窗（gz-pc 库默认关闭）和统一错误反馈 Provider。
- 弹窗与错误提示支持跟随应用主题。
- micro-app 模板同步接入请求反馈，默认开启 401 处理。

已有项目接入见[请求反馈与 401](/gz-pc/feedback)。
