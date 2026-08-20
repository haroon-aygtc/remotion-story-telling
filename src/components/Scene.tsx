import React, {useMemo} from 'react';
import {Audio, staticFile, useVideoConfig} from 'remotion';
import type {Scene as SceneData} from '../schema';
import {estimateCaptions} from '../utils/captions';
import {Captions} from './Captions';
import {KenBurnsBackground} from './KenBurnsBackground';

export const Scene: React.FC<{scene: SceneData}> = ({scene}) => {
	const {fps} = useVideoConfig();

	// Prefer real, provided caption timing (e.g. from a Whisper transcript
	// of `scene.audioSrc`); fall back to an even spread across the scene.
	// Timings are local to the scene: 0ms is the first frame the scene is
	// shown, regardless of where it sits in the overall video.
	const captions = useMemo(
		() => scene.captions ?? estimateCaptions(scene.narration, scene.durationInFrames, fps),
		[scene.captions, scene.narration, scene.durationInFrames, fps],
	);

	return (
		<>
			<KenBurnsBackground scene={scene} durationInFrames={scene.durationInFrames} />
			<Captions captions={captions} />
			{scene.audioSrc ? <Audio src={staticFile(scene.audioSrc)} /> : null}
		</>
	);
};
