# remotion-story-telling

A small library of [Remotion](https://www.remotion.dev) motion graphic clips for story-driven video — kinetic typography and text reveals you can preview, pick, and customize as code.

## What's here

Two ready-to-use clips, both 1080×1920 (vertical, Reels/Shorts/Stories-friendly), 30fps:

| Composition       | File                                     | Description                                                                                          |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `KineticWords`      | `src/compositions/KineticWords.tsx`       | Word-by-word spring reveal over a drifting aurora gradient. Good for title cards, quote reveals, chapter transitions. |
| `TypewriterQuote`   | `src/compositions/TypewriterQuote.tsx`    | Monospace typewriter reveal with a blinking cursor, an accent underline sweep, and a fading attribution line. Good for narration cards and pull-quotes. |

## Getting started

```bash
npm install
npm start   # opens Remotion Studio — preview both clips, tweak props live
```

## Customizing a clip

Each composition takes typed, schema-validated props (`lines`/`quote`, colors, timing, font) — edit them either directly in the Studio's side panel, or by changing the `defaultProps` exported from the component file, e.g. `kineticWordsDefaultProps` in `src/compositions/KineticWords.tsx`.

New clips get registered in `src/Root.tsx` via `<Composition />`.

## Rendering

```bash
npm run build -- KineticWords out/kinetic-words.mp4
npm run build -- TypewriterQuote out/typewriter-quote.mp4
```

> **Sandboxed/offline environments:** Remotion normally downloads its own headless Chrome on first render. If your network blocks `remotion.media`, set `REMOTION_BROWSER_EXECUTABLE` to a local Chromium/headless-shell binary before rendering (see `remotion.config.ts`).
