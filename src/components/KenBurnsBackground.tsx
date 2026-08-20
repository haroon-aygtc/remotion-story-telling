import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import type {KenBurnsDirection, Scene} from '../schema';

const MOTION: Record<
	KenBurnsDirection,
	{scaleFrom: number; scaleTo: number; xFrom: number; xTo: number}
> = {
	'zoom-in': {scaleFrom: 1, scaleTo: 1.15, xFrom: 0, xTo: 0},
	'zoom-out': {scaleFrom: 1.15, scaleTo: 1, xFrom: 0, xTo: 0},
	'pan-right': {scaleFrom: 1.1, scaleTo: 1.1, xFrom: -3, xTo: 3},
	'pan-left': {scaleFrom: 1.1, scaleTo: 1.1, xFrom: 3, xTo: -3},
	none: {scaleFrom: 1, scaleTo: 1, xFrom: 0, xTo: 0},
};

export const KenBurnsBackground: React.FC<{
	scene: Scene;
	durationInFrames: number;
}> = ({scene, durationInFrames}) => {
	const frame = useCurrentFrame();
	const {scaleFrom, scaleTo, xFrom, xTo} = MOTION[scene.kenBurns];

	const scale = interpolate(frame, [0, durationInFrames], [scaleFrom, scaleTo], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const translateX = interpolate(frame, [0, durationInFrames], [xFrom, xTo], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const style: React.CSSProperties = {
		transform: `scale(${scale}) translateX(${translateX}%)`,
	};

	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
			{scene.background.type === 'color' ? (
				<AbsoluteFill style={{...style, backgroundColor: scene.background.value}} />
			) : (
				<Img
					src={staticFile(scene.background.value)}
					style={{width: '100%', height: '100%', objectFit: 'cover', ...style}}
				/>
			)}
			{/* Subtle vignette so captions stay legible over any background. */}
			<AbsoluteFill
				style={{
					background:
						'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 35%)',
				}}
			/>
		</AbsoluteFill>
	);
};
