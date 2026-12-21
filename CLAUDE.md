# CLAUDE.md

本仓库是 **Leiwuyan 的个人博客**（<https://leiwuyan.top>），基于 Firefly 主题（Astro 7）二次开发，部署在 Cloudflare Pages。

**动手前请先完整阅读 [AGENTS.md](./AGENTS.md)**，里面写了：配置地图、已做的二改、写文章规范、发布流程（含 push 前必须临时移除 gh-proxy 改写、不能带 `.github/workflows`），以及不要做的事。

几条最关键的：

- 包管理只能用 `pnpm`；`pnpm build` 前需要设置 `NODE_USE_ENV_PROXY=1` 和 `HTTP(S)_PROXY=http://127.0.0.1:7890`
- 文章日期必须带时区：`published: 2026-12-21T22:40:00+08:00`
- 站点配置全在 `src/config/`，一般不改组件
- 不写破解/盗版相关内容；不删 `LICENSE` 与 Firefly/Fuwari 致谢；版权口径见 [DISCLAIMER.md](./DISCLAIMER.md)
- 发布 = 本地 build 通过 → commit → push → Cloudflare 自动部署（约 4 分钟）
