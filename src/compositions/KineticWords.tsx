import React from 'react';
import {z} from 'zod';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export const kineticWordsSchema = z.object({
	/** Lines of the story beat. Each string is its own line. */
	lines: z.array(z.string()),
	/** Background gradient colors (2-3 hex stops). */
	background: z.tuple([z.string(), z.string(), z.string().optional()]),
	/** Accent color used for the glow behind words and the underline. */
	accent: z.string(),
	/** Text color. */
	textColor: z.string(),
	/** Frames each word takes to stagger in after the previous one. */
	staggerFrames: z.number().int().min(1).max(30),
	/** Font family (must be a web-safe font or loaded via @remotion/google-fonts). */
	fontFamily: z.string(),
});

export type KineticWordsProps = z.infer<typeof kineticWordsSchema>;

export const kineticWordsDefaultProps: KineticWordsProps = {
	lines: ['Every story', 'has a moment', 'it turns.'],
	background: ['#0f0c29', '#302b63', '#24243e'],
	accent: '#7c9dff',
	textColor: '#f5f6ff',
	staggerFrames: 6,
	fontFamily:
		'"Helvetica Neue", Helvetica, Arial, sans-serif',
};

const AuroraBackground: React.FC<{
	colors: [string, string, string?];
	accent: string;
}> = ({colors, accent}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const drift = interpolate(frame, [0, durationInFrames], [0, 40]);

	return (
		<AbsoluteFill
			style={{
				background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]}, ${
					colors[2] ?? colors[0]
				})`,
			}}
		>
			<AbsoluteFill
				style={{
					opacity: 0.55,
					filter: 'blur(90px)',
					transform: `translate(${drift}px, ${-drift * 0.6}px)`,
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: '10%',
						left: '15%',
						width: 480,
						height: 480,
						borderRadius: '50%',
						background: accent,
						opacity: 0.35,
					}}
				/>
				<div
					style={{
						position: 'absolute',
						bottom: '5%',
						right: '10%',
						width: 380,
						height: 380,
						borderRadius: '50%',
						background: accent,
						opacity: 0.25,
					}}
				/>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Word: React.FC<{
	word: string;
	startFrame: number;
	fps: number;
	textColor: string;
	accent: string;
}> = ({word, startFrame, fps, textColor, accent}) => {
	const frame = useCurrentFrame();
	const localFrame = frame - startFrame;

	const progress = spring({
		frame: localFrame,
		fps,
		config: {
			damping: 14,
			mass: 0.7,
			stiffness: 140,
		},
	});

	const opacity = interpolate(progress, [0, 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const translateY = interpolate(progress, [0, 1], [28, 0], {
		extrapolateLeft: 'clamp',
	});
	const scale = interpolate(progress, [0, 1], [0.85, 1], {
		extrapolateLeft: 'clamp',
	});
	const blur = interpolate(progress, [0, 1], [6, 0], {
		extrapolateLeft: 'clamp',
	});

	return (
		<span
			style={{
				display: 'inline-block',
				opacity,
				transform: `translateY(${translateY}px) scale(${scale})`,
				filter: `blur(${blur}px)`,
				color: textColor,
				textShadow: `0 0 40px ${accent}80`,
				marginRight: '0.28em',
				whiteSpace: 'nowrap',
			}}
		>
			{word}
		</span>
	);
};

/**
 * KineticWords — a word-by-word spring reveal for short story beats
 * (title cards, quote reveals, chapter transitions). Customize via props:
 * `lines`, `background`, `accent`, `textColor`, `staggerFrames`, `fontFamily`.
 */
export const KineticWords: React.FC<KineticWordsProps> = ({
	lines,
	background,
	accent,
	textColor,
	staggerFrames,
	fontFamily,
}) => {
	const {fps} = useVideoConfig();

	let wordIndex = 0;

	return (
		<AbsoluteFill>
			<AuroraBackground colors={background} accent={accent} />
			<AbsoluteFill
				style={{
					justifyContent: 'center',
					alignItems: 'center',
					padding: '0 8%',
				}}
			>
				<div
					style={{
						fontFamily,
						fontSize: 88,
						fontWeight: 700,
						lineHeight: 1.15,
						textAlign: 'center',
						letterSpacing: -1,
					}}
				>
					{lines.map((line, lineIdx) => (
						<div key={lineIdx}>
							{line.split(' ').map((word, i) => {
								const startFrame = wordIndex * staggerFrames;
								wordIndex += 1;
								return (
									<Word
										key={`${lineIdx}-${i}`}
										word={word}
										startFrame={startFrame}
										fps={fps}
										textColor={textColor}
										accent={accent}
									/>
								);
							})}
						</div>
					))}
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
