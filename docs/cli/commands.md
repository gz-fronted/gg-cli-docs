---
title: 命令行参数
order: 2
toc: content
---

# 命令行参数

## init

```bash
gz-cli init [project-name] [options]
```

| 参数 | 说明 | 示例 |
| --- | --- | --- |
| `[project-name]` | 可选项目名；未提供时交互输入 | `gz-cli init order-center` |
| `--pm <package-manager>` | 指定 npm、pnpm 或 yarn | `--pm npm` |
| `--proxy <url>` | 为本次初始化指定 HTTP(S) 代理 | `--proxy http://proxy-host:8080` |
| `--no-proxy` | 强制直连，不读取环境或系统代理 | `gz-cli init demo --no-proxy` |
| `--refresh` | 强制获取远程模板 | `--refresh` |
| `--offline` | 离线创建并跳过依赖安装 | `--offline` |
| `-i, --internal` | 离线获取模板，保留安装提示 | `-i` |
| `--template-version <x.y.z>` | 选择指定模板版本 | `--template-version 1.0.0` |
| `--git` | 使用 Git 注册仓库 | `--git` |

## 内网初始化

从 `1.1.0` 起，内外网都用 `gz-cli init demo-app`。选好模板后，CLI 通过本机 npm 源查询该模板的最新正式版。微应用使用 `gz-cli-template-micro-app`，主应用使用 `gz-cli-template-main-app`。升级模板无需重新安装 CLI。终端会显示实际使用的模板版本和来源。

```bash
gz-cli init demo-app
gz-cli init demo-app --refresh
gz-cli init demo-app --template-version 1.0.0
gz-cli init demo-app --offline
```

- 普通模式复用已校验的同版本缓存。网络不可用时，优先使用上一次取得的正式版，其次使用 CLI 内置版本。校验失败会中止创建。
- `--refresh` 强制重新获取，`--template-version` 指定准确版本。请求失败会报错，避免使用其他版本。
- `--offline` 仅使用本地缓存或内置模板，跳过依赖安装。可配合指定版本使用。
- `--internal`（简写 `-i`）保留离线获取模板和交互选择安装依赖的能力。安装依赖仍需可用的软件源。
- 两种离线选项均不能与 `--refresh` 同用。需要沿用原来的 Git 模板注册仓库时使用 `--git`。

## 兼容入口

`gz-cli create demo-app` 与 `gz-cli init demo-app` 使用相同逻辑和参数；
`gz-cli-front init demo-app` 仍可使用。未全局安装时执行 `npx gz-cli-front init demo-app`。

## 包管理器选择

显式指定：

```bash
gz-cli init demo-app --pm npm
```

未指定时，CLI 按以下顺序检测本机可用命令：

```text
pnpm → yarn → npm
```

如果前两者不可用，则使用 npm。

从 `1.0.7` 起，选择自动安装后，CLI 先初始化 Git，再执行安装命令。安装期间实时显示包管理器日志，每 15 秒输出已用时间。安装失败时保留生成的项目，按终端提示进入目录重试即可。

## 代理优先级

默认模式使用 npm 的代理配置。以下优先级适用于 `--git`。

```text
--no-proxy
--proxy
HTTP_PROXY / HTTPS_PROXY / NO_PROXY
操作系统代理
无代理直连
```

`--no-proxy` 与 `--proxy` 只影响当前初始化过程，不修改系统或 Git 的全局配置。

## 何时使用 refresh

适合使用 `--refresh`：

- 模板刚发布了新版本，需要立即获取。
- 本地缓存疑似不完整。

日常重复创建项目不需要使用，它会失去缓存带来的速度和离线回退能力。
