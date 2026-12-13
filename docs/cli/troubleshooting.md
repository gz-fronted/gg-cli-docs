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

内网无法访问 GitHub 时，升级 CLI 后用内置模板创建主应用或微应用。

```bash
npm install -g gz-cli-front
gz-cli init demo-app --internal
```

`--internal` 可简写为 `-i`，无需下载远程模板；依赖安装仍需可用的 npm 源。

使用普通远程模式时，依次检查：

1. 本机是否已安装 Git。
2. 当前网络或代理能否访问注册仓库和模板仓库。
3. 配置中的仓库地址和版本是否正确。
4. 使用私有仓库或 SSH 地址时，再检查凭据和读取权限。默认公共 HTTPS 仓库无需登录。

不要把个人 Token 写进命令、项目文件或截图。

## 模板不是最新版本

先执行 `gz-cli --version`。要使用 `1.0.7` 随包发布的模板，可执行 `npx gz-cli-front@1.0.7 init orders-web -i`。省略 `-i` 时会从远程仓库获取模板，内容可能与内置版本不同。

内网模式使用随 CLI 发布的模板快照，需要升级 `gz-cli-front` 后再创建项目；
`--internal` 不能与 `--refresh` 同时使用。

普通远程模式可以强制刷新：

```bash
gz-cli init demo-app --refresh
```

如果仍不一致，请联系脚手架维护者确认模板是否已经发布。

## 自动安装失败

从 `1.0.7` 起，CLI 直接显示安装日志，每 15 秒输出一次已用时间。只有耗时提示时，安装仍在进行。

安装失败后，CLI 以非零状态退出并保留项目文件。根据终端错误处理网络或依赖问题，进入项目目录后重试，无需重新创建项目。以 npm 为例。

```bash
npm install
```

安装前确认私有 npm registry 和网络代理可用。
