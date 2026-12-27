import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createApp } from "../src/app";
import { FLISK_SANS_LINK, FONT_NOTE } from "../src/site";

const app = createApp({ publicUrl: "https://tool.test/" });
const LINK =
	'<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=2">';
const OLD = /Satoshi|DM Sans|Geist|fontshare|fonts\.googleapis|fonts\.gstatic/;
// every kind of page the Worker serves: home (en, zh), about (en, zh), not found, the game and the board demo
const PAGES = [
	"/",
	"/zh/",
	"/about",
	"/zh/about",
	"/no-such-page",
	"/play",
	"/demo/",
];
const TEXT_PAGES = PAGES.filter((p) => p !== "/play" && p !== "/demo/");
const directive = (csp: string, name: string) =>
	csp
		.split(";")
		.map((d) => d.trim())
		.find((d) => d.startsWith(`${name} `)) ?? "";

describe("Flisk Sans", () => {
	it("is linked on every page kind, before the page's own style", async () => {
		expect(FLISK_SANS_LINK).toBe(LINK);
		for (const path of PAGES) {
			const html = await (await app.request(path)).text();
			expect(html.split(LINK).length - 1, path).toBe(1);
			expect(html.indexOf(LINK), path).toBeLessThan(html.indexOf("<style>"));
		}
	});

	it("lets the stylesheet and the font load, and nothing else, on every page kind", async () => {
		for (const path of PAGES) {
			const csp =
				(await app.request(path)).headers.get("content-security-policy") ?? "";
			expect(directive(csp, "style-src"), path).toContain("https://flisk.si");
			expect(directive(csp, "font-src"), path).toContain(
				"https://raw.githubusercontent.com",
			);
			// this site serves one font itself: Handjet, for the pixel words on the text pages
			expect(directive(csp, "font-src").includes("'self'"), path).toBe(
				TEXT_PAGES.includes(path),
			);
			expect(csp, path).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
		}
	});

	it("leaves no old text font behind: no names, no font files, no font hosts", async () => {
		for (const path of PAGES) {
			expect(await (await app.request(path)).text(), path).not.toMatch(OLD);
		}
		expect((await app.request("/demo/fonts/geist.woff2")).status).toBe(404);
		expect((await app.request("/demo/fonts/geist-mono.woff2")).status).toBe(
			404,
		);
	});

	it("sets text and headlines in Flisk Sans, and only the marked words in Handjet", async () => {
		const html = await (await app.request("/")).text();
		expect(html).toContain('--body:"Flisk Sans",system-ui');
		// larger and tighter than the shared headline style, see docs/adr/0001
		expect(html).toMatch(/h1\{[^}]*font-weight:400;letter-spacing:-\.05em\}/);
		expect(html).toMatch(/h2\{[^}]*font-weight:400;letter-spacing:-\.042em\}/);
		expect(html).toContain(".px{font-family:var(--pixel)");
		const demo = await (await app.request("/demo/")).text();
		expect(demo).toContain('--body:"Flisk Sans",system-ui');
		expect(demo).toContain('--mono:"JetBrains Mono",ui-monospace');
	});

	it("tells visitors that GitHub receives their IP address", async () => {
		for (const path of TEXT_PAGES) {
			const html = await (await app.request(path)).text();
			const note = path.startsWith("/zh") ? FONT_NOTE.zh : FONT_NOTE.en;
			expect(html, path).toContain(note);
		}
		expect(FONT_NOTE.en).toContain("raw.githubusercontent.com");
		expect(FONT_NOTE.en).toContain("GitHub receives your IP address");
	});

	it("does the same on the GitHub Pages copy, docs/index.html", () => {
		const html = readFileSync(
			join(import.meta.dir, "../../../../docs/index.html"),
			"utf8",
		);
		expect(html.split(LINK).length - 1).toBe(1);
		expect(html.indexOf(LINK)).toBeLessThan(html.indexOf("<style>"));
		expect(html).not.toMatch(OLD);
		expect(html).toContain('--font-body: "Flisk Sans", system-ui');
		expect(html).toMatch(
			/h1 \{[^}]*letter-spacing: -0\.016em[^}]*font-weight: 450/,
		);
		expect(html).toContain("GitHub receives your IP address");
		expect(html).not.toContain("Content-Security-Policy");
	});
});
