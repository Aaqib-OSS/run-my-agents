// Simplified Chinese (zh) copy for the home and about pages, served under /zh/. Machine-written: it needs a native read.
// English stays the default at / (no auto-redirect); the two versions link to each other with hreflang.
import type { Copy } from "./copy";
import { lists } from "./lists";

export type Lang = "en" | "zh";

export const ZH: Copy = {
	...lists("zh"),
	lang: "zh",
	locale: "zh_CN",
	about: "关于",
	play: "试玩",
	navHow: "工作原理",
	navBoard: "看板",
	navInstall: "安装",
	tagline: "让多个 Claude Code 代理安全地共用一个仓库",
	description:
		"免费的 Claude Code 插件：代理要编辑的文件若刚被另一个会话改过，会先收到警告。无需服务器、账号或密钥，开源。",
	h1: ["同时运行多个代理，", "不丢任何工作"],
	lede: "在同一个仓库里同时运行多个 Claude Code 会话，避免它们互相覆盖对方的修改。免费，开源。",
	download: "下载 macOS 版",
	downloadSub: "免费 · Apple 芯片和 Intel · macOS 13+",
	addPlugin: "添加插件",
	meta: "无服务器，无账号，无密钥。一切都留在你的电脑上。",
	repo: "你的仓库",
	hook: "一个钩子",
	tileLabel: "Run My Agents 标志的立体玻璃造型",
	agentsLabel: "在同一个仓库里工作的代理",
	flow: {
		idle: "工作中",
		editing: "编辑 api.ts",
		saved: "已保存",
		stopped: "拦下一次",
		reads: "重新读取",
		first: "{a} 编辑 api.ts，钩子把它记下来。",
		stop: "{b} 也想编辑 api.ts。这次编辑被拦下一次，并附上说明。",
		again: "{b} 重新读取 api.ts，再在其基础上编辑。什么都没丢。",
	},
	boardH: ["所有会话，", "一个屏幕"],
	boardSub:
		"看板显示你电脑上的每个会话：它在做什么，动了哪些文件，以及何时有两个会话在编辑同一个文件。",
	demoTitle: "Run My Agents 看板，使用虚构会话的实时演示",
	demoNote:
		"这是真实的看板，运行在虚构的会话上。点击一个代理，回答问题，发送消息。",
	noteH: ["两个代理，一个文件，", "一条简短的说明"],
	without: "没有插件",
	withoutRows: [
		["会话 1 编辑 api.ts", "10:02"],
		["会话 2 用旧副本编辑它", "10:04"],
		["会话 1 的修改", "丢失"],
	],
	with: "有插件",
	receipt: [
		["编辑者", "会话 9d5f2846"],
		["分支", "fix-login"],
		["时间", "2 分钟前"],
		["记录失效", "8 分钟后"],
	],
	receiptSum: ["这次编辑", "拦下一次"],
	fee: ["0", "个文件被锁定"],
	quote:
		"先重新读取文件，在现有内容的基础上重做你的编辑，或者改做另一个文件。如果你确定，再编辑一次就会通过。",
	quoteNote: "译自代理收到的说明（原文为英文）。示例会话是虚构的。",
	howH: ["只拦一次，", "然后放行"],
	howSub: "每次编辑之前都会运行一个小钩子。选一种情况，看看它会怎么做。",
	caseCap: "会发生什么",
	keyOk: "通过",
	keyBad: "被拦下或漏掉",
	kitchenH: ["交出一个任务，", "代理们依次接手"],
	kitchenSub:
		"看板里有一个厨房。任务从一个代理传到下一个；如果测试或审查发现问题，就退回构建。",
	kitchenAlt: "看板上的厨房：戴厨师帽的代理站在规格、构建、测试和审查工位上",
	kitchenPlay: "玩厨房游戏",
	yoursH: ["一切都运行", "在你的电脑上"],
	limitNote:
		"在看板上设置 token 上限。超过上限的会话会被拦下一次，并告诉你该换成哪个更便宜的模型。",
	tabs: {
		plugin: "Claude Code",
		mac: "Mac 应用",
		source: "从源码运行看板",
		mcp: "问 AI 助手",
	},
	copy: "复制",
	copied: "已复制",
	limitsH: ["目前", "还做不到的事"],
	limits: [
		["一台电脑", "只能看到这台电脑上的会话。"],
		[
			"Claude 的编辑工具",
			"看不到通过 <code>sed</code> 等 shell 命令所做的编辑。",
		],
		["整个文件", "按整个文件匹配，而不是按行。"],
	],
	endH: ["两行命令，", "在 Claude Code 中"],
	license: "MIT 许可证。",
	source: "GitHub 源码",
	aboutTitle: "关于与常见问题",
	aboutH1: "关于 Run My Agents",
	aboutDescription:
		"Run My Agents 如何工作、会保存什么、目前还抓不到什么。让多个 Claude Code 代理安全地共用一个仓库。",
	questions: "常见问题",
	aiH: "让 AI 助手告诉你如何安装",
	faq: [
		{
			q: "如何在同一个仓库里运行多个 Claude Code 会话而不产生冲突？",
			a: "安装 Run My Agents。当某个会话要编辑的文件在过去 10 分钟内被你电脑上的另一个会话改过时，这次编辑会被拦下一次，并附上另一个会话的名称。代理重新读取文件后继续工作。",
		},
		{
			q: "它会锁定文件吗？",
			a: "不会。它只是警告，不是锁：如果代理再次做同样的编辑，就会直接通过。",
		},
		{
			q: "它支持 worktree 吗？",
			a: "支持。它按文件在磁盘上的完整路径匹配，所以同一文件夹中的会话会被匹配。不同 worktree 中的会话是各自独立的副本，不会互相覆盖。",
		},
		{
			q: "保存了什么，保存在哪里？",
			a: "只记录哪个会话在何时编辑了哪个文件，保存在你电脑上的 ~/.run-my-agents/claims.json 中。没有任何内容离开你的机器。",
		},
		{
			q: "目前还抓不到什么？",
			a: "其他电脑上的会话、通过 sed 等 shell 命令进行的编辑，以及同一文件内按行级别的重叠。",
		},
	],
};
