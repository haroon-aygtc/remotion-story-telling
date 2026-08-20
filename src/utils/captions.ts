import type {Caption} from '../schema';

/**
 * Splits a line of narration into words and evenly spaces them across the
 * scene's duration. This is a *fallback* so the template renders sensible,
 * synced-looking captions with zero external dependencies and no narration
 * audio required.
 *
 * For real narration audio, transcribe it (Remotion ships
 * `@remotion/install-whisper-cpp` for local Whisper transcription) and put
 * the resulting `Caption[]` on `scene.captions` — it's the same shape
 * Whisper output already comes in, so no conversion is needed. See the
 * README's "Real narration + auto-synced captions" section for the snippet.
 */
export const estimateCaptions = (
	narration: string,
	durationInFrames: number,
	fps: number,
): Caption[] => {
	const words = narration.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) {
		return [];
	}

	const durationMs = (durationInFrames / fps) * 1000;
	const msPerWord = durationMs / words.length;

	return words.map((text, index) => ({
		text,
		startMs: Math.round(index * msPerWord),
		endMs: Math.round((index + 1) * msPerWord),
		timestampMs: null,
		confidence: null,
	}));
};

/** Returns the index of the caption that is active at the given local frame. */
export const getActiveCaptionIndex = (
	captions: Caption[],
	localFrame: number,
	fps: number,
): number => {
	const ms = (localFrame / fps) * 1000;
	return captions.findIndex((caption) => ms >= caption.startMs && ms < caption.endMs);
};
