---
title: 环境变量
order: 9
toc: content
---

# 环境变量

以下为 `gz-cli-front@1.0.7` 内置子应用模板的默认配置。假设创建时输入项目名 `orders-web`，CLI 会在生成项目时写入部署前缀。

| 使用场景 | 命令 | 环境文件 | `VITE_BASENAME_PATH` |
| --- | --- | --- | --- |
| 本地开发 | `npm run dev` / `npm run dev:host` | `.env.development` | `/` |
| 本地 Mock | `npm run mock` / `npm run mock:host` | `.env.mock` | `/` |
| Mock 构建 | `npm run build:mock` | `.env.mock-build` | `/orders-web/` |
| 测试构建 | `npm run build:test` | `.env.test` | `/orders-web/` |
| 生产构建 | `npm run build` / `npm run build:prod` | `.env.production` | `/orders-web/` |

## 常用变量

- `VITE_BASENAME_PATH` 控制子应用的静态资源前缀和独立运行的路由基准。修改部署目录时调整对应的环境文件，项目名和版本标识可以保持不变。
- `VITE_MICRO_APP_REACT_ENTRY` 在主应用中指定子应用入口。本地示例为 `http://localhost:3001`，测试和生产时把示例值 `/micro-app/` 换成实际部署目录。主应用自身使用 `/`。
- `VITE_API_BASE_URL` 指定后端接口地址或网关前缀，独立于子应用的部署目录。

旧项目如果通过 `VITE_API_SERVER` 配置资源地址，先核对 `vite.config.ts` 中的 `base` 和独立路由设置，再按[部署指南](/getting-started/deployment)迁移。只改变量名无法更新旧代码。

## 注意事项

- 只有以 `VITE_` 开头的变量会暴露给客户端代码。
- 前端环境变量会进入构建产物，不能保存密码、Token 或其他密钥。
- 修改 `.env.*` 后需要重启开发服务，或重新构建并发布 `dist/`。
- 变量属于哪个环境由构建命令决定，不要在业务代码里手动判断域名。
