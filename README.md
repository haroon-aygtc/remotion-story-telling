# Remotion Story-Telling — Haroon Badshah Intro

A cinematic, motion-graphics résumé intro video built with [Remotion](https://remotion.dev).

- **Composition:** `IntroVideo` — 1080×1920 (9:16), 30fps, ~31s
- **Subject:** Haroon Badshah — Full Stack Developer & AI Systems Engineer
- Uses the subject's real photos plus 3D kinetic typography, an animated
  starfield/aurora backdrop, a 2.5D orbiting tech stack, animated stat
  counters, a career timeline, and an AI multi-agent pipeline sequence.

## Scenes
1. **Intro** — 3D per-letter name reveal (`Scene01Intro`)
2. **Role** — hero identity card over a cutout portrait (`Scene02Role`)
3. **Stats** — count-up metrics in glass cards (`Scene03Stats`)
4. **Stack** — orbiting engineering-stack chips (`Scene04Stack`)
5. **Timeline** — animated career trajectory (`Scene05Timeline`)
6. **AI** — multi-agent orchestration pipeline over studio footage (`Scene06AI`)
7. **CTA** — closing call-to-action with contacts (`Scene07CTA`)

## Develop
```bash
npm install
npm run dev        # open Remotion Studio
```

## Render
```bash
npm run build      # -> out/haroon-intro.mp4
```

Fonts (Archivo, Space Grotesk, Inter) are bundled locally in `public/fonts`
and loaded via `@remotion/fonts` so rendering needs no network access.
