import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, DATA, GRAD } from "../theme";
import { FONT_DISPLAY, FONT_GROTESK } from "../fonts";
import { Kicker } from "../components/ui";

/**
 * 2.5D elliptical orbit: chips ride a tilted ring around a glowing core.
 * Depth is faked with an elliptical y-offset + scale/opacity/z-index from the
 * ring angle, which keeps every label legible (no true-3D overlap collapse).
 */
export const Scene04Stack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  const spin = (frame * 0.012) % (Math.PI * 2);
  const rx = 400;
  const ry = 150;
  const cx = width / 2;
  const cy = 1020;
  const items = DATA.stack;

  const corePulse = 0.5 + 0.5 * Math.sin(frame * 0.12);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 150, width: "100%", display: "flex", justifyContent: "center" }}>
        <Kicker delay={2}>Engineering stack</Kicker>
      </div>

      <div
        style={{
          position: "absolute",
          top: 300,
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 92,
          letterSpacing: -1,
          color: COLORS.white,
          opacity: interpolate(frame, [6, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        BUILT WITH
        <br />
        <span
          style={{
            background: GRAD.cyanAmber,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          THE RIGHT TOOLS
        </span>
      </div>

      {/* orbit ring guide */}
      <div
        style={{
          position: "absolute",
          left: cx - rx,
          top: cy - ry,
          width: rx * 2,
          height: ry * 2,
          borderRadius: "50%",
          border: `1px solid ${COLORS.line}`,
          opacity: 0.5 * enter,
        }}
      />

      {/* glowing core */}
      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          width: 150,
          height: 150,
          transform: `translate(-50%,-50%) scale(${enter})`,
          borderRadius: "50%",
          background: GRAD.cyan,
          boxShadow: `0 0 ${60 + corePulse * 50}px ${COLORS.cyan}, 0 0 30px ${COLORS.cyan}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 58,
          color: COLORS.ink,
          zIndex: 5,
        }}
      >
        &lt;/&gt;
      </div>

      {/* orbiting chips */}
      {items.map((label, i) => {
        const angle = (i / items.length) * Math.PI * 2 + spin;
        const px = cx + Math.cos(angle) * rx;
        const py = cy + Math.sin(angle) * ry;
        const depth = Math.sin(angle); // -1 back .. 1 front
        const scale = interpolate(depth, [-1, 1], [0.74, 1.12]);
        const op = interpolate(depth, [-1, 1], [0.4, 1]);
        const zi = Math.round(interpolate(depth, [-1, 1], [1, 10]));
        const cs = spring({ frame: frame - (6 + i * 3), fps, config: { damping: 14 } });
        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: px,
              top: py,
              zIndex: zi,
              transform: `translate(-50%,-50%) scale(${scale * cs})`,
              opacity: op * cs,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "18px 28px",
                borderRadius: 16,
                whiteSpace: "nowrap",
                border: `1px solid ${COLORS.glassBorder}`,
                background:
                  "linear-gradient(180deg, rgba(34,52,92,0.94), rgba(12,20,40,0.94))",
                boxShadow: `0 18px 40px rgba(0,0,0,0.55), 0 0 24px ${COLORS.cyan}22`,
                fontFamily: FONT_GROTESK,
                fontWeight: 700,
                fontSize: 36,
                color: COLORS.white,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 4,
                  background: i % 2 ? GRAD.amber : GRAD.cyan,
                  boxShadow: `0 0 12px ${i % 2 ? COLORS.amber : COLORS.cyan}`,
                }}
              />
              {label}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          bottom: 170,
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_GROTESK,
          fontWeight: 500,
          fontSize: 32,
          letterSpacing: 5,
          color: COLORS.slate,
          opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        FRONTEND · BACKEND · DATA · AI
      </div>
    </AbsoluteFill>
  );
};
