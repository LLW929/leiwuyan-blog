---
title: Keil5 STM32 安装教程
published: 2026-12-23T21:40:00+08:00
description: 川幼 STM32 培训配套安装教程：解压资料、安装 Keil5 MDK、离线安装 STM32F1 支持包，打开流水灯工程确认编译 0 错误 0 警告。附资料网盘下载。
image: ./cover.webp
tags: [STM32, Keil, 嵌入式, 教程]
category: 教程
draft: false
pinned: false
comment: true
---

**配套资料（百度网盘）**：<https://pan.baidu.com/share/init?surl=U8YeJTkaVvdHOIf-lSMClw>
**提取码**：`9ctb`

## 第一步：解压资料

首先下载给你们的文件夹，进行解压缩。建议解压到全英文路径，比如 `D:\STM32`。

## 第二步：选择安装程序

1. 打开文件夹，选择具体的安装应用程序：`Keil5 MDK\Keil5 MDK\MDK524a.EXE`
2. 软件安装比较简单，文档只把几个需要注意的地方标注出来，其他流程基本点击「下一步」即可。
3. 选择安装路径，**必须是英文路径**，Keil5 软件安装路径不要包含中文。
4. 个人信息：这个随便填写。填写完毕之后，单击「NEXT」继续安装即可，等待软件安装完成。

:::note
关于授权：Keil 安装后默认是评估版（MDK-Lite，限制 32KB 代码量）。有学校或实验室正版授权的，以管理员身份打开 Keil，在 `File → License Management` 按官方方式激活；没有授权的评估版也能完成下面的编译检查（流水灯工程只占 1KB 多）。
:::

## 第三步：安装 STM32 支持包

接下来安装 STM32 的支持包，进行离线安装。

我们这里用的是 STM32F1 系列，所以就只装 STM32F1 的：`Keil5 MDK\支持包\Keil.STM32F1xx_DFP.2.2.0.pack`。

双击打开之后，目标路径会自动选择我们安装时的那个目录，直接点击 Next 即可，等待一小会儿。

## 第四步：检查 Keil5 是否安装完成

点击程序源码 → 选择代码启动程序（`1-1 LED流水灯_测试软件是否正常运行\Project.uvprojx`）→ 打开我们的 main 主程序 → 点击编译（F7）。

如果编译结果是 0 错误 0 警告，说明安装正常。

## 结语

我们的 Keil5 安装已经完成，但是 ST-LINK 驱动还没有安装——这个需要连接设备时才能装。配套的驱动在 `工具软件\STLINK驱动` 里，接上板子后按提示装好就行。
