import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, springTiming, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";

import { Backdrop } from "./components/Backdrop";
import { Scene01Intro } from "./scenes/Scene01Intro";
import { Scene02Role } from "./scenes/Scene02Role";
import { Scene03Stats } from "./scenes/Scene03Stats";
import { Scene04Stack } from "./scenes/Scene04Stack";
import { Scene05Timeline } from "./scenes/Scene05Timeline";
import { Scene06AI } from "./scenes/Scene06AI";
import { Scene07CTA } from "./scenes/Scene07CTA";

export const DURATIONS = {
  s1: 120,
  s2: 135,
  s3: 130,
  s4: 155,
  s5: 180,
  s6: 155,
  s7: 165,
};

const T = 18; // transition length
export const TOTAL =
  Object.values(DURATIONS).reduce((a, b) => a + b, 0) - 6 * T;

const spr = springTiming({ config: { damping: 200 }, durationInFrames: T });
const lin = linearTiming({ durationInFrames: T });

export const IntroVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070E" }}>
      <Backdrop />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s1}>
          <Scene01Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={spr}
        />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s2}>
          <Scene02Role />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={lin}
        />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s3}>
          <Scene03Stats />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={lin} />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s4}>
          <Scene04Stack />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={spr}
        />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s5}>
          <Scene05Timeline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={lin}
        />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s6}>
          <Scene06AI />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={lin} />
        <TransitionSeries.Sequence durationInFrames={DURATIONS.s7}>
          <Scene07CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
