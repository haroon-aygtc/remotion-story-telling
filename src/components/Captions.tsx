import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Caption} from '../schema';
import {getActiveCaptionIndex} from '../utils/captions';

// A system font stack rather than `@remotion/google-fonts` on purpose: it
// renders identically without a network fetch, which matters most on
// serverless renderers (Lambda/Cloud Run) where you don't want a render to
// depend on fonts.gstatic.com being reachable. Swap in `loadFont()` from
// `@remotion/google-fonts/<FontName>` if you want a specific brand font —
// just pass `{weights: ['700'], subsets: ['latin']}` to keep the request
// count (and cold-start time) low.
const fontFamily =
	'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

/**
 * TikTok-style captions: the full line is shown, with the word that is
 * currently being "spoken" highlighted. Timing comes from `Caption[]` —
 * either real Whisper output or `estimateCaptions()`'s evenly-spaced guess.
 */
export const Captions: React.FC<{captions: Caption[]}> = ({captions}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const activeIndex = getActiveCaptionIndex(captions, frame, fps);

	return (
		<AbsoluteFill
			style={{
				justifyContent: 'flex-end',
				alignItems: 'center',
				paddingBottom: 160,
				paddingLeft: 60,
				paddingRight: 60,
			}}
		>
			<div
				style={{
					fontFamily,
					fontSize: 56,
					fontWeight: 800,
					textAlign: 'center',
					lineHeight: 1.25,
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					gap: '0 16px',
				}}
			>
				{captions.map((caption, index) => (
					<span
						key={`${caption.text}-${index}`}
						style={{
							color: index === activeIndex ? '#ffd60a' : '#ffffff',
							textShadow: '0 2px 12px rgba(0,0,0,0.85)',
							transform: index === activeIndex ? 'scale(1.08)' : 'scale(1)',
							display: 'inline-block',
						}}
					>
						{caption.text}
					</span>
				))}
			</div>
		</AbsoluteFill>
	);
};
