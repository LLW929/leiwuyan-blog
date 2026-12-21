---
title: 学生党正版软件清单：不花冤枉钱，也不用破解版
published: 2026-12-21T20:30:00+08:00
description: 3ds Max、JetBrains、GitHub、Office、Azure，这些正版对学生基本免费。每款都拆成入口、材料、步骤、卡点和续期六段，照着点就行，附我装破解版时踩到的坑。
image: ./cover.webp
tags: [软件, 学生认证, 正版, 工具]
category: 工具
draft: false
pinned: true
comment: true
---

入学一年多，装过的软件比写过的代码还多。最开始跟很多人一样，遇到要钱的软件就去搜“XX 破解版”，结果有两小时耗在杀毒软件报毒、安装器捆绑全家桶上，最后装出来一个开机自启三个后台进程的东西。

后来发现，这些软件对学生本来就免费。只是它们的入口不在搜索结果第一条里，得自己去官网翻。

这篇把我自己走通的渠道整理一下，都是能查到官方页面的，不是那种来路不明的资源站。这次把每款都拆成入口、材料、步骤、卡点、期限、限制六段，照着点就行，不用再去搜教程。

## 动手前的准备

四样东西先备齐，后面每个网站都要用。

### 1. 学信网的《教育部学籍在线验证报告》

最常用的材料，路径就四步：

1. 打开[学信档案](https://my.chsi.com.cn/)，用学信网账号登录（没账号先注册，要身份证和手机号）
2. 顶栏点“在线验证报告”
3. 选《教育部学籍在线验证报告》中文版，点申请
4. 申请完可以下载 PDF，也能直接复制 16 位在线验证码给对方

注意要的是“学籍”报告，不是“学历”备案表——在读学生还没毕业，学历那一栏是空的，选错就白下一份。

:::note
报告有有效期，申请时留意页面上的期限；到期前一个月内或者过期之后，都能在学信档案里点“延长验证有效期”。所以别提前一周囤在电脑里，哪个认证要用就现去下。
:::

### 2. 学校邮箱

先确认三件事：学校有没有发 .edu.cn 邮箱、这个邮箱能不能收国外网站的邮件（有的学校默认拦外网）、密码还记不记得。很多人的校园邮箱入学后再没登过，到要用了才发现被停用。没有校园邮箱也不等于不能申请，往下看。

### 3. 学生证照片

拍清楚有注册章和有效日期的那一页，别反光、别裁掉边。GitHub 的人工审核会看日期。

### 4. 留出等审核的时间

- 微软 / Azure：校园邮箱验证，基本当场
- JetBrains：校园邮箱当场激活；走人工审核要等回复
- Autodesk：网页验证，我那次十分钟左右就过了
- GitHub：人工审核，我等了三天左右

## Autodesk：3ds Max、AutoCAD、Maya

我建模用 3ds Max，正版教育授权是直接在 [Autodesk 教育页面](https://www.autodesk.com.cn/education/edu-software/overview)申请的。

**入口**：[https://www.autodesk.com.cn/education/edu-software/overview](https://www.autodesk.com.cn/education/edu-software/overview)（中国站，找页面里的“学生”入口）

**准备材料**：Autodesk 账号；学信网《教育部学籍在线验证报告》PDF；满足 Autodesk 的最低年龄要求、在合格高等教育机构在读。不用学校开介绍信。有学校邮箱的也可以直接用邮箱验证，快一点。

**步骤**：

1. 打开上面的页面，点“学生”入口，登录或注册 Autodesk 账号
2. 身份选“学生”，填学校名称、专业、预计毕业年份
3. 上传学籍证明（学信网 PDF），或者走校园邮箱验证
4. 验证通过后选产品：3ds Max、AutoCAD、Maya 任选，点“选择”开始下载
5. 装完打开软件，用刚才的教育账号登录，授权自动生效

**容易卡住的地方**：

- 学信网报告过期或者截图糊了：重新申请一份，传 PDF 原件，别传微信压过的图
- 学校名在列表里搜不到：选“找不到我的学校”，按页面提示手动填
- 账号之前买过商业授权：教育入口认不出来，一般得换个邮箱重新申请
- 安装包十几个 G，一定从官网下，别去资源站

**授权期限与续期**：一年期。到期前 30 天就能开始续展，登录教育产品页面能看到具体到期日。只要还是学生，每年都能续。

**不适合用来做什么**：

- 教育版**只能用于学习**，接商业项目属于违规，被查到授权会收回去。
- AutoCAD 教育版打印出来的图带“教育版”标记，交作业会有点尴尬。3ds Max 没这个限制，但许可条款一样。

我是大一下学期申请的，十分钟左右网页就过了，比找破解版省事。

## JetBrains 全家桶

写 C 用 CLion，写 Python 用 PyCharm，这两个我都在用正版。学生授权在 [JetBrains 学生页](https://www.jetbrains.com/academy/student-pack/)申请（旧的 education 链接现在会跳到这里）。

**入口**：[https://www.jetbrains.com/academy/student-pack/](https://www.jetbrains.com/academy/student-pack/)

**准备材料**：一个 JetBrains 账号；校园邮箱最快；没有校园邮箱就传学信网报告或者学生证照片。

**步骤**：

1. 打开学生页，点申请
2. 优先填学校邮箱，收到验证邮件点里面的链接
3. 没有学校邮箱的，选“官方证明文件”，上传学信网报告或学生证照片，等人工审核
4. 通过后用这个账号登录 Toolbox App，装 CLion、PyCharm，授权自动带上

**容易卡住的地方**：

- 学校邮箱收不到验证信：翻垃圾邮件；如果是学校拦了外网邮件，换学信网材料走人工
- 这个邮箱以前注册过 JetBrains 账号：登录旧账号确认身份，别重复注册
- 忘了续期：我第一次忘记续，某天打开突然提示授权过期，只能重新提交，等了半天才恢复，所以最好在日历里记一笔

**授权期限与续期**：一年，每年要重新确认一次学生身份，到期前在账号里续一下就行。

**不适合用来做什么**：仅限个人学习，不能拿去接商业项目；毕业就失效。

顺便说一句，JetBrains 的学生授权也包含在下面这个包里。

## GitHub Student Developer Pack

[GitHub 学生包](https://education.github.com/pack)是性价比最高的一个：认证一次，里面挂着几十个服务的免费额度。

我用得上的几项：

- **GitHub Copilot** 学生免费，补全和聊天都能用
- **JetBrains 全家桶** 也在里面
- **Namecheap 免费 .me 域名**一年（我用的是自己买的 .top，这个没领）
- **DigitalOcean 100 美元额度**，够跑几个月小服务器
- 一堆对象存储、监控、API 服务的试用额度

**入口**：[https://education.github.com/pack](https://education.github.com/pack)（申请在 GitHub 设置页：[github.com/settings/education/benefits](https://github.com/settings/education/benefits)）

**准备材料**：先有一个 GitHub 个人账号并绑好邮箱；学籍证明四选一——带当前注册日期的学生证、课表、成绩单、在读证明或学信网报告，核心是能看清日期。如果页面要求校园邮箱，先去账号设置里把学校邮箱添加并验证。

**步骤**：

1. 登录 GitHub，打开 [github.com/settings/education/benefits](https://github.com/settings/education/benefits)
2. 在 GitHub Education 一栏点“Start an application”
3. 填学校、预计毕业时间，上传证明照片
4. 提交，等人工审核（官方说法是几天内，我等了三天左右）
5. 通过后打开 [education.github.com/pack](https://education.github.com/pack)，里面的 offer 一个个点领取

**容易卡住的地方**（官方文档列的拒因，几乎都在这几条）：

- 照片不清晰、日期对不上、看不出当前在读 → 重传一张带日期的清晰材料
- 学校邮箱域名不被识别 → 找 GitHub Education Support，提供学校全名、官网、邮箱域名
- 这个校园邮箱已经被别的 GitHub 账号领过 → 不能复用；GitHub 也不允许一个人多个账号，得先合并
- 学校发邮箱太松（入学前就给）→ 会要求补学籍证明

被拒绝一次也别急，换个材料重新提交就行。

**授权期限与续期**：在校期间有效；到期后如果还是学生，回设置页重新走一遍申请。部分合作方的额度不能续，领的时候看清楚说明。

**不适合用来做什么**：学生权益仅限个人学习，别拿免费额度跑商业服务；Copilot 学生免费也一样，只限个人用途。

## 微软和 Office

这块看学校。如果学校买了 Microsoft 365 教育版，用学校邮箱登录 [Office 教育页面](https://www.microsoft.com/zh-cn/education/products/office)就能用。

**入口**：[https://www.microsoft.com/zh-cn/education/products/office](https://www.microsoft.com/zh-cn/education/products/office)；学校开通了的，直接去 [office.com](https://www.office.com) 用学校邮箱登录

**准备材料**：学校发的教育邮箱；学校已开通 A1 或 A3。A1 免费，只有核心 Office 的网页版；A3 含桌面版，是学校付费买的。

**步骤**：

1. 打开 [office.com](https://www.office.com)，用学校邮箱登录
2. 学校开了 A1：登录后能看到 Word、Excel、PowerPoint 网页版
3. 学校开了 A3：页面上会出现“安装 Office”，点它下载桌面版安装包
4. 学校没开：找学校的网络中心或信息中心确认，A1 是学校层面免费开通的，学生自己开不了

**容易卡住的地方**：

- 登录提示“找不到具有该电子邮件地址的帐户”：学校没给你开，或者邮箱拼错了
- 学校只开了 A1：没有桌面版，别以为是自己漏领了
- 学校邮箱不是 .edu.cn：微软不看后缀，看学校有没有订阅

**授权期限与续期**：在校期间、学校订阅在就一直能用，不用自己续。

**不适合用来做什么**：学校账号只给校内用，毕业后学校收回就没了。也别为了 Office 去下所谓的“KMS 激活工具”——那类工具本质是改系统激活状态，来源不可控，杀软报毒不是误报。

## Azure for Students

**入口**：[https://azure.microsoft.com/zh-cn/free/students/](https://azure.microsoft.com/zh-cn/free/students/)

**准备材料**：校园邮箱，不需要信用卡。仅限全日制大学生。

**步骤**：

1. 打开页面点“免费开始”
2. 用学校邮箱登录或注册
3. 按提示完成学生身份验证
4. 拿到 100 美元额度和 12 个月免费服务

**容易卡住的地方**：学校邮箱验证不过（域名不在微软的教育域名库里）；12 个月到期没续，额度会失效。

**授权期限与续期**：12 个月，只要还是学生就能每年续订。

**不适合用来做什么**：额度用完服务就停，别拿来跑正式项目或商业服务。

另外还有个不需要信用卡的“面向学生的 Azure 入门版”，额度小一些，拿来做测试机也够。

## 设计类：有免费的，也有更便宜的替代

不是所有软件都有学生版，但这几个本身就免费：

- **Blender**：建模、渲染、雕刻、动画全都有，开源免费，官网 [blender.org/download](https://www.blender.org/download/)。我拿它做过一次模型导入测试，界面跟 3ds Max 差别挺大，但功能够用。
- **DaVinci Resolve**：免费版剪辑，导出不带水印，做项目演示视频足够，官网 [blackmagicdesign.com/products/davinciresolve](https://www.blackmagicdesign.com/products/davinciresolve)。
- **Figma**：教育版免费，要去 [figma.com/education](https://www.figma.com/education/) 认证学生身份，做界面原型很方便。
- **Krita / Inkscape / GIMP**：分别对应画画、矢量、修图，官网 [krita.org](https://krita.org/)、[inkscape.org](https://inkscape.org/)、[gimp.org](https://www.gimp.org/)，替代 PS/AI 的免费方案，功能没商业软件全，但作业级别的活都能干。

## 嵌入式这边

我们专业这块基本不用花钱：

- **STM32CubeIDE** 免费，ST 官方出的，[st.com 上的下载页](https://www.st.com/en/development-tools/stm32cubeide.html)
- **VS Code + PlatformIO** 免费，插件生态好，[platformio.org](https://platformio.org/)
- **立创 EDA** 免费，画原理图和 PCB，跟立创打样流程是打通的，[lceda.cn](https://lceda.cn/)
- **Keil** 有评估版，但限制代码大小，51 的评估版只有 2KB，工程一大就编译不过。学校机房一般装了正版，能去机房编译就去机房。

我自己的做法是：小工程用评估版练手，超过限制就换到机房电脑上编译，或者干脆用 SDCC 这类开源工具链。

## 怎么判断一个下载站靠不靠谱

这条比前几条都重要，因为软件本身免费，不代表随便哪个站下的都干净。

我现在的判断顺序：

1. **先看域名**。官网域名基本是品牌名，`autodesk.com`、`jetbrains.com`，不是 `autodesk-cn-download.xxx` 这种。国内分公司会用 `.com.cn`，但主体还是品牌名本身。
2. **有“高速下载器”的直接关掉**。正规官网的下载按钮不会让你先装一个下载器。
3. **右键看数字签名**。安装包属性里有签名信息，签名者是公司名，说明没被二次打包；没有签名或者签名者乱七八糟的，别装。
4. **安装包体积明显不对的别装**。官网 200MB 的安装包，资源站给 40MB，多半是被塞了东西。

至于破解补丁，问题不在“能不能用”，在于你根本不知道那个补丁除了改授权还干了什么。常见的捆绑是挖矿程序、浏览器主页劫持、账号密码窃取。我见过同学装完破解版 CAD，第二天 QQ 被盗。

真要用某款软件，先花五分钟查一下有没有学生版，通常都有。

## 常见问题

**学校没买 Office 教育版怎么办？**

三条路：让学校管理员去免费开通 A1（只有网页版）；用 WPS 或者微软的网页版免费版凑合；或者看看 GitHub 学生包里有没有能用的。桌面版 Office 要学校买 A3，学生个人账号自己买不了。

**邮箱不是 .edu.cn 能不能过？**

能。海外平台看的是学校域名在不在名单里，不认 .edu.cn 这个后缀；不少学校用的是 `.edu` 或者 `.ac.cn` 结尾。微软和 Azure 走校园邮箱，域名不被识别就找对应的教育支持。GitHub 如果没有校园邮箱，就用学生证或学信网材料走人工审核。

**审核被拒了怎么办？**

先看拒因：材料模糊、日期不对、邮箱已被占用，按原因补材料重交就行，GitHub 和 JetBrains 都不限次数。只有 GitHub 的校园邮箱不能给第二个账号复用。

**毕业后授权怎么处理？**

教育授权是给“在读学生”的，毕业后到期就不再续：Autodesk、JetBrains 到期失效；GitHub 学生包到期后不能以学生身份续；学校邮箱被收回后 Office 和 Azure 也跟着没。想继续用要么买正版，要么换免费替代（Blender、DaVinci、Krita 那几个）。

## 最后

学生身份是有期限的，教育授权一般一年一续。我现在给自己立了个规矩：每年九月开学，把 Autodesk、JetBrains、GitHub 三个授权挨个点一遍，续上。

另外，教育版别拿去接商业项目。钱是小事，授权被收回、账号被标记，影响的是以后。

希望这份清单能帮你少走点弯路。有漏掉的渠道，欢迎在下面留言补充。
