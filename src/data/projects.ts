export interface Project {
	/** Repository name under github.com/NOPLAB */
	name: string;
	description: string;
	language: string;
}

export const projectUrl = (name: string) => `https://github.com/NOPLAB/${name}`;

/** Shown as cards at the top of the page, in this order. */
export const featured: Project[] = [
	{
		name: 'rvln',
		description: '「あそこまで行って」のような言葉の指示でロボットを走らせる、ROS 2 の Vision-Language Navigation。',
		language: 'Python',
	},
	{
		name: 'crane_x7_vla',
		description: 'ロボットアーム CRANE-X7 を VLA で動かす。データ収集から学習、実機の制御まで。',
		language: 'Python',
	},
	{
		name: 'value_iteration3',
		description: '価値反復でゴールまでの動きを計算する ROS 2 プランナー。ソルバーは Rust、FPGA 実装もあります。',
		language: 'Rust',
	},
	{
		name: 'g4-driver',
		description: 'STSPIN32G4 を使ったブラシレスモータードライバー。FOC 制御のシミュレーターも自作。',
		language: 'Rust',
	},
	{
		name: 'inventor-on-linux',
		description: 'Autodesk Inventor 2027 を Linux で動かすための Wine パッチと Nix パッケージ。',
		language: 'Shell',
	},
	{
		name: 'simple-risc-v',
		description: 'Rust で書いた、読みやすさ重視の RISC-V (RV32I) エミュレーター。',
		language: 'Rust',
	},
];

/** The rest, grouped by field. */
export const works: { field: string; items: Project[] }[] = [
	{
		field: 'ロボット',
		items: [
			{ name: 'usim', description: 'Gazebo や Isaac Sim、MuJoCo をまとめて扱えるロボットシミュレーター', language: 'Python' },
			{ name: 'emcl3d', description: '3D 点群地図の上で位置と姿勢を推定する ROS 2 パッケージ', language: 'C++' },
			{ name: 'vq_map_server', description: '2D / 3D の地図を圧縮したまま配信、参照できる地図サーバー', language: 'C++' },
			{ name: 'nv1', description: 'RoboCup ライトウェイトリーグのチーム Avance のロボット', language: 'Rust' },
			{ name: 'robocup-rl', description: 'RoboCup 用の強化学習プロジェクト', language: 'Python' },
			{ name: 'M5StackInvertedPendulumV2.2', description: 'M5Stack を使った倒立振子', language: 'C++' },
		],
	},
	{
		field: '低レイヤー・CG',
		items: [
			{ name: 'sikios', description: 'Rust で作る OS', language: 'Rust' },
			{ name: 'raytracing', description: 'Rust で実装したレイトレーサー', language: 'Rust' },
			{ name: 'rk', description: 'Rust 製の 3D CAD エディター', language: 'Rust' },
		],
	},
	{
		field: 'アプリ・ゲーム',
		items: [
			{ name: 'tab-relay', description: '別の PC の Firefox に、開いていたウィンドウを引き継ぐ', language: 'JavaScript' },
			{ name: 'pdf4you', description: 'Slack / Discord に貼った論文 PDF を翻訳、要約する Bot', language: 'Python' },
			{ name: 'lamelab', description: 'Unity1Week で作った FPS ゲーム', language: 'Unity' },
			{ name: 'rust-othello', description: 'Rust で作ったオセロ', language: 'Rust' },
		],
	},
];
