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

interface Project {
  name: string;
  tagline: string;
  stack: string[];
  color: string;
}

const PROJECTS: Project[] = [
  { name: "Durability App", tagline: "Cycling performance analytics", stack: ["Next.js", "TypeScript", "Tailwind"], color: BLUE },
  { name: "Workout Tracker", tagline: "Strength training companion", stack: ["React", "Node.js", "PostgreSQL"], color: "#059669" },
  { name: "Currency App", tagline: "Real-time exchange rates", stack: ["React", "API", "Charts"], color: "#D97706" },
  { name: "Remotion Demo", tagline: "Programmatic video with React", stack: ["Remotion", "TypeScript", "React"], color: "#7C3AED" },
];

const FRAMES_PER_SLIDE = 60;

export const PortfolioShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSlide = Math.min(
    Math.floor(frame / FRAMES_PER_SLIDE),
    PROJECTS.length - 1
  );
  const slideFrame = frame - currentSlide * FRAMES_PER_SLIDE;
  const project = PROJECTS[currentSlide];

  const enterSpring = spring({
    frame: slideFrame,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const exitOpacity =
    slideFrame > FRAMES_PER_SLIDE - 10
      ? interpolate(slideFrame, [FRAMES_PER_SLIDE - 10, FRAMES_PER_SLIDE], [1, 0], {
          extrapolateRight: "clamp",
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: DARK,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity: enterSpring * exitOpacity,
          transform: `translateY(${interpolate(enterSpring, [0, 1], [60, 0])}px)`,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Project mockup placeholder */}
        <div
          style={{
            width: 700,
            height: 400,
            borderRadius: 16,
            background: `linear-gradient(135deg, ${project.color}22, ${project.color}44)`,
            border: `2px solid ${project.color}66`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 600,
              height: 340,
              borderRadius: 10,
              backgroundColor: "#111",
              display: "flex",
              flexDirection: "column",
              padding: 24,
            }}
          >
            {/* Fake browser bar */}
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#ff5f57" }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#ffbd2e" }} />
              <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: "#28ca42" }} />
              <div style={{ flex: 1, height: 10, borderRadius: 5, backgroundColor: "#222", marginLeft: 8 }} />
            </div>
            {/* Content bars */}
            {[0.8, 0.6, 0.9, 0.5, 0.7].map((w, i) => (
              <div
                key={i}
                style={{
                  width: `${w * 100}%`,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: i === 0 ? project.color : "#2a2a2a",
                  marginBottom: 10,
                  opacity: interpolate(slideFrame, [8 + i * 3, 14 + i * 3], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              />
            ))}
          </div>
        </div>

        <h2 style={{ fontSize: 42, fontWeight: 700, color: CREAM, fontFamily: "Inter, sans-serif", margin: 0 }}>
          {project.name}
        </h2>
        <p style={{ fontSize: 20, color: "#888", fontFamily: "Inter, sans-serif", marginTop: 8 }}>
          {project.tagline}
        </p>

        {/* Tech stack badges */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          {project.stack.map((tech, i) => (
            <span
              key={tech}
              style={{
                padding: "6px 16px",
                borderRadius: 16,
                backgroundColor: i === 0 ? project.color : "#333",
                color: CREAM,
                fontSize: 14,
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
                opacity: interpolate(slideFrame, [15 + i * 4, 22 + i * 4], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Slide indicator */}
        <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
          {PROJECTS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === currentSlide ? 24 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: i === currentSlide ? BLUE : "#444",
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
