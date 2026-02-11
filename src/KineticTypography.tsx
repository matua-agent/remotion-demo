import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Sequence,
} from "remotion";

const CREAM = "#FFFDF8";
const DARK = "#1A1A1A";
const BLUE = "#2563EB";

interface KineticTypographyProps {
  words: string[];
}

const AnimatedWord: React.FC<{ word: string; index: number }> = ({
  word,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Each word gets a different animation style
  const animations = [
    // Slide up + scale
    () => {
      const s = spring({ frame, fps, config: { damping: 10, stiffness: 100 } });
      return {
        transform: `translateY(${interpolate(s, [0, 1], [200, 0])}px) scale(${interpolate(s, [0, 1], [0.3, 1])})`,
        opacity: s,
      };
    },
    // Rotate in
    () => {
      const s = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
      return {
        transform: `rotate(${interpolate(s, [0, 1], [-15, 0])}deg) scale(${s})`,
        opacity: s,
      };
    },
    // Blur reveal
    () => {
      const progress = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return {
        filter: `blur(${interpolate(progress, [0, 1], [20, 0])}px)`,
        opacity: progress,
        transform: `scale(${interpolate(progress, [0, 1], [1.5, 1])})`,
      };
    },
    // Letter-by-letter (slide from right)
    () => {
      const s = spring({ frame, fps, config: { damping: 15, stiffness: 200, mass: 0.8 } });
      return {
        transform: `translateX(${interpolate(s, [0, 1], [300, 0])}px)`,
        opacity: s,
      };
    },
  ];

  const style = animations[index % animations.length]();
  const isLast = index === 3;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontSize: isLast ? 140 : 120,
          fontWeight: 900,
          color: isLast ? BLUE : DARK,
          fontFamily: "Inter, system-ui, sans-serif",
          letterSpacing: -4,
          ...style,
        }}
      >
        {word}
      </span>
    </AbsoluteFill>
  );
};

export const KineticTypography: React.FC<KineticTypographyProps> = ({
  words,
}) => {
  const WORD_DURATION = 40;

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      {words.map((word, i) => (
        <Sequence
          key={word}
          from={i * WORD_DURATION}
          durationInFrames={WORD_DURATION}
        >
          <AnimatedWord word={word} index={i} />
        </Sequence>
      ))}

      {/* Final hold — all words together */}
      <Sequence from={words.length * WORD_DURATION}>
        <AllWordsTogether words={words} />
      </Sequence>
    </AbsoluteFill>
  );
};

const AllWordsTogether: React.FC<{ words: string[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
        flexWrap: "wrap",
        padding: 80,
        transform: `scale(${interpolate(s, [0, 1], [0.8, 1])})`,
        opacity: s,
      }}
    >
      {words.map((word, i) => (
        <span
          key={word}
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: i === words.length - 1 ? BLUE : DARK,
            fontFamily: "Inter, system-ui, sans-serif",
            letterSpacing: -2,
          }}
        >
          {word}
        </span>
      ))}
    </AbsoluteFill>
  );
};
