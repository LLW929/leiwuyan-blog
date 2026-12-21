import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "网站推荐",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "平时真在用的一些站点，按用途分好类，点开就是。",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
export const booknavConfig: BooknavGroup[] = [
	{
		id: "ai",
		name: "AI 工具",
		icon: "material-symbols:smart-toy-outline-rounded",
		desc: "写代码、查资料、生成素材都在用",
		weight: 100,
		items: [
			{
				title: "DeepSeek",
				url: "https://chat.deepseek.com",
				desc: "国产推理模型，写代码和长文分析很稳",
				weight: 10,
			},
			{
				title: "Claude",
				url: "https://claude.ai",
				desc: "长上下文与工程类任务的主力助手",
				weight: 9,
			},
			{
				title: "Kimi",
				url: "https://kimi.moonshot.cn",
				desc: "长文档阅读与网页总结",
				weight: 8,
			},
			{
				title: "通义千问",
				url: "https://tongyi.aliyun.com",
				desc: "阿里出品，办公场景工具比较全",
				weight: 7,
			},
		],
	},
	{
		id: "embedded",
		name: "嵌入式",
		icon: "material-symbols:developer-board-outline-rounded",
		desc: "单片机开发离不开的站点",
		weight: 95,
		items: [
			{
				title: "立创开源硬件平台",
				url: "https://oshwhub.com",
				desc: "开源电路与项目参考，抄作业首选",
				weight: 10,
			},
			{
				title: "嘉立创下单系统",
				url: "https://www.jlc.com",
				desc: "打板、打样、元件采购",
				weight: 9,
			},
			{
				title: "STC 官网",
				url: "https://www.stcai.com",
				desc: "STC 单片机资料与 ISP 下载工具",
				weight: 8,
			},
			{
				title: "ST 官网",
				url: "https://www.st.com",
				desc: "STM32 数据手册、HAL 库与 CubeMX",
				weight: 7,
			},
			{
				title: "野火电子",
				url: "https://www.firebbs.cn",
				desc: "STM32 教程与资料下载",
				weight: 6,
			},
		],
	},
	{
		id: "dev",
		name: "开发",
		icon: "material-symbols:code-rounded",
		desc: "写代码、查问题",
		weight: 90,
		items: [
			{
				title: "GitHub",
				url: "https://github.com",
				desc: "全球最大的代码托管平台",
				icon: "fa7-brands:github",
				weight: 10,
			},
			{
				title: "Gitee 码云",
				url: "https://gitee.com",
				desc: "国内访问更快的代码托管",
				icon: "fa7-brands:gitee",
				weight: 9,
			},
			{
				title: "MDN Web Docs",
				url: "https://developer.mozilla.org",
				desc: "最权威的 Web 技术文档",
				weight: 8,
			},
			{
				title: "菜鸟教程",
				url: "https://www.runoob.com",
				desc: "查语法、看示例最快的入门站",
				weight: 7,
			},
			{
				title: "Stack Overflow",
				url: "https://stackoverflow.com",
				desc: "报错搜到这里，八成有答案",
				weight: 6,
			},
		],
	},
	{
		id: "3d",
		name: "3D 与设计",
		icon: "material-symbols:view-in-ar-outline-rounded",
		desc: "建模、贴图与素材来源",
		weight: 85,
		items: [
			{
				title: "Poly Haven",
				url: "https://polyhaven.com",
				desc: "免费 HDRI 贴图与模型，可商用",
				weight: 10,
			},
			{
				title: "Sketchfab",
				url: "https://sketchfab.com",
				desc: "海量 3D 模型，可在线预览",
				weight: 9,
			},
			{
				title: "Mixamo",
				url: "https://www.mixamo.com",
				desc: "免费角色骨骼动画库",
				weight: 8,
			},
			{
				title: "Autodesk 帮助中心",
				url: "https://help.autodesk.com",
				desc: "3ds Max 官方文档与命令行手册",
				weight: 7,
			},
			{
				title: "Iconify",
				url: "https://icon-sets.iconify.design",
				desc: "开源图标集合搜索",
				weight: 6,
			},
		],
	},
	{
		id: "tools",
		name: "实用工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "顺手的小工具",
		weight: 80,
		items: [
			{
				title: "TinyPNG",
				url: "https://tinypng.com",
				desc: "在线压缩 PNG / JPEG 图片",
				weight: 10,
			},
			{
				title: "Squoosh",
				url: "https://squoosh.app",
				desc: "Google 出品的图片压缩与格式转换",
				weight: 9,
			},
			{
				title: "Carbon",
				url: "https://carbon.now.sh",
				desc: "把代码片段生成漂亮的截图",
				weight: 8,
			},
			{
				title: "Cloudflare",
				url: "https://dash.cloudflare.com",
				desc: "域名解析与 Pages 部署面板",
				weight: 7,
			},
		],
	},
];
