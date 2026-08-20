import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import type {Story as StoryData} from './schema';
import {Scene} from './components/Scene';

const TRANSITION_FRAMES = 15;

/**
 * Renders a `Story` (see `src/schema.ts`) as a sequence of scenes,
 * crossfading between them. Each scene owns its own background motion,
 * narration audio, and word-synced captions — see `src/components/Scene.tsx`.
 */
export const Story: React.FC<{story: StoryData}> = ({story}) => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<TransitionSeries>
				{story.scenes.map((scene, index) => (
					<React.Fragment key={scene.id}>
						<TransitionSeries.Sequence durationInFrames={scene.durationInFrames}>
							<Scene scene={scene} />
						</TransitionSeries.Sequence>
						{index < story.scenes.length - 1 ? (
							<TransitionSeries.Transition
								presentation={fade()}
								timing={linearTiming({durationInFrames: TRANSITION_FRAMES})}
							/>
						) : null}
					</React.Fragment>
				))}
			</TransitionSeries>
		</AbsoluteFill>
	);
};
