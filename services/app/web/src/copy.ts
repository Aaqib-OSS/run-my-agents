// Every word on the pages, in English, and the shape its Chinese twin (zh.ts) must fill. The facts come from the
// product: hooks/check.mjs (the warning, 10 minutes, what a claim holds), hooks/limit.mjs (token limits), the board
// (services/app/board) and its kitchen (src/kitchen/pipeline.ts). Change them here when those change.
import { SITE } from "./site";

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

export const EN = {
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
	features: [
		{
			name: "See",
			cap: "what is going on",
			color: "#38bdf8",
			items: [
				["Every session", "Claude Code and Codex"],
				["What it does now", "refreshed every 5 seconds"],
				["Files it touched", "and who else edited them"],
			],
		},
		{
			name: "Steer",
			cap: "without a terminal",
			color: "#a78bfa",
			items: [
				["Send a message", "to any session"],
				["Pick a model", "Haiku, Sonnet or Opus"],
				["Attach files", "10 a message, 25 MB each"],
			],
		},
		{
			name: "Keep in order",
			cap: "when there are many",
			color: "#f59e0b",
			items: [
				["Pin, sort, close", "by dragging"],
				["Find", "by name, folder or branch"],
				["Pull requests", "listed for each branch"],
			],
		},
	] as {
		name: string;
		cap: string;
		color: string;
		items: [string, string][];
	}[],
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
	cases: [
		{
			name: "Two agents, one file",
			hint: "2 minutes apart",
			rows: [
				["Code", "edits src/api.ts", "ok", "saved"],
				["Bug", "edits src/api.ts", "bad", "stopped once"],
				["Bug", "reads src/api.ts again", "info", "up to date"],
				["Bug", "edits src/api.ts", "ok", "saved"],
			],
			note: "The note names the other session, its branch and how long ago it edited the file.",
		},
		{
			name: "The first one edits again",
			hint: "after the warning",
			rows: [
				["Code", "edits src/api.ts", "ok", "saved"],
				["Bug", "edits src/api.ts", "bad", "stopped once"],
				["Code", "edits src/api.ts again", "ok", "saved"],
				["Bug", "edits src/api.ts", "bad", "stopped again"],
				["Bug", "makes the edit again", "ok", "saved"],
			],
			note: "A warning covers what was there when it was given. Newer work gets a new warning.",
		},
		{
			name: "Different files",
			hint: "same repo",
			rows: [
				["Code", "edits src/api.ts", "ok", "saved"],
				["Bug", "edits src/cart.ts", "ok", "saved"],
			],
			note: "Files are matched by their full path on disk, so nobody is stopped here.",
		},
		{
			name: "Ten minutes later",
			hint: "the claim has dropped",
			rows: [
				["Code", "edits src/api.ts", "ok", "saved"],
				["Code", "does something else", "info", "10 min pass"],
				["Bug", "edits src/api.ts", "ok", "saved"],
			],
			note: "You can change the 10 minutes. When a session ends, its claims drop at once.",
		},
		{
			name: "Two worktrees",
			hint: "separate copies",
			rows: [
				["Code", "edits api.ts in worktree 1", "ok", "saved"],
				["Bug", "edits api.ts in worktree 2", "ok", "saved"],
			],
			note: "Each worktree has its own copy, so the two cannot overwrite each other.",
		},
		{
			name: "A lockfile",
			hint: "always skipped",
			rows: [
				["Code", "writes bun.lock", "ok", "skipped"],
				["Bug", "writes bun.lock", "ok", "skipped"],
			],
			note: "Lockfiles, generated files, dist and node_modules never get a warning. You can add your own.",
		},
		{
			name: "An edit through sed",
			hint: "not caught yet",
			rows: [
				["Code", "edits src/api.ts", "ok", "saved"],
				["Bug", "runs sed on src/api.ts", "bad", "not seen"],
			],
			note: "The hook sees Claude's own edit tools. It does not see files changed by a shell command.",
		},
	] as Scenario[],
	kitchenH: ["Hand over a task.", "Agents pass it on."] as [string, string],
	kitchenSub:
		"The board has a kitchen. A task goes from agent to agent, and it goes back to Build when Test or Review finds a problem.",
	kitchenAlt:
		"The kitchen on the board: agents in chef hats at the Spec, Build, Test and Review stations",
	stages: [
		["Spec", "writes down what to make"],
		["Build", "makes it"],
		["Test", "tries it"],
		["Review", "checks the change"],
		["Done", "ready for you"],
	] as [string, string][],
	kitchenPlay: "Play the kitchen game",
	yoursH: ["It all runs", "on your computer"] as [string, string],
	cols: [
		{
			name: "What is written down",
			rows: [
				["Session, file, folder, branch", "one small file"],
				["Kept for", "10 min"],
				["When a session ends", "dropped"],
				["Sent to us", "nothing"],
			],
		},
		{
			name: "Token limit for a session",
			rows: [
				["Opus", "then Sonnet"],
				["Sonnet", "then Haiku"],
				["Haiku", "the cheapest"],
				["Moves a model up", "never"],
			],
		},
		{
			name: "Settings",
			rows: [
				["RUN_MY_AGENTS_TTL_MINUTES", "10"],
				["RUN_MY_AGENTS_MODE", "warn"],
				["RUN_MY_AGENTS_IGNORE", "none"],
				["RUN_MY_AGENTS_DEBUG", "off"],
			],
		},
	] as { name: string; rows: [string, string][] }[],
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
