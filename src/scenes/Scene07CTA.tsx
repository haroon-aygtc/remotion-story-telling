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
import { KineticHeadline } from "../components/ui";

const Contact: React.FC<{ icon: string; text: string; delay: number }> = ({
  icon,
  text,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 18 } });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "16px 28px",
        borderRadius: 14,
        border: `1px solid ${COLORS.glassBorder}`,
        background: COLORS.glass,
        backdropFilter: "blur(8px)",
        fontFamily: FONT_GROTESK,
        fontWeight: 500,
        fontSize: 32,
        color: COLORS.white,
        opacity: s,
        transform: `translateX(${interpolate(s, [0, 1], [-40, 0])}px)`,
      }}
    >
      <span style={{ fontSize: 30 }}>{icon}</span>
      {text}
    </div>
  );
};

export const Scene07CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const avail = spring({ frame: frame - 4, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill>
      <CutoutSubject
        src="img/hero-fullbody.png"
        delay={2}
        height={1720}
        bottom={-90}
        glow={COLORS.amber}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,7,14,0.86) 0%, rgba(5,7,14,0.2) 32%, rgba(5,7,14,0.35) 62%, rgba(5,7,14,0.92) 100%)",
        }}
      />

      {/* top: availability + headline */}
      <AbsoluteFill style={{ padding: "120px 70px", alignItems: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 26px",
            borderRadius: 100,
            background: `${COLORS.cyan}18`,
            border: `1px solid ${COLORS.cyan}66`,
            fontFamily: FONT_GROTESK,
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: 4,
            color: COLORS.cyan,
            opacity: avail,
            marginBottom: 36,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: COLORS.cyan,
              boxShadow: `0 0 14px ${COLORS.cyan}`,
            }}
          />
          OPEN TO OPPORTUNITIES
        </div>

        <KineticHeadline text="LET'S BUILD" delay={10} fontSize={118} stagger={2} />
        <div style={{ height: 4 }} />
        <KineticHeadline
          text="INTELLIGENT"
          delay={20}
          fontSize={118}
          stagger={2}
          gradient={GRAD.cyanAmber}
        />
        <div style={{ height: 4 }} />
        <KineticHeadline text="SYSTEMS" delay={30} fontSize={118} stagger={2} />
      </AbsoluteFill>

      {/* bottom: contacts + signature */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 70px 96px",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
          <Contact icon="✉️" text={DATA.contacts.email} delay={46} />
          <div style={{ display: "flex", gap: 16 }}>
            <Contact icon="in" text={DATA.contacts.linkedin} delay={54} />
            <Contact icon="⌥" text={DATA.contacts.github} delay={60} />
          </div>
        </div>

        <div
          style={{
            marginTop: 24,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 58,
            letterSpacing: 1,
            background: GRAD.cyanAmber,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [66, 84], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {DATA.name}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
