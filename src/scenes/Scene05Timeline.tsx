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

const Entry: React.FC<{
  item: (typeof DATA.timeline)[number];
  delay: number;
  i: number;
}> = ({ item, delay, i }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 18, mass: 0.8 } });
  const x = interpolate(s, [0, 1], [90, 0]);
  const isCurrent = i === 0;
  return (
    <div
      style={{
        display: "flex",
        gap: 34,
        opacity: s,
        transform: `translateX(${x}px)`,
      }}
    >
      {/* node */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: isCurrent ? GRAD.cyan : "transparent",
            border: `3px solid ${isCurrent ? COLORS.cyan : COLORS.slate}`,
            boxShadow: isCurrent ? `0 0 26px ${COLORS.cyan}` : "none",
            zIndex: 2,
          }}
        />
      </div>

      {/* card */}
      <div
        style={{
          flex: 1,
          padding: "26px 34px",
          borderRadius: 22,
          border: `1px solid ${COLORS.glassBorder}`,
          background: COLORS.glass,
          backdropFilter: "blur(10px)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontFamily: FONT_GROTESK,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 2,
            color: isCurrent ? COLORS.cyan : COLORS.slate,
            marginBottom: 10,
          }}
        >
          {item.date}
          {isCurrent && (
            <span
              style={{
                marginLeft: 14,
                padding: "3px 12px",
                borderRadius: 100,
                fontSize: 20,
                background: `${COLORS.cyan}22`,
                color: COLORS.cyan,
              }}
            >
              ● CURRENT
            </span>
          )}
        </div>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 46,
            lineHeight: 1.05,
            color: COLORS.white,
          }}
        >
          {item.title}
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_GROTESK,
            fontWeight: 500,
            fontSize: 30,
            color: COLORS.mist,
          }}
        >
          {item.org}
        </div>
      </div>
    </div>
  );
};

export const Scene05Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const line = spring({ frame: frame - 10, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ padding: "150px 80px", flexDirection: "column" }}>
      <div style={{ marginBottom: 60 }}>
        <Kicker delay={2} color={COLORS.amber}>
          Career trajectory
        </Kicker>
      </div>

      <div style={{ position: "relative" }}>
        {/* animated spine */}
        <div
          style={{
            position: "absolute",
            left: 15,
            top: 8,
            width: 3,
            height: interpolate(line, [0, 1], [0, height * 0.62]),
            background: `linear-gradient(${COLORS.cyan}, ${COLORS.amber})`,
            borderRadius: 3,
            boxShadow: `0 0 18px ${COLORS.cyan}66`,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {DATA.timeline.map((item, i) => (
            <Entry key={item.title} item={item} i={i} delay={22 + i * 12} />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
