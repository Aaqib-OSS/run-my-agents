import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { clientSource } from "../scripts/client";
import { createApp } from "../src/app";
import { type Copy, EN } from "../src/copy";
import { ZH } from "../src/zh";

const app = createApp({ publicUrl: "https://tool.test/" });
const get = async (path: string) => (await app.request(path)).text();

describe("home page design (docs/adr/0001)", () => {
	it("serves the script it was built from: run `bun run client` after changing client/", () => {
		const built = readFileSync(
			join(import.meta.dir, "../src/client.generated.ts"),
			"utf8",
		);
		expect(built).toBe(clientSource());
	});

	it("loads its script from this site, under an address that changes with the script", async () => {
		const src = (await get("/")).match(
			/<script src="(\/home\.js\?v=[0-9a-f]{12})" defer>/,
		)?.[1];
		expect(src).toBeDefined();
		const res = await app.request(src as string);
		expect(res.headers.get("content-type")).toContain("text/javascript");
		expect(res.headers.get("cache-control")).toContain("immutable");
		expect(await res.text()).toContain("three-r128.min.js");
		const three = await app.request("/three-r128.min.js");
		expect(await three.text()).toContain("Three.js Authors");
		expect(
			(await app.request("/handjet.woff2")).headers.get("content-type"),
		).toBe("font/woff2");
	});

	it.each(["/", "/zh/", "/about", "/zh/about", "/no-such-page"])(
		"%s has the shared Flisk footer and none of its own",
		async (path) => {
			const html = await get(path);
			expect(html).toContain(
				'<script src="https://flisk.si/assets/footer.js" defer></script>',
			);
			expect(html).not.toContain("<footer");
		},
	);

	it("reads the same without JavaScript: every case, command and end state is in the HTML", async () => {
		const html = await get("/");
		for (const c of EN.cases) expect(html).toContain(`<h3>${c.name}</h3>`);
		expect(html).toContain("bun install &amp;&amp; bun start");
		expect(html).toContain('<span class="st bad">stopped once</span>');
		expect(html).not.toMatch(/<(div|li)[^>]* hidden/);
	});

	it("says what the hook says", () => {
		const hook = readFileSync(
			join(import.meta.dir, "../../../../hooks/check.mjs"),
			"utf8",
		);
		for (const part of [
			"Read the file again first and redo your edit on top of what is there now, ",
			"or work on a different file. If you are sure, make the edit again and it will go through. ",
		]) {
			expect(hook).toContain(part);
			expect(EN.quote).toContain(part.trim());
		}
	});

	it("tells the same cases in both languages", () => {
		const shape = (t: Copy) =>
			t.cases.map((c) => c.rows.map(([role, , outcome]) => [role, outcome]));
		expect(shape(ZH)).toEqual(shape(EN));
	});
});
