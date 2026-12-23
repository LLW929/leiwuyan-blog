# Leiwuyan 的个人博客

记录嵌入式开发、三维建模和 AI 工具折腾过程的一个静态博客。

- 线上地址：<https://leiwuyan.top>
- 源码仓库：<https://github.com/LLW929/leiwuyan-blog>
- 姊妹项目：[雪夜粒子圣诞树](https://1222.leiwuyan.top/) · [AudioBuddy 声音哨兵](https://github.com/LLW929/AudioBuddy)

## 这个站是什么

基于 [Firefly](https://github.com/CuteLeaf/Firefly) 主题二次开发的个人博客。主题本身基于 [Fuwari](https://github.com/saicaca/fuwari)，用 Astro 7 做静态站点生成，部署在 Cloudflare Pages 上，推送到 `main` 自动构建上线。

主要改过的地方：

- 站点信息：站名 `Leiwuyan`、域名 `leiwuyan.top`、紫色主题色（色相 280）、卡片描边
- 头像、关于页、网站推荐（书签导航）全部换成自己的内容
- 首页横幅：5 张《原神》角色壁纸轮播（甘雨 / 雷电将军 / 神里绫华 / 胡桃 / 芙宁娜），6 秒淡入切换
- 打赏页：微信 + 支付宝个人收款码
- 评论系统：giscus（GitHub Discussions）
- 清空了主题自带的示例文章、动态、项目、看板娘素材和示例音乐
- 子页面横幅高度与主页统一（65vh）
- 写了 4 篇文章（见下）

技术栈：Astro 7 · Tailwind CSS 4 · Svelte 5 · TypeScript 6 · Pagefind 搜索 · Swup 过渡动画。

## 目录结构

```
.
├─ src/
│  ├─ config/              # 站点配置（日常修改都在这里）
│  │  ├─ siteConfig.ts         # 站名、域名、主题色、页面开关、文章列表布局
│  │  ├─ profileConfig.ts      # 头像、名字、签名、社交链接
│  │  ├─ navBarConfig.ts       # 导航菜单
│  │  ├─ backgroundWallpaper.ts# 横幅壁纸、轮播、横幅文字
│  │  ├─ announcementConfig.ts # 左侧公告
│  │  ├─ booknavConfig.ts      # 网站推荐页
│  │  ├─ sponsorConfig.ts      # 打赏页
│  │  ├─ commentConfig.ts      # 评论（giscus）
│  │  ├─ friendsConfig.ts      # 友链
│  │  ├─ musicConfig.ts        # 音乐播放器（当前关闭）
│  │  └─ pioConfig.ts          # 看板娘（当前关闭）
│  ├─ content/
│  │  ├─ posts/            # 文章（每篇一个文件夹：index.md + cover.webp + images/）
│  │  ├─ spec/             # 关于页、留言板、友链页的正文
│  │  ├─ dynamic/          # 动态（空）
│  │  └─ projects/         # 项目页数据（空）
│  ├─ assets/images/       # 头像、横幅壁纸
│  ├─ constants/constants.ts   # 横幅高度等全局常量
│  └─ pages/ components/ layouts/ styles/ ...   # 主题组件，一般不动
├─ public/                 # 静态文件（favicon、打赏二维码、音乐等）
├─ scripts/                # 构建辅助脚本
├─ astro.config.mjs
├─ package.json
├─ wrangler.jsonc          # Cloudflare 配置
├─ AGENTS.md               # 给 AI 协作者的交接文档
├─ DISCLAIMER.md           # 版权与免责声明
└─ LICENSE                 # 原主题 MIT 许可（保留）
```

## 本地开发

环境要求：Node.js ≥ 22.23.4，pnpm 12。

```powershell
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # 输出到 dist/
pnpm preview
```

> 构建时 Astro 会联网下载字体。如果本机需要走代理，请设置：
>
> ```powershell
> $env:HTTP_PROXY="http://127.0.0.1:7890"
> $env:HTTPS_PROXY="http://127.0.0.1:7890"
> $env:NODE_USE_ENV_PROXY="1"
> ```
>
> 最后一行不能省，只设前两行 Node 不会走代理。

## 部署

Cloudflare Pages 连接本仓库，构建配置：

| 项 | 值 |
| --- | --- |
| 框架预设 | Astro |
| 构建命令 | `pnpm build` |
| 输出目录 | `dist` |
| 环境变量 | `NODE_VERSION=24` |

推送到 `main` 后约 4 分钟自动上线，自定义域名为 `leiwuyan.top`。

## 写文章

文章放在 `src/content/posts/<slug>/index.md`，同目录放 `cover.webp` 和正文图片。

```yaml
---
title: 文章标题
published: 2026-12-21T20:30:00+08:00   # 必须带时区，否则会按 UTC 显示成次日
description: 列表和分享卡片里显示的摘要
image: ./cover.webp
tags: [标签1, 标签2]
category: 分类名
draft: false
pinned: false
comment: true
---
```

正文图片放 `images/`，用相对路径引用：`![说明](./images/xxx.webp)`。

## 文章列表

| 文章 | 分类 |
| --- | --- |
| [学生党正版软件清单：不花冤枉钱，也不用破解版](https://leiwuyan.top/posts/free-software-for-students/) | 工具 |
| [这个博客是怎么搭起来的](https://leiwuyan.top/posts/how-this-blog-was-built/) | 建站 |
| [雪夜粒子圣诞树：单文件、零依赖的 3D 粒子贺卡](https://leiwuyan.top/posts/noel-particle-tree/) | 项目 |
| [AudioBuddy 声音哨兵：谁在出声，一眼看清](https://leiwuyan.top/posts/audiobuddy-sound-monitor/) | 项目 |

## 致谢与许可

- 主题：[CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly)，MIT License，原 `LICENSE` 文件保留
- 上游模板：[saicaca/fuwari](https://github.com/saicaca/fuwari)
- 本站的改动与文章版权归站长所有
- 壁纸、角色形象等第三方素材的版权归属与使用说明见 [DISCLAIMER.md](./DISCLAIMER.md)

## 免责声明

本站为个人非商业博客。部分图片素材版权归原权利人所有（详见 [DISCLAIMER.md](./DISCLAIMER.md)），如权利人认为内容不当可联系移除。站内文章仅代表个人经验，按文章操作风险自担。
