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
import { GlassCard, Kicker } from "../components/ui";

// Count-up that preserves the non-numeric suffix (5+, 30%, 10K+).
const useCountUp = (target: string, delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  const num = parseFloat(target.replace(/[^0-9.]/g, "")) || 0;
  const current = Math.round(interpolate(p, [0, 1], [0, num]));
  const suffix = target.replace(/[0-9.]/g, "");
  return `${current}${suffix}`;
};

const StatCell: React.FC<{
  value: string;
  label: string;
  delay: number;
  i: number;
}> = ({ value, label, delay, i }) => {
  const display = useCountUp(value, delay);
  return (
    <GlassCard
      delay={delay}
      glow={i % 2 ? COLORS.amber : COLORS.cyan}
      style={{ padding: "44px 40px", minWidth: 420 }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 128,
          lineHeight: 1,
          background: i % 2 ? GRAD.amber : GRAD.cyan,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }}
      >
        {display}
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: FONT_GROTESK,
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: 3,
          color: COLORS.mist,
        }}
      >
        {label}
      </div>
    </GlassCard>
  );
};

export const Scene03Stats: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 60,
      }}
    >
      <Kicker delay={2}>By the numbers</Kicker>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 34,
        }}
      >
        {DATA.stats.map((s, i) => (
          <StatCell
            key={s.label}
            value={s.value}
            label={s.label}
            delay={14 + i * 8}
            i={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
