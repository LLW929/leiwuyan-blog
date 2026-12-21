---
title: 这个博客是怎么搭起来的
published: 2026-12-21T21:10:00+08:00
description: 从拉源码到 leiwuyan.top 上线，Astro + Firefly 主题 + Cloudflare Pages，附六个把我卡住的坑。
image: ./cover.webp
tags: [Astro, Cloudflare, 博客, 建站]
category: 建站
draft: false
pinned: false
comment: true
---

之前笔记散在三个地方：微信收藏、QQ 的文件传输助手、U 盘里一个叫“新建文件夹(3)”的目录。每次想找去年某次调试的记录，都得翻半天，还不一定翻得到。

就想着自己搭一个。要求不多：能写 Markdown、手机能看、不花钱、以后不维护也不会挂。

最后用了 **Astro + Firefly 主题 + Cloudflare Pages**，一个下午上线，成本是一个域名。

## 为什么选这套

静态博客的方案挺多，Hexo、Hugo、VitePress 都有人用。选 Astro 是因为它生成的页面真的轻，首页 HTML 就两百多 KB，里面还带着样式和一部分内容，浏览器加载很快。

主题选 Firefly，是它基于 Fuwari 二次开发，布局比较对我的口味：左边个人卡、右边统计和日历，中间文章列表，还能切列表/网格。它的配置几乎全在 `src/config/` 一个目录里，改站名、换壁纸、开关页面都不用动组件代码，这点对我这种不想读源码的人很友好。

部署用 Cloudflare Pages，一是免费额度对个人博客完全够，二是仓库推上去自动构建，三是域名解析也在 Cloudflare，绑起来一步到位。

## 实际动手的流程

整个链路其实就是五步：拿开源项目 → 二次开发 → 推到自己仓库 → 接 Cloudflare Pages → 绑域名。

![搭建个人博客的五个步骤](./images/blog-steps.webp)

### 1. 拿源码

第一步就卡了。直接 `git clone` 反复失败，报 `early EOF`，换个网络重试也一样，几百 MB 的包传到一半就断。

最后改成从 `codeload.github.com` 下 zip 压缩包，断点续传，落地大概 19 MB，解压后自己在本地 `git init` 建仓库。这样虽然没有上游的提交历史，但作为二开起点足够了。

### 2. 装依赖

主题的 `package.json` 里有一行 `preinstall: only-allow pnpm`，意思是**必须用 pnpm**，用 npm 装会直接被拦下来。所以我先 `npm i -g pnpm@12`，再 `pnpm install`。

依赖树不小，装了 2 分半。

### 3. 改配置

Firefly 把能改的东西几乎都摊开了放在 `src/config/`：

| 文件 | 管什么 |
| --- | --- |
| `siteConfig.ts` | 站名、副标题、域名、主题色、页面开关 |
| `profileConfig.ts` | 头像、名字、签名、社交链接 |
| `navBarConfig.ts` | 导航菜单 |
| `backgroundWallpaper.ts` | 壁纸、轮播、横幅文字 |
| `commentConfig.ts` | 评论系统 |
| `sponsorConfig.ts` | 打赏方式 |

我做的事：把站名换成 Leiwuyan，域名填 `leiwuyan.top`，头像换成本地图，导航里的链接指向自己的 GitHub，关掉用不上的栏目，打赏页换成自己的收款码。

### 4. 本地跑起来

`pnpm dev`，默认端口 4321。

这里遇到第二个坑：开发服务器起不来，报 `CannotFetchFontFile`。原因是主题用了 Astro 的字体 API，构建时要联网从 jsdelivr 下字体，而 Node 进程默认不读系统代理。

解决办法是给 Node 显式指定，Windows PowerShell 里这样：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7890"
$env:HTTPS_PROXY="http://127.0.0.1:7890"
$env:NODE_USE_ENV_PROXY="1"
pnpm dev
```

`NODE_USE_ENV_PROXY` 这行是关键，只设前两行没用。

### 5. 构建

`pnpm build` 会依次跑一串脚本：生成 GitHub 卡片数据、处理图片、跑 Astro 构建、字体子集化、压缩内联脚本、最后生成 Pagefind 搜索索引。

第一次构建大概三分钟，产出 24 个页面、约 13 MB。

### 6. 推到 GitHub

建了一个公开仓库 `LLW929/leiwuyan-blog`。

这里遇到第三个坑：push 被 GitHub 拒绝，提示 `refusing to allow an OAuth App to create or update workflow .github/workflows/biome.yml without workflow scope`。主题自带一个代码检查的 CI 配置，而我用的 gh 令牌没有 workflow 权限。

要么给令牌加权限，要么把那个 CI 删掉。我选了后者——个人博客用不上 Biome 检查，删掉后推送正常。

### 7. 部署和绑域名

Cloudflare Pages 连上仓库，构建配置填：

- 框架预设：`Astro`
- 构建命令：`pnpm build`
- 输出目录：`dist`
- 环境变量：`NODE_VERSION=24`

保存后开始构建，四分钟左右出第一个 `*.pages.dev` 域名。再去 Custom domains 里填 `leiwuyan.top`，因为域名本来就托管在 Cloudflare，解析自动加好，两分钟生效。

## 二改的几个细节

主题默认带的东西挺多，我按自己的需要砍了一部分：

- **看板娘**关掉了。`public/pio` 目录占了 14.6 MB，是流萤的 Live2D 素材，跟站内风格也不搭。
- **音乐播放器**关掉了。示例歌单里是版权曲，留着不合适。
- **壁纸**换成五张原神立绘，做了轮播。原图加起来 19 MB，压成 1920 宽的 webp 后一共 1 MB 出头，推送和构建都轻了不少。
- **主题色**从默认的薄荷绿改成紫色（hue 280），跟壁纸色调统一。
- **示例文章**全部清掉，只留自己的。

## 评论系统

用了 giscus，免服务器，评论存在 GitHub Discussions 里。

配置要三样东西：仓库名、仓库 ID、分类 ID。仓库 ID 可以从 GitHub API 拿，分类 ID 得用 GraphQL 查。

一个容易踩的点：分类**别选 Announcements**，那个分类只有管理员能发讨论，访客评论会失败。选 General 就没问题。

映射方式我用的 `pathname`，比 `title` 稳——文章改标题不会导致评论丢失。

## 花了多少

一个下午，其中一半时间在跟网络较劲。钱只花了域名，托管和构建都在免费额度里。

后面要做的：把项目页填上，把竞赛和课程里的东西整理成文章。写东西比搭站慢多了，这是实话。

站点源码在这里：[LLW929/leiwuyan-blog](https://github.com/LLW929/leiwuyan-blog)，主题在 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly)。
