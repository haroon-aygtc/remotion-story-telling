import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, GRAD } from "../theme";
import { FONT_DISPLAY, FONT_GROTESK } from "../fonts";
import { CinematicPhoto } from "../components/Photo";
import { Kicker } from "../components/ui";

const PIPELINE = ["INTENT", "RETRIEVER", "TOOL", "MEMORY", "GUARDRAIL"];

export const Scene06AI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const title = spring({ frame: frame - 8, fps, config: { damping: 18 } });

  return (
    <AbsoluteFill>
      <CinematicPhoto
        src="img/laptop.png"
        zoomFrom={1.1}
        zoomTo={1.26}
        panX={-20}
        panY={-40}
      />

      <AbsoluteFill style={{ padding: "150px 70px", flexDirection: "column" }}>
        <Kicker delay={2}>AI systems engineering</Kicker>

        <div
          style={{
            marginTop: 40,
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: -3,
            color: COLORS.white,
            transform: `translateY(${interpolate(title, [0, 1], [70, 0])}px)`,
            opacity: title,
          }}
        >
          MULTI-AGENT
          <br />
          <span
            style={{
              background: GRAD.cyanAmber,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ORCHESTRATION
          </span>
        </div>

        {/* animated pipeline */}
        <div
          style={{
            marginTop: 70,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 16,
          }}
        >
          {PIPELINE.map((node, i) => {
            const d = 34 + i * 9;
            const s = spring({ frame: frame - d, fps, config: { damping: 14 } });
            const pulse =
              0.5 +
              0.5 * Math.sin((frame - d) * 0.18 - i * 0.6);
            return (
              <React.Fragment key={node}>
                <div
                  style={{
                    padding: "16px 24px",
                    borderRadius: 14,
                    border: `1.5px solid ${COLORS.cyan}`,
                    background: `rgba(10,20,40,0.7)`,
                    backdropFilter: "blur(6px)",
                    fontFamily: FONT_GROTESK,
                    fontWeight: 700,
                    fontSize: 30,
                    letterSpacing: 1,
                    color: COLORS.white,
                    opacity: s,
                    transform: `scale(${interpolate(s, [0, 1], [0.6, 1])})`,
                    boxShadow: `0 0 ${10 + pulse * 20}px ${COLORS.cyan}${Math.round(
                      pulse * 90 + 30
                    ).toString(16)}`,
                  }}
                >
                  {node}
                </div>
                {i < PIPELINE.length - 1 && (
                  <span
                    style={{
                      fontSize: 34,
                      color: COLORS.amber,
                      opacity: s,
                    }}
                  >
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* keyword captions */}
        <div
          style={{
            marginTop: 60,
            display: "flex",
            flexWrap: "wrap",
            gap: 18,
          }}
        >
          {["RAG", "pgvector", "LangChain", "OpenAI / Gemini", "Redis Streams"].map(
            (k, i) => {
              const d = 66 + i * 6;
              const s = spring({ frame: frame - d, fps, config: { damping: 16 } });
              return (
                <div
                  key={k}
                  style={{
                    padding: "12px 22px",
                    borderRadius: 100,
                    background: `${COLORS.amber}1c`,
                    border: `1px solid ${COLORS.amber}55`,
                    fontFamily: FONT_GROTESK,
                    fontWeight: 700,
                    fontSize: 30,
                    color: COLORS.amber,
                    opacity: s,
                    transform: `translateY(${interpolate(s, [0, 1], [20, 0])}px)`,
                  }}
                >
                  {k}
                </div>
              );
            }
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
