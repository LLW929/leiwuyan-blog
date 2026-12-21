# AGENTS.md · 给 AI 协作者的交接文档

> 这个仓库是 **Leiwuyan 的个人博客**（<https://leiwuyan.top>），不是原版 Firefly 主题。
> 改任何东西之前先读完本文件。原主题自带的说明已经被本文件取代。

## 0. 一分钟了解

| 项 | 值 |
| --- | --- |
| 站点 | Leiwuyan 的个人博客 · 站长：yuqilei（网名 Leiwuyan / LLW929） |
| 域名 | https://leiwuyan.top |
| 仓库 | https://github.com/LLW929/leiwuyan-blog （公开） |
| 技术栈 | Astro 7.4 静态站 + Tailwind 4 + Svelte 5，基于 Firefly 主题（MIT） |
| 包管理 | **只能用 pnpm**（`package.json` 的 `preinstall` 强制），Node ≥ 22.23.4 |
| 部署 | Cloudflare Pages，推送 `main` 自动构建（约 4 分钟）；构建命令 `pnpm build`，输出 `dist`，环境变量 `NODE_VERSION=24` |
| 内容 | 4 篇文章，无动态、无项目页数据（见 §4） |
| 语言 | 简体中文（站内 UI 也是 zh_CN） |

## 1. 环境与命令

```powershell
cd "D:\AI交付\AI_Blog\Firefly博客"     # 工程位置（本机）
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 产出 dist/（会依次跑 GitHub 卡片、LQIP、图片、字体子集、Pagefind）
pnpm preview
```

**构建/开发必须挂代理**（Astro 字体 API 要联网拉字体，GitHub 卡片脚本要请求 GitHub）：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7890"
$env:HTTPS_PROXY="http://127.0.0.1:7890"
$env:NODE_USE_ENV_PROXY="1"     # 关键，只设前两行没用
```

构建耗时：首次约 3 分钟，增量约 7~10 秒；正常输出 28 个页面。

## 2. 目录与配置地图（日常只改这些）

所有站点配置都在 `src/config/`，改配置不需要碰组件：

| 文件 | 控制什么 |
| --- | --- |
| `siteConfig.ts` | 标题 `Leiwuyan`、副标题、`site_url`、描述、关键词、主题色 `hue: 280`（紫）、卡片描边、导航栏标题、`siteStartDate: 2026-12-21`、**页面开关**（bilibili/bangumi/vndb/mal/sponsor 等） |
| `profileConfig.ts` | 头像 `assets/images/avatar-leiwuyan.webp`、名字、签名、链接（GitHub/RSS/Atom） |
| `navBarConfig.ts` | 导航菜单与「链接」子菜单（GitHub、博客源码、Firefly 文档） |
| `backgroundWallpaper.ts` | 横幅模式、5 张原神壁纸轮播（`carousel.enable: true`，6 秒，fade）、横幅文字/打字机副标题 |
| `announcementConfig.ts` | 左侧公告 |
| `booknavConfig.ts` | 「网站推荐」页的 5 个分类与书签 |
| `sponsorConfig.ts` | 打赏页：支付宝、微信两个收款码（图片在 `public/assets/images/sponsor/`） |
| `commentConfig.ts` | giscus：repo `LLW929/leiwuyan-blog`，repoId `R_kgDOWbzK9Q`，分类 `General`（`DIC_kwDOWbzK9c4DOABx`），mapping `pathname` |
| `friendsConfig.ts` | 友链列表（目前是 Firefly/Fuwari/Astro 三个致谢项） |
| `musicConfig.ts` | 音乐播放器（`showInNavbar/showInSidebar` 已关，示例歌已停用） |
| `pioConfig.ts` | 看板娘（spine/live2d 都是 `enable: false`，素材已移出仓库） |
| `coverImageConfig.ts` | 封面显示设置（随机封面关闭） |

内容目录：

```
src/content/posts/<slug>/index.md     文章正文（每篇一个目录）
src/content/posts/<slug>/cover.webp   文章封面（4:3）
src/content/posts/<slug>/images/      正文配图（webp）
src/content/spec/about.md             关于页正文
src/content/spec/guestbook.md         留言板说明
src/content/spec/friends.mdx          友链页底部内容
src/content/dynamic/                  动态（空，勿删目录）
src/content/projects/                 项目页数据（空，构建会报 collection empty 警告，属正常）
```

其余目录（`src/components`、`src/layouts`、`src/pages`、`src/styles`、`src/utils`、`src/plugins` 等）是主题组件，**一般不要动**。已动过的模板文件只有 `src/constants/constants.ts`（见 §3）。

## 3. 相对原版主题做过的二改（改之前先看这里）

- `src/constants/constants.ts`：`BANNER_HEIGHT_NON_HOME` 从 45 改为 **65**，让子页面横幅和主页一样高、完整显示壁纸。
- 删除/停用：主题示例文章、动态、项目；看板娘素材（原 `public/pio`，14.6MB）；示例音乐卡；`.github/workflows/biome.yml`（没有 workflow 权限，带了会 push 失败）
- 替换：站点信息、头像、横幅（5 张原神角色壁纸，webp 1920 宽，约 200~300KB/张）、打赏收款码、网站推荐
- 保留原主题的 `LICENSE` 与 `README.md` 中的致谢；版权与免责声明见 `DISCLAIMER.md`

## 4. 常见修改怎么做

### 写/改文章

路径 `src/content/posts/<slug>/index.md`，frontmatter 必填：

```yaml
---
title: 标题
published: 2026-12-21T22:40:00+08:00   # 必须带 +08:00，否则按 UTC 显示成次日
description: 摘要（列表和分享卡片）
image: ./cover.webp
tags: [标签1, 标签2]
category: 分类名
draft: false
pinned: false
comment: true
---
```

- 封面统一 4:3（建议 1200×900 webp）；正文配图放 `images/`，`![说明](./images/xx.webp)`。
- 文风：第一人称、口语、有具体细节和数字，**不要 AI 腔**（避免“在当今数字化时代”“总而言之”“希望对你有帮助”式堆砌）。
- **不得**写破解软件、注册机、KMS 工具、盗版资源站推荐。
- 当前 4 篇：`free-software-for-students`（工具）、`how-this-blog-was-built`（建站）、`noel-particle-tree`（项目）、`audiobuddy-sound-monitor`（项目）。
- 待办中：《学生党正版软件清单》已按可操作指南改写过；详细交接在仓库外的 `D:\AI交付\AI_Blog\交接文档-学生党正版软件清单.md`（仅本机）。

### 换横幅壁纸

图片放 `src/assets/images/DesktopWallpaper/`，在 `backgroundWallpaper.ts` 的 `src.desktop` / `src.mobile` 数组里列路径（相对 `src/assets/images/`）。`carousel.enable: true` 即自动轮播。

### 加网站推荐

`booknavConfig.ts` 里 `booknavConfig` 数组，按 `id / name / icon / desc / weight / items[]` 添加；不填 `icon` 会走 favicon 接口自动取。

### 换打赏码

替换 `public/assets/images/sponsor/wechat.png`、`alipay.png`（建议正方形），配置在 `sponsorConfig.ts`。

### 开关页面

`siteConfig.ts` 顶部 `pages` 对象，`false` 即 404 并从导航隐藏。当前 `bilibili / bangumi / vndb / mal` 为 false，`friends / guestbook / dynamic / projects / gallery / booknav / sponsor` 为 true。

### 评论

giscus 已配置好且 giscus App 已安装到仓库；仓库需保持 Discussions 开启（当前开启）。如果评论加载失败，先查 repoId/categoryId 是否与 `commentConfig.ts` 一致，分类必须用 `General`（`Announcements` 只有管理员能发，访客会失败）。

## 5. 发布流程与必须注意的坑

1. 本地 `pnpm build` 必须通过（见 §1 环境变量）。
2. 提交（Conventional Commits 风格：`content:` / `fix:` / `chore:` / `feat:`）。
3. **push 前必须临时摘掉全局的 gh-proxy 改写**，否则推送走代理镜像失败：

```powershell
$key = "url.https://gh-proxy.com/https://github.com/.insteadOf"
$old = (git config --global --get $key)
git config --global --unset-all $key
git push
git config --global $key $old
```

4. 推送后 Cloudflare Pages 自动构建，约 4 分钟。用 `curl.exe -sL --max-time 25 -o NUL -w "%{http_code}" https://leiwuyan.top/...` 验证，再搜正文里新增的字句确认不是旧缓存。
5. **不要**在仓库里新增 `.github/workflows/*`（当前 gh 令牌无 `workflow` scope，push 会被拒）。
6. 本机 `gh` 已登录 LLW929 且 `gh auth setup-git` 已配置；构建/推送走 FlClash `127.0.0.1:7890`。

## 6. 不要做的事

- 不要删 `LICENSE`，不要抹掉对 Firefly / Fuwari 的致谢（MIT 要求）。
- 不要把 `node_modules`、`dist`、`.astro` 提交进仓库（`.gitignore` 已覆盖）。
- 不要恢复 `public/pio`（14.6MB 看板娘素材）和原版示例音乐/文章，除非明确需要；需要时从仓库外备份 `D:\AI交付\AI_Blog\_backup-demo` 取。
- 不要在文章或页面里推荐破解/盗版渠道。
- 不要改 giscus 的仓库、repoId、分类 ID（除非仓库改名或迁移）。
- 不要动 Cloudflare Pages 的构建命令/输出目录，除非同步更新 README 与 DISCLAIMER。

## 7. 已知待办 / 小问题

- 「项目」页（`/projects/`）为空，构建时有 collection empty 警告（不影响构建）。
- favicon 仍是主题自带的 `public/favicon/firefly-32.png`。
- `src/content/dynamic/` 为空，左侧「最新动态」卡不显示内容。
- `README.en.md`、`docs/` 为原主题英文/多语言文档，已过时（如仍在仓库请忽略或清理）。

## 8. 验收清单（改完自查）

- [ ] `pnpm build` 通过（28 页左右，无 error）
- [ ] 推送后线上 200，且内容是新版
- [ ] 文章 frontmatter 日期带 `+08:00`
- [ ] 改了配置时：站点信息/导航/横幅/打赏页至少打开一个页面确认
- [ ] 没有新增 `.github/workflows`
- [ ] 没有把 `node_modules` 等大目录带入提交
