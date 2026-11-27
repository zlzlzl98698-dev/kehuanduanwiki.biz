# DEPLOYMENT.md — Apache 静态部署指南

## 1. 构建产物

执行 `npm run build` 后，完整可部署静态文件位于：
`docs/.vitepress/dist/`

内含：
- 全部静态 HTML（含 `cleanUrls` 对应 `.html` 文件）
- `pagefind/` 全文索引分片
- `sitemap.xml`、`robots.txt`、`feed.xml`
- `.htaccess`（由 `docs/public/.htaccess` 自动拷贝）
- `404.html`

## 2. Apache 服务器要求

- 启用 `mod_rewrite`、`mod_headers`、`mod_expires`，建议启用 `mod_deflate` 或 `mod_brotli`。
- 将虚拟主机根目录指向 `dist/` 并开启 `AllowOverride All`。
- `.htaccess` 配置了 HTTPS 强制跳转、www 规范化跳转、无后缀路由到 `.html` 的精确映射以及 `ErrorDocument 404 /404.html`（确保不存在路径返回真实 404 而非重写至首页 200）。
