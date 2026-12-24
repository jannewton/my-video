import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const COLORS = {
  bg: "#0F172A",
  bgDeep: "#090E1A",
  surface: "rgba(30, 41, 59, 0.78)",
  surfaceBorder: "rgba(56, 189, 248, 0.24)",
  surfaceHighlight: "rgba(15, 23, 42, 0.65)",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  textSoft: "#CBD5E1",
  cyan: "#22D3EE",
  cyanStrong: "#06B6D4",
  sky: "#38BDF8",
  emerald: "#34D399",
} as const;

export const FONT_FAMILY =
  '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';

export const BatteryIcon: React.FC<{
  level: number;
  size?: number;
  showBolt?: boolean;
}> = ({ level, size = 180, showBolt = true }) => {
  const clamped = Math.max(0, Math.min(1, level));
  const innerWidth = 104 * clamped;
  const fillColor =
    clamped > 0.6
      ? COLORS.cyan
      : clamped > 0.35
        ? COLORS.sky
        : "#F59E0B";

  return (
    <svg
      width={size}
      height={size * 0.56}
      viewBox="0 0 156 88"
      fill="none"
    >
      <rect
        x="4"
        y="8"
        width="132"
        height="72"
        rx="16"
        stroke={COLORS.text}
        strokeWidth="6"
        fill="rgba(15, 23, 42, 0.85)"
      />
      <rect
        x="140"
        y="28"
        width="12"
        height="32"
        rx="5"
        fill={COLORS.text}
        opacity={0.9}
      />
      <rect
        x="18"
        y="22"
        width={innerWidth}
        height="44"
        rx="8"
        fill={fillColor}
      />
      {showBolt ? (
        <path
          d="M78 19L55 48H72L66 69L89 40H72L78 19Z"
          fill={COLORS.bg}
          stroke={COLORS.text}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
};

export const BoltIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
      fill={COLORS.cyan}
      stroke={COLORS.cyan}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const DisplayIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="2.5"
      y="4"
      width="19"
      height="13"
      rx="2.5"
      stroke={COLORS.cyan}
      strokeWidth="2"
    />
    <path
      d="M8 20H16M12 17V20"
      stroke={COLORS.cyan}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="12" cy="10.5" r="2.6" fill={COLORS.cyan} opacity="0.85" />
  </svg>
);

export const LayersIcon: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L3 8L12 13L21 8L12 3Z"
      stroke={COLORS.cyan}
      strokeWidth="2"
      strokeLinejoin="round"
      fill="rgba(34, 211, 238, 0.2)"
    />
    <path
      d="M3 13L12 18L21 13"
      stroke={COLORS.cyan}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 17.5L12 22L21 17.5"
      stroke={COLORS.sky}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.7"
    />
  </svg>
);

export const CheckCircleIcon: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle
      cx="32"
      cy="32"
      r="28"
      fill="rgba(34, 211, 238, 0.14)"
      stroke={COLORS.cyan}
      strokeWidth="3.5"
    />
    <path
      d="M20 33L28 41L44 24"
      stroke={COLORS.cyan}
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ProgressBar: React.FC<{
  frame: number;
  durationInFrames: number;
  fps: number;
}> = ({ frame, durationInFrames, fps }) => {
  const safeLastFrame = Math.max(1, durationInFrames - 1);
  const progress = interpolate(frame, [0, safeLastFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pct = Math.round(progress * 100);
  const seconds = (frame / fps).toFixed(1);
  const totalSeconds = (durationInFrames / fps).toFixed(1);

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 92,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONT_FAMILY,
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: COLORS.textMuted,
        }}
      >
        <span>
          <span style={{ color: COLORS.cyan }}>{seconds}s</span>
          {` / ${totalSeconds}s`}
        </span>
        <span style={{ color: COLORS.textSoft }}>{pct}%</span>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: 12,
          borderRadius: 999,
          backgroundColor: "rgba(148, 163, 184, 0.2)",
          overflow: "visible",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.cyanStrong} 0%, ${COLORS.cyan} 70%, #67E8F9 100%)`,
            boxShadow: "0 0 22px rgba(34, 211, 238, 0.65)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${pct}%`,
            width: 24,
            height: 24,
            borderRadius: "50%",
            backgroundColor: "#FFFFFF",
            border: `4px solid ${COLORS.cyan}`,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 0 20px rgba(34, 211, 238, 0.85)",
          }}
        />
      </div>
    </div>
  );
};

export const EnergySaverToggle: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const toggleDelay = Math.round(duration * 0.24);
  const toggleSpring = spring({
    frame: Math.max(0, frame - toggleDelay),
    fps,
    durationInFrames: Math.max(5, Math.round(duration * 0.28)),
    config: { damping: 14, stiffness: 160 },
  });

  const knobX = interpolate(toggleSpring, [0, 1], [6, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isOn = toggleSpring > 0.5;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        padding: "28px 34px",
        borderRadius: 24,
        backgroundColor: COLORS.surfaceHighlight,
        border: `1.5px solid ${
          isOn ? "rgba(34, 211, 238, 0.5)" : "rgba(148, 163, 184, 0.2)"
        }`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.text,
          }}
        >
          Energy Saver
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 24,
            fontWeight: 500,
            color: isOn ? COLORS.cyan : COLORS.textMuted,
          }}
        >
          {isOn ? "Active · Saving up to 25%" : "Off"}
        </span>
      </div>

      <div
        style={{
          position: "relative",
          width: 132,
          height: 68,
          borderRadius: 999,
          backgroundColor: isOn
            ? COLORS.cyanStrong
            : "rgba(100, 116, 139, 0.45)",
          boxShadow: isOn ? "0 0 28px rgba(34, 211, 238, 0.45)" : "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 6,
            left: knobX,
            width: 56,
            height: 56,
            borderRadius: "50%",
            backgroundColor: "#FFFFFF",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.35)",
          }}
        />
      </div>
    </div>
  );
};

export const DisplayTuningWidget: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shiftDelay = Math.round(duration * 0.22);
  const shift = spring({
    frame: Math.max(0, frame - shiftDelay),
    fps,
    durationInFrames: Math.max(5, Math.round(duration * 0.3)),
    config: { damping: 16, stiffness: 130 },
  });

  const brightnessPct = Math.round(
    interpolate(shift, [0, 1], [100, 65], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const activeHz = shift > 0.5 ? "60 Hz" : "120 Hz";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 26,
        width: "100%",
        padding: "28px 34px",
        borderRadius: 24,
        backgroundColor: COLORS.surfaceHighlight,
        border: `1.5px solid rgba(56, 189, 248, 0.32)`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 600,
            color: COLORS.textSoft,
          }}
        >
          Brightness
        </span>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.cyan,
          }}
        >
          {brightnessPct}%
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: 16,
          borderRadius: 999,
          backgroundColor: "rgba(148, 163, 184, 0.22)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${brightnessPct}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.cyanStrong}, ${COLORS.cyan})`,
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 6,
        }}
      >
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 28,
            fontWeight: 600,
            color: COLORS.textSoft,
          }}
        >
          Refresh Rate
        </span>
        <div style={{ display: "flex", gap: 12 }}>
          {(["120 Hz", "60 Hz"] as const).map((rate) => {
            const selected = activeHz === rate;
            return (
              <div
                key={rate}
                style={{
                  padding: "10px 22px",
                  borderRadius: 14,
                  fontFamily: FONT_FAMILY,
                  fontSize: 26,
                  fontWeight: 700,
                  backgroundColor: selected
                    ? COLORS.cyan
                    : "rgba(148, 163, 184, 0.16)",
                  color: selected ? COLORS.bg : COLORS.textMuted,
                }}
              >
                {rate}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const STARTUP_ITEMS = [
  { name: "Launcher Helper", impact: "High impact", disableRatio: 0.2 },
  { name: "Cloud Sync Agent", impact: "Medium impact", disableRatio: 0.32 },
  { name: "Idle Browser Tabs", impact: "High impact", disableRatio: 0.44 },
] as const;

export const StartupAppsWidget: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        width: "100%",
      }}
    >
      {STARTUP_ITEMS.map((item) => {
        const disableAt = Math.round(duration * item.disableRatio);
        const disabledProgress = spring({
          frame: Math.max(0, frame - disableAt),
          fps,
          durationInFrames: Math.max(4, Math.round(duration * 0.22)),
          config: { damping: 16, stiffness: 170 },
        });
        const isDisabled = disabledProgress > 0.5;
        const opacity = interpolate(disabledProgress, [0, 1], [1, 0.58], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={item.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "22px 28px",
              borderRadius: 20,
              backgroundColor: COLORS.surfaceHighlight,
              border: `1.5px solid ${
                isDisabled
                  ? "rgba(34, 211, 238, 0.35)"
                  : "rgba(248, 113, 113, 0.32)"
              }`,
              opacity,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.text,
                  textDecoration: isDisabled ? "line-through" : "none",
                }}
              >
                {item.name}
              </span>
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 22,
                  color: COLORS.textMuted,
                }}
              >
                {item.impact}
              </span>
            </div>

            <div
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                fontFamily: FONT_FAMILY,
                fontSize: 22,
                fontWeight: 700,
                backgroundColor: isDisabled
                  ? "rgba(34, 211, 238, 0.16)"
                  : "rgba(248, 113, 113, 0.16)",
                color: isDisabled ? COLORS.cyan : "#FCA5A5",
              }}
            >
              {isDisabled ? "Disabled" : "Running"}
            </div>
          </div>
        );
      })}
    </div>
  );
};
