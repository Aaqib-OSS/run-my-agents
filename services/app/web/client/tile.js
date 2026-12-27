// The solid object in the hero: a stack of frosted glass slabs, one per session, with the Run My Agents mark (an agent
// with two eyes) set into the front one. tile(canvas) needs three.js on window.THREE and answers null without WebGL.
// It draws only while it is on screen, and one still frame when the visitor asks for less motion.

/* exported tile */
// biome-ignore lint/correctness/noUnusedVariables: home.js calls it; the two files are served as one (scripts/client.ts)
function tile(canvas, reduced) {
	const { THREE } = window;
	let renderer;
	try {
		renderer = new THREE.WebGLRenderer({
			canvas,
			alpha: true,
			antialias: true,
		});
	} catch {
		return null;
	}
	renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
	renderer.outputEncoding = THREE.sRGBEncoding;
	const world = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
	const root = new THREE.Group();
	camera.position.set(0, 0, 10.4);
	world.add(root);

	// A soft studio: a few bright panels, baked once into the reflections.
	const studio = new THREE.Scene();
	studio.background = new THREE.Color(0xa9b8ad);
	for (const [w, h, x, y, z, v] of [
		[9, 7, -2, 9, 3, 3],
		[4, 9, -9, 1, 5, 2.4],
		[3, 8, 9, 1, 2, 1.3],
		[10, 3, 0, -8, 0, 0.6],
	]) {
		const panel = new THREE.Mesh(
			new THREE.PlaneGeometry(w, h),
			new THREE.MeshBasicMaterial({
				color: new THREE.Color(v, v, v),
				side: THREE.DoubleSide,
			}),
		);
		panel.position.set(x, y, z);
		panel.lookAt(0, 0, 0);
		studio.add(panel);
	}
	world.environment = new THREE.PMREMGenerator(renderer).fromScene(
		studio,
		0.05,
	).texture;
	const sun = new THREE.DirectionalLight(0xffffff, 0.55);
	sun.position.set(-4, 6, 7);
	world.add(sun);

	const color = (hex) => new THREE.Color(hex).convertSRGBToLinear();
	const material = (options) =>
		new THREE.MeshPhysicalMaterial({
			roughness: 0.24,
			metalness: 0,
			clearcoat: 1,
			clearcoatRoughness: 0.18,
			envMapIntensity: 0.68,
			...options,
		});
	/** A rounded square, drawn into a new Shape or Path. */
	const square = (Kind, size, r) => {
		const p = new Kind();
		const a = size / 2;
		const c = a - r;
		p.moveTo(0, -a);
		p.absarc(c, -c, r, -Math.PI / 2, 0);
		p.absarc(c, c, r, 0, Math.PI / 2);
		p.absarc(-c, c, r, Math.PI / 2, Math.PI);
		p.absarc(-c, -c, r, Math.PI, Math.PI * 1.5);
		p.lineTo(0, -a);
		return p;
	};
	const solid = (shape, depth, bevel) => {
		const g = new THREE.ExtrudeGeometry(shape, {
			depth,
			bevelEnabled: true,
			bevelSize: bevel,
			bevelThickness: bevel,
			bevelSegments: 5,
			curveSegments: 28,
		});
		g.translate(0, 0, -depth / 2);
		return g;
	};

	const thin = solid(square(THREE.Shape, 3.1, 0.86), 0.05, 0.05);
	const slabs = Array.from({ length: 5 }, (_, i) => {
		const slab = new THREE.Mesh(
			thin,
			material({
				color: color("#5fcf8d"),
				transparent: true,
				opacity: 0.34,
				depthWrite: false,
			}),
		);
		slab.renderOrder = i;
		root.add(slab);
		return slab;
	});
	const face = square(THREE.Shape, 3.1, 0.86);
	face.holes.push(square(THREE.Path, 1.98, 0.62));
	const front = new THREE.Mesh(
		solid(face, 0.3, 0.09),
		material({ color: color("#93e3b2"), transparent: true, opacity: 0.9 }),
	);
	front.renderOrder = 9;
	root.add(front);

	// The mark: blue from light to dark, as in icon.svg, with two white eyes.
	const agent = new THREE.Group();
	const body = solid(square(THREE.Shape, 1.62, 0.52), 0.34, 0.09);
	body.computeBoundingBox();
	const { min, max } = body.boundingBox;
	const at = body.attributes.position;
	const light = color("#45c8ff");
	const dark = color("#2f62ff");
	const shades = [];
	for (let i = 0; i < at.count; i++) {
		const k =
			((at.getX(i) - min.x) / (max.x - min.x) +
				(max.y - at.getY(i)) / (max.y - min.y)) /
			2;
		const c = light.clone().lerp(dark, k);
		shades.push(c.r, c.g, c.b);
	}
	body.setAttribute("color", new THREE.Float32BufferAttribute(shades, 3));
	const skin = material({ color: 0xffffff, vertexColors: true });
	const head = new THREE.Mesh(body, skin);
	head.renderOrder = 10;
	agent.add(head);
	const eyes = new THREE.Group();
	for (const x of [-0.33, 0.33]) {
		const eye = new THREE.Mesh(
			new THREE.SphereGeometry(0.17, 24, 18),
			new THREE.MeshBasicMaterial({ color: 0xffffff }),
		);
		eye.scale.z = 0.35;
		eye.position.x = x;
		eye.renderOrder = 11;
		eyes.add(eye);
	}
	eyes.position.set(0, 0.12, 0.28);
	agent.add(eyes);
	root.add(agent);

	// The shadow on the floor.
	const spot = document.createElement("canvas");
	spot.width = spot.height = 128;
	const pen = spot.getContext("2d");
	const fade = pen.createRadialGradient(64, 64, 4, 64, 64, 62);
	fade.addColorStop(0, "rgba(10,50,28,.34)");
	fade.addColorStop(1, "rgba(10,50,28,0)");
	pen.fillStyle = fade;
	pen.fillRect(0, 0, 128, 128);
	const shadow = new THREE.Mesh(
		new THREE.PlaneGeometry(4.2, 0.85),
		new THREE.MeshBasicMaterial({
			map: new THREE.CanvasTexture(spot),
			transparent: true,
			depthWrite: false,
		}),
	);
	shadow.position.set(0.1, -2.02, -0.6);
	world.add(shadow);

	const red = color("#ff4a2e");
	const start = performance.now();
	let pass = 0; // 1 when an edit goes through, then falls to 0
	let stop = 0; // the same for an edit that is stopped
	let toX = 0;
	let toY = 0;
	let x = 0;
	let y = 0;
	let frame = 0;
	let seen = true;

	const draw = (now) => {
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		if (!w || !h) return;
		const ratio = renderer.getPixelRatio();
		if (
			canvas.width !== Math.floor(w * ratio) ||
			canvas.height !== Math.floor(h * ratio)
		) {
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
		}
		const still = reduced.matches;
		const t = still ? 0 : (now - start) / 1000;
		pass = still ? 0 : Math.max(0, pass - 0.02);
		stop = still ? 0 : Math.max(0, stop - 0.016);
		x += (toX - x) * 0.06;
		y += (toY - y) * 0.06;
		const open = Math.sin(pass * Math.PI);
		const shut = Math.sin(stop * Math.PI);
		root.rotation.set(
			0.08 + y * 0.2 + Math.sin(t * 0.7) * 0.03,
			0.42 + x * 0.34 + Math.sin(t * 0.5) * 0.08,
			0,
		);
		root.position.set(
			Math.sin(stop * 34) * shut * 0.07,
			Math.sin(t * 0.9) * 0.05,
			0,
		);
		slabs.forEach((slab, i) => {
			slab.position.z = -0.95 + i * 0.15 - open * (5 - i) * 0.07;
		});
		front.position.z = 0.02 + open * 0.12;
		agent.position.z = 0.14 + open * 0.34 + shut * 0.2;
		agent.position.y = open * 0.1;
		eyes.position.x = x * 0.09 + shut * 0.12;
		eyes.position.y = 0.12 - y * 0.07;
		const blink = !still && t % 4.3 < 0.13 ? 0.12 : 1;
		eyes.scale.set(1 + shut * 0.3, blink * (1 + shut * 0.3), 1);
		skin.emissive.copy(red).multiplyScalar(shut * 0.4);
		renderer.render(world, camera);
	};
	const loop = (now) => {
		frame = 0;
		if (!seen) return;
		draw(now);
		if (!reduced.matches) frame = requestAnimationFrame(loop);
	};
	const wake = () => {
		if (!frame && seen) frame = requestAnimationFrame(loop);
	};
	new IntersectionObserver(([entry]) => {
		seen = entry.isIntersecting;
		wake();
	}).observe(canvas);
	new ResizeObserver(wake).observe(canvas);
	reduced.addEventListener("change", wake);
	addEventListener(
		"pointermove",
		(e) => {
			if (e.pointerType !== "mouse") return;
			toX = (e.clientX / innerWidth) * 2 - 1;
			toY = (e.clientY / innerHeight) * 2 - 1;
		},
		{ passive: true },
	);
	return {
		pass() {
			pass = 1;
			wake();
		},
		stop() {
			stop = 1;
			wake();
		},
	};
}
