import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, GRAD } from "../theme";
import { FONT_DISPLAY, FONT_GROTESK } from "../fonts";

/** Small pill label with a leading tick. */
export const Kicker: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
}> = ({ children, delay = 0, color = COLORS.cyan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 22px",
        borderRadius: 100,
        border: `1px solid ${COLORS.glassBorder}`,
        background: COLORS.glass,
        backdropFilter: "blur(6px)",
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px)`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 16px ${color}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_GROTESK,
          fontWeight: 700,
          fontSize: 26,
          letterSpacing: 6,
          color: COLORS.mist,
          textTransform: "uppercase",
        }}
      >
        {children}
      </span>
    </div>
  );
};

/** 3D kinetic headline — each letter flips up in Z with spring stagger. */
export const KineticHeadline: React.FC<{
  text: string;
  delay?: number;
  fontSize?: number;
  gradient?: string;
  stagger?: number;
  color?: string;
  weight?: number;
}> = ({
  text,
  delay = 0,
  fontSize = 180,
  gradient,
  stagger = 2.2,
  color = COLORS.white,
  weight = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        perspective: 900,
      }}
    >
      {text.split("").map((ch, i) => {
        const s = spring({
          frame: frame - delay - i * stagger,
          fps,
          config: { damping: 14, mass: 0.7, stiffness: 120 },
        });
        const rotX = interpolate(s, [0, 1], [-92, 0]);
        const y = interpolate(s, [0, 1], [70, 0]);
        const blur = interpolate(s, [0, 1], [12, 0]);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontFamily: FONT_DISPLAY,
              fontWeight: weight,
              fontSize,
              lineHeight: 1.02,
              letterSpacing: -2,
              transformStyle: "preserve-3d",
              transform: `translateY(${y}px) rotateX(${rotX}deg)`,
              transformOrigin: "50% 100%",
              opacity: s,
              filter: `blur(${blur}px)`,
              whiteSpace: "pre",
              ...(gradient
                ? {
                    background: gradient,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }
                : { color }),
            }}
          >
            {ch === " " ? " " : ch}
          </span>
        );
      })}
    </div>
  );
};

/** Glass card container with animated border glow. */
export const GlassCard: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
  glow?: string;
}> = ({ children, style, delay = 0, glow = COLORS.cyan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 28,
        border: `1px solid ${COLORS.glassBorder}`,
        background: COLORS.glass,
        backdropFilter: "blur(14px)",
        boxShadow: `0 30px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 40px ${glow}22`,
        opacity: s,
        transform: `translateY(${(1 - s) * 40}px) scale(${interpolate(
          s,
          [0, 1],
          [0.92, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Tech stack chip. */
export const Chip: React.FC<{ label: string; delay?: number }> = ({
  label,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 13, mass: 0.6, stiffness: 130 },
  });
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "16px 26px",
        borderRadius: 16,
        border: `1px solid ${COLORS.glassBorder}`,
        background:
          "linear-gradient(180deg, rgba(30,46,80,0.7), rgba(14,22,42,0.7))",
        fontFamily: FONT_GROTESK,
        fontWeight: 700,
        fontSize: 34,
        letterSpacing: 0.5,
        color: COLORS.white,
        opacity: s,
        transform: `translateY(${(1 - s) * 30}px) scale(${interpolate(
          s,
          [0, 1],
          [0.8, 1]
        )})`,
        boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: 4,
          background: GRAD.cyan,
          boxShadow: `0 0 14px ${COLORS.cyan}`,
        }}
      />
      {label}
    </div>
  );
};
