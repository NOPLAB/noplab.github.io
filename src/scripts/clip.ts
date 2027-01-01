/**
 * Runs a silent looping clip that is drawn onto a canvas. It plays while in view,
 * the button pauses it, and with reduced motion it waits for the button.
 */
export function runClip(root: HTMLElement, video: HTMLVideoElement, button: HTMLButtonElement, draw: () => void) {
	let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
	let visible = false;
	let shown = -1;
	let raf = 0;

	const frame = () => {
		raf = video.paused ? 0 : requestAnimationFrame(frame);
		if (video.readyState < 2 || video.currentTime === shown) return;
		shown = video.currentTime;
		draw();
	};
	const label = () => {
		button.textContent = video.paused ? 'Play' : 'Pause';
	};
	const update = () => {
		if (wanted && visible) video.play().catch(label);
		else video.pause();
	};

	video.addEventListener('play', () => {
		label();
		if (!raf) raf = requestAnimationFrame(frame);
	});
	video.addEventListener('pause', label);
	button.addEventListener('click', () => {
		wanted = video.paused;
		update();
	});
	button.hidden = false;
	new IntersectionObserver(
		([entry]) => {
			visible = entry.isIntersecting;
			update();
		},
		{ threshold: 0.3 }
	).observe(root);
}
