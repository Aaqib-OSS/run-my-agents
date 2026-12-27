// The motion on the home page. The server has already written every word and every end state, so this file only plays
// them: edits running down the wires in the hero, the steps of a case, the tabs, and parts that rise in once.
// scripts/client.ts puts it after tile.js into src/client.generated.ts, which app.ts serves as /home.js.
(() => {
	const $ = (selector, from = document) => from.querySelector(selector);
	const $$ = (selector, from = document) => [
		...from.querySelectorAll(selector),
	];
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	const wait = (ms) => new Promise((done) => setTimeout(done, ms));
	/** Runs `then` once, when a part of `el` comes into view. */
	const whenSeen = (el, then, threshold = 0.25) => {
		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				watch.disconnect();
				then();
			},
			{ threshold },
		);
		watch.observe(el);
	};
	document.documentElement.classList.add("js");
	for (const el of $$("[data-seen]"))
		whenSeen(el, () => el.classList.add("seen"));

	hero();
	cases();
	tabs();
	copyButtons();

	function hero() {
		const stage = $("#stage");
		const words = JSON.parse(stage.dataset.flow);
		const svg = $(".wires", stage);
		const canvas = $("#tile");
		const repo = $("#repo");
		const say = $("#say");
		const agents = $$(".agent", stage).map((el) => ({
			el,
			role: el.dataset.role,
			color: el.style.getPropertyValue("--c"),
			face: $(".ava", el),
			state: $(".st", el),
		}));
		let solid = null;
		let run = 0; // a new run ends the one before it

		const addPath = () => {
			const path = document.createElementNS(
				"http://www.w3.org/2000/svg",
				"path",
			);
			svg.append(path);
			return path;
		};
		const out = addPath(); // from the hook to the repo
		for (const a of agents) {
			a.wire = addPath(); // from the agent to the hook
			a.wire.style.setProperty("--c", a.color);
		}

		const layout = () => {
			const o = svg.getBoundingClientRect();
			const box = (el) => {
				const r = el.getBoundingClientRect();
				return {
					left: r.left - o.left,
					right: r.right - o.left,
					bottom: r.bottom - o.top,
					x: r.left - o.left + r.width / 2,
					y: r.top - o.top + r.height / 2,
					width: r.width,
				};
			};
			const ball = box(repo);
			const hook = box(canvas);
			out.setAttribute(
				"d",
				`M${hook.left + hook.width * 0.2} ${ball.y}L${ball.right} ${ball.y}`,
			);
			for (const a of agents) {
				const f = box(a.face);
				if (f.left > hook.right - hook.width * 0.25) {
					const x = hook.right - hook.width * 0.2;
					const bend = (f.left - x) * 0.55;
					a.wire.setAttribute(
						"d",
						`M${f.left - 6} ${f.y}C${f.left - bend} ${f.y} ${x + bend} ${hook.y} ${x} ${hook.y}`,
					);
				} else {
					// narrow screens: the agents are under the hook, so the wires run up the left edge
					const x = f.left - 14;
					const y = hook.bottom - hook.width * 0.1;
					a.wire.setAttribute(
						"d",
						`M${f.left - 3} ${f.y}Q${x} ${f.y} ${x} ${f.y - 11}L${x} ${y + 70}C${x} ${y + 8} ${hook.x} ${y + 46} ${hook.x} ${y}`,
					);
				}
			}
		};
		new ResizeObserver(layout).observe(stage);
		void document.fonts?.ready.then(layout);
		layout();

		/** A short bright dash that runs along a wire, or back along it. */
		const send = (path, color, live, back = false) =>
			new Promise((done) => {
				const dash = addPath();
				const length = path.getTotalLength();
				const size = 34;
				const from = performance.now();
				dash.setAttribute("class", "on dash");
				dash.style.setProperty("--c", color);
				dash.setAttribute("d", path.getAttribute("d"));
				dash.style.strokeDasharray = `0 ${length}`;
				const step = (now) => {
					const k = Math.min(1, Math.max(0, now - from) / 640);
					if (k === 1 || !live()) {
						dash.remove();
						done();
						return;
					}
					const eased = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
					const e = back ? 1 - eased : eased;
					dash.style.strokeDasharray = `${size} ${length + size}`;
					dash.style.strokeDashoffset = size - e * (length + size);
					requestAnimationFrame(step);
				};
				requestAnimationFrame(step);
			});

		const mark = (a, kind, word, wire = "") => {
			a.state.className = `st ${kind}`;
			a.state.textContent = word;
			a.wire.setAttribute("class", wire);
			if (wire) svg.append(a.wire);
		};
		const tell = (text, a, b) => {
			say.textContent = text.replace("{a}", a.role).replace("{b}", b.role);
		};
		const clear = () => {
			for (const a of agents) {
				mark(a, "", words.idle);
				a.el.classList.remove("now");
			}
		};
		const save = async (a, live) => {
			await send(a.wire, a.color, live);
			if (!live()) return;
			solid?.pass();
			await wait(180);
			await send(out, a.color, live);
			if (!live()) return;
			repo.classList.add("hit");
			setTimeout(() => repo.classList.remove("hit"), 260);
			mark(a, "ok", words.saved, "on");
			a.el.classList.remove("now");
		};
		/** One story: `a` saves a file, `b` wants the same one, is stopped once, reads it again and saves. */
		const story = async (a, b, live) => {
			clear();
			a.el.classList.add("now");
			mark(a, "info", words.editing);
			tell(words.first, a, b);
			await save(a, live);
			if (!live()) return;
			await wait(900);
			if (!live()) return;
			b.el.classList.add("now");
			mark(b, "info", words.editing);
			await send(b.wire, b.color, live);
			if (!live()) return;
			solid?.stop();
			mark(b, "bad", words.stopped, "bad");
			tell(words.stop, a, b);
			await wait(3000);
			if (!live()) return;
			mark(b, "info", words.reads);
			tell(words.again, a, b);
			await send(b.wire, b.color, live, true);
			if (!live()) return;
			await wait(500);
			if (!live()) return;
			await save(b, live);
		};
		let onScreen = true;
		new IntersectionObserver(([entry]) => {
			onScreen = entry.isIntersecting;
		}).observe(stage);
		const unseen = () => document.hidden || !onScreen;
		const play = async (second) => {
			const id = ++run;
			const live = () => id === run;
			for (let b = second; live(); b = (b + 1) % agents.length) {
				while (live() && unseen()) await wait(400);
				if (!live()) return;
				const a = agents[(b + agents.length - 1) % agents.length];
				if (reduced.matches) {
					clear();
					mark(a, "ok", words.saved, "on");
					mark(agents[b], "bad", words.stopped, "bad");
					tell(words.stop, a, agents[b]);
					return;
				}
				await story(a, agents[b], live);
				if (live()) await wait(2800);
			}
		};
		const homeUrl = document.currentScript.src;
		agents.forEach((a, i) => {
			a.el.addEventListener("click", () => play(i));
		});
		canvas.addEventListener("click", () => solid?.pass());
		void play(1);

		// three.js is large, so it loads after the page is ready. Until then, and without WebGL, the canvas shows the icon.
		const load = () => {
			const script = document.createElement("script");
			script.src = new URL("three-r128.min.js", homeUrl).href;
			script.onload = () => {
				solid = tile(canvas, reduced);
				if (solid) canvas.classList.add("live");
			};
			document.head.append(script);
		};

		if (document.readyState === "complete") load();
		else addEventListener("load", load, { once: true });
	}

	function cases() {
		const box = $("#cases");
		const links = $$(".jobs a", box);
		const panels = $$(".case", box);
		let run = 0;
		const play = async (panel) => {
			const id = ++run;
			const rows = $$(".mr", panel);
			if (reduced.matches) return;
			// A stopped run leaves its rows alone, so the new run decides which rows are hidden.
			for (const row of $$(".mr", box)) {
				row.classList.toggle("wait", rows.includes(row));
			}
			for (const row of rows) {
				await wait(420);
				if (id !== run) return;
				row.classList.remove("wait");
				await wait(row.classList.contains("info") ? 700 : 500);
				if (id !== run) return;
			}
		};
		const show = (i) => {
			links.forEach((link, n) => {
				link.setAttribute("aria-current", String(n === i));
			});
			panels.forEach((panel, n) => {
				panel.hidden = n !== i;
			});
			void play(panels[i]);
		};
		links.forEach((link, i) => {
			link.addEventListener("click", (e) => {
				e.preventDefault();
				show(i);
			});
		});
		const asked = panels.findIndex((p) => `#${p.id}` === location.hash);
		show(Math.max(0, asked));
		whenSeen(box, () => play(panels.find((p) => !p.hidden)));
	}

	function tabs() {
		const box = $("#commands");
		const panels = $$(".cmd", box);
		const buttons = panels.map((panel) => {
			const b = document.createElement("button");
			b.type = "button";
			b.textContent = panel.dataset.tab;
			b.addEventListener("click", () => show(panel));
			return b;
		});
		const show = (panel) => {
			panels.forEach((p, i) => {
				p.hidden = p !== panel;
				buttons[i].setAttribute("aria-pressed", String(p === panel));
			});
		};
		$(".tabs", box).append(...buttons);
		show(panels[0]);
	}

	function copyButtons() {
		for (const b of $$("[data-copy]")) {
			const label = b.textContent;
			b.addEventListener("click", () => {
				navigator.clipboard?.writeText(b.dataset.copy).then(
					() => {
						b.textContent = b.dataset.done;
						setTimeout(() => {
							b.textContent = label;
						}, 1600);
					},
					() => getSelection().selectAllChildren($("pre", b.parentElement)),
				);
			});
		}
	}
})();
