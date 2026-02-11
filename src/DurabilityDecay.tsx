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

const CHART_W = 800;
const CHART_H = 350;
const POINTS = 60;

// Exponential decay curve
const decayCurve = (t: number): number => Math.exp(-2.5 * t);

export const DurabilityDecay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const drawProgress = interpolate(frame, [20, durationInFrames - 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleSpring = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });

  const scoreReveal = interpolate(frame, [durationInFrames - 80, durationInFrames - 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const visiblePoints = Math.floor(drawProgress * POINTS);
  const pathPoints: string[] = [];

  for (let i = 0; i <= visiblePoints; i++) {
    const t = i / POINTS;
    const x = t * CHART_W;
    const y = CHART_H - decayCurve(t) * CHART_H;
    pathPoints.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }

  // Area fill
  const areaPath =
    pathPoints.length > 1
      ? pathPoints.join(" ") +
        ` L ${(visiblePoints / POINTS) * CHART_W} ${CHART_H} L 0 ${CHART_H} Z`
      : "";

  const durabilityScore = 72;
  const displayScore = Math.round(
    interpolate(frame, [durationInFrames - 80, durationInFrames - 40], [0, durabilityScore], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CREAM,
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
          textAlign: "center",
        }}
      >
        <span style={{ fontSize: 36, fontWeight: 700, color: DARK, fontFamily: "Inter, sans-serif" }}>
          Durability Decay Curve
        </span>
        <div style={{ fontSize: 16, color: "#888", marginTop: 8, fontFamily: "Inter, sans-serif" }}>
          Power output over ride duration
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <svg width={CHART_W} height={CHART_H} style={{ overflow: "visible" }}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={0}
              y1={CHART_H - t * CHART_H}
              x2={CHART_W}
              y2={CHART_H - t * CHART_H}
              stroke="#e0e0e0"
              strokeWidth={1}
            />
          ))}

          {/* Area */}
          {areaPath && (
            <path d={areaPath} fill={BLUE} opacity={0.12} />
          )}

          {/* Line */}
          {pathPoints.length > 1 && (
            <path
              d={pathPoints.join(" ")}
              fill="none"
              stroke={BLUE}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Dot at tip */}
          {visiblePoints > 0 && (
            <circle
              cx={(visiblePoints / POINTS) * CHART_W}
              cy={CHART_H - decayCurve(visiblePoints / POINTS) * CHART_H}
              r={6}
              fill={BLUE}
            />
          )}

          {/* Axis labels */}
          <text x={0} y={CHART_H + 24} fontSize={13} fill="#999" fontFamily="Inter, sans-serif">
            0 min
          </text>
          <text x={CHART_W - 40} y={CHART_H + 24} fontSize={13} fill="#999" fontFamily="Inter, sans-serif">
            60 min
          </text>
          <text x={-40} y={14} fontSize={13} fill="#999" fontFamily="Inter, sans-serif">
            100%
          </text>
          <text x={-30} y={CHART_H + 4} fontSize={13} fill="#999" fontFamily="Inter, sans-serif">
            0%
          </text>
        </svg>

        {/* Score overlay */}
        <div
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            opacity: scoreReveal,
            transform: `scale(${interpolate(scoreReveal, [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              backgroundColor: DARK,
              borderRadius: 16,
              padding: "20px 32px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 48, fontWeight: 800, color: BLUE, fontFamily: "SF Mono, monospace" }}>
              {displayScore}
            </div>
            <div style={{ fontSize: 14, color: "#999", fontFamily: "Inter, sans-serif", textTransform: "uppercase", letterSpacing: 2 }}>
              Durability
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
