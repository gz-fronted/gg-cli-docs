---
title: 常见问题
order: 4
toc: content
---

# CLI 常见问题

## Node.js 版本过低

当前 CLI 要求 Node.js 不低于 `22.19.0`。升级后重新打开终端，再执行：

```bash
node -v
gz-cli --version
```

## 无法下载模板

先检查 `npm config get registry` 和 `npm view gz-cli-template-micro-app version --prefer-online`。主应用替换为 `gz-cli-template-main-app`。仅需离线生成文件时使用 `gz-cli init demo-app --offline`。

仅在显式使用 `--git` 时检查以下项目。

1. 本机是否已安装 Git。
2. 当前网络或代理能否访问注册仓库和模板仓库。
3. 配置中的仓库地址和版本是否正确。
4. 使用私有仓库或 SSH 地址时，再检查凭据和读取权限。默认公共 HTTPS 仓库无需登录。

不要把个人 Token 写进命令、项目文件或截图。

## 模板不是最新版本

执行 `gz-cli --version`，确认已升级到 1.1.0 或更高版本。日常创建使用 `gz-cli init demo-app`。检查终端显示的版本和来源，`stale-cache` 或 `bundled` 表示使用了本地版本。

使用 `gz-cli init demo-app --refresh` 强制重新获取。若公司镜像尚未同步最新包，刷新本地缓存无法加速镜像同步。

## 自动安装失败

从 `1.0.7` 起，CLI 直接显示安装日志，每 15 秒输出一次已用时间。只有耗时提示时，安装仍在进行。

安装失败后，CLI 以非零状态退出并保留项目文件。根据终端错误处理网络或依赖问题，进入项目目录后重试，无需重新创建项目。以 npm 为例。

```bash
npm install
```

安装前确认私有 npm registry 和网络代理可用。
