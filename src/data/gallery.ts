export interface GalleryItem {
	/** File name in src/assets/gallery-color; a clip has an .mp4 beside its .webp */
	file: string;
	year: number;
	caption: string;
	alt: string;
	/** Repository under github.com/NOPLAB, linked from the caption */
	project?: string;
	/** Appears row by row, the way a ray tracer fills in its image */
	scan?: boolean;
	/** Shown at twice the size */
	large?: boolean;
	/** Also shown on the landing page, in this order. Needs a black and white version in src/assets/gallery */
	top?: number;
}

/** Newest first */
export const gallery: GalleryItem[] = [
	{ file: 'tsukuba-street', year: 2026, caption: 'Tsukuba Challenge robot at Chiba Institute of Technology, Tsudanuma campus', alt: 'Small wheeled robot seen from behind on a paved path between trees and a glass building', large: true },
	{ file: 'tsukuba-course', year: 2026, caption: 'Passing a cone at the Tsukuba Challenge', alt: 'Small wheeled robot and a traffic cone casting long shadows on the pavement', top: 3 },
	{ file: 'tsukuba-pit', year: 2026, caption: 'Tsukuba Challenge robot, waiting by the table', alt: 'Close view of a wheeled robot with a screen, a gamepad and electronics in a clear case' },
	{ file: 'burgerchan', year: 2026, project: 'burgerchan', caption: 'Sensor mount designed for a TurtleBot3', alt: 'Axonometric view of a small wheeled robot with a curved sensor mount on its front' },
	{ file: 'avatar', year: 2026, caption: 'My avatar in VRChat', alt: 'Avatar with short black hair and a ruffled headband in front of a blue and pink sky' },
	{ file: 'crab', year: 2026, caption: 'Crab on a set theory book', alt: 'Red plush crab lying on an open mathematics book, with a second one behind it' },
	{ file: 'cherry', year: 2026, caption: 'Weeping cherry tree at night', alt: 'Weeping cherry tree in bloom on a wet street lit by shop signs' },
	{ file: 'robot-expo', year: 2026, caption: 'Entrance of the Student Robot Expo', alt: 'Blackboard with chalk drawings of robots and the words Student Robot Expo in Japanese' },
	{ file: 'small-robot', year: 2025, caption: 'Inverted pendulum, keeping its pole upright', alt: 'Two-wheeled cart with an open circuit board and an upright pole, seen from above', large: true },
	{ file: 'leg-stand', year: 2025, caption: 'Test stand for a robot leg, in CAD', alt: 'CAD model of a folded robot leg mounted on an aluminium frame' },
	{ file: 'leg', year: 2025, caption: 'The robot leg, in CAD', alt: 'CAD model of a folded robot leg with round joints' },
	{ file: 'leg-side', year: 2025, caption: 'The leg from above', alt: 'CAD model of the robot leg seen from above' },
	{ file: 'legs', year: 2025, caption: 'Two legs side by side', alt: 'CAD model of two folded robot legs next to each other' },
	{ file: 'leg-stress', year: 2025, caption: 'Stress analysis of a leg part', alt: 'Simulated part of the leg, darker where the stress is higher' },
	{ file: 'ski', year: 2025, caption: 'View from the top of a ski slope', alt: 'Snow-covered mountains and a valley seen from a ski slope with a viewing deck', large: true },
	{ file: 'sakanaction', year: 2025, caption: 'Card from a sakanaction concert', alt: 'Hand holding a white card with the concert title Kaiju in large Japanese characters' },
	{ file: 'nv1-goal', year: 2024, caption: 'nv1 pushing the ball', alt: 'Round soccer robot moving towards a ball on a field with white lines', large: true },
	{ file: 'nv1-floppy', year: 2024, caption: 'nv1, wearing my floppy', alt: 'Round soccer robot with a smiling floppy disk on a round plate in front', top: 1 },
	{ file: 'nv1-robot', year: 2024, caption: 'nv1 on the field', alt: 'Round soccer robot with omni wheels and a handle on top' },
	{ file: 'nv1-chase', year: 2024, caption: 'nv1 going after the ball', alt: 'Round soccer robot and a ball on a field, seen from above' },
	{ file: 'training-fields', year: 2024, caption: 'nv1 learning to play in Unity, by reinforcement learning', alt: 'Rows of small soccer fields in a simulator, each with a robot and a ball', top: 2 },
	{ file: 'drawing-robot', year: 2024, caption: 'Robot drawing a picture, four times as fast', alt: 'Small robot driving over a large sheet of paper and leaving a line', large: true },
	{ file: 'laptop-drive', year: 2024, caption: 'Laptop on wheels, driven with a gamepad', alt: 'Hands holding a gamepad in front of an open laptop that moves over the floor' },
	{ file: 'laptop-robot', year: 2024, caption: 'Laptop robot from behind, with its lidar', alt: 'Back of a laptop standing on a small wheeled frame with a laser scanner' },
	{ file: 'lidar-cart', year: 2024, caption: 'Frame of the laptop robot', alt: 'Wheeled aluminium frame with a laser scanner and a circuit board' },
	{ file: 'ie-sunset', year: 2024, caption: 'Sunset behind Ie Island, Okinawa', alt: 'Sun setting over the sea behind an island, with a beach and palm trees in front', large: true },
	{ file: 'emerald-beach', year: 2024, caption: 'Emerald Beach, Okinawa, after sunset', alt: 'Calm bay with a beach, and a round pool between palm trees' },
	{ file: 'pendulum', year: 2023, project: 'M5StackInvertedPendulumV2.2', caption: 'Stack-chan, balancing on two wheels', alt: 'Stack-chan, a robot with a small screen for a face, standing upright on two wheels', large: true, top: 0 },
	{ file: 'raytracing', year: 2023, project: 'raytracing', caption: 'Rendered by my ray tracer', alt: 'A sphere resting on a horizon', large: true, scan: true },
	{ file: 'lamelab', year: 2023, project: 'lamelab', caption: 'In-game view', alt: 'First-person view inside the game LameLab' },
	{ file: 'motor-test', year: 2023, caption: 'Driving a motor, watched on an oscilloscope', alt: 'Motor and driver board on a desk, wired to an oscilloscope and a power supply' },
	{ file: 'workbench', year: 2023, caption: 'Workbench', alt: 'Desk covered in tools, wires and parts, with an oscilloscope and power supplies behind them' },
	{ file: 'cardboard', year: 2023, caption: 'Cardboard robot with yellow glasses', alt: 'Small cardboard figure with a drawn face, a heart cut into its chest and glasses on its head' },
	{ file: 'screen-face', year: 2022, caption: 'A face on a small screen', alt: 'Small cube with a screen that shows two eyes and a mouth' },
	{ file: 'milling', year: 2022, caption: 'Milling wood', alt: 'Milling tool over a board covered in wood chips' },
	{ file: 'floppies', year: 2022, caption: 'Floppy disks', alt: 'Hand holding a blue floppy disk next to a stack of boxed disks' },
	{ file: 'circuit-board', year: 2021, caption: 'Circuit board with my floppy on it', alt: 'Close-up of a circuit board. A smiling floppy disk and the words Made By NOP are printed beside the chip', top: 4 },
	{ file: 'board-arduino', year: 2021, caption: 'The board connected to an Arduino', alt: 'Arduino next to a white circuit board' },
	{ file: 'pendulum-parts', year: 2021, caption: 'Servos, screen and board on the desk', alt: 'Small screen on top of two servos, with an Arduino and a circuit board in front' },
	{ file: 'pendulum-wheels', year: 2021, caption: 'Early two-wheeled robot', alt: 'Small screen and battery between two thick tyres' },
	{ file: 'first-pendulum', year: 2021, caption: 'Servo robot in a white frame', alt: 'Small white frame with servos, wheels and orange wires' },
	{ file: 'stepper-breadboard', year: 2021, caption: 'Stepper motors on a breadboard', alt: 'Breadboard full of wires with a stepper motor behind it' },
	{ file: 'marshmallow', year: 2021, caption: 'Marshmallows over a fire', alt: 'Two marshmallows on sticks over a burning wood fire at night' },
	{ file: 'web-servo', year: 2020, caption: 'Controlling a servo from a web page', alt: 'Hand on a laptop showing a list of links, with a Raspberry Pi and a servo wired up beside it' },
	{ file: 'run-away', year: 2020, caption: 'Run Away, a side-scrolling game', alt: 'Title screen with the words Run Away, then a small figure running past the windows of a building' },
	{ file: 'books', year: 2020, caption: 'Books on operating systems, electronics and the web', alt: 'Shelf of Japanese programming books, with two thick books on writing an operating system on top' },
	{ file: 'fuji', year: 2019, caption: 'Mount Fuji from Lake Yamanaka', alt: 'Snow-capped Mount Fuji reflected in a calm lake in the morning', large: true },
	{ file: 'hard-disk', year: 2019, caption: 'Hard disk, opened up', alt: 'Open hard disk with its platter showing, next to a soldering iron' },
	{ file: 'pc-parts', year: 2019, caption: 'Computer parts', alt: 'Two graphics cards, a memory module, a processor and a hard disk on a striped carpet' },
	{ file: 'tracked-vehicle', year: 2018, caption: 'Tracked vehicle, controlled from a tablet', alt: 'Toy-sized tracked vehicle wired to a breadboard, with a tablet in front' },
	{ file: 'tracks', year: 2018, caption: 'The tracked vehicle from above', alt: 'Two rubber tracks with a gearbox between them' },
	{ file: 'breadboard', year: 2018, caption: 'Wiring of the tracked vehicle', alt: 'Breadboard with coloured wires next to a Raspberry Pi Zero' },
	{ file: 'pi-robot', year: 2018, caption: 'Robot with a Raspberry Pi on top', alt: 'Small robot built from perforated plates and covered in wires, driving over a wooden floor', top: 5 },
];
