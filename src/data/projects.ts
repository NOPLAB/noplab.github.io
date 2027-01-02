export interface Project {
	/** Repository name under github.com/NOPLAB */
	name: string;
	description: string;
	language: string;
	/** Year the repository was created */
	year: number;
}

export const projectUrl = (name: string) => `https://github.com/NOPLAB/${name}`;

/** One block each on the landing page, three to a row, newest first and the main ones leading each year. Archived repositories belong here too. */
export const works: { field: string; items: Project[] }[] = [
	{
		field: 'Robots',
		items: [
			{ name: 'rvln', description: 'Drives a robot by natural language instructions', language: 'Python', year: 2026 },
			{ name: 'value_iteration3', description: 'Motion planner that solves the way to the goal by value iteration', language: 'Rust', year: 2026 },
			{ name: 'emcl3d', description: 'Localization on a 3D point cloud map', language: 'C++', year: 2026 },
			{ name: 'vq_map_server', description: '2D and 3D maps that stay compressed while in use', language: 'C++', year: 2026 },
			{ name: 'burgerchan', description: 'Setup and printable sensor mounts for a TurtleBot3', language: 'Python', year: 2026 },
			{ name: 'jev_navigation', description: 'Picks a path from the camera image with a vision model', language: 'Python', year: 2026 },
			{ name: 'crane_x7_vla', description: 'Moves a robot arm with a vision-language-action model', language: 'Python', year: 2025 },
			{ name: 'nv1', description: 'Robot for the RoboCup lightweight league', language: 'Rust', year: 2025 },
			{ name: 'InvertedPendulumRe', description: 'Cart-type inverted pendulum, from MATLAB to firmware', language: 'MATLAB', year: 2024 },
			{ name: 'RoboCup-Lightweight-NEST2024', description: 'Firmware of a soccer robot', language: 'C', year: 2024 },
			{ name: 'M5StackInvertedPendulumV2.2', description: 'Stack-chan that balances on two wheels', language: 'C++', year: 2023 },
		],
	},
	{
		field: 'Electronics',
		items: [
			{ name: 'MakerBase-ODrive', description: 'Sensorless firmware and tools for a motor driver', language: 'C', year: 2026 },
			{ name: 'g4-driver', description: 'Brushless motor driver with its own simulator', language: 'Rust', year: 2025 },
			{ name: 'chikurin', description: 'Drives maxon EPOS4 motors from ROS 2', language: 'C++', year: 2025 },
			{ name: 'speed-timer', description: 'Timer with an LCD and Bluetooth on an ESP32', language: 'Rust', year: 2025 },
			{ name: 'bno08x', description: 'STM32 library for the BNO08x motion sensor', language: 'C', year: 2024 },
			{ name: 'kondo-ics-rs', description: 'Commands for Kondo ICS servos', language: 'Rust', year: 2024 },
			{ name: 'rust-bldc', description: 'Turns a brushless motor with an STM32', language: 'Rust', year: 2024 },
			{ name: 'sh2-rs', description: 'Rust bindings for the BNO08x sensor driver', language: 'Rust', year: 2024 },
			{ name: 'KondoRcbLib', description: 'Controls Kondo RCB-3 and RCB-4 servo boards', language: 'C#', year: 2023 },
			{ name: 'pico-dht11', description: 'Reads a temperature sensor with a Raspberry Pi Pico', language: 'Rust', year: 2023 },
			{ name: 'Anycubic-i3-Mega-Buzzer-Klipper', description: 'Gives a 3D printer its beeper back', language: 'Klipper', year: 2022 },
		],
	},
	{
		field: 'Tools and bots',
		items: [
			{ name: 'inventor-on-linux', description: 'Runs Autodesk Inventor on Linux', language: 'Nix', year: 2026 },
			{ name: 'tab-relay', description: 'Hands Firefox windows over to another PC', language: 'JavaScript', year: 2026 },
			{ name: 'dotfiles', description: 'My NixOS configuration', language: 'Nix', year: 2026 },
			{ name: 'lifter', description: 'Sends jobs to a Slurm cluster over SSH', language: 'Python', year: 2026 },
			{ name: 'pdf4you', description: 'Bot that translates and summarizes papers', language: 'Python', year: 2026 },
			{ name: 'teleop_udp', description: 'Sends gamepad input over UDP for ROS 2', language: 'Python', year: 2026 },
			{ name: 'rk', description: '3D CAD editor', language: 'Rust', year: 2025 },
			{ name: 'simple-pos-system', description: 'Cash register that runs in the browser', language: 'TypeScript', year: 2025 },
			{ name: 'nyauro', description: 'Discord bot with a clock, weather and voice', language: 'Go', year: 2024 },
			{ name: 'discord-connector', description: 'Discord bot that talks with VOICEVOX', language: 'Rust', year: 2023 },
			{ name: 'generate-gomi-project', description: 'Creates throwaway projects for trying things out', language: 'Shell', year: 2023 },
			{ name: 'voicevox-rust', description: 'Calls VOICEVOX from Rust', language: 'Rust', year: 2023 },
			{ name: 'Discord-Command-Executer', description: 'Discord bot that runs ping and refuses sudo', language: 'JavaScript', year: 2022 },
			{ name: 'Discord-VC-Notification-Bot', description: 'Announces who joined the voice channel', language: 'Python', year: 2022 },
		],
	},
	{
		field: 'Simulation and learning',
		items: [
			{ name: 'usim', description: 'One simulator interface over several physics engines', language: 'Python', year: 2026 },
			{ name: 'imitation-learning', description: 'Teaches a TurtleBot3 to drive between rooms', language: 'Python', year: 2026 },
			{ name: 'robocup-rl', description: 'Reinforcement learning for a soccer robot', language: 'Python', year: 2025 },
			{ name: 'wiz', description: 'Viewer for ROS 2 data', language: 'Rust', year: 2025 },
			{ name: 'differental-drive-robot', description: 'Turns a picture into a path for a two-wheeled robot', language: 'MATLAB', year: 2024 },
			{ name: 'quadruped-rl', description: 'Reinforcement learning for a simulated four-legged robot', language: 'Python', year: 2024 },
			{ name: 'robot-trajectory-planner', description: 'Moves a point along a line drawn by hand', language: 'Rust', year: 2024 },
			{ name: 'choreonoid-docker', description: 'The robot simulator Choreonoid in a container', language: 'Docker', year: 2023 },
		],
	},
	{
		field: 'Low level',
		items: [
			{ name: 'kanini', description: 'Start of a translator from C to Rust', language: 'Rust', year: 2024 },
			{ name: 'simple-risc-v', description: 'RISC-V emulator written to be easy to read', language: 'Rust', year: 2023 },
			{ name: 'sikios', description: 'A small operating system', language: 'Rust', year: 2023 },
			{ name: 'TangNano-Chisel', description: 'Blinks an LED on a Tang Nano FPGA', language: 'Scala', year: 2022 },
		],
	},
	{
		field: 'Graphics and games',
		items: [
			{ name: 'pathtracing', description: 'Path tracer that uses many threads', language: 'Rust', year: 2025 },
			{ name: 'cit-fly-cardboard', description: 'Game about launching a cardboard box', language: 'C', year: 2024 },
			{ name: 'raytracing', description: 'Ray tracer', language: 'Rust', year: 2023 },
			{ name: 'lamelab', description: 'First-person shooter made for Unity1Week', language: 'Unity', year: 2023 },
			{ name: 'rust-othello', description: 'Othello in the terminal', language: 'Rust', year: 2023 },
			{ name: 'rust-wgpu', description: 'First steps with wgpu', language: 'Rust', year: 2023 },
			{ name: 'simple-mandelbrot-set', description: 'The Mandelbrot set', language: 'C', year: 2023 },
			{ name: 'Vulkan-Draw-Triangle', description: 'One triangle, drawn with Vulkan', language: 'C', year: 2022 },
		],
	},
];
