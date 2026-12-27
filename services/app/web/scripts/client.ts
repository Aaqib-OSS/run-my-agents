// Puts client/tile.js and client/home.js, as they are, into src/client.generated.ts: the Worker has no disk to read them
// from, and imported as modules they would run on the server. Run `bun run client` after changing either;
// tests/home.test.ts fails when this was forgotten.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dir, "..");

export function clientSource(): string {
	const js = ["tile.js", "home.js"]
		.map((name) => readFileSync(join(dir, "client", name), "utf8"))
		.join("\n");
	return `// Written by \`bun run client\` from client/*.js. Do not edit.\nexport const HOME_JS = ${JSON.stringify(js)};\n`;
}

if (import.meta.main)
	writeFileSync(join(dir, "src/client.generated.ts"), clientSource());
