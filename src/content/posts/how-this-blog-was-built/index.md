---
title: 这个博客是怎么搭起来的
published: 2026-12-21T21:10:00+08:00
description: 用 Astro 和 Firefly 主题，改完配置、接上评论，推 GitHub 交给 Cloudflare Pages，挂在 leiwuyan.top 上。记一下整个过程。
image: ./cover.webp
tags: [Astro, Cloudflare, 博客, 建站]
category: 建站
draft: false
pinned: false
comment: true
---

一直想弄个自己的地方放笔记，域名 leiwuyan.top 早就买了，拖着没动。后来翻了翻现成的博客主题，看 Firefly 挺顺眼，就定了。

它是 Astro 的项目，在 Fuwari 的基础上改的。左边个人卡、右边统计和日历、中间文章列表，布局我挺喜欢。而且配置基本都收在 `src/config/` 一个目录里，改站名、换头像、换壁纸这些不用去翻组件代码。

把主题源码下下来，进目录装依赖、本地起服务：

```bash
pnpm install
pnpm dev
```

默认在 4321 端口。写完觉得可以了就跑 `pnpm build`，输出在 `dist`。

配置里我改的东西不多：站名和副标题、域名、头像、主题色（改成紫色），壁纸换成五张原神立绘做轮播，把看板娘和音乐播放器关了，打赏页换成自己的收款码，导航和用不上的栏目也顺手清了一下。

评论用的是 giscus，评论内容存在 GitHub Discussions 里。它要仓库 ID 和分类 ID 两个值，分类选 General，因为 Announcements 只有仓库管理员能发帖，访客评论会失败。

代码推到 GitHub 仓库 `LLW929/leiwuyan-blog`，然后去 Cloudflare Pages 里新建项目连上这个仓库。构建命令写 `pnpm build`，输出目录填 `dist`，环境变量加一个 `NODE_VERSION=24`。后面每次往 main 推提交，它就会自己重新构建，几分钟上线。域名本来就托管在 Cloudflare，在 Custom domains 里把 leiwuyan.top 填上就通了。

差不多一个下午弄完。以后要写新文章，就在 `src/content/posts/` 下面新建目录，放一个 `index.md` 和封面图，push 就完事。

源码在 [LLW929/leiwuyan-blog](https://github.com/LLW929/leiwuyan-blog)，主题是 [CuteLeaf/Firefly](https://github.com/CuteLeaf/Firefly)。
