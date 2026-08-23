import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, DATA, GRAD } from "../theme";
import { FONT_GROTESK } from "../fonts";
import { KineticHeadline, Kicker } from "../components/ui";

export const Scene01Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // energy ring burst behind the name
  const burst = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  const ringScale = interpolate(burst, [0, 1], [0.2, 1]);

  const lineGrow = spring({ frame: frame - 40, fps, config: { damping: 200 } });
  const roleOpacity = interpolate(frame, [52, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", gap: 8 }}
    >
      {/* concentric burst rings */}
      {[0, 1, 2].map((i) => {
        const rs = spring({
          frame: frame - 4 - i * 6,
          fps,
          config: { damping: 200 },
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 700 + i * 260,
              height: 700 + i * 260,
              borderRadius: "50%",
              border: `1.5px solid ${i % 2 ? COLORS.amber : COLORS.cyan}`,
              opacity: interpolate(rs, [0, 0.4, 1], [0, 0.35, 0.08]),
              transform: `scale(${interpolate(rs, [0, 1], [0.4, 1])})`,
            }}
          />
        );
      })}

      <div style={{ marginBottom: 44, transform: `scale(${ringScale})` }}>
        <Kicker delay={2}>Portfolio · 2025</Kicker>
      </div>

      <div style={{ position: "relative" }}>
        <KineticHeadline text={DATA.first} delay={8} fontSize={196} />
        <div style={{ height: 6 }} />
        <KineticHeadline
          text={DATA.last}
          delay={20}
          fontSize={196}
          gradient={GRAD.cyanAmber}
        />
      </div>

      {/* underline sweep */}
      <div
        style={{
          height: 5,
          width: interpolate(lineGrow, [0, 1], [0, width * 0.62]),
          background: GRAD.cyan,
          borderRadius: 4,
          marginTop: 26,
          boxShadow: `0 0 26px ${COLORS.cyan}`,
        }}
      />

      <div
        style={{
          marginTop: 34,
          fontFamily: FONT_GROTESK,
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: 8,
          textTransform: "uppercase",
          color: COLORS.mist,
          opacity: roleOpacity,
          transform: `translateY(${(1 - roleOpacity) * 16}px)`,
          textAlign: "center",
        }}
      >
        {DATA.role}
        <br />
        <span style={{ color: COLORS.cyan }}>{DATA.role2}</span>
      </div>
    </AbsoluteFill>
  );
};
