import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";

const CREAM = "#FFFDF8";
const DARK = "#1A1A1A";
const BLUE = "#2563EB";

interface CounterProps {
  value: number;
  label: string;
  delay: number;
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ value, label, delay, suffix = "" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 200, mass: 0.5 } });

  // Eased count-up
  const progress = interpolate(frame, [delay, delay + 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Ease out cubic
  const eased = 1 - Math.pow(1 - progress, 3);
  const count = Math.round(eased * value);

  // Glow pulse when complete
  const isComplete = progress >= 1;
  const pulseOpacity = isComplete
    ? interpolate(frame, [delay + 60, delay + 75, delay + 90], [0, 0.4, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        textAlign: "center",
        transform: `scale(${s})`,
        position: "relative",
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          borderRadius: 24,
          backgroundColor: BLUE,
          opacity: pulseOpacity,
          filter: "blur(20px)",
        }}
      />
      <div
        style={{
          position: "relative",
          backgroundColor: "#111",
          borderRadius: 20,
          padding: "36px 48px",
          border: `1px solid ${isComplete ? BLUE : "#333"}`,
          minWidth: 200,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: CREAM,
            fontFamily: "SF Mono, monospace",
            lineHeight: 1,
          }}
        >
          {count.toLocaleString()}
          {suffix && <span style={{ fontSize: 28, color: BLUE }}>{suffix}</span>}
        </div>
        <div
          style={{
            fontSize: 15,
            color: "#666",
            textTransform: "uppercase",
            letterSpacing: 3,
            marginTop: 12,
            fontFamily: "Inter, sans-serif",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

export const CodeCommitCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });

  // Animated cursor blink
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DARK,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      {/* Title with terminal aesthetic */}
      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [20, 0])}px)`,
          marginBottom: 48,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 20, color: BLUE, fontFamily: "SF Mono, monospace" }}>$</span>
        <span style={{ fontSize: 32, fontWeight: 700, color: CREAM, fontFamily: "SF Mono, monospace" }}>
          git log --oneline | wc -l
        </span>
        <span
          style={{
            width: 3,
            height: 36,
            backgroundColor: BLUE,
            opacity: cursorVisible ? 1 : 0,
          }}
        />
      </div>

      {/* Counters */}
      <div style={{ display: "flex", gap: 32 }}>
        <Counter value={48752} label="Lines of Code" delay={15} suffix="+" />
        <Counter value={847} label="Commits" delay={30} />
        <Counter value={124} label="PRs Merged" delay={45} />
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 48,
          opacity: interpolate(frame, [110, 125], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ fontSize: 18, color: "#555", fontFamily: "Inter, sans-serif" }}>
          Shipping code, one commit at a time
        </span>
      </div>
    </AbsoluteFill>
  );
};
