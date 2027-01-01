/**
 * Geometry behind the three work drawings. The Astro components use these
 * functions for the resting state and the browser uses them for the motion,
 * so the two can never disagree. All drawings share a 640 x 360 view box.
 */
export type Point = [number, number];
const RAD = Math.PI / 180;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const round = (x: number) => Math.round(x * 100) / 100;

/* ---- nv1: omni drive, constants from nv1-hub-core/src/constants.rs ---- */
export const NV = {
	centre: [320, 180] as Point,
	/** Pixels per millimetre */
	scale: 1.15,
	wheelRadius: 25,
	wheels: [45, 315, 225, 135],
	lineSensors: 32,
	irSensors: 16,
};

/** Robot frame (degrees counter-clockwise from the front) to the page, front up */
export const nvAt = (deg: number, r: number): Point => [
	round(NV.centre[0] - r * Math.sin(deg * RAD)),
	round(NV.centre[1] - r * Math.cos(deg * RAD)),
];

/** State while driving straight towards a ball in direction `deg` */
export function nvState(deg: number) {
	return {
		ball: nvAt(deg, 158),
		velocity: nvAt(deg, 34),
		infrared: Array.from({ length: NV.irSensors }, (_, i) => Math.cos(((i * 360) / NV.irSensors - deg) * RAD) > 0.8),
		wheels: NV.wheels.map((angle) => {
			// OmniWheel::calculate without rotation: -sin(a) x + cos(a) y
			const speed = Math.sin((deg - angle) * RAD);
			const [x, y] = nvAt(angle, 134);
			const [tx, ty] = [-Math.cos(angle * RAD), Math.sin(angle * RAD)];
			return { from: [x, y] as Point, to: [round(x + tx * speed * 46), round(y + ty * speed * 46)] as Point };
		}),
	};
}

/* ---- g4-driver: calculate_svpwm from bldc/src/modulation/svpwm.rs ---- */
export function svpwm(alpha: number, beta: number): [number, number, number] {
	const s = Math.sqrt(3) * alpha;
	const x = beta;
	const y = (beta + s) / 2;
	const z = (beta - s) / 2;
	let t: [number, number, number];
	if ((x >= 0 && y >= 0 && z < 0) || (x < 0 && y < 0 && z >= 0)) t = [x - z, x + z, -x + z];
	else if ((y >= 0 && z >= 0) || (y < 0 && z < 0)) t = [y - z, y + z, -y - z];
	else t = [y - x, -y + x, -y - x];
	return t.map((v) => (v + 1) / 2) as [number, number, number];
}

export const G4 = { centre: [160, 180] as Point, radius: 136, plot: { x: 350, y: 66, w: 260, h: 228 }, amplitude: 0.92 };

export function g4State(deg: number) {
	const a = deg * RAD;
	const { centre, radius, plot, amplitude } = G4;
	const r = radius * 0.866 * amplitude;
	const turn = (((deg % 360) + 360) % 360) / 360;
	const x = round(plot.x + plot.w * turn);
	return {
		vector: [round(centre[0] + r * Math.cos(a)), round(centre[1] - r * Math.sin(a))] as Point,
		x,
		phases: svpwm(amplitude * Math.cos(a), amplitude * Math.sin(a)).map((duty): Point => [x, round(plot.y + plot.h * (1 - duty))]),
	};
}

/* ---- rvln: a robot following eight predicted waypoints through a door ---- */
const ROUTE: Point[][] = [
	[[96, 284], [200, 290], [236, 176], [330, 172]],
	[[330, 172], [420, 168], [470, 176], [548, 120]],
];
export function routeAt(u: number): Point {
	const s = clamp(u) * 2;
	const i = s >= 1 ? 1 : 0;
	const t = s - i;
	const k = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3];
	return [0, 1].map((axis) => round(ROUTE[i].reduce((sum, p, j) => sum + p[axis] * k[j], 0))) as Point;
}

export function rvlnState(u: number) {
	// A new set of waypoints arrives in steps, not continuously
	const asked = Math.floor(u / 0.06 + 1e-6) * 0.06;
	const at = routeAt(u);
	const next = routeAt(u + 0.02);
	return {
		at,
		heading: round(Math.atan2(next[1] - at[1], next[0] - at[0]) / RAD),
		waypoints: Array.from({ length: 8 }, (_, i) => routeAt(asked + 0.065 + i * 0.045)),
	};
}

/** What each drawing shows at rest, which is also where its motion ends */
export const REST = { nv1: 28, rvln: 0.36, g4: 38 };
