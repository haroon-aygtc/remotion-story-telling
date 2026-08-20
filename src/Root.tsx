import React from 'react';
import {Composition} from 'remotion';
import {
	KineticWords,
	kineticWordsDefaultProps,
	kineticWordsSchema,
} from './compositions/KineticWords';
import {
	TypewriterQuote,
	typewriterQuoteDefaultProps,
	typewriterQuoteSchema,
} from './compositions/TypewriterQuote';

// Vertical, story/reel-friendly canvas by default. Swap width/height per
// composition if you need landscape (1920x1080) for a wider video.
const CANVAS = {width: 1080, height: 1920, fps: 30};

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="KineticWords"
				component={KineticWords}
				durationInFrames={150}
				fps={CANVAS.fps}
				width={CANVAS.width}
				height={CANVAS.height}
				schema={kineticWordsSchema}
				defaultProps={kineticWordsDefaultProps}
			/>
			<Composition
				id="TypewriterQuote"
				component={TypewriterQuote}
				durationInFrames={180}
				fps={CANVAS.fps}
				width={CANVAS.width}
				height={CANVAS.height}
				schema={typewriterQuoteSchema}
				defaultProps={typewriterQuoteDefaultProps}
			/>
		</>
	);
};
