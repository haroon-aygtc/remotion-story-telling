import React from 'react';
import {Composition} from 'remotion';
import {z} from 'zod';
import {storySchema} from './schema';
import {sampleStory} from './data/sample-story';
import {Story} from './Story';

const storyCompositionSchema = z.object({story: storySchema});

const TRANSITION_FRAMES = 15;

/** Crossfades between scenes overlap, so the video is shorter than the sum
 * of each scene's `durationInFrames` by one transition per scene boundary. */
const getTotalDurationInFrames = (story: typeof sampleStory) => {
	const rawTotal = story.scenes.reduce((sum, scene) => sum + scene.durationInFrames, 0);
	const transitions = Math.max(story.scenes.length - 1, 0);
	return rawTotal - transitions * TRANSITION_FRAMES;
};

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="StoryTelling"
				component={Story}
				schema={storyCompositionSchema}
				defaultProps={{story: sampleStory}}
				durationInFrames={getTotalDurationInFrames(sampleStory)}
				fps={sampleStory.fps}
				width={sampleStory.width}
				height={sampleStory.height}
				calculateMetadata={({props}) => ({
					durationInFrames: getTotalDurationInFrames(props.story),
					fps: props.story.fps,
					width: props.story.width,
					height: props.story.height,
				})}
			/>
		</>
	);
};
