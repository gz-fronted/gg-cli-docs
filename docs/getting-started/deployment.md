---
title: 部署
order: 10
toc: content
---

# 部署

同一站点的主应用使用 `/`，子应用按项目名分目录，无需单独申请部署端口。以 `orders-web` 为例，主应用首页为 `https://portal.example.com/`，子应用首页为 `https://portal.example.com/orders-web/`。

## 配置子应用目录和主应用入口

以下示例适用于 `gz-cli-front@1.0.7` 的内置模板。执行 `gz-cli init orders-web -i` 并选择 `micro-app` 后，CLI 已把项目名写入子应用的构建环境文件。

```dotenv
# 子应用 .env.production
VITE_BASENAME_PATH=/orders-web/

# 主应用 .env.production
VITE_MICRO_APP_REACT_ENTRY=/orders-web/
```

在测试环境改对应的 `.env.test`。如果部署目录与项目名不同，两边都填实际目录，保留首尾斜杠。主应用自身的 Vite `base` 仍为 `/`。

- **独立访问和 iframe** 使用子应用部署前缀。若菜单通过 `appHost` 和 `path` 配置，分别填 `https://portal.example.com/orders-web/` 和 `/order/list`，拼接后保留 `/orders-web/`。
- **Garfish 挂载** 使用主应用下发的 `basename` 匹配路由。资源仍从 `/orders-web/` 加载，主应用内部导航地址不用写进子应用的 `base`。
- **后端接口** 沿用 `VITE_API_BASE_URL` 和原网关路径，不追加项目名。

## 构建和发布

在子应用目录执行生产构建并检查产物。

```bash
npm run build
node scripts/check-build.mjs
```

测试环境用 `npm run build:test`。主应用入口配置有变化时，在主应用项目里也执行对应构建。将两边各自的 `dist/` 内容完整发布到对应目录，包括 `version.json`。

例如子应用文件位于 `/srv/www/orders-web/`，可以在统一入口的 Nginx server 中加入以下配置。请按实际目录替换 `/srv/www`。

```nginx
location = /orders-web {
    return 302 /orders-web/$is_args$args;
}
location ^~ /orders-web/ {
    root /srv/www;
    try_files $uri $uri/ /orders-web/index.html;
}
```

`root` 指向子应用目录的上一级。刷新深层路由时应返回该子应用的入口文件。主应用保留自己的根路径回退规则。

## 部署检查

1. 独立打开子应用首页，进入实际业务路由后刷新。确认页面仍在子应用内。
2. 从主应用菜单打开同一页面，切换标签再切回，检查登录状态和路由。
3. 在浏览器网络面板确认 JS、CSS 和 `/orders-web/version.json` 返回正确内容。若状态为 200 却返回 HTML，检查资源前缀和回退规则。
4. 确认接口请求沿用原网关地址。已有项目需手动迁移，升级 CLI 不会改写项目。
