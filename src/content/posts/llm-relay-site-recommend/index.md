---
title: 大模型 API 中转站：一个导航站、一家我在用的，和用之前该知道的事
published: 2026-12-22T18:45:00+08:00
description: 前一篇写了找免费网络节点的站，这篇换到 AI 这边：白嫖大模型 API 中转站的导航站 link.hcnsec.cn，以及我自己在用的 LLM Go。附邀请码 9JKTTPFDWSFS 和注册步骤。
image: ./cover.webp
tags: [AI, API, 中转站, 站点推荐, 风险提示]
category: 工具
draft: false
pinned: false
comment: true
---

上一篇写[免费机场汇总站](https://leiwuyan.top/posts/free-airport-site-recommend/)的时候提过一句：用之前先看看里面的门道。AI 这边也差不多，大模型 API 中转站，0 元额度、邀请返利、签到送刀，玩法比机场还花。这篇写一下最近在用的两家，还有用之前该知道的几件事。

## 先说结论

- 找站：`link.hcnsec.cn`，把几十家国内大厂、公益站和中转站收在一页里，还在更新，适合先挑几家自己试。
- 用站：`api.llmgo.net`（LLM Go），我拿它接 Claude Code 和 Codex CLI，模型全，文档写得清楚，CC Switch 点一下就能导入。

:::tip
**注册入口（已带邀请码）**：<https://api.llmgo.net/register?aff=9JKTTPFDWSFS>

邀请码：**`9JKTTPFDWSFS`**

打开上面这个链接会自动填好，注册时也能手动填进「邀请码（可选）」那一栏。走邀请链接通常比直接注册多一份新人优惠，具体以注册页实际显示为准。
:::

![LLM Go 注册页，邀请码可以直接填在表单里](./images/llm-register.webp)

## 导航站：link.hcnsec.cn

标题很直白：「白嫖大模型 api 中转站导航网——收录各种公益、免费、可白嫖的大模型 api 网站，挨个白嫖，彻底实现 token 自由」。上面分四类：大厂、普通中转站、公益 API、开源。

![link.hcnsec.cn 首页](./images/hcn.webp)

往下翻会发现它挺像个吃瓜帖。每家都有一段站长点评，评分和评论数也挂着，比如「熊猫API」那条直接写「很多模型貌似有映射，而且价格是按一千 token 计费，不是一百万 token 计费」，这种话广告页上看不到。里面还混着「伪大厂」，比如 code.x-aio 的点评是「正儿八经的公司……算半个大厂」；有条名字就叫「垃圾」的，点评是「有人投稿说本站是垃圾，故已批准同意，欢迎大家访问垃圾」，点进去看看就知道了。页面底部挂着新疆一家网安公司的备案（新ICP备 2026…），说明有主体在运营。

当个情报站用挺合适：先看点评再决定注册哪家。具体给多少、好不好用别直接信，花十分钟注册试一下最准。

## 我自己在用的：LLM Go

LLM Go 和导航站里那些小中转不太一样，做得像个正经 AI 平台：首页、画布、图片、视频、Skill、插件中心、灵感、接入文档、模型价格，都有，界面也挺干净。

![LLM Go 首页](./images/llm-home.webp)

### 为什么选它

模型全。价格页写着 169 项模型定价，官方分组里 OpenAI 48 项、Anthropic 52 项、Gemini 14 项、DeepSeek 8 项、Grok 8 项，gpt-5.6、claude-fable-5、claude-opus-5、deepseek-v4.1-flash 这些都有。

接口兼容 OpenAI 和 Anthropic 两种格式，端点都是 `https://api.llmgo.net`，现有客户端基本不用改。

接入省事。文档里有一篇讲怎么用 CC Switch 导入：密钥页选好分组，点「导入到 CC Switch」，浏览器唤起 `ccswitch://`，自动配好 Claude Code 或 Codex CLI，切一下服务商就能用。

计费按分组倍率来，同一个模型不同分组价格差好几倍，下面列几个我翻到的：

| 分组 | 倍率 | 对应到什么 |
| --- | --- | --- |
| DeepSeek【官方 1.5 折】 | 0.15× | deepseek-v4.1-flash 实付 ¥0.15 / 百万输入 Token |
| Gpt Fast 模式【免】 | 1.5× | 官方默认模式，标注限时免 fast 费、不降智 |
| GPT 高速 UltraFast【免】 | 2.5× | 倍速但按标准价扣，不额外收费 |
| claude 逆向 | 4× | claude-fable-5 约 ¥4 / 百万输入 Token |
| claude max 满血 | 12× | 最贵的正价档 |

:::tip
分组名里的「逆向」「满血」是渠道标签，和官方直连不完全一样，体验会随上游波动。想试的话从便宜的分组、小额度开始，用顺了再加，稳妥一些。
:::

### 注册步骤

1. 打开 <https://api.llmgo.net/register?aff=9JKTTPFDWSFS>，邮箱和密码（至少 6 位），勾选同意条款；
2. 「邀请码（可选）」那一栏填 `9JKTTPFDWSFS`（页面会从链接里自动带上）；
3. 登录后进「获取 API Key」，选要用的分组（Claude 分组给 Claude Code 用，OpenAI 分组给 Codex 用）；
4. 想少折腾就点「导入到 CC Switch」；不想装 CC Switch 的话，密钥页里也能复制手动的 Claude Code / Codex 配置。

:::tip
文档里有一句挺重要：「接口可用范围以当前 API Key 分组为准」。分组选错了，在 Claude Code 里选别的模型就调不通，别以为是站挂了。
:::

### 用之前，先知道这几点

- 分组名里的「逆向」「限时免」「满血」是渠道标签，同一个模型在站里走的不止一条路，不同分组体验会有差别，选之前看一眼该分组的说明；
- 充值和售后都在站内，页面上留了客服微信。建议先小额充一点跑两天，顺了再加，哪一步出问题也不至于损失太大；
- 我自己这几天接 CC Switch 的体验正常：模型能调通，速度可以接受。更长时间的表现还在观察，有新情况会补在这篇里。

## 中转站通用的那几条

不管用导航站里哪家，这几条都一样：注册时邮箱和密码尽量跟常用账号分开，每个站一个密码；API Key 只放自己电脑上，别贴群别发截图；先买最小档试两天，用顺了再续；请求会经过对方服务器，敏感数据和公司代码尽量走官方渠道；用之前顺手看一眼当地法规和站点服务条款。

## 链接汇总

- 中转站导航：<https://link.hcnsec.cn/>
- LLM Go 首页：<https://api.llmgo.net/>
- LLM Go 模型价格：<https://api.llmgo.net/canvas/pricing>
- LLM Go 邀请链接 / 邀请码 `9JKTTPFDWSFS`：<https://api.llmgo.net/register?aff=9JKTTPFDWSFS>

这篇写的是我自己看到、自己在用的东西，邀请链接就在上面，用不用随你；各家的额度和价格变得快，以页面上写的为准。
