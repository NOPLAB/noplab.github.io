/**
 * Exploded axonometric of a 3.5-inch floppy disk, drawn line by line.
 * All sizes are the real ones in millimetres. Scrolling closes the disk, brings a
 * drive out from the back and pushes the disk into it; scrolling back undoes it.
 * Reduced motion drops what moves by itself (the drawing-in, the smoothing, the turn
 * towards the pointer) and keeps what the reader moves by scrolling.
 */
type P2 = [number, number];
type P3 = [number, number, number];
interface Part {
	t: number;
	out: P2[];
	in: P2[][];
	thin?: boolean;
	hub?: boolean;
}

const INK = '#1b1a19';
const GREY = '#a5a19b';
const LINE = '#d9d6d1';
const BROWN = '#6b5444';

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => {
	const c = clamp(x);
	return c * c * (3 - 2 * c);
};

const circle = (r: number, n = 72): P2[] =>
	Array.from({ length: n }, (_, i) => [
		r * Math.cos((i / n) * 2 * Math.PI),
		r * Math.sin((i / n) * 2 * Math.PI),
	]);
const box = (x: number, y: number, w: number, h: number): P2[] => [
	[x, y],
	[x + w, y],
	[x + w, y + h],
	[x, y + h],
];

const SHELL: P2[] = [[-45, -47], [40, -47], [45, -42], [45, 47], [-45, 47]];
const SLOT = box(-5, 20, 10, 24);
/** Bottom to top: shell, liner, disk, liner, shell, shutter. Written with the shutter at +y. */
const PARTS_FACING: Part[] = [
	{ t: 1.4, out: SHELL, in: [circle(14), SLOT] },
	{ t: 0.3, out: circle(43.5), in: [circle(15)], thin: true },
	{ t: 0.3, out: circle(43), in: [circle(39), circle(34), circle(29), circle(24)], hub: true },
	{ t: 0.3, out: circle(43.5), in: [circle(15)], thin: true },
	{ t: 1.4, out: SHELL, in: [box(-35, -45, 70, 52), SLOT] },
	{ t: 0.8, out: box(-24, 15, 46, 32), in: [box(-15, 19, 11, 24)] },
];

/** Turned half way round, so that the shutter is at the back and the label faces the reader */
const turned = (pts: P2[]): P2[] => pts.map(([x, y]) => [-x, -y]);
const PARTS: Part[] = PARTS_FACING.map((part) => ({ ...part, out: turned(part.out), in: part.in.map(turned) }));

/** 3.5-inch drive: width, depth, and the heights of its bottom and top around the slot */
const DRIVE = { w: 101.6, d: 146, z0: -14, z1: 11.4 };
/** Where the front of the drive stops, leaving 22 mm to the disk */
const FRONT = -47 - 22;
/** How far the disk travels until its near edge is just inside the slot */
const TRAVEL = 47 - FRONT + 1;

/** The part of a polygon in front of the line y = limit, which is what the drive does not hide */
const inFront = (pts: P2[], limit: number): P2[] =>
	pts.flatMap((p, i) => {
		const q = pts[(i + 1) % pts.length];
		const kept: P2[] = p[1] >= limit ? [p] : [];
		if (p[1] >= limit !== q[1] >= limit) {
			kept.push([p[0] + ((q[0] - p[0]) * (limit - p[1])) / (q[1] - p[1]), limit]);
		}
		return kept;
	});

export function mountFloppy(canvas: HTMLCanvasElement, hero: HTMLElement, stage: HTMLElement) {
	const g = canvas.getContext('2d');
	if (!g) return;
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let W = 0;
	let H = 0;
	/** Scroll progress through the stage, 0 to 1, slightly smoothed */
	let at01 = 0;
	let pinTop = 0;
	let lastWidth = 0;
	let turn = 0;
	let aim = 0;
	let raf = 0;
	const t0 = performance.now();

	function draw(ms: number) {
		if (!g) return;
		const phase = (start: number, dur: number) => (still ? 1 : ease((ms / 1000 - start) / dur));
		/** Progress of one step of the story, between two scroll positions */
		const step = (from: number, to: number) => ease((at01 - from) / (to - from));
		const fold = step(0, 0.34);
		const arrive = step(0.36, 0.6);
		const push = clamp((at01 - 0.62) / 0.26) ** 1.7;
		const seated = step(0.88, 0.95);
		const fit = Math.min(W / 215, H / 282);
		// Step back to show disk and drive together, then close in on the drive
		const k = fit * (1 - 0.34 * step(0.08, 0.36) + 0.28 * step(0.66, 0.95));
		const focus = -92 * step(0.08, 0.38) + (FRONT - DRIVE.d / 2 + 92) * step(0.64, 0.95);
		const th = Math.PI / 4 + turn * (1 - 0.6 * step(0.1, 0.4));
		const c = Math.cos(th);
		const s = Math.sin(th);
		const ox = W / 2;
		const oy = H - 78 * fit + (78 * fit - H / 2) * step(0, 0.5);
		const gap = 27 * (1 - fold) * phase(1.4, 1.1);

		const at = (x: number, y: number, z = 0): P2 => [
			ox + (x * c - (y - focus) * s) * k * 1.1,
			oy + (x * s + (y - focus) * c) * k * 0.6 - z * k,
		];
		const path = (pts: P2[], z: number) => {
			g.beginPath();
			pts.forEach((p, i) => (i ? g.lineTo(...at(...p, z)) : g.moveTo(...at(...p, z))));
			g.closePath();
		};
		/** Straight line on the ground plane, drawn up to fraction p */
		const line = (a: P2, b: P2, p = 1) => {
			if (p <= 0) return;
			g.beginPath();
			g.moveTo(...at(...a));
			g.lineTo(...at(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p));
			g.stroke();
		};
		const outline = (pts: P2[], z: number, p: number, color: string, width: number) => {
			const len = pts.reduce((l, [x, y], i) => {
				const q = pts[(i + 1) % pts.length];
				return l + Math.hypot(x - q[0], y - q[1]) * k * 1.15;
			}, 0);
			g.strokeStyle = color;
			g.lineWidth = width;
			g.setLineDash(p < 1 ? [len * p, len] : []);
			path(pts, z);
			g.stroke();
			g.setLineDash([]);
		};

		g.clearRect(0, 0, W, H);
		g.lineJoin = 'round';

		// Construction lines: set out the corners, then fade once the shell stands on them
		const guide = still ? 0 : 1 - phase(1.3, 0.8);
		if (guide > 0) {
			g.globalAlpha = guide;
			g.strokeStyle = LINE;
			g.lineWidth = 1;
			for (const y of [-47, 47]) line([-92, y], [92, y], phase(0, 0.9));
			for (const x of [-45, 45]) line([x, 92], [x, -92], phase(0.15, 0.9));
			g.globalAlpha = 1;
		}

		// The drive stands behind the disk, so it is drawn first
		if (arrive > 0) {
			const front = FRONT - 26 * (1 - arrive);
			const back = front - DRIVE.d;
			const r = DRIVE.w / 2;
			const face = (pts: P3[], fill: string, width = 1, color = INK) => {
				g.beginPath();
				pts.forEach((p, i) => (i ? g.lineTo(...at(...p)) : g.moveTo(...at(...p))));
				g.closePath();
				g.fillStyle = fill;
				g.fill();
				g.strokeStyle = color;
				g.lineWidth = width;
				g.stroke();
			};
			/** The three visible faces of a box: top, right and front */
			const block = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, width: number) => {
				face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], '#fff', width);
				face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], '#fff', width);
				face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], '#fff', width);
			};
			const onFront = (x0: number, x1: number, z0: number, z1: number): P3[] => [
				[x0, front, z0], [x1, front, z0], [x1, front, z1], [x0, front, z1],
			];
			g.globalAlpha = arrive;
			block(-r, r, back, front, DRIVE.z0, DRIVE.z1, 1.5);
			const lid = (x0: number, x1: number, y0: number, y1: number): P3[] => [
				[x0, front - y0, DRIVE.z1], [x1, front - y0, DRIVE.z1], [x1, front - y1, DRIVE.z1], [x0, front - y1, DRIVE.z1],
			];
			face(lid(-r, r, 0, 5), '#fff');
			face(lid(-r + 7, r - 7, 14, DRIVE.d - 12), '#fff', 1, GREY);
			for (const x of [-r + 13, r - 13]) for (const y of [21, DRIVE.d - 19]) {
				face(circle(2, 20).map(([a, b]): P3 => [x + a, front - y + b, DRIVE.z1]), '#fff', 1, GREY);
			}
			face(onFront(-46.5, 46.5, -0.6, 5.2), INK);
			// The lamp lights up and the eject button comes out once the disk is in
			face(onFront(-41, -35, -9.5, -7), seated > 0.5 ? BROWN : '#fff');
			block(26, 41, front, front + 1 + 4 * seated, -10.5, -6, 1);
			g.globalAlpha = 1;
		}

		const shift = -TRAVEL * push;
		const moved = (pts: P2[]): P2[] => (shift ? inFront(pts.map(([x, y]) => [x, y + shift]), FRONT) : pts);
		let below = 0;
		PARTS.forEach((whole, i) => {
			const part = { ...whole, out: moved(whole.out), in: whole.in.map(moved).filter((hole) => hole.length > 2) };
			const z = i * (gap + 0.7);
			const top = z + part.t;
			const p = phase(0.5 + i * 0.1, 0.9);
			// Assembly lines from the shutter down to the shell edge
			if (i === 5 && gap > 2) {
				g.strokeStyle = BROWN;
				g.lineWidth = 1;
				g.setLineDash([9, 3, 2, 3]);
				for (const x of [-22, 24]) {
					g.beginPath();
					g.moveTo(...at(x, -47, below));
					g.lineTo(...at(x, -47, z));
					g.stroke();
				}
				g.setLineDash([]);
			}
			below = top;
			if (p < 0.02 || part.out.length < 3) return;

			g.fillStyle = '#fff';
			g.globalAlpha = p;
			path(part.out, z);
			g.fill();
			path(part.out, top);
			g.fill();
			g.globalAlpha = 1;
			outline(part.out, z, p, INK, 1);
			outline(part.out, top, p, INK, part.thin ? 1 : 1.5);
			for (const hole of part.in) outline(hole, top, p, part.thin || part.hub ? GREY : INK, 1);
			if (part.hub) {
				g.globalAlpha = p;
				g.fillStyle = INK;
				path(moved(circle(13)), top);
				g.fill();
				g.fillStyle = '#fff';
				path(moved(box(-2, -2, 4, 4)), top);
				g.fill();
				path(moved(box(5, -1.5, 5, 3)), top);
				g.fill();
				g.globalAlpha = 1;
			}
		});

		// Dimensions. Everything lies in the ground plane, so it stays attached when the view turns.
		const d = phase(1.1, 0.7);
		const shown = 1 - step(0, 0.14);
		if (d <= 0 || shown <= 0) return;
		g.globalAlpha = shown;
		g.lineWidth = 1;
		g.strokeStyle = g.fillStyle = INK;
		g.font = '500 14px "IBM Plex Sans JP", sans-serif';
		g.textAlign = 'center';
		g.textBaseline = 'middle';
		/**
		 * put(along, away): a point measured along the edge and away from the shell centre.
		 * from: where each of the two extension lines leaves the shell.
		 */
		const dimension = (label: string, half: number, from: P2, away: number, put: (along: number, away: number) => P2) => {
			line(put(-half, away), put(half, away), d);
			[-half, half].forEach((end, i) => {
				line(put(end, from[i] + 2), put(end, away + 3.5), d);
				if (d < 1) return;
				g.beginPath();
				g.arc(...at(...put(end, away)), 2.5, 0, 2 * Math.PI);
				g.fill();
			});
			if (d === 1) g.fillText(label, ...at(...put(0, away + 16 / k)));
		};
		// The left corner is cut off by 5 mm, so its extension line starts where the edge ends
		dimension('90', 45, [42, 47], 62, (along, away) => [along, away]);
		dimension('94', 47, [45, 45], 60, (along, away) => [away, -along]);
		g.globalAlpha = 1;
	}

	const wake = () => {
		if (!raf) raf = requestAnimationFrame(frame);
	};
	function frame(now: number) {
		raf = 0;
		// From the top of the page until the hero is let go
		const end = stage.offsetTop + stage.offsetHeight - hero.offsetHeight - pinTop;
		const target = clamp(scrollY / end);
		at01 += (target - at01) * (still ? 1 : 0.16);
		if (Math.abs(target - at01) < 0.0005) at01 = target;
		turn += (aim - turn) * 0.1;
		draw(now - t0);
		// Only keep drawing while something is moving
		if (!still && (now - t0 < 2900 || target !== at01 || Math.abs(aim - turn) > 0.001)) wake();
	}
	const resize = () => {
		const r = canvas.getBoundingClientRect();
		const dpr = Math.min(devicePixelRatio || 1, 2);
		// Hold the hero in the middle of the window, or by its bottom edge when it is taller.
		// Only when the width changes: on phones the height changes whenever the address bar hides.
		if (innerWidth !== lastWidth) {
			lastWidth = innerWidth;
			const room = innerHeight - hero.offsetHeight;
			pinTop = Math.round(room > 0 ? room / 2 : room);
			hero.style.top = `${pinTop}px`;
		}
		W = r.width;
		H = r.height;
		canvas.width = W * dpr;
		canvas.height = H * dpr;
		g.setTransform(dpr, 0, 0, dpr, 0, 0);
		wake();
	};

	addEventListener('resize', resize);
	resize();
	document.fonts.load('500 16px "IBM Plex Sans JP"', '90').then(wake, () => {});
	addEventListener('scroll', wake, { passive: true });
	if (!still && matchMedia('(hover: hover)').matches) {
		hero.addEventListener('pointermove', (e) => {
			aim = (e.clientX / innerWidth - 0.5) * 0.7;
			wake();
		});
		hero.addEventListener('pointerleave', () => {
			aim = 0;
			wake();
		});
	}
}
