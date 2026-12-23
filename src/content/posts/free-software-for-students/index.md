---
title: 学生党正版软件清单：不花冤枉钱，也不用破解版
published: 2026-12-21T20:30:00+08:00
description: 3ds Max、JetBrains、GitHub、Office、Azure，这些软件对学生本来就免费。记一下我自己走通的申请入口和步骤，还有踩过的坑。
image: ./cover.webp
tags: [软件, 学生认证, 正版, 工具]
category: 工具
draft: false
pinned: true
comment: true
---

入学一年多，装过的软件比写过的代码还多。最开始跟很多人一样，遇到要钱的软件就去搜“XX 破解版”，结果有两小时耗在杀毒软件报毒、安装器捆绑全家桶上，最后装出来一个开机自启三个后台进程的东西。

后来才发现，这些软件对学生本来就免费，只是入口不在搜索结果第一条里，得自己去官网翻。

下面是我自己申请过的几个，都是官方渠道。每个的步骤和注意点都写上，照着做就行。

## 先准备几样东西

**学信网的《教育部学籍在线验证报告》** 最常用。打开[学信档案](https://my.chsi.com.cn/)登录（没账号先注册，要身份证和手机号），顶栏点“在线验证报告”，选《教育部学籍在线验证报告》中文版，点申请就行。申请完能下载 PDF，也能直接复制 16 位验证码给对方。注意选“学籍”不是“学历”，在读生学历那栏是空的，选错白下一份。报告有有效期，到期前一个月内或者过期后都能点“延长验证有效期”，不用提前囤。

**学校邮箱**。确认三件事：学校发没发 .edu.cn 邮箱、能不能收国外网站的邮件（有的学校默认拦外网）、密码还记不记得。很多人的校园邮箱入学后就没登过，要用才发现被停用。没有校园邮箱也不代表不能申请，下面会写怎么办。

**学生证照片**。拍有注册章和有效日期的那页，别反光别裁边。

**时间上**，微软/Azure、JetBrains 走校园邮箱基本当场；Autodesk 我那次十分钟左右；GitHub 是人工审核，等了三天。

## Autodesk（3ds Max、AutoCAD、Maya）

我建模用 3ds Max，在 [Autodesk 教育页面](https://www.autodesk.com.cn/education/edu-software/overview)申请的教育授权。

注册并登录 Autodesk 账号后，点“学生”入口，身份选学生，填学校、专业、预计毕业年份，然后上传学信网 PDF 或者用学校邮箱验证。过了之后选产品，3ds Max、AutoCAD、Maya 都能下，装完用这个账号登录就自动激活。

会卡住的几个地方：学信网报告过期或者截图糊了，重新申请一份，传 PDF 原件；学校名搜不到，选“找不到我的学校”手动填；账号以前买过商业授权的，教育入口认不出来，一般得换个邮箱重新申请。安装包十几个 G，记得从官网下。

授权一年期，到期前 30 天能续，只要还是学生每年都能续。只能拿来做学习，接商业项目属于违规。AutoCAD 教育版打出来的图带“教育版”标记，交作业有点尴尬；3ds Max 没这个标记，但许可条款一样。

我是大一下学期申请的，网页十分钟就过了，比找破解版省事。

## JetBrains 全家桶

写 C 用 CLion，写 Python 用 PyCharm，都是正版。入口在 [JetBrains 学生页](https://www.jetbrains.com/academy/student-pack/)（旧的 education 链接会跳到这里）。

申请时优先填学校邮箱，收到验证信点链接就行。没有学校邮箱的，选“官方证明文件”，传学信网报告或者学生证照片，等人工审核。通过后用这个账号登 Toolbox App 装 CLion、PyCharm，授权自动带上。

学校邮箱收不到信先翻垃圾箱；学校拦了外网邮件就走人工。邮箱以前注册过 JetBrains 的就登旧账号，别重复注册。授权一年，每年要重新确认一次学生身份。我第一次忘了续，某天打开突然提示过期，重新提交等了半天才恢复，后来在日历里记了一笔。

仅限个人学习，不能接商业项目，毕业失效。

## GitHub 学生包

[GitHub Student Developer Pack](https://education.github.com/pack) 性价比最高，认证一次，里面挂了几十个服务的免费额度。我用得上的：Copilot 学生免费；JetBrains 全家桶也在里面；Namecheap 免费 .me 域名一年（我用自己买的 .top，这个没领）；DigitalOcean 100 美元额度，够跑几个月小服务器；还有一堆对象存储和 API 的试用额度。

申请在 [github.com/settings/education/benefits](https://github.com/settings/education/benefits)。前提是有个 GitHub 账号并绑好邮箱。证明材料四选一：带当前注册日期的学生证、课表、成绩单、在读证明或者学信网报告，重点是日期看得清。页面要求校园邮箱的话，先去账号设置里把学校邮箱加上并验证。

打开上面那个设置页，GitHub Education 一栏点“Start an application”，填学校、预计毕业时间，传证明照片，提交等审核（官方说几天内，我等了三天左右）。通过后去 pack 页面一个个领。

常见被拒的原因就那几条：照片糊、日期对不上、看不出在读；学校邮箱域名不被识别（找 GitHub Education Support，给学校全名、官网、邮箱域名）；这个邮箱已经被别的 GitHub 账号领过（不能复用，也不允许一人多号，得先合并）；学校发邮箱太早会被要求补学籍证明。被拒了换材料重交就行。

在校期间有效，到期还是学生就回设置页重走一遍。有些合作方额度不能续，领的时候看清楚。同样只限个人学习，别拿免费额度跑商业服务。

## 微软和 Office

这块看学校。学校买了 Microsoft 365 教育版的话，用学校邮箱登 [Office 教育页面](https://www.microsoft.com/zh-cn/education/products/office)或者 [office.com](https://www.office.com) 就能用。学校开了 A1（免费，只有网页版）的话，登录能看到 Word、Excel、PowerPoint 网页版；开了 A3（学校付费，含桌面版）页面上会有“安装 Office”，点了下桌面版安装包。学校没开就找网络中心或信息中心，A1 是学校层面免费开通的，学生自己开不了。

登录提示“找不到具有该电子邮件地址的帐户”，一般是学校没给你开或者邮箱拼错了。学校只开 A1 的没有桌面版，不是你漏领。邮箱不是 .edu.cn 没关系，微软看学校有没有订阅，不看后缀。

在校期间、学校订阅在就一直能用，不用自己续。毕业后学校收回就没了。也别为了 Office 去下所谓的 KMS 激活工具，那类工具来源不可控，杀软报毒不是误报。

## Azure for Students

入口：[https://azure.microsoft.com/zh-cn/free/students/](https://azure.microsoft.com/zh-cn/free/students/)。校园邮箱就能申请，不用信用卡，仅限全日制大学生。打开点“免费开始”，用学校邮箱登录，按提示完成学生身份验证，拿 100 美元额度和 12 个月免费服务。

学校邮箱域名不在微软教育域名库里会验证不过；12 个月到期没续，额度失效。每年能续，只要还是学生。额度用完服务就停，别拿来跑正式项目。另外还有个不用信用卡的“面向学生的 Azure 入门版”，额度小一些，当测试机够用。

## 设计类

不是所有软件都有学生版，这几个本身就免费：

- **Blender**：建模、渲染、雕刻、动画都有，开源免费，官网 [blender.org/download](https://www.blender.org/download/)。我拿它做过一次模型导入测试，界面跟 3ds Max 差别挺大，但功能够用。
- **DaVinci Resolve**：免费版剪辑，导出不带水印，做项目演示视频够用，[blackmagicdesign.com/products/davinciresolve](https://www.blackmagicdesign.com/products/davinciresolve)。
- **Figma**：教育版免费，去 [figma.com/education](https://www.figma.com/education/) 认证学生身份。
- **Krita / Inkscape / GIMP**：画画、矢量、修图，[krita.org](https://krita.org/)、[inkscape.org](https://inkscape.org/)、[gimp.org](https://www.gimp.org/)。功能没商业软件全，作业级别的活都能干。

## 嵌入式这边

我们专业这块基本不用花钱：STM32CubeIDE 免费，ST 官方出的（[下载页](https://www.st.com/en/development-tools/stm32cubeide.html)）；VS Code + PlatformIO 免费，插件多（[platformio.org](https://platformio.org/)）；立创 EDA 免费，画原理图和 PCB，跟立创打样是打通的（[lceda.cn](https://lceda.cn/)）。

Keil 有评估版，但限制代码大小，51 的评估版只有 2KB，工程一大就编译不过。学校机房一般有正版，能去机房编译就去机房。我自己的做法是小工程用评估版练手，超过限制就换机房电脑，或者干脆用 SDCC 这类开源工具链。

## 怎么判断下载站靠不靠谱

软件免费不代表随便哪个站下的都干净。我现在会看这几样：域名是不是品牌名本身（`autodesk.com`、`jetbrains.com`，不是 `autodesk-cn-download.xxx` 这种；国内分公司会用 `.com.cn`，主体还是品牌名）；有“高速下载器”的直接关掉；右键看安装包属性里的数字签名，签名者是公司名才算没被二次打包；体积明显不对的别装，官网 200MB 的包资源站给 40MB，多半被塞了东西。

至于破解补丁，问题不在能不能用，在于你根本不知道它除了改授权还干了什么。常见的是挖矿、浏览器主页劫持、偷账号密码。我见过同学装完破解版 CAD，第二天 QQ 被盗。

真要用某款软件，先花五分钟查一下有没有学生版，通常都有。

## 几个常见问题

学校没买 Office 教育版的话，可以找管理员去免费开通 A1（只有网页版），或者用 WPS / 微软网页版凑合，看看 GitHub 学生包里有没有能用的；桌面版要学校买 A3，个人账号买不了。

邮箱不是 .edu.cn 也能过，海外平台看的是学校域名在不在名单里，不少学校用的是 .edu 或者 .ac.cn。微软和 Azure 走校园邮箱，域名不被识别就找对应教育支持；GitHub 没有校园邮箱就用学生证或学信网材料走人工。

审核被拒先看拒因，材料糊、日期不对、邮箱被占用，按原因补材料重交就行，GitHub 和 JetBrains 都不限次数；只有 GitHub 的校园邮箱不能给第二个账号复用。

毕业后到期就不再续：Autodesk、JetBrains 到期失效，GitHub 学生包不能以学生身份续，学校邮箱收回后 Office 和 Azure 也跟着没。想继续用要么买正版，要么换免费替代（Blender、DaVinci、Krita 那几个）。

## 最后

学生身份是有期限的，教育授权一般一年一续。我现在给自己定了个规矩：每年九月开学把 Autodesk、JetBrains、GitHub 三个授权挨个点一遍续上。

教育版别拿去接商业项目。钱是小事，授权被收回、账号被标记，影响的是以后。

有漏掉的渠道欢迎在下面留言补充。
