import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";

/**
 * Persistent cinematic backdrop shared by every scene:
 *  - deep radial space gradient
 *  - slow drifting aurora blobs
 *  - parallax starfield
 *  - perspective grid floor
 *  - vignette
 */
export const Backdrop: React.FC<{ tint?: "cyan" | "amber" | "mix" }> = ({
  tint = "mix",
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const t = frame;

  // Drifting aurora blobs
  const blob = (
    seed: number,
    color: string,
    size: number,
    speed: number
  ) => {
    const cx =
      width * (0.2 + 0.6 * random(`bx${seed}`)) +
      Math.sin((t / (60 * speed)) * Math.PI * 2 + seed) * width * 0.12;
    const cy =
      height * (0.2 + 0.6 * random(`by${seed}`)) +
      Math.cos((t / (70 * speed)) * Math.PI * 2 + seed) * height * 0.1;
    return (
      <div
        style={{
          position: "absolute",
          left: cx - size / 2,
          top: cy - size / 2,
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
          filter: "blur(40px)",
          opacity: 0.55,
          mixBlendMode: "screen",
        }}
      />
    );
  };

  const stars = new Array(90).fill(0).map((_, i) => {
    const depth = 0.35 + random(`d${i}`) * 0.65;
    const x = (random(`sx${i}`) * width + t * depth * 0.35) % width;
    const y = random(`sy${i}`) * height;
    const s = 1 + random(`ss${i}`) * 2.4 * depth;
    const tw = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.05 + i));
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: s,
          height: s,
          borderRadius: "50%",
          background: COLORS.white,
          opacity: 0.12 + tw * 0.5 * depth,
          boxShadow: `0 0 ${s * 2}px rgba(160,210,255,0.6)`,
        }}
      />
    );
  });

  const gridShift = (t * 0.6) % 80;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg0, overflow: "hidden" }}>
      {/* base radial */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(120% 90% at 50% 12%, ${COLORS.bg2} 0%, ${COLORS.bg1} 42%, ${COLORS.bg0} 100%)`,
        }}
      />

      {/* aurora blobs */}
      {(tint === "cyan" || tint === "mix") && blob(1, COLORS.cyanDeep, 900, 1)}
      {(tint === "amber" || tint === "mix") &&
        blob(2, COLORS.amberDeep, 760, 1.4)}
      {blob(3, "#2A6BE0", 820, 0.8)}

      {/* starfield */}
      <AbsoluteFill>{stars}</AbsoluteFill>

      {/* perspective grid floor */}
      <div
        style={{
          position: "absolute",
          left: "-25%",
          right: "-25%",
          bottom: 0,
          height: "45%",
          transform: "perspective(700px) rotateX(66deg)",
          transformOrigin: "bottom center",
          backgroundImage: `linear-gradient(${COLORS.line} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.line} 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
          backgroundPosition: `0px ${gridShift}px`,
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9), transparent 85%)",
          opacity: 0.5,
        }}
      />

      {/* scanning light sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(115deg, transparent 40%, rgba(120,200,255,0.06) 50%, transparent 60%)`,
          transform: `translateX(${interpolate(
            t % 240,
            [0, 240],
            [-width, width]
          )}px)`,
        }}
      />

      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 80% at 50% 45%, transparent 55%, rgba(0,0,0,0.72) 100%)",
        }}
      />
      {/* film grain */}
      <AbsoluteFill
        style={{
          opacity: 0.05,
          mixBlendMode: "overlay",
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
      {/* fade at very start / end for clean bookends */}
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.bg0,
          opacity: interpolate(
            frame,
            [0, 12, durationInFrames - 14, durationInFrames],
            [1, 0, 0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          ),
        }}
      />
    </AbsoluteFill>
  );
};
