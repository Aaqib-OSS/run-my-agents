// The lists on the home page, with both languages side by side, so each one has the same agents, outcomes and order.
// The other words are in copy.ts and zh.ts.
import type { Lang } from "./zh";

type Pair = [string, string];
/** How one step of a scenario ends: it goes through, it is stopped, or it is only something that happens. */
export type Outcome = "ok" | "bad" | "info";
export interface Scenario {
	name: string;
	/** One short line under the name. */
	hint: string;
	/** Agent role (see avatars.ts), what it does, how that ends, and the word for it. */
	rows: [role: string, action: string, outcome: Outcome, result: string][];
	note: string;
}
interface Feature {
	name: string;
	cap: string;
	color: string;
	items: Pair[];
}
interface Column {
	name: string;
	rows: Pair[];
}
interface Lists {
	features: Feature[];
	cases: Scenario[];
	stages: Pair[];
	cols: Column[];
}

export function lists(lang: Lang): Lists {
	const w = (en: string, zh: string) => (lang === "zh" ? zh : en);
	return {
		features: [
			{
				name: w("See", "查看"),
				cap: w("what is going on", "正在发生什么"),
				color: "#38bdf8",
				items: [
					[
						w("Every session", "每个会话"),
						w("Claude Code and Codex", "Claude Code 和 Codex"),
					],
					[
						w("What it does now", "正在做什么"),
						w("refreshed every 5 seconds", "每 5 秒刷新"),
					],
					[
						w("Files it touched", "动过的文件"),
						w("and who else edited them", "以及还有谁编辑过"),
					],
				],
			},
			{
				name: w("Steer", "指挥"),
				cap: w("without a terminal", "无需终端"),
				color: "#a78bfa",
				items: [
					[w("Send a message", "发送消息"), w("to any session", "给任意会话")],
					[
						w("Pick a model", "选择模型"),
						w("Haiku, Sonnet or Opus", "Haiku、Sonnet 或 Opus"),
					],
					[
						w("Attach files", "附加文件"),
						w("10 a message, 25 MB each", "每条消息 10 个，每个 25 MB"),
					],
				],
			},
			{
				name: w("Keep in order", "整理"),
				cap: w("when there are many", "会话很多的时候"),
				color: "#f59e0b",
				items: [
					[
						w("Pin, sort, close", "置顶、排序、关闭"),
						w("by dragging", "拖动即可"),
					],
					[
						w("Find", "查找"),
						w("by name, folder or branch", "按名称、文件夹或分支"),
					],
					[
						w("Pull requests", "拉取请求"),
						w("listed for each branch", "按分支列出"),
					],
				],
			},
		],
		cases: [
			{
				name: w("Two agents, one file", "两个代理，一个文件"),
				hint: w("2 minutes apart", "相隔 2 分钟"),
				rows: [
					[
						"Code",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"bad",
						w("stopped once", "拦下一次"),
					],
					[
						"Bug",
						w("reads src/api.ts again", "重新读取 src/api.ts"),
						"info",
						w("up to date", "已是最新"),
					],
					[
						"Bug",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
				],
				note: w(
					"The note names the other session, its branch and how long ago it edited the file.",
					"说明会写出另一个会话、它的分支，以及它多久之前编辑过该文件。",
				),
			},
			{
				name: w("The first one edits again", "第一个又编辑了"),
				hint: w("after the warning", "在警告之后"),
				rows: [
					[
						"Code",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"bad",
						w("stopped once", "拦下一次"),
					],
					[
						"Code",
						w("edits src/api.ts again", "再次编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"bad",
						w("stopped again", "再次拦下"),
					],
					[
						"Bug",
						w("makes the edit again", "再做一次编辑"),
						"ok",
						w("saved", "已保存"),
					],
				],
				note: w(
					"A warning covers what was there when it was given. Newer work gets a new warning.",
					"一次警告只涵盖当时的内容。之后有了新的修改，就会有新的警告。",
				),
			},
			{
				name: w("Different files", "不同的文件"),
				hint: w("same repo", "同一个仓库"),
				rows: [
					[
						"Code",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("edits src/cart.ts", "编辑 src/cart.ts"),
						"ok",
						w("saved", "已保存"),
					],
				],
				note: w(
					"Files are matched by their full path on disk, so nobody is stopped here.",
					"按文件在磁盘上的完整路径匹配，所以这里没有人被拦下。",
				),
			},
			{
				name: w("Ten minutes later", "十分钟之后"),
				hint: w("the claim has dropped", "记录已失效"),
				rows: [
					[
						"Code",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Code",
						w("does something else", "去做别的事"),
						"info",
						w("10 min pass", "过了 10 分钟"),
					],
					[
						"Bug",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
				],
				note: w(
					"You can change the 10 minutes. When a session ends, its claims drop at once.",
					"这 10 分钟可以修改。会话结束时，它的记录会立即失效。",
				),
			},
			{
				name: w("Two worktrees", "两个 worktree"),
				hint: w("separate copies", "各自独立的副本"),
				rows: [
					[
						"Code",
						w("edits api.ts in worktree 1", "在 worktree 1 编辑 api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("edits api.ts in worktree 2", "在 worktree 2 编辑 api.ts"),
						"ok",
						w("saved", "已保存"),
					],
				],
				note: w(
					"Each worktree has its own copy, so the two cannot overwrite each other.",
					"每个 worktree 都有自己的副本，所以两者不会互相覆盖。",
				),
			},
			{
				name: w("A lockfile", "锁文件"),
				hint: w("always skipped", "始终跳过"),
				rows: [
					[
						"Code",
						w("writes bun.lock", "写入 bun.lock"),
						"ok",
						w("skipped", "跳过"),
					],
					[
						"Bug",
						w("writes bun.lock", "写入 bun.lock"),
						"ok",
						w("skipped", "跳过"),
					],
				],
				note: w(
					"Lockfiles, generated files, dist and node_modules never get a warning. You can add your own.",
					"锁文件、生成的文件、dist 和 node_modules 从不触发警告。你也可以添加自己的规则。",
				),
			},
			{
				name: w("An edit through sed", "通过 sed 编辑"),
				hint: w("not caught yet", "目前还抓不到"),
				rows: [
					[
						"Code",
						w("edits src/api.ts", "编辑 src/api.ts"),
						"ok",
						w("saved", "已保存"),
					],
					[
						"Bug",
						w("runs sed on src/api.ts", "对 src/api.ts 运行 sed"),
						"bad",
						w("not seen", "未发现"),
					],
				],
				note: w(
					"The hook sees Claude's own edit tools. It does not see files changed by a shell command.",
					"钩子能看到 Claude 自己的编辑工具，看不到由 shell 命令修改的文件。",
				),
			},
		],
		stages: [
			[w("Spec", "规格"), w("writes down what to make", "写清楚要做什么")],
			[w("Build", "构建"), w("makes it", "动手做")],
			[w("Test", "测试"), w("tries it", "试一试")],
			[w("Review", "审查"), w("checks the change", "检查改动")],
			[w("Done", "完成"), w("ready for you", "交给你")],
		],
		cols: [
			{
				name: w("What is written down", "会记录什么"),
				rows: [
					[
						w("Session, file, folder, branch", "会话、文件、文件夹、分支"),
						w("one small file", "一个小文件"),
					],
					[w("Kept for", "保留"), w("10 min", "10 分钟")],
					[w("When a session ends", "会话结束时"), w("dropped", "删除")],
					[w("Sent to us", "发送给我们"), w("nothing", "无")],
				],
			},
			{
				name: w("Token limit for a session", "会话的 token 上限"),
				rows: [
					["Opus", w("then Sonnet", "然后 Sonnet")],
					["Sonnet", w("then Haiku", "然后 Haiku")],
					["Haiku", w("the cheapest", "最便宜")],
					[w("Moves a model up", "换成更贵的模型"), w("never", "从不")],
				],
			},
			{
				name: w("Settings", "设置"),
				rows: [
					["RUN_MY_AGENTS_TTL_MINUTES", "10"],
					["RUN_MY_AGENTS_MODE", "warn"],
					["RUN_MY_AGENTS_IGNORE", w("none", "无")],
					["RUN_MY_AGENTS_DEBUG", w("off", "关")],
				],
			},
		],
	};
}
