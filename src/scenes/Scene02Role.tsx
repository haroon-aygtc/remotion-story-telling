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
import { CutoutSubject } from "../components/Photo";
import { Kicker } from "../components/ui";

const BigLine: React.FC<{ text: string; delay: number; accent?: boolean }> = ({
  text,
  delay,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 18, mass: 0.8 } });
  return (
    <div style={{ overflow: "hidden" }}>
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -1,
          transform: `translateY(${interpolate(s, [0, 1], [110, 0])}px)`,
          ...(accent
            ? {
                background: GRAD.cyanAmber,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }
            : { color: COLORS.white }),
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const Scene02Role: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const loc = spring({ frame: frame - 46, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      {/* subject photo, rising from bottom */}
      <CutoutSubject src="img/hero-clasped.png" delay={4} height={1520} bottom={-140} />

      {/* soft gradient scrim so text reads */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,14,0.82) 0%, rgba(5,7,14,0.1) 34%, rgba(5,7,14,0.0) 60%, rgba(5,7,14,0.85) 100%)",
        }}
      />

      {/* top block */}
      <AbsoluteFill style={{ padding: "120px 70px", alignItems: "flex-start" }}>
        <Kicker delay={2} color={COLORS.amber}>
          {DATA.name}
        </Kicker>
        <div style={{ height: 34 }} />
        <BigLine text="FULL STACK" delay={10} />
        <BigLine text="DEVELOPER" delay={16} />
        <BigLine text="& AI SYSTEMS" delay={24} accent />
        <BigLine text="ENGINEER" delay={30} accent />
      </AbsoluteFill>

      {/* bottom location pill */}
      <AbsoluteFill
        style={{ justifyContent: "flex-end", alignItems: "center", padding: 90 }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "18px 34px",
            borderRadius: 100,
            border: `1px solid ${COLORS.glassBorder}`,
            background: COLORS.glass,
            backdropFilter: "blur(8px)",
            fontFamily: FONT_GROTESK,
            fontWeight: 500,
            fontSize: 34,
            letterSpacing: 3,
            color: COLORS.white,
            opacity: loc,
            transform: `translateY(${interpolate(loc, [0, 1], [30, 0])}px)`,
          }}
        >
          <span style={{ fontSize: 30 }}>📍</span>
          {DATA.location.toUpperCase()}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
