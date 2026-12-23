---
title: 文档维护
order: 2
toc: content
---

# 文档维护

本站采用人工更新策略，不自动跟踪 CLI、模板、gz-pc 或 gz-ui-web 仓库。

CLI 的发布与模板变更统一记录在本站[更新日志](/changelog)，`gz-cli-front` 仓库不再单独维护 changelog。

## 何时更新

以下变化需要同步文档：

- CLI 新增、删除或修改命令和参数。
- Node.js、包管理器或鉴权要求变化。
- 增加模板，或模板选择方式发生变化。
- 模板目录、运行命令、Garfish 接入方式有重要调整。
- gz-pc 公开入口、参数、响应或错误行为变化。
- gz-ui-web 包名、安装方式或文档地址变化。
- 公网或内网部署地址变化。

纯内部重构、测试补充和不影响使用者的修复通常不需要更新本站。

## 发布 CLI 和项目模板

- 在对应的 gg-cli-template-micro-app 或 gg-cli-template-main-app 仓库维护模板。合入 main 后，template.yml 校验分发文件并自动发布变化的模板。仅修改 .github 下的发布工具不会触发发包。
- 只有 CLI 功能变化时才更新 gz-cli-front 版本，合入 main 后推送与版本一致的 vX.Y.Z 标签，由 release.yml 发布。无需手动同步模板代码。
- 三个包使用各自的 npm Trusted Publisher。发布后核对工作流结果和 npm 正式版，使用 `gz-cli init demo-app --refresh` 核对实际模板版本。

## gz-pc 与 micro-app 更新流程

1. 确认 gz-pc 版本与 micro-app 适配完成，验证新建项目的请求反馈、主题和构建。
2. 更新受影响的 API、请求示例和模板说明。
3. 在[更新日志](/changelog)顶部按“gz-pc 版本 - 日期”新增记录，逐项简述使用者能看到的变化。需要迁移时链接到接入文档。
4. 执行下方验收，从同一个提交构建并发布两套文档。

不同功能和修复分条写。用读者熟悉的话说明有什么变化、在什么场景会遇到，以及需要怎么操作。按内容决定篇幅。配置、代码和迁移步骤放到对应的使用文档。发布后填写实际版本和日期，移出 `Unreleased`。没有待发布内容时删除该标题。

## 信息来源

| 内容 | 检查位置 |
| --- | --- |
| CLI 版本和安装方式 | `gz-cli-front/package.json`、`README.md` |
| 命令和参数 | `gz-cli-front/src/index.ts` |
| 运行时机制 | `gz-cli-front/src/commands`、`src/utils` |
| 模板能力 | 对应模板仓库的 `package.json`、`README.md`、`docs` |
| gz-pc API | `gz-pc/src`、`package.json`、`README.md` |
| gz-ui-web | 组件库 `package.json`、dumi 文档 |

## 更新验收

1. 示例命令可以执行，包名与参数无误。
2. 示例 TypeScript 与当前公开类型一致。
3. 公网内容不包含内部敏感信息。
4. 首页、导航、站内搜索和深层链接正常。
5. `npm run build` 和 `npm run build:internal` 成功，核对两份产物中的更新日志、版本号及配套工具链接。
6. 公网与内网地址分别抽查。

## 文档站部署

本站使用同一代码库分别构建并发布到公网与公司内网：

| 环境 | 构建命令 | 发布目录 | 预览命令 |
| --- | --- | --- | --- |
| 公网 | `npm run build` | `dist/` | `npm run preview` |
| 内网 | `npm run build:internal` | `dist-internal/` | `npm run preview:internal` |

内外网链接统一维护在 `config/environments.json` 的 `externalLinks` 中，导航和正文共用当前构建环境的配置。新增差异链接时，在两套配置中增加同名字段，正文使用 `<ExternalDocLink name="链接配置名" />` 引用。

### 内网统一入口

执行 `npm run build:internal` 后，将 `dist-internal/` 的内容完整放到网关的 `gz-cli-docs-web/` 目录下，使首页位于 `gz-cli-docs-web/index.html`。浏览器访问统一站点的 `/gz-cli-docs-web/`，文档站无需单独申请端口。

以下 Nginx 示例假设文件部署在 `/srv/www/gz-cli-docs-web/`。将配置加入统一入口现有的 `server`，并替换 `/srv/www` 为实际父目录。

```nginx
location = /gz-cli-docs-web {
    return 302 /gz-cli-docs-web/$is_args$args;
}

location ^~ /gz-cli-docs-web/ {
    root /srv/www;
    index index.html;
    try_files $uri $uri/ /gz-cli-docs-web/index.html;
}
```

发布后打开首页，再从浏览器直接访问或刷新 `/gz-cli-docs-web/changelog`。在网络面板核对 JS、CSS 是否从同一前缀加载，并检查分享图地址。

公网默认使用 `/`。如需覆盖站点路径，可在构建和预览时使用同一个 `DOCS_BASE`。`DOCS_ORIGIN` 可指定分享预览图的站点 Origin。

| 资源 | 当前构建环境对应地址 |
| --- | --- |
| gz-ui-web 组件文档 | <ExternalDocLink name="gzUiWeb" /> |
