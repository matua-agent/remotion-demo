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

interface CurrencyPair {
  pair: string;
  rate: string;
  change: number;
  sparkline: number[];
}

const PAIRS: CurrencyPair[] = [
  { pair: "EUR/USD", rate: "1.0842", change: 0.23, sparkline: [40, 35, 42, 38, 45, 50, 48, 52, 55, 53, 58, 60] },
  { pair: "GBP/USD", rate: "1.2651", change: -0.15, sparkline: [60, 58, 55, 52, 50, 48, 45, 47, 42, 44, 40, 38] },
  { pair: "USD/JPY", rate: "149.82", change: 0.41, sparkline: [30, 35, 32, 40, 38, 45, 50, 48, 55, 52, 58, 62] },
  { pair: "NZD/USD", rate: "0.6134", change: -0.08, sparkline: [50, 48, 52, 46, 44, 48, 42, 40, 38, 42, 36, 35] },
  { pair: "USD/CHF", rate: "0.8823", change: 0.12, sparkline: [35, 38, 40, 42, 38, 45, 48, 50, 46, 52, 55, 54] },
  { pair: "AUD/USD", rate: "0.6547", change: 0.31, sparkline: [30, 32, 35, 38, 42, 40, 45, 48, 50, 52, 55, 58] },
];

const Sparkline: React.FC<{ data: number[]; color: string; progress: number }> = ({ data, color, progress }) => {
  const visibleCount = Math.ceil(progress * data.length);
  const points = data
    .slice(0, visibleCount)
    .map((v, i) => `${(i / (data.length - 1)) * 100},${70 - v}`)
    .join(" ");

  return (
    <svg width={100} height={40} viewBox="0 0 100 70" style={{ overflow: "visible" }}>
      {points && (
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

export const CurrencyTicker: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scrollX = interpolate(frame, [0, durationInFrames], [0, -1200], {
    extrapolateRight: "clamp",
  });

  const sparkProgress = interpolate(frame, [10, durationInFrames - 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headerSpring = spring({ frame, fps, config: { damping: 15, stiffness: 180 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DARK,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        fontFamily: "SF Mono, Consolas, monospace",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "0 60px",
          marginBottom: 32,
          opacity: headerSpring,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [20, 0])}px)`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <span style={{ fontSize: 28, fontWeight: 700, color: CREAM }}>FX MARKET</span>
        <span style={{ fontSize: 16, color: BLUE }}>LIVE RATES</span>
      </div>

      {/* Scrolling ticker rows */}
      {[0, 1].map((row) => (
        <div
          key={row}
          style={{
            display: "flex",
            gap: 24,
            marginBottom: 20,
            transform: `translateX(${scrollX * (row === 0 ? 1 : 0.7) + (row === 0 ? 0 : -100)}px)`,
          }}
        >
          {[...PAIRS, ...PAIRS].map((pair, i) => {
            const delay = i * 4 + row * 8;
            const cardSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 12, stiffness: 200 },
            });

            return (
              <div
                key={`${row}-${i}`}
                style={{
                  minWidth: 220,
                  padding: "20px 24px",
                  borderRadius: 12,
                  backgroundColor: "#222",
                  border: "1px solid #333",
                  opacity: cardSpring,
                  transform: `scale(${cardSpring})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: CREAM }}>{pair.pair}</span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: pair.change >= 0 ? "#22c55e" : "#ef4444",
                    }}
                  >
                    {pair.change >= 0 ? "▲" : "▼"} {Math.abs(pair.change)}%
                  </span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: BLUE, marginBottom: 8 }}>{pair.rate}</div>
                <Sparkline
                  data={pair.sparkline}
                  color={pair.change >= 0 ? "#22c55e" : "#ef4444"}
                  progress={sparkProgress}
                />
              </div>
            );
          })}
        </div>
      ))}

      {/* Bottom ticker line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 40,
          backgroundColor: BLUE,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 40,
            whiteSpace: "nowrap",
            transform: `translateX(${scrollX * 1.5}px)`,
          }}
        >
          {[...PAIRS, ...PAIRS, ...PAIRS].map((pair, i) => (
            <span key={i} style={{ fontSize: 14, fontWeight: 600, color: CREAM }}>
              {pair.pair} {pair.rate}{" "}
              <span style={{ color: pair.change >= 0 ? "#bbf7d0" : "#fecaca" }}>
                ({pair.change >= 0 ? "+" : ""}{pair.change}%)
              </span>
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
