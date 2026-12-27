// The words on the pages, in English, and the shape their Chinese twin (zh.ts) must fill. Lists are in lists.ts. The facts come from the
// product: hooks/check.mjs (the warning, 10 minutes, what a claim holds), hooks/limit.mjs (token limits), the board
// (services/app/board) and its kitchen (src/kitchen/pipeline.ts). Change them here when those change.
import { lists } from "./lists";
import { SITE } from "./site";

export const EN = {
	...lists("en"),
	lang: SITE.lang as string,
	locale: SITE.locale as string,
	about: "About",
	play: "Play",
	navHow: "How it works",
	navBoard: "The board",
	navInstall: "Install",
	tagline: SITE.tagline as string,
	description: SITE.description as string,
	/** The headline, and the part of it that is set in pixels. */
	h1: ["Run many agents.", "Lose no work."] as [string, string],
	lede: "Run many Claude Code sessions on one repo, and stop them overwriting each other's work. Free and open source.",
	download: "Download for macOS",
	downloadSub: "Free · Apple Silicon and Intel · macOS 13+",
	addPlugin: "Add the plugin",
	meta: "No server. No account. No keys. Everything stays on your computer.",
	repo: "Your repo",
	hook: "one hook",
	tileLabel: "The Run My Agents mark as a solid glass object",
	agentsLabel: "Agents working on one repo",
	/** The words the moving picture uses. {a} and {b} are agents. */
	flow: {
		idle: "working",
		editing: "edits api.ts",
		saved: "saved",
		stopped: "stopped once",
		reads: "reads it again",
		first: "{a} edits api.ts. The hook writes that down.",
		stop: "{b} wants api.ts too. The edit is stopped once, with a note.",
		again: "{b} reads api.ts again and edits on top. Nothing is lost.",
	},
	boardH: ["Every session", "on one screen"] as [string, string],
	boardSub:
		"The board shows each session on your computer: what it is doing, which files it touched, and when two of them edit the same one.",
	demoTitle: "Run My Agents board, live demo with made-up sessions",
	demoNote:
		"That is the real board, running on made-up sessions. Click an agent, answer a question, send a message.",
	noteH: ["Two agents, one file.", "One short note."] as [string, string],
	without: "Without the plugin",
	withoutRows: [
		["Session 1 edits api.ts", "10:02"],
		["Session 2 edits it from an old copy", "10:04"],
		["Session 1's change", "gone"],
	] as [string, string][],
	with: "With the plugin",
	receipt: [
		["edited by", "session 9d5f2846"],
		["branch", "fix-login"],
		["when", "2 min ago"],
		["claim drops", "in 8 min"],
	] as [string, string][],
	receiptSum: ["This edit", "stopped once"] as [string, string],
	fee: ["0", "files locked."] as [string, string],
	quote:
		"Read the file again first and redo your edit on top of what is there now, or work on a different file. If you are sure, make the edit again and it will go through.",
	quoteNote: "From the note your agent gets. The example session is made up.",
	howH: ["Stopped once.", "Then it goes through."] as [string, string],
	howSub:
		"One small hook runs before each edit. Pick a case and see what it does.",
	caseCap: "What happens",
	keyOk: "goes through",
	keyBad: "stopped or missed",
	kitchenH: ["Hand over a task.", "Agents pass it on."] as [string, string],
	kitchenSub:
		"The board has a kitchen. A task goes from agent to agent, and it goes back to Build when Test or Review finds a problem.",
	kitchenAlt:
		"The kitchen on the board: agents in chef hats at the Spec, Build, Test and Review stations",
	kitchenPlay: "Play the kitchen game",
	yoursH: ["It all runs", "on your computer"] as [string, string],
	limitNote:
		"Set the token limit on the board. A session that passes it is stopped once and tells you which cheaper model to move to.",
	tabs: {
		plugin: "Claude Code",
		mac: "Mac app",
		source: "Board from source",
		mcp: "Ask an AI assistant",
	},
	copy: "Copy",
	copied: "Copied",
	limitsH: ["What it", "doesn't do yet"] as [string, string],
	limits: [
		["One computer", "It only sees sessions on this computer."],
		[
			"Claude's edit tools",
			"It doesn't see edits made through shell commands like <code>sed</code>.",
		],
		["Whole files", "It matches whole files, not lines."],
	] as [string, string][],
	endH: ["Two lines", "in Claude Code."] as [string, string],
	license: "MIT licensed.",
	source: "Source on GitHub",
	aboutTitle: "About and FAQ",
	aboutH1: `About ${SITE.name}`,
	aboutDescription:
		`How ${SITE.name} works, what it stores and what it does not catch yet. ${SITE.tagline}.`.slice(
			0,
			160,
		),
	questions: "Questions",
	aiH: "Ask an AI assistant how to install it",
	faq: SITE.faq.map((f) => ({ q: f.q as string, a: f.a as string })),
};
export type Copy = typeof EN;
