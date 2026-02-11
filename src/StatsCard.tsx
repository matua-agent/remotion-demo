import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const CREAM = "#FFFDF8";
const DARK = "#1A1A1A";
const BLUE = "#2563EB";

interface StatsCardProps {
  username: string;
  projects: number;
  commits: number;
  stars: number;
  languages: string[];
}

const StatBox: React.FC<{
  label: string;
  value: number;
  delay: number;
}> = ({ label, value, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scaleSpring = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.5 },
  });

  const countUp = Math.round(
    interpolate(frame, [delay, delay + 40], [0, value], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scaleSpring})`,
        backgroundColor: DARK,
        borderRadius: 16,
        padding: "30px 40px",
        minWidth: 180,
      }}
    >
      <span
        style={{
          fontSize: 56,
          fontWeight: 800,
          color: BLUE,
          fontFamily: "SF Mono, monospace",
        }}
      >
        {countUp}
      </span>
      <span
        style={{
          fontSize: 18,
          color: "#999",
          marginTop: 8,
          fontFamily: "Inter, sans-serif",
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const StatsCard: React.FC<StatsCardProps> = ({
  username,
  projects,
  commits,
  stars,
  languages,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const langOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
      {/* Title */}
      <div
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [40, 0])}px)`,
          opacity: titleSpring,
          marginBottom: 40,
        }}
      >
        <span
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: DARK,
            fontFamily: "Inter, sans-serif",
          }}
        >
          @{username}
        </span>
        <span
          style={{
            fontSize: 42,
            fontWeight: 300,
            color: "#999",
            fontFamily: "Inter, sans-serif",
            marginLeft: 12,
          }}
        >
          / stats
        </span>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: "flex",
          gap: 24,
          marginBottom: 40,
        }}
      >
        <StatBox label="Projects" value={projects} delay={10} />
        <StatBox label="Commits" value={commits} delay={20} />
        <StatBox label="Stars" value={stars} delay={30} />
      </div>

      {/* Languages */}
      <div
        style={{
          display: "flex",
          gap: 12,
          opacity: langOpacity,
        }}
      >
        {languages.map((lang, i) => (
          <span
            key={lang}
            style={{
              padding: "8px 20px",
              borderRadius: 20,
              backgroundColor: i === 0 ? BLUE : DARK,
              color: CREAM,
              fontSize: 16,
              fontFamily: "Inter, sans-serif",
              fontWeight: 500,
            }}
          >
            {lang}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
