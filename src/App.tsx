import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Player } from "@remotion/player";
import { StatsCard } from "./StatsCard";
import { KineticTypography } from "./KineticTypography";
import { LogoReveal } from "./LogoReveal";
import { GitHubHeatmap } from "./GitHubHeatmap";
import { DurabilityDecay } from "./DurabilityDecay";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { CurrencyTicker } from "./CurrencyTicker";
import { WorkoutRecap } from "./WorkoutRecap";
import { CodeCommitCounter } from "./CodeCommitCounter";

const COMPOSITIONS = [
  {
    id: "LogoReveal",
    title: "Logo Reveal",
    description: "Harrison's Split H brand mark — pillars slide in, blue crossbeam extends, glow pulse + text reveal.",
    component: LogoReveal,
    durationInFrames: 120,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "StatsCard",
    title: "Stats Card",
    description: "Data-driven animated stats with spring physics. Parametric — feed any GitHub/portfolio data.",
    component: StatsCard,
    durationInFrames: 150,
    width: 1200,
    height: 630,
    props: {
      username: "harrison",
      projects: 12,
      commits: 847,
      stars: 156,
      languages: ["TypeScript", "React", "Python", "Rust"],
    },
  },
  {
    id: "KineticTypography",
    title: "Kinetic Typography",
    description: "Four-word sequence with unique entrances per word, combining into a final hold.",
    component: KineticTypography,
    durationInFrames: 180,
    width: 1920,
    height: 1080,
    props: {
      words: ["Build.", "Ship.", "Iterate.", "Repeat."],
    },
  },
  {
    id: "GitHubHeatmap",
    title: "GitHub Heatmap",
    description: "Animated contribution grid that fills in over time — like GitHub's activity graph but animated with brand colors.",
    component: GitHubHeatmap,
    durationInFrames: 240,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "DurabilityDecay",
    title: "Durability Decay",
    description: "Animated chart showing power output declining over time with the durability score appearing.",
    component: DurabilityDecay,
    durationInFrames: 210,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "PortfolioShowcase",
    title: "Portfolio Reel",
    description: "Slides through project mockups with smooth transitions — app name, tech stack badges, and tagline.",
    component: PortfolioShowcase,
    durationInFrames: 240,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "CurrencyTicker",
    title: "Currency Ticker",
    description: "Animated scrolling ticker of exchange rates with sparkline micro-charts. Bloomberg terminal aesthetic.",
    component: CurrencyTicker,
    durationInFrames: 240,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "WorkoutRecap",
    title: "Workout Recap",
    description: "\"Your Week in Training\" — animated stats with bar charts building up. Spotify Wrapped for the gym.",
    component: WorkoutRecap,
    durationInFrames: 210,
    width: 1920,
    height: 1080,
    props: {},
  },
  {
    id: "CodeCommitCounter",
    title: "Commit Counter",
    description: "Animated counter showing lines of code, commits, PRs merged with satisfying count-up and glow effects.",
    component: CodeCommitCounter,
    durationInFrames: 210,
    width: 1920,
    height: 1080,
    props: {},
  },
];

const App: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const comp = COMPOSITIONS[activeIdx];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
      <header style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: -1 }}>
          Remotion Demo
        </h1>
        <p style={{ color: "#666", marginTop: 8 }}>
          Programmatic video with React — exploring possibilities for Harrison's personal page.
        </p>
      </header>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {COMPOSITIONS.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActiveIdx(i)}
            style={{
              padding: "10px 20px",
              borderRadius: 8,
              border: "none",
              background: i === activeIdx ? "#2563EB" : "#1A1A1A",
              color: "#FFFDF8",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: 14,
              opacity: i === activeIdx ? 1 : 0.6,
            }}
          >
            {c.title}
          </button>
        ))}
      </div>

      {/* Player */}
      <div
        style={{
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
        }}
      >
        <Player
          key={comp.id}
          component={comp.component as any}
          inputProps={comp.props}
          durationInFrames={comp.durationInFrames}
          compositionWidth={comp.width}
          compositionHeight={comp.height}
          fps={30}
          controls
          loop
          style={{ width: "100%" }}
        />
      </div>

      <p style={{ marginTop: 16, color: "#999", fontSize: 14 }}>
        {comp.description}
      </p>

      <footer style={{ marginTop: 60, borderTop: "1px solid #eee", paddingTop: 20, color: "#bbb", fontSize: 13 }}>
        Built with <a href="https://remotion.dev" style={{ color: "#2563EB" }}>Remotion</a> · 
        <a href="https://github.com/matua-agent/remotion-demo" style={{ color: "#2563EB", marginLeft: 4 }}>Source</a>
      </footer>
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<App />);
