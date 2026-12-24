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

const TOTAL_FRAMES = 300;

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const driftA = Math.sin(frame / 42) * 36;
  const driftB = Math.cos(frame / 50) * 44;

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
  const batteryPct = Math.round(
    interpolate(frame, [0, TOTAL_FRAMES - 1], [28, 96], {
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

const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const titleEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const subEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const exitOpacity = interpolate(frame, [50, 62], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitY = interpolate(frame, [50, 62], [0, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charge = interpolate(frame, [4, 42], [0.22, 0.88], {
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

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 135 },
  });
  const textSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 130 },
  });
  const widgetSpring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const fadeOut = interpolate(frame, [duration - 10, duration - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideOutX = interpolate(frame, [duration - 10, duration - 1], [0, -56], {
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

const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const listIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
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

export const ShortVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_FAMILY,
      }}
    >
      <Backdrop />
      <Audio src={staticFile("voiceover.mp3")} volume={1.0} />
      <TopHeader />

      <Sequence durationInFrames={64}>
        <IntroScene />
      </Sequence>

      <Sequence from={58} durationInFrames={76}>
        <TipScene
          step="01"
          title="Turn On Energy Saver"
          shortcut="Win + A  →  Energy Saver"
          description="Throttles background sync and dims your display slightly to extend battery immediately."
          icon={<BoltIcon size={52} />}
          widget={<EnergySaverToggle />}
          duration={76}
        />
      </Sequence>

      <Sequence from={128} durationInFrames={76}>
        <TipScene
          step="02"
          title="Lower Refresh & Brightness"
          shortcut="Settings → Display → 60 Hz"
          description="Cutting brightness to ~65% and switching to 60 Hz saves hours on high-refresh laptops."
          icon={<DisplayIcon size={52} />}
          widget={<DisplayTuningWidget />}
          duration={76}
        />
      </Sequence>

      <Sequence from={198} durationInFrames={74}>
        <TipScene
          step="03"
          title="Disable Startup Apps"
          shortcut="Ctrl + Shift + Esc → Startup"
          description="Stop heavy launchers and idle apps from draining power the moment you log in."
          icon={<LayersIcon size={52} />}
          widget={<StartupAppsWidget />}
          duration={74}
        />
      </Sequence>

      <Sequence from={266} durationInFrames={34}>
        <OutroScene />
      </Sequence>

      <ProgressBar frame={frame} durationInFrames={TOTAL_FRAMES} />
    </AbsoluteFill>
  );
};
