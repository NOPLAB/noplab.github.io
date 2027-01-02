export interface Project {
	/** Repository name under github.com/NOPLAB */
	name: string;
	description: string;
	language: string;
	/** Year the repository was created */
	year: number;
}

export const projectUrl = (name: string) => `https://github.com/NOPLAB/${name}`;

/** A short selection for the landing page: three per field, newest first. The works in cases.ts are drawn right above it, so they are not repeated here. */
export const works: { field: string; items: Project[] }[] = [
	{
		field: 'Robots',
		items: [
			{ name: 'emcl3d', description: 'Localization on a 3D point cloud map', language: 'C++', year: 2026 },
			{ name: 'crane_x7_vla', description: 'Moves a robot arm with a vision-language-action model', language: 'Python', year: 2025 },
			{ name: 'InvertedPendulumRe', description: 'Cart-type inverted pendulum, from MATLAB to firmware', language: 'MATLAB', year: 2024 },
		],
	},
	{
		field: 'Electronics',
		items: [
			{ name: 'MakerBase-ODrive', description: 'Sensorless firmware and tools for a motor driver', language: 'C', year: 2026 },
			{ name: 'chikurin', description: 'Drives maxon EPOS4 motors from ROS 2', language: 'C++', year: 2025 },
			{ name: 'sh2-rs', description: 'Rust bindings for the BNO08x sensor driver', language: 'Rust', year: 2024 },
		],
	},
	{
		field: 'Tools',
		items: [
			{ name: 'inventor-on-linux', description: 'Runs Autodesk Inventor on Linux', language: 'Nix', year: 2026 },
			{ name: 'dotfiles', description: 'My NixOS configuration', language: 'Nix', year: 2026 },
			{ name: 'rk', description: '3D CAD editor', language: 'Rust', year: 2025 },
		],
	},
	{
		field: 'Simulation and learning',
		items: [
			{ name: 'usim', description: 'One simulator interface over several physics engines', language: 'Python', year: 2026 },
			{ name: 'imitation-learning', description: 'Teaches a TurtleBot3 to drive between rooms', language: 'Python', year: 2026 },
			{ name: 'robocup-rl', description: 'Reinforcement learning for a soccer robot', language: 'Python', year: 2025 },
		],
	},
	{
		field: 'Low level',
		items: [
			{ name: 'kanini', description: 'Start of a translator from C to Rust', language: 'Rust', year: 2024 },
			{ name: 'simple-risc-v', description: 'RISC-V emulator written to be easy to read', language: 'Rust', year: 2023 },
			{ name: 'sikios', description: 'A small operating system', language: 'Rust', year: 2023 },
		],
	},
	{
		field: 'Graphics and games',
		items: [
			{ name: 'pathtracing', description: 'Path tracer that uses many threads', language: 'Rust', year: 2025 },
			{ name: 'cit-fly-cardboard', description: 'Game about launching a cardboard box', language: 'C', year: 2024 },
			{ name: 'lamelab', description: 'First-person shooter made for Unity1Week', language: 'Unity', year: 2023 },
		],
	},
];
