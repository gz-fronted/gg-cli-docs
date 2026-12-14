# gz-cli 文档站

`gz-cli` 的安装、命令、项目模板与配套工具使用文档。

## 本地开发

环境要求：Node.js 22.19.0 或更高版本。

```bash
npm install
npm run dev
```

## 内外网构建

| 环境 | 命令 | 产物目录 |
| --- | --- | --- |
| 公网 | `npm run build` | `dist/` |
| 内网 | `npm run build:internal` | `dist-internal/` |

内外网的差异集中在 `config/environments.json`。当前 `externalLinks.gzUiWeb` 分别指向公网与内网组件文档，导航和正文链接共用该配置。后续其他差异链接也加入 `externalLinks`，正文通过 `<ExternalDocLink name="链接配置名" />` 引用。

构建时只将当前环境的链接写入产物；部署时选择对应目录。

### 统一入口部署

公网默认使用 `/`。内网用 `npm run build:internal` 构建后，将 `dist-internal/` 的内容部署到统一站点的 `/gz-cli-docs-web/`，由网关按路径分发。具体目录和配置见[文档站部署](docs/maintenance.md#文档站部署)。

`DOCS_BASE` 可覆盖构建和预览的默认路径。构建时设置 `DOCS_ORIGIN`，可为分享预览图生成完整地址。

### 本地预览

```bash
npm run preview
npm run preview:internal
```

公网预览地址为 `http://localhost:8000/`，内网为 `http://localhost:8000/gz-cli-docs-web/`。`PORT` 只用于本地预览。

## 内容更新策略

本站不自动同步各工具仓库。发生重要功能或大版本变化后，维护者根据源代码和发行说明手动更新并重新发布。

gz-pc 更新并完成 micro-app 适配后，按 [文档维护流程](docs/maintenance.md) 核对版本、同步示例并构建发布，同时在 [更新日志](docs/changelog.md) 简要记录功能变化和接入说明。
