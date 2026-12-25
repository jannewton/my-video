import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BatteryIcon,
  BoltIcon,
  CheckCircleIcon,
  COLORS,
  DisplayIcon,
  DisplayTuningWidget,
  EnergySaverToggle,
  FONT_FAMILY,
  LayersIcon,
  ProgressBar,
  StartupAppsWidget,
} from "./components";

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const driftA = Math.sin(t * 0.72) * 36;
  const driftB = Math.cos(t * 0.6) * 44;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -220 + driftA,
          right: -180,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, rgba(15, 23, 42, 0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -240 + driftB,
          left: -200,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(15, 23, 42, 0) 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.16) 1.5px, transparent 1.5px)",
          backgroundSize: "54px 54px",
          opacity: 0.35,
        }}
      />
    </AbsoluteFill>
  );
};

const TopHeader: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const safeLastFrame = Math.max(1, durationInFrames - 1);
  const batteryPct = Math.round(
    interpolate(frame, [0, safeLastFrame], [28, 96], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 86,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        style={{
          padding: "12px 24px",
          borderRadius: 999,
          border: `1.5px solid ${COLORS.surfaceBorder}`,
          backgroundColor: "rgba(30, 41, 59, 0.68)",
          fontFamily: FONT_FAMILY,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: COLORS.cyan,
        }}
      >
        WINDOWS 11
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 22px",
          borderRadius: 999,
          border: `1.5px solid rgba(148, 163, 184, 0.22)`,
          backgroundColor: "rgba(30, 41, 59, 0.68)",
        }}
      >
        <BatteryIcon level={batteryPct / 100} size={46} showBolt={false} />
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 24,
            fontWeight: 700,
            color: COLORS.text,
            minWidth: 58,
            textAlign: "right",
          }}
        >
          {batteryPct}%
        </span>
      </div>
    </div>
  );
};

const IntroScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springDur = Math.max(6, Math.round(duration * 0.35));
  const titleDelay = Math.round(duration * 0.09);
  const subDelay = Math.round(duration * 0.22);
  const exitStart = Math.max(1, Math.round(duration * 0.78));
  const exitEnd = Math.max(exitStart + 1, duration - 1);
  const chargeStart = Math.round(duration * 0.06);
  const chargeEnd = Math.max(chargeStart + 1, Math.round(duration * 0.65));

  const enter = spring({
    frame,
    fps,
    durationInFrames: springDur,
    config: { damping: 14, stiffness: 120 },
  });
  const titleEnter = spring({
    frame: Math.max(0, frame - titleDelay),
    fps,
    durationInFrames: springDur,
    config: { damping: 15, stiffness: 120 },
  });
  const subEnter = spring({
    frame: Math.max(0, frame - subDelay),
    fps,
    durationInFrames: springDur,
    config: { damping: 16, stiffness: 120 },
  });
  const exitOpacity = interpolate(frame, [exitStart, exitEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitY = interpolate(frame, [exitStart, exitEnd], [0, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charge = interpolate(frame, [chargeStart, chargeEnd], [0.22, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 80px",
        opacity: exitOpacity,
        transform: `translateY(${exitY}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 38,
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(enter, [0, 1], [0.7, 1])})`,
            opacity: enter,
            filter: "drop-shadow(0 0 36px rgba(34, 211, 238, 0.35))",
          }}
        >
          <BatteryIcon level={charge} size={220} />
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(titleEnter, [0, 1], [44, 0])}px)`,
            opacity: titleEnter,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: COLORS.text,
            }}
          >
            3 Fast Tips
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: COLORS.cyan,
            }}
          >
            Save Battery
          </span>
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 54,
              fontWeight: 700,
              color: COLORS.textSoft,
            }}
          >
            on Windows 11
          </span>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(subEnter, [0, 1], [28, 0])}px)`,
            opacity: subEnter,
            marginTop: 10,
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(34, 211, 238, 0.12)",
            border: `1.5px solid rgba(34, 211, 238, 0.35)`,
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.textSoft,
          }}
        >
          Quick settings that actually work
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TipScene: React.FC<{
  step: string;
  title: string;
  shortcut: string;
  description: string;
  icon: React.ReactNode;
  widget: React.ReactNode;
  duration: number;
}> = ({ step, title, shortcut, description, icon, widget, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springDur = Math.max(6, Math.round(duration * 0.28));
  const textDelay = Math.round(duration * 0.08);
  const widgetDelay = Math.round(duration * 0.16);
  const exitLength = Math.max(4, Math.round(duration * 0.13));
  const exitStart = Math.max(1, duration - exitLength);
  const exitEnd = Math.max(exitStart + 1, duration - 1);

  const cardSpring = spring({
    frame,
    fps,
    durationInFrames: springDur,
    config: { damping: 14, stiffness: 135 },
  });
  const textSpring = spring({
    frame: Math.max(0, frame - textDelay),
    fps,
    durationInFrames: springDur,
    config: { damping: 15, stiffness: 130 },
  });
  const widgetSpring = spring({
    frame: Math.max(0, frame - widgetDelay),
    fps,
    durationInFrames: springDur,
    config: { damping: 16, stiffness: 120 },
  });

  const fadeOut = interpolate(frame, [exitStart, exitEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideOutX = interpolate(frame, [exitStart, exitEnd], [0, -56], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 72px",
        opacity: fadeOut,
        transform: `translateX(${slideOutX}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 38,
          padding: "56px 48px",
          borderRadius: 40,
          backgroundColor: COLORS.surface,
          border: `1.5px solid ${COLORS.surfaceBorder}`,
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.42)",
          transform: `translateY(${interpolate(cardSpring, [0, 1], [64, 0])}px) scale(${interpolate(cardSpring, [0, 1], [0.94, 1])})`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 26,
              backgroundColor: "rgba(34, 211, 238, 0.14)",
              border: `1.5px solid rgba(34, 211, 238, 0.4)`,
            }}
          >
            {icon}
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: COLORS.cyan,
            }}
          >
            {step}
            <span style={{ color: "rgba(148, 163, 184, 0.45)", fontSize: 32 }}>
              {" / 03"}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            transform: `translateY(${interpolate(textSpring, [0, 1], [24, 0])}px)`,
            opacity: textSpring,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: COLORS.text,
            }}
          >
            {title}
          </div>

          <div
            style={{
              alignSelf: "flex-start",
              padding: "12px 24px",
              borderRadius: 14,
              backgroundColor: "rgba(34, 211, 238, 0.14)",
              border: `1.5px solid rgba(34, 211, 238, 0.35)`,
              fontFamily: FONT_FAMILY,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.cyan,
            }}
          >
            {shortcut}
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.4,
              color: COLORS.textSoft,
              marginTop: 6,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            transform: `translateY(${interpolate(widgetSpring, [0, 1], [28, 0])}px)`,
            opacity: widgetSpring,
          }}
        >
          {widget}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const springDur = Math.max(5, Math.round(duration * 0.45));
  const listDelay = Math.round(duration * 0.16);

  const pop = spring({
    frame,
    fps,
    durationInFrames: springDur,
    config: { damping: 12, stiffness: 150 },
  });
  const listIn = spring({
    frame: Math.max(0, frame - listDelay),
    fps,
    durationInFrames: springDur,
    config: { damping: 15, stiffness: 135 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 76px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 36,
          width: "100%",
        }}
      >
        <div
          style={{
            transform: `scale(${interpolate(pop, [0, 1], [0.55, 1])})`,
            opacity: pop,
            filter: "drop-shadow(0 0 32px rgba(34, 211, 238, 0.45))",
          }}
        >
          <CheckCircleIcon size={124} />
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: "-0.025em",
            lineHeight: 1.06,
            color: COLORS.text,
            transform: `translateY(${interpolate(pop, [0, 1], [26, 0])}px)`,
            opacity: pop,
          }}
        >
          All-Day <span style={{ color: COLORS.cyan }}>Power</span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 16,
            opacity: listIn,
            transform: `translateY(${interpolate(listIn, [0, 1], [24, 0])}px)`,
          }}
        >
          {["01 Energy Saver", "02 60 Hz Display", "03 Startup Apps"].map(
            (label) => (
              <div
                key={label}
                style={{
                  padding: "14px 26px",
                  borderRadius: 999,
                  backgroundColor: COLORS.surface,
                  border: `1.5px solid ${COLORS.surfaceBorder}`,
                  fontFamily: FONT_FAMILY,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.textSoft,
                }}
              >
                {label}
              </div>
            ),
          )}
        </div>

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.cyan,
            marginTop: 8,
            opacity: listIn,
          }}
        >
          Save this tip before your next trip
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MUSIC_VOLUME = 0.14;
const POP_SFX_VOLUME = 0.25;
const MUSIC_FADE_IN_FRAMES = 20;
const MUSIC_FADE_OUT_FRAMES = 30;

export type ShortVideoProps = {
  hasMusic?: boolean;
  hasPopSfx?: boolean;
};

export const ShortVideo: React.FC<ShortVideoProps> = ({
  hasMusic = false,
  hasPopSfx = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const musicFadeIn = interpolate(
    frame,
    [0, MUSIC_FADE_IN_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const fadeOutStart = Math.max(0, durationInFrames - MUSIC_FADE_OUT_FRAMES);
  const musicFadeOut = interpolate(
    frame,
    [fadeOutStart, Math.max(fadeOutStart + 1, durationInFrames - 1)],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const musicVolume = MUSIC_VOLUME * musicFadeIn * musicFadeOut;

  const overlap = Math.max(2, Math.min(8, Math.round(durationInFrames * 0.02)));
  const introEndBase = Math.round(durationInFrames * 0.2);
  const tip1EndBase = Math.round(durationInFrames * 0.44);
  const tip2EndBase = Math.round(durationInFrames * 0.68);
  const tip3EndBase = Math.round(durationInFrames * 0.89);

  const introDuration = Math.min(durationInFrames, introEndBase + overlap);

  const tip1From = Math.max(0, introEndBase - overlap);
  const tip1Duration = Math.min(
    durationInFrames - tip1From,
    tip1EndBase - tip1From + overlap,
  );

  const tip2From = Math.max(0, tip1EndBase - overlap);
  const tip2Duration = Math.min(
    durationInFrames - tip2From,
    tip2EndBase - tip2From + overlap,
  );

  const tip3From = Math.max(0, tip2EndBase - overlap);
  const tip3Duration = Math.min(
    durationInFrames - tip3From,
    tip3EndBase - tip3From + overlap,
  );

  const outroFrom = Math.max(0, tip3EndBase - overlap);
  const outroDuration = Math.max(1, durationInFrames - outroFrom);
  const popFrames = [tip1From, tip2From, tip3From, outroFrom];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_FAMILY,
      }}
    >
      <Backdrop />
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
      {hasMusic ? (
        <Audio src={staticFile("music.mp3")} loop volume={musicVolume} />
      ) : null}
      {hasPopSfx
        ? popFrames.map((popFrame) => (
            <Sequence key={popFrame} from={popFrame} layout="none">
              <Audio src={staticFile("sfx/pop.mp3")} volume={POP_SFX_VOLUME} />
            </Sequence>
          ))
        : null}
      <TopHeader />

      <Sequence durationInFrames={introDuration}>
        <IntroScene duration={introDuration} />
      </Sequence>

      <Sequence from={tip1From} durationInFrames={tip1Duration}>
        <TipScene
          step="01"
          title="Turn On Energy Saver"
          shortcut="Win + A  →  Energy Saver"
          description="Throttles background sync and dims your display slightly to extend battery immediately."
          icon={<BoltIcon size={52} />}
          widget={<EnergySaverToggle duration={tip1Duration} />}
          duration={tip1Duration}
        />
      </Sequence>

      <Sequence from={tip2From} durationInFrames={tip2Duration}>
        <TipScene
          step="02"
          title="Lower Refresh & Brightness"
          shortcut="Settings → Display → 60 Hz"
          description="Cutting brightness to ~65% and switching to 60 Hz saves hours on high-refresh laptops."
          icon={<DisplayIcon size={52} />}
          widget={<DisplayTuningWidget duration={tip2Duration} />}
          duration={tip2Duration}
        />
      </Sequence>

      <Sequence from={tip3From} durationInFrames={tip3Duration}>
        <TipScene
          step="03"
          title="Disable Startup Apps"
          shortcut="Ctrl + Shift + Esc → Startup"
          description="Stop heavy launchers and idle apps from draining power the moment you log in."
          icon={<LayersIcon size={52} />}
          widget={<StartupAppsWidget duration={tip3Duration} />}
          duration={tip3Duration}
        />
      </Sequence>

      <Sequence from={outroFrom} durationInFrames={outroDuration}>
        <OutroScene duration={outroDuration} />
      </Sequence>

      <ProgressBar
        frame={frame}
        durationInFrames={durationInFrames}
        fps={fps}
      />
    </AbsoluteFill>
  );
};
