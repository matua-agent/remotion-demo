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

interface DayStat {
  day: string;
  volume: number;
}

const WEEK_DATA: DayStat[] = [
  { day: "Mon", volume: 12500 },
  { day: "Tue", volume: 0 },
  { day: "Wed", volume: 15800 },
  { day: "Thu", volume: 9200 },
  { day: "Fri", volume: 18400 },
  { day: "Sat", volume: 14100 },
  { day: "Sun", volume: 0 },
];

const MAX_VOL = 20000;

const StatNumber: React.FC<{ value: number; unit: string; label: string; delay: number }> = ({
  value, unit, label, delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 200, mass: 0.5 } });
  const count = Math.round(interpolate(frame, [delay, delay + 40], [0, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));

  return (
    <div style={{ textAlign: "center", transform: `scale(${s})` }}>
      <div style={{ fontSize: 48, fontWeight: 800, color: BLUE, fontFamily: "SF Mono, monospace" }}>
        {count.toLocaleString()}
        <span style={{ fontSize: 20, color: "#666", marginLeft: 4 }}>{unit}</span>
      </div>
      <div style={{ fontSize: 14, color: "#888", textTransform: "uppercase", letterSpacing: 2, marginTop: 4, fontFamily: "Inter, sans-serif" }}>
        {label}
      </div>
    </div>
  );
};

export const WorkoutRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });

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
      {/* Title */}
      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [20, 0])}px)`,
          marginBottom: 40,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 18, color: BLUE, fontFamily: "Inter, sans-serif", fontWeight: 600, letterSpacing: 3, textTransform: "uppercase" }}>
          Your Week in Training
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, color: CREAM, fontFamily: "Inter, sans-serif", marginTop: 8 }}>
          Feb 3 — Feb 9, 2026
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: 60, marginBottom: 48 }}>
        <StatNumber value={70000} unit="kg" label="Total Volume" delay={15} />
        <StatNumber value={5} unit="" label="Sessions" delay={25} />
        <StatNumber value={3} unit="" label="New PRs" delay={35} />
        <StatNumber value={127} unit="" label="Total Sets" delay={45} />
      </div>

      {/* Bar chart */}
      <div style={{ display: "flex", gap: 16, alignItems: "flex-end", height: 180 }}>
        {WEEK_DATA.map((d, i) => {
          const barHeight = (d.volume / MAX_VOL) * 160;
          const barSpring = spring({
            frame: frame - 50 - i * 5,
            fps,
            config: { damping: 10, stiffness: 150 },
          });

          return (
            <div key={d.day} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 48,
                  height: barHeight * barSpring,
                  borderRadius: 8,
                  backgroundColor: d.volume > 0 ? BLUE : "#333",
                  minHeight: 4,
                }}
              />
              <span style={{ fontSize: 14, color: d.volume > 0 ? CREAM : "#555", fontFamily: "Inter, sans-serif", fontWeight: 500 }}>
                {d.day}
              </span>
            </div>
          );
        })}
      </div>

      {/* PR badge */}
      <div
        style={{
          marginTop: 32,
          opacity: interpolate(frame, [100, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `scale(${interpolate(frame, [100, 115], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
        }}
      >
        <span
          style={{
            padding: "10px 24px",
            borderRadius: 20,
            backgroundColor: "#22c55e",
            color: DARK,
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "Inter, sans-serif",
          }}
        >
          🏆 New Bench PR: 120kg
        </span>
      </div>
    </AbsoluteFill>
  );
};
