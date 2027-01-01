export interface Activity {
	when: string;
	title: string;
	text: string;
}

/** Newest first */
export const activities: Activity[] = [
	{ when: '2026', title: 'Tsukuba Challenge', text: 'Entered the autonomous robot challenge held on public walkways' },
	{ when: '2024', title: 'NEST RoboCon, RoboCup lightweight division', text: 'Winner' },
	{ when: '2024 –', title: 'Team Avance', text: 'RoboCup lightweight league' },
	{ when: '2024 –', title: 'reRo', text: 'Robotics club' },
	{ when: '2022 –', title: 'Mechanical Girl LLC', text: 'Joined as a helper; since 2025 an intern, working on the control of a life-size biped robot' },
	{ when: '2022 – 2025', title: 'Tento, Inc.', text: 'Taught at its programming school and developed web applications' },
];

export const about = [
	'I am nop. The name comes from the nop instruction, which kept turning up in a book about writing your own operating system that I read in junior high school.',
	'I study robotics at Chiba Institute of Technology, in the Department of Advanced Robotics. I also work as an intern on the control of a life-size biped robot. Besides robots, I like embedded systems, infrastructure and mathematics.',
	'Invitations to projects and long-term internships are welcome.',
];

/** Drawn to scale along one line, so `year` sets the position */
export const timeline: { year: number; text: string }[] = [
	{ year: 2015, text: 'Built a PC from pocket money' },
	{ year: 2016, text: 'Started programming, with Unity' },
	{ year: 2017, text: 'Made a walking robot over the summer holidays' },
	{ year: 2019, text: 'Began writing a small OS' },
	{ year: 2021, text: 'Began an inverted pendulum, and learned Rust' },
	{ year: 2022, text: 'Joined Mechanical Girl, began teaching at Tento' },
	{ year: 2023, text: 'Got the pendulum to balance' },
	{ year: 2024, text: 'Entered university, won NEST RoboCon' },
	{ year: 2026, text: 'Entered the Tsukuba Challenge' },
];
