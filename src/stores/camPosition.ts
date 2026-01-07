import { cubicOut } from 'svelte/easing';
import { tweened } from 'svelte/motion';

export const camPosition = tweened(
	{ x: 5, y: 2, z: 5 },
	{
		duration: 5000,
		easing: cubicOut
	}
);
