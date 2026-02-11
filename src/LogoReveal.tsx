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

/**
 * Harrison's Split H logo — two vertical pillars with a blue horizontal crossbeam.
 * Animated: pillars slide in from sides, crossbeam extends from center.
 */
const SplitHLogo: React.FC<{
  size: number;
  pillarProgress: number;
  crossbeamProgress: number;
  glowProgress: number;
}> = ({ size, pillarProgress, crossbeamProgress, glowProgress }) => {
  const pillarWidth = size * 0.18;
  const pillarHeight = size;
  const crossbeamHeight = size * 0.18;
  const gap = size * 0.15; // gap between pillars

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Left pillar */}
      <div
        style={{
          position: "absolute",
          left: size * 0.18,
          width: pillarWidth,
          height: pillarHeight * pillarProgress,
          backgroundColor: DARK,
          borderRadius: 8,
          transform: `translateX(${interpolate(pillarProgress, [0, 1], [-60, 0])}px)`,
          boxShadow:
            glowProgress > 0
              ? `0 0 ${40 * glowProgress}px ${BLUE}40`
              : "none",
        }}
      />

      {/* Right pillar */}
      <div
        style={{
          position: "absolute",
          right: size * 0.18,
          width: pillarWidth,
          height: pillarHeight * pillarProgress,
          backgroundColor: DARK,
          borderRadius: 8,
          transform: `translateX(${interpolate(pillarProgress, [0, 1], [60, 0])}px)`,
          boxShadow:
            glowProgress > 0
              ? `0 0 ${40 * glowProgress}px ${BLUE}40`
              : "none",
        }}
      />

      {/* Blue crossbeam */}
      <div
        style={{
          position: "absolute",
          width: (size * 0.64) * crossbeamProgress,
          height: crossbeamHeight,
          backgroundColor: BLUE,
          borderRadius: 6,
          boxShadow:
            glowProgress > 0
              ? `0 0 ${60 * glowProgress}px ${BLUE}60`
              : "none",
        }}
      />
    </div>
  );
};

export const LogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Pillars slide in (frames 0-40)
  const pillarSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1.2 },
  });

  // Phase 2: Crossbeam extends (frames 25-55)
  const crossbeamSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  // Phase 3: Glow pulse (frames 50+)
  const glowProgress = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 4: Text fade in (frames 60+)
  const textSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  // Subtle background pulse
  const bgBrightness = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.98, 1.02]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CREAM,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        filter: `brightness(${bgBrightness})`,
      }}
    >
      <SplitHLogo
        size={300}
        pillarProgress={pillarSpring}
        crossbeamProgress={Math.max(0, crossbeamSpring)}
        glowProgress={glowProgress}
      />

      {/* Name text */}
      <div
        style={{
          marginTop: 50,
          opacity: Math.max(0, textSpring),
          transform: `translateY(${interpolate(Math.max(0, textSpring), [0, 1], [20, 0])}px)`,
        }}
      >
        <span
          style={{
            fontSize: 48,
            fontWeight: 300,
            color: DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: 12,
            textTransform: "uppercase",
          }}
        >
          Harrison
        </span>
      </div>

      {/* Tagline */}
      <div
        style={{
          marginTop: 12,
          opacity: interpolate(frame, [80, 95], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontSize: 20,
            fontWeight: 400,
            color: BLUE,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          Design · Build · Ship
        </span>
      </div>
    </AbsoluteFill>
  );
};
