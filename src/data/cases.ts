/** Works with their own page under /works/. Facts come from each repository. */
export interface CaseStudy {
	/** Same as the repository name; also picks the drawing in WorkDrawing.astro */
	name: string;
	summary: string;
	lead: string;
	alt: string;
	caption: string;
	tools: string;
	/** Files from the gallery to show below the drawing */
	photos?: string[];
	/** From input to output, in order */
	flow: { title: string; text: string }[];
	notes: { title: string; text: string }[];
	demo?: { href: string; label: string; text: string };
}

export const cases: CaseStudy[] = [
	{
		name: 'nv1',
		summary: 'Soccer robot for the RoboCup lightweight league',
		lead: 'A soccer robot for the RoboCup lightweight league, by team Avance. It looks for the ball, stays inside the lines and drives in any direction on four omni wheels.',
		alt: 'Plan view of a round robot with four omni wheels, two rings of sensors and a ball beside it',
		caption:
			'As the ball circles the robot, the infrared sensors facing it turn black and the brown lines show how fast each wheel has to turn to drive towards it. Wheel size, wheel angles and sensor counts come from the firmware; the rest is schematic.',
		tools: 'Rust, Embassy, STM32, ROS 2',
		photos: ['nv1-robot', 'nv1-goal'],
		flow: [
			{ title: 'Jetson', text: 'Finds the goals with its cameras and decides where to go.' },
			{ title: 'Hub board', text: 'Reads the line, infrared and motion sensors, and turns the command into four wheel speeds.' },
			{ title: 'Motor driver board', text: 'Holds each wheel at its speed, using the encoders.' },
		],
		notes: [
			{
				title: 'Staying inside the lines',
				text: 'The robot remembers the direction in which it first touched a line. Even if it slides past the line and the sensors then see it on the other side, it keeps driving back the way it came.',
			},
			{
				title: 'When the link breaks',
				text: 'If the motor driver hears nothing from the hub for 100 ms, it treats the link as lost and stops driving the wheels.',
			},
			{
				title: 'Testing without the robot',
				text: 'The wheel math, line handling and motor control are kept apart from the hardware code, so they can be tested on a PC.',
			},
		],
	},
	{
		name: 'rvln',
		summary: 'Drives a robot by natural language instructions',
		lead: 'Say “go to the door” and the robot drives there, guided by its camera. rvln connects published vision-language navigation models to the Raspberry Pi Cat, a small wheeled robot, through ROS 2.',
		alt: 'Floor plan with a robot following eight waypoints through a doorway towards a goal',
		caption:
			'From each camera image the model predicts the next eight waypoints. The robot starts to follow them, and a new set replaces them on the way. The room is only an example.',
		tools: 'Python, ROS 2, TypeScript, Flutter',
		flow: [
			{ title: 'Camera and goal', text: 'An image, plus a goal given as text, a picture or a position.' },
			{ title: 'Model', text: 'Predicts a short path. It can run on the robot, a GPU machine, a phone or in a browser.' },
			{ title: 'Path follower', text: 'Turns the path into speed commands.' },
			{ title: 'Robot', text: 'The Raspberry Pi Cat, or the same robot in simulation.' },
		],
		notes: [
			{
				title: 'Several models, one interface',
				text: 'OmniVLA, AsyncVLA, NaVILA and NaVIDA all plug into the same ROS 2 messages, so they can be swapped and compared on one robot.',
			},
			{
				title: 'When the model goes quiet',
				text: 'A slow or lost connection must not leave the robot driving on old predictions. The follower stops as soon as its path is empty or too old.',
			},
		],
		demo: {
			href: 'https://nopp.dev/rvln/',
			label: 'Try it in your browser',
			text: 'Runs the model on your own machine. It downloads about 590 MB, and the page is in Japanese.',
		},
	},
	{
		name: 'g4-driver',
		summary: 'Brushless motor driver with its own simulator',
		lead: 'A brushless motor driver around the STSPIN32G4 motor control chip: the firmware, the control library, a simulator to test it in and a desktop app to run it from.',
		alt: 'Hexagon with a rotating voltage vector, next to the three phase waveforms it produces',
		caption:
			'Left: the voltage vector turning through six sectors. Right: the duty of the three phases over one turn, calculated with the same formula as the firmware. Black is phase U, brown is V and grey is W.',
		tools: 'Rust, Embassy, STM32, CAN',
		flow: [
			{ title: 'Desktop app', text: 'Sends the target speed over CAN.' },
			{ title: 'Speed control', text: 'Limits the acceleration and works out the voltage, 2,500 times a second.' },
			{ title: 'Space vector PWM', text: 'Splits the voltage between the three phases.' },
			{ title: 'Motor', text: 'Hall sensors report its angle and speed back to the control loop.' },
		],
		notes: [
			{
				title: 'Starting from standstill',
				text: 'The motor starts in a simple six-step mode and changes over to field-oriented control once it is turning. If it stalls, it goes back and starts again.',
			},
			{
				title: 'Trying it in simulation first',
				text: 'The control library does not depend on the hardware. The simulator runs the same library against a motor model that includes cogging, dead time, saturation and heat.',
			},
		],
	},
];

export const casePath = (name: string) => `/works/${name}/`;
export const hasCase = (name: string) => cases.some((c) => c.name === name);
