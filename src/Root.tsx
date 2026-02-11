import React from "react";
import { Composition } from "remotion";
import { StatsCard } from "./StatsCard";
import { KineticTypography } from "./KineticTypography";
import { LogoReveal } from "./LogoReveal";
import { GitHubHeatmap } from "./GitHubHeatmap";
import { DurabilityDecay } from "./DurabilityDecay";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { CurrencyTicker } from "./CurrencyTicker";
import { WorkoutRecap } from "./WorkoutRecap";
import { CodeCommitCounter } from "./CodeCommitCounter";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StatsCard"
        component={StatsCard as any}
        durationInFrames={150}
        fps={30}
        width={1200}
        height={630}
        defaultProps={{
          username: "harrison",
          projects: 12,
          commits: 847,
          stars: 156,
          languages: ["TypeScript", "React", "Python", "Rust"],
        }}
      />
      <Composition
        id="KineticTypography"
        component={KineticTypography as any}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          words: ["Build.", "Ship.", "Iterate.", "Repeat."],
        }}
      />
      <Composition
        id="LogoReveal"
        component={LogoReveal}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GitHubHeatmap"
        component={GitHubHeatmap}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DurabilityDecay"
        component={DurabilityDecay}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PortfolioShowcase"
        component={PortfolioShowcase}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CurrencyTicker"
        component={CurrencyTicker}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WorkoutRecap"
        component={WorkoutRecap}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CodeCommitCounter"
        component={CodeCommitCounter}
        durationInFrames={210}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
