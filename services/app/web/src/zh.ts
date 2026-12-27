// Simplified Chinese (zh) copy for the home and about pages, served under /zh/. Machine-written: it needs a native read.
// English stays the default at / (no auto-redirect); the two versions link to each other with hreflang.
import type { Copy } from "./copy";

export type Lang = "en" | "zh";

export const ZH: Copy = {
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
	features: [
		{
			name: "查看",
			cap: "正在发生什么",
			color: "#38bdf8",
			items: [
				["每个会话", "Claude Code 和 Codex"],
				["正在做什么", "每 5 秒刷新"],
				["动过的文件", "以及还有谁编辑过"],
			],
		},
		{
			name: "指挥",
			cap: "无需终端",
			color: "#a78bfa",
			items: [
				["发送消息", "给任意会话"],
				["选择模型", "Haiku、Sonnet 或 Opus"],
				["附加文件", "每条消息 10 个，每个 25 MB"],
			],
		},
		{
			name: "整理",
			cap: "会话很多的时候",
			color: "#f59e0b",
			items: [
				["置顶、排序、关闭", "拖动即可"],
				["查找", "按名称、文件夹或分支"],
				["拉取请求", "按分支列出"],
			],
		},
	],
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
	cases: [
		{
			name: "两个代理，一个文件",
			hint: "相隔 2 分钟",
			rows: [
				["Code", "编辑 src/api.ts", "ok", "已保存"],
				["Bug", "编辑 src/api.ts", "bad", "拦下一次"],
				["Bug", "重新读取 src/api.ts", "info", "已是最新"],
				["Bug", "编辑 src/api.ts", "ok", "已保存"],
			],
			note: "说明会写出另一个会话、它的分支，以及它多久之前编辑过该文件。",
		},
		{
			name: "第一个又编辑了",
			hint: "在警告之后",
			rows: [
				["Code", "编辑 src/api.ts", "ok", "已保存"],
				["Bug", "编辑 src/api.ts", "bad", "拦下一次"],
				["Code", "再次编辑 src/api.ts", "ok", "已保存"],
				["Bug", "编辑 src/api.ts", "bad", "再次拦下"],
				["Bug", "再做一次编辑", "ok", "已保存"],
			],
			note: "一次警告只涵盖当时的内容。之后有了新的修改，就会有新的警告。",
		},
		{
			name: "不同的文件",
			hint: "同一个仓库",
			rows: [
				["Code", "编辑 src/api.ts", "ok", "已保存"],
				["Bug", "编辑 src/cart.ts", "ok", "已保存"],
			],
			note: "按文件在磁盘上的完整路径匹配，所以这里没有人被拦下。",
		},
		{
			name: "十分钟之后",
			hint: "记录已失效",
			rows: [
				["Code", "编辑 src/api.ts", "ok", "已保存"],
				["Code", "去做别的事", "info", "过了 10 分钟"],
				["Bug", "编辑 src/api.ts", "ok", "已保存"],
			],
			note: "这 10 分钟可以修改。会话结束时，它的记录会立即失效。",
		},
		{
			name: "两个 worktree",
			hint: "各自独立的副本",
			rows: [
				["Code", "在 worktree 1 编辑 api.ts", "ok", "已保存"],
				["Bug", "在 worktree 2 编辑 api.ts", "ok", "已保存"],
			],
			note: "每个 worktree 都有自己的副本，所以两者不会互相覆盖。",
		},
		{
			name: "锁文件",
			hint: "始终跳过",
			rows: [
				["Code", "写入 bun.lock", "ok", "跳过"],
				["Bug", "写入 bun.lock", "ok", "跳过"],
			],
			note: "锁文件、生成的文件、dist 和 node_modules 从不触发警告。你也可以添加自己的规则。",
		},
		{
			name: "通过 sed 编辑",
			hint: "目前还抓不到",
			rows: [
				["Code", "编辑 src/api.ts", "ok", "已保存"],
				["Bug", "对 src/api.ts 运行 sed", "bad", "未发现"],
			],
			note: "钩子能看到 Claude 自己的编辑工具，看不到由 shell 命令修改的文件。",
		},
	],
	kitchenH: ["交出一个任务，", "代理们依次接手"],
	kitchenSub:
		"看板里有一个厨房。任务从一个代理传到下一个；如果测试或审查发现问题，就退回构建。",
	kitchenAlt: "看板上的厨房：戴厨师帽的代理站在规格、构建、测试和审查工位上",
	stages: [
		["规格", "写清楚要做什么"],
		["构建", "动手做"],
		["测试", "试一试"],
		["审查", "检查改动"],
		["完成", "交给你"],
	],
	kitchenPlay: "玩厨房游戏",
	yoursH: ["一切都运行", "在你的电脑上"],
	cols: [
		{
			name: "会记录什么",
			rows: [
				["会话、文件、文件夹、分支", "一个小文件"],
				["保留", "10 分钟"],
				["会话结束时", "删除"],
				["发送给我们", "无"],
			],
		},
		{
			name: "会话的 token 上限",
			rows: [
				["Opus", "然后 Sonnet"],
				["Sonnet", "然后 Haiku"],
				["Haiku", "最便宜"],
				["换成更贵的模型", "从不"],
			],
		},
		{
			name: "设置",
			rows: [
				["RUN_MY_AGENTS_TTL_MINUTES", "10"],
				["RUN_MY_AGENTS_MODE", "warn"],
				["RUN_MY_AGENTS_IGNORE", "无"],
				["RUN_MY_AGENTS_DEBUG", "关"],
			],
		},
	],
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
