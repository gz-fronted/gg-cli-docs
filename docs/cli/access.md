---
title: 网络与访问
order: 3
toc: content
---

# 网络与访问

正常情况下直接执行 `gz-cli init` 即可。只有下载失败时，才需要关注本页。

## 内网无法访问 GitHub

直接运行 `gz-cli init my-app`。默认模板来自本机 npm 源。可用 `npm config get registry` 查看当前源，使用 `npm view gz-cli-template-micro-app version --prefer-online` 核对镜像中的微应用版本。

若当前网络无法使用 npm，执行 `gz-cli init my-app --offline`，恢复网络后再进入项目执行 `npm install`。

## 仓库访问权限

仅在使用 `--git` 时访问仓库。默认模板注册仓库和模板仓库为公共仓库，通过 HTTPS 下载，无需配置 GitHub Token 或 SSH Key。
请确认本机已安装 Git，且当前网络或代理可以访问仓库。

只有将配置改为私有仓库或 SSH 地址时，才需要对应的 Git 凭据或 SSH Key 和仓库读取权限。

## 使用代理

临时指定代理：

```bash
gz-cli init my-app --proxy http://proxy-host:8080
```

强制直连：

```bash
gz-cli init my-app --no-proxy
```

## 获取最新模板

```bash
gz-cli init my-app --refresh
```

日常创建项目不需要添加 `--refresh`。
