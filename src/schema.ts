import {z} from 'zod';

/**
 * Mirrors `Caption` from `@remotion/captions` — the format Remotion's own
 * Whisper tooling (`@remotion/install-whisper-cpp`, `@remotion/whisper-web`)
 * emits for each transcribed word. Using the same shape here means real
 * transcription output can be dropped straight into a scene's `captions`
 * array with no conversion step.
 */
export const captionSchema = z.object({
  text: z.string(),
  startMs: z.number(),
  endMs: z.number(),
  timestampMs: z.number().nullable(),
  confidence: z.number().nullable(),
});

export const kenBurnsDirectionSchema = z.enum([
  'zoom-in',
  'zoom-out',
  'pan-left',
  'pan-right',
  'none',
]);

export const sceneSchema = z.object({
  id: z.string(),
  /** The line of narration spoken during this scene (also drives captions). */
  narration: z.string(),
  /** Background color (hex) or a `staticFile()`-resolvable image path. */
  background: z.object({
    type: z.enum(['color', 'image']),
    value: z.string(),
  }),
  /** How long this scene is on screen, in frames (at the story's fps). */
  durationInFrames: z.number().int().positive(),
  /** Optional narration audio, resolved via `staticFile()` from `public/`. */
  audioSrc: z.string().optional(),
  /**
   * Word-level caption timing. If omitted, `estimateCaptions()` fills this
   * in by evenly spacing the words of `narration` across the scene — see
   * `src/utils/captions.ts`. Populate this for real, audio-accurate sync.
   */
  captions: z.array(captionSchema).optional(),
  /** Motion applied to the background for the duration of the scene. */
  kenBurns: kenBurnsDirectionSchema.default('zoom-in'),
});

export const storySchema = z.object({
  title: z.string(),
  fps: z.number().int().positive().default(30),
  width: z.number().int().positive().default(1080),
  height: z.number().int().positive().default(1920),
  scenes: z.array(sceneSchema).min(1),
});

export type Caption = z.infer<typeof captionSchema>;
export type KenBurnsDirection = z.infer<typeof kenBurnsDirectionSchema>;
export type Scene = z.infer<typeof sceneSchema>;
export type Story = z.infer<typeof storySchema>;
