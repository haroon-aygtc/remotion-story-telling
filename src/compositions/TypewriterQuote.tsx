import React from 'react';
import {z} from 'zod';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const typewriterQuoteSchema = z.object({
	/** The quote / line to type out. */
	quote: z.string(),
	/** Attribution shown beneath once typing finishes, e.g. "— Chapter One". */
	attribution: z.string(),
	/** Background color. */
	background: z.string(),
	/** Text and cursor color. */
	textColor: z.string(),
	/** Accent color for the underline sweep. */
	accent: z.string(),
	/** How many characters are typed per frame (fractional = slower). */
	charsPerFrame: z.number().min(0.1).max(5),
	fontFamily: z.string(),
});

export type TypewriterQuoteProps = z.infer<typeof typewriterQuoteSchema>;

export const typewriterQuoteDefaultProps: TypewriterQuoteProps = {
	quote: 'The story you tell yourself becomes the one you live.',
	attribution: '— Scene 1',
	background: '#08090c',
	textColor: '#fafafa',
	accent: '#ffb648',
	charsPerFrame: 0.9,
	fontFamily: '"Courier New", ui-monospace, monospace',
};

/**
 * TypewriterQuote — a monospace typewriter reveal with a blinking cursor,
 * an accent underline sweep, and a fading attribution line. Good for
 * narration cards, chapter openers, and pull-quotes.
 * Customize via props: `quote`, `attribution`, `background`, `textColor`,
 * `accent`, `charsPerFrame`, `fontFamily`.
 */
export const TypewriterQuote: React.FC<TypewriterQuoteProps> = ({
	quote,
	attribution,
	background,
	textColor,
	accent,
	charsPerFrame,
	fontFamily,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const visibleChars = Math.floor(frame * charsPerFrame);
	const typedText = quote.slice(0, visibleChars);
	const isTypingDone = visibleChars >= quote.length;
	const typingDoneAtFrame = Math.ceil(quote.length / charsPerFrame);

	const cursorBlink = Math.floor(frame / 15) % 2 === 0;

	const underlineProgress = spring({
		frame: frame - typingDoneAtFrame,
		fps,
		config: {damping: 200, mass: 0.5, stiffness: 90},
		durationInFrames: 20,
	});
	const underlineWidth = interpolate(underlineProgress, [0, 1], [0, 100], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const attributionOpacity = interpolate(
		frame,
		[typingDoneAtFrame + 15, typingDoneAtFrame + 35],
		[0, 1],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const attributionY = interpolate(
		frame,
		[typingDoneAtFrame + 15, typingDoneAtFrame + 35],
		[12, 0],
		{extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill
			style={{
				backgroundColor: background,
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 60%)',
				}}
			/>
			<div style={{padding: '0 10%', textAlign: 'center'}}>
				<div
					style={{
						fontFamily,
						fontSize: 56,
						fontWeight: 600,
						color: textColor,
						lineHeight: 1.4,
						display: 'inline'
					}}
				>
					{typedText}
					<span
						style={{
							opacity: cursorBlink || !isTypingDone ? 1 : 0,
							color: accent,
						}}
					>
						▍
					</span>
				</div>

				<div
					style={{
						height: 3,
						width: `${underlineWidth}%`,
						maxWidth: 420,
						margin: '28px auto 0',
						background: accent,
						borderRadius: 2,
						boxShadow: `0 0 24px ${accent}`,
					}}
				/>

				<div
					style={{
						marginTop: 20,
						fontFamily,
						fontSize: 28,
						color: accent,
						opacity: attributionOpacity,
						transform: `translateY(${attributionY}px)`,
						letterSpacing: 1,
					}}
				>
					{attribution}
				</div>
			</div>
		</AbsoluteFill>
	);
};
