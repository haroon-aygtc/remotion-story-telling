import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";

/** Cutout subject (transparent PNG) with rim light + rising entrance + float. */
export const CutoutSubject: React.FC<{
  src: string;
  delay?: number;
  height?: number;
  bottom?: number;
  glow?: string;
  flip?: boolean;
}> = ({
  src,
  delay = 0,
  height = 1400,
  bottom = -60,
  glow = COLORS.cyan,
  flip = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const float = Math.sin((frame - delay) * 0.03) * 10;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <div
        style={{
          position: "relative",
          bottom,
          opacity: s,
          transform: `translateY(${(1 - s) * 90 + float}px) scale(${interpolate(
            s,
            [0, 1],
            [0.94, 1]
          )}) ${flip ? "scaleX(-1)" : ""}`,
        }}
      >
        {/* ground glow */}
        <div
          style={{
            position: "absolute",
            bottom: -40,
            left: "50%",
            transform: "translateX(-50%)",
            width: height * 0.7,
            height: 120,
            borderRadius: "50%",
            background: `radial-gradient(ellipse, ${glow}55 0%, transparent 70%)`,
            filter: "blur(20px)",
          }}
        />
        <Img
          src={staticFile(src)}
          style={{
            height,
            objectFit: "contain",
            filter: `drop-shadow(0 30px 60px rgba(0,0,0,0.55)) drop-shadow(0 0 34px ${glow}44)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Full-bleed cinematic photo with Ken-Burns move + graded overlay. */
export const CinematicPhoto: React.FC<{
  src: string;
  zoomFrom?: number;
  zoomTo?: number;
  panX?: number;
  panY?: number;
  overlay?: string;
}> = ({
  src,
  zoomFrom = 1.08,
  zoomTo = 1.22,
  panX = 0,
  panY = -30,
  overlay,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = interpolate(frame, [0, durationInFrames], [0, 1]);
  const scale = interpolate(p, [0, 1], [zoomFrom, zoomTo]);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${p * panX}px, ${p * panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            overlay ??
            `linear-gradient(180deg, rgba(5,7,14,0.55) 0%, rgba(5,7,14,0.15) 40%, rgba(5,7,14,0.82) 100%)`,
        }}
      />
      {/* cyan color grade */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(120deg, rgba(20,120,200,0.16), transparent 55%)",
          mixBlendMode: "screen",
        }}
      />
    </AbsoluteFill>
  );
};
