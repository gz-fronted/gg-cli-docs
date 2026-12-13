---
title: 常见问题
order: 1
toc: content
---

这里集中整理使用 gz-cli 创建项目后，在开发、构建和部署阶段最常见的问题。

## 创建项目

### 找不到 `gz-cli` 命令

先确认全局安装成功，并重新打开终端：

```bash
npm install -g gz-cli-front
gz-cli --version
```

同时确认 Node.js 版本不低于 `22.19.0`，以及 npm 全局可执行目录已加入系统 PATH。

### 模板下载失败

默认公共 HTTPS 模板仓库无需登录。先检查 Git 是否可用，以及网络或代理能否访问模板仓库；使用私有仓库或 SSH 地址时，再检查凭据和读取权限。不要把个人 Token 写进命令、项目文件或截图。

### 创建出来的项目不是最新模板

需要主动拉取最新模板时执行：

```bash
gz-cli init demo-app --refresh
```

gz-cli 文档不会跟随模板的每次小改动自动同步；如果出现大版本差异，以已发布模板和维护说明为准。

## 本地开发

### `dev` 和 `mock` 有什么区别？

- `npm run dev`：连接当前 development 配置中的真实接口。
- `npm run mock`：启动 MSW，由本地声明为已匹配请求返回模拟数据。

两者都只用于本地开发，不生成部署产物。详细说明见[命令行](/getting-started/commands)。

### 修改 `.env.*` 后为什么没有生效？

先确认当前命令读取的是对应 mode 的环境文件。例如 `build:test` 对应 `.env.test`。修改后要重启本地开发服务，或重新执行构建并重新发布 `dist`。

只有以 `VITE_` 开头的变量才会暴露给 Vite 客户端代码。不要把 Token、密码或其他密钥放进前端环境变量。

### Mock 模式下为什么仍有请求发往后端？

模板允许未匹配的请求继续访问真实接口。检查 Mock Key 的路径与 method 是否匹配，路径不要包含 Host、API baseURL 或 Query。更多规则见 [gz-pc 与声明式 Mock](/gz-pc/mock)。

### 业务接口应该直接使用 Axios 吗？

新业务代码优先使用 gz-pc 提供的统一请求能力，避免每个项目重复处理 baseURL、错误提示和中间件。查看 [gz-pc 请求能力](/gz-pc/fetch)。

## 请求反馈与 401

### 升级 gz-pc 后为什么没有登录失效弹窗？

库默认不处理 401。检查应用初始化中的 `unauthorized.enabled: true` 和主题根节点中的
`GzFetchFeedbackProvider` 是否都已接入；同时确认实际使用的客户端没有被后续初始化覆盖。
完整接入见[请求反馈与 401](/gz-pc/feedback)。

### 为什么打开弹窗后还有错误 message？

开启统一 401 后，gzFetch 会抑制该请求的普通 message。检查页面 catch、
`useRequest.onError` 或错误中间件是否重复调用 `message.error`。401 仍会 reject，
业务层可以更新状态，但不需要再次展示同一错误。

### 配置了 showErrorMessage: false，为什么 401 仍然弹窗？

该选项仅控制普通错误 message，401 由初始化配置的 `unauthorized.enabled` 独立控制。
`skipAuth` 也只负责跳过 Token 注入，不是关闭 401 的开关。

### 如何模拟 401？为什么 Network 没看到请求？

使用 `npm run mock`，将声明式 Mock 的 HTTP `status` 设置为 `401` 并注册模块。
只在响应 JSON 中写 `code: 401` 不会生效。若测试按钮使用 `manual: true`，需要点击后才发出请求。
可复制的 API、Mock 和按钮示例见[本地验证说明](/gz-pc/feedback)。

### 旧 Modal 能跟随主题，还需要换 Provider 吗？

推荐迁移到 `GzFetchFeedbackProvider`，它统一管理普通 message 与 401 Modal。
旧 `GzFetchUnauthorizedModal` 保留兼容，但不负责普通消息的上下文注册；
静态 message 的颜色变化不等同于继承 React 主题上下文。

## 构建与内网部署

### 测试和生产分别用哪个命令？

内置模板使用 `npm run build:test` 构建测试版本，使用 `npm run build` 构建生产版本。子应用需要带 Mock 的构建产物时，执行 `npm run build:mock`。各环境的命令见[环境变量](/getting-started/environment-variables)。

### 部署后请求到了错误的后端

优先检查本次构建所用 `.env.*` 中的 `VITE_API_BASE_URL`，然后确认流水线实际执行的构建命令。前端地址已经写入静态资源时，修改服务器环境变量不会自动改变旧的 `dist`，必须重新构建。

### 为什么主应用的 base 还是根路径？

主应用占用 `/`。子应用的资源目录由 `VITE_BASENAME_PATH` 设置，例如 `/orders-web/`。主应用用 `VITE_MICRO_APP_REACT_ENTRY` 指向这个目录。接口地址由 `VITE_API_BASE_URL` 控制。

### 部署后首页能打开，刷新子路由却 404

检查 Nginx 的 SPA 回退。以 `/orders-web/` 为例，应回退到 `/orders-web/index.html`。回退到 `/index.html` 会打开主应用。详见[部署](/getting-started/deployment)。

### 发布后仍看到旧页面

确认上传的是本次构建生成的完整 `dist`，而不是在旧目录上漏传部分文件。HTML 建议使用较短缓存，带内容哈希的 JS/CSS 可使用长期缓存；发布后同时检查 CDN、网关和浏览器缓存。

### 构建产物过大怎么办？

执行：

```bash
npm run analyze
```

查看大依赖、重复依赖和不必要的整包引入。发布时按目标环境执行对应构建命令。
