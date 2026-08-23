import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Display / headline (heaviest)
export const FONT_DISPLAY = "Archivo";
// Subheads, labels, kinetic captions
export const FONT_GROTESK = "Space Grotesk";
// Body / fine print
export const FONT_TEXT = "Inter";

let loaded = false;

export const loadFonts = async () => {
  if (loaded) return;
  loaded = true;
  await Promise.all([
    loadFont({
      family: FONT_DISPLAY,
      url: staticFile("fonts/Archivo-900.woff2"),
      weight: "900",
    }),
    loadFont({
      family: FONT_DISPLAY,
      url: staticFile("fonts/Archivo-800.woff2"),
      weight: "800",
    }),
    loadFont({
      family: FONT_GROTESK,
      url: staticFile("fonts/SpaceGrotesk-700.woff2"),
      weight: "700",
    }),
    loadFont({
      family: FONT_GROTESK,
      url: staticFile("fonts/SpaceGrotesk-500.woff2"),
      weight: "500",
    }),
    loadFont({
      family: FONT_TEXT,
      url: staticFile("fonts/Inter-600.woff2"),
      weight: "600",
    }),
    loadFont({
      family: FONT_TEXT,
      url: staticFile("fonts/Inter-400.woff2"),
      weight: "400",
    }),
  ]);
};

// Kick off loading immediately at module import so fonts are ready for render.
loadFonts();
