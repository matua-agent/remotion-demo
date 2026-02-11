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

// Generate deterministic "contribution" data
const generateData = (): number[] => {
  const data: number[] = [];
  let seed = 42;
  for (let i = 0; i < 365; i++) {
    seed = (seed * 16807 + 7) % 2147483647;
    const r = seed / 2147483647;
    if (r < 0.3) data.push(0);
    else if (r < 0.55) data.push(1);
    else if (r < 0.75) data.push(2);
    else if (r < 0.9) data.push(3);
    else data.push(4);
  }
  return data;
};

const LEVELS = ["#2a2a2a", "#0e4429", "#006d32", "#26a641", BLUE];
const CELL = 14;
const GAP = 3;
const WEEKS = 52;
const DAYS = 7;

const contributionData = generateData();

export const GitHubHeatmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const totalCells = WEEKS * DAYS;
  const fillProgress = interpolate(frame, [10, durationInFrames - 60], [0, totalCells], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSpring = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });

  const countTarget = contributionData.filter((v) => v > 0).length;
  const visibleContribs = Math.round(
    interpolate(frame, [10, durationInFrames - 60], [0, countTarget], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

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
      <div
        style={{
          opacity: titleSpring,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [20, 0])}px)`,
          marginBottom: 32,
          display: "flex",
          alignItems: "baseline",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 36, fontWeight: 700, color: CREAM, fontFamily: "Inter, sans-serif" }}>
          Contribution Activity
        </span>
        <span style={{ fontSize: 28, fontWeight: 400, color: BLUE, fontFamily: "SF Mono, monospace" }}>
          {visibleContribs} contributions
        </span>
      </div>

      <div style={{ display: "flex", gap: GAP }}>
        {Array.from({ length: WEEKS }).map((_, week) => (
          <div key={week} style={{ display: "flex", flexDirection: "column", gap: GAP }}>
            {Array.from({ length: DAYS }).map((_, day) => {
              const idx = week * DAYS + day;
              const level = contributionData[idx % 365];
              const isVisible = idx < fillProgress;

              return (
                <div
                  key={day}
                  style={{
                    width: CELL,
                    height: CELL,
                    borderRadius: 3,
                    backgroundColor: isVisible ? LEVELS[level] : "#161616",
                    transform: isVisible ? "scale(1)" : "scale(0.6)",
                    opacity: isVisible ? 1 : 0.2,
                    transition: "none",
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginTop: 24,
          opacity: interpolate(frame, [durationInFrames - 80, durationInFrames - 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ fontSize: 13, color: "#666", fontFamily: "Inter, sans-serif", marginRight: 4 }}>Less</span>
        {LEVELS.map((c, i) => (
          <div key={i} style={{ width: CELL, height: CELL, borderRadius: 3, backgroundColor: c }} />
        ))}
        <span style={{ fontSize: 13, color: "#666", fontFamily: "Inter, sans-serif", marginLeft: 4 }}>More</span>
      </div>
    </AbsoluteFill>
  );
};
