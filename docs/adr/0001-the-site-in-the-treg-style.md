# 0001. The site shows the hook at work, in the treg.to style

- Status: accepted
- Date: 2026-12-27
- Decided by: the owner, who approved the style on the Inference mock and asked for the same on this site

## Context

The owner wants Flisk's product sites to have the layout and motion of [treg.to](https://treg.to): paper with a dot grid, thin frame lines, one solid object that things flow through, and a few words set in pixels. The style was approved on a mock of the Inference site. Each site has its own decision record.

The old home page of run-my-agents.flisk.si was dark only. It named the product in its headline, showed the kitchen as a dimmed background, and explained the one thing the plugin does in a small text box far down the page.

## Decision

1. **The first screen plays the product.** Eight agents work on one repo. One edits `api.ts`. A second one wants the same file, is stopped once at the hook, reads the file again and saves. The headline is "Run many agents. Lose no work."
2. **Real things stay real.** The board on the page is still the real board on made-up sessions, and the kitchen is a real screenshot. The cases under "Stopped once. Then it goes through" follow `hooks/check.mjs`, including the one it misses. The quoted note is tested against that file.
3. **Light and dark** follow the visitor's system. The accent stays the site's green. The solid object is the product's own mark.
4. **The page works without its script.** The server writes every word and every end state. `client/home.js` only plays the steps. With `prefers-reduced-motion` nothing moves.
5. **Header and footer are the shared ones** (`bar.js`, `footer.js`). The site's own footer is gone. The license and the note about the font moved to the end of the page.
6. **Everything new comes from this site**, not from a third party: three.js r128 (MIT) and the pixel typeface Handjet (SIL Open Font License, `src/OFL-Handjet.txt`). Text stays Flisk Sans from the shared stylesheet. The policy now allows scripts and fonts from the site itself, and still no inline script without a hash.

We take treg.to's layout ideas, not its text, pictures, logo or code.

## Consequences

- The headlines are larger, lighter and tighter than the shared headline style (weight 400, not 450). This is part of the approved look.
- three.js is about 590 KB before compression. It loads after the page is ready, so text and buttons never wait for it. Until then, and in a browser without WebGL, the product's icon stands in its place.
- After a change in `client/`, run `bun run client`. A test fails when this is forgotten.
- The clickable demo made of radio buttons is gone, because the first screen and the real board show the same thing.
- The game at `/play` and the GitHub Pages copy in `docs/index.html` keep their old look for now.
- The Chinese text is machine-written, as before, and needs a native read.

## Pictures

Before:

![Before](img/0001-before.jpg)

After:

![After](img/0001-after.jpg)
