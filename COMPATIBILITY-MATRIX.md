# COMPATIBILITY-MATRIX.md — 客户端兼容性数据库设计

数据源：`data/compatibility/matrix.json`、`data/clients/clients.json`、`data/brands/brands.json`  
展示页面：`/compatibility/`（组件 `<CompatibilityMatrix />`）

## 1. 四维查询维度

1. **客户端 × 操作系统**：覆盖 Windows、Android、iOS、macOS、Linux、OpenWrt。
2. **客户端 × 网络协议**：覆盖 Shadowsocks、VMess、VLESS、Trojan、Reality、Hysteria2、TUIC、AnyTLS、WireGuard。
3. **客户端 × 软件功能**：对比 TUN 模式、Fake-IP DNS、Rule-Provider、脚本覆写、分应用代理、实时请求日志。
4. **机场品牌 × 客户端模式**：严格依据资料划分为：
   - `both`（自研客户端 + 第三方订阅）：光速云、梯子云、速界、极连云、光年梯、大佬云、闪电鼠、云界线、榴莲云、神行加速、环球梯、二猫云
   - `third-party-only`（支持第三方订阅）：暮光加速、微风网络、星岛梦、小明Cloud、唯兔云、U1S1、一翻云、可信云、灵动云
   - `custom-only`（仅限专属客户端）：飞猫云、隐形人、无忧链接（2026-10起）、灵猫网络（2026-10起）、Firefly（2026-10起）、SOGO 云、闪跃、全球云
   - `pending-verification`（待核实）：宇宙云、浪网、边缘节点 EdgeNova

## 2. 反推断规则

不得因为品牌支持 VLESS 协议就直接推断它支持 Clash 或 Shadowrocket 导入；必须在页面中同时核对 `clientMode` 与订阅格式。
