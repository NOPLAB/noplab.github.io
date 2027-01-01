export interface Project {
	/** Repository name under github.com/NOPLAB */
	name: string;
	description: string;
	language: string;
	/** Year the repository was created */
	year: number;
}

export const projectUrl = (name: string) => `https://github.com/NOPLAB/${name}`;

/** One column each on the landing page, in this order. */
export const works: { field: string; items: Project[] }[] = [
	{
		field: 'Robots',
		items: [
			{ name: 'rvln', description: 'Drives a robot by natural language instructions', language: 'Python', year: 2026 },
			{ name: 'usim', description: 'One simulator interface over several physics engines', language: 'Python', year: 2026 },
			{ name: 'value_iteration3', description: 'Motion planner that solves the way to the goal by value iteration', language: 'Rust', year: 2026 },
			{ name: 'emcl3d', description: 'Localization on a 3D point cloud map', language: 'C++', year: 2026 },
			{ name: 'vq_map_server', description: '2D and 3D maps that stay compressed while in use', language: 'C++', year: 2026 },
			{ name: 'crane_x7_vla', description: 'Moves a robot arm with a vision-language-action model', language: 'Python', year: 2025 },
			{ name: 'nv1', description: 'Robot for the RoboCup lightweight league', language: 'Rust', year: 2025 },
		],
	},
	{
		field: 'Electronics and low level',
		items: [
			{ name: 'g4-driver', description: 'Brushless motor driver with its own simulator', language: 'Rust', year: 2025 },
			{ name: 'simple-risc-v', description: 'RISC-V emulator written to be easy to read', language: 'Rust', year: 2023 },
			{ name: 'sikios', description: 'A small operating system', language: 'Rust', year: 2023 },
		],
	},
	{
		field: 'Tools, graphics and play',
		items: [
			{ name: 'inventor-on-linux', description: 'Runs Autodesk Inventor on Linux', language: 'Nix', year: 2026 },
			{ name: 'tab-relay', description: 'Hands Firefox windows over to another PC', language: 'JavaScript', year: 2026 },
			{ name: 'rk', description: '3D CAD editor', language: 'Rust', year: 2025 },
			{ name: 'raytracing', description: 'Ray tracer', language: 'Rust', year: 2023 },
			{ name: 'lamelab', description: 'First-person shooter made for Unity1Week', language: 'Unity', year: 2023 },
		],
	},
];
