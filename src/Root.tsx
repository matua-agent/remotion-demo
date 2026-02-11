import React from "react";
import { Composition } from "remotion";
import { StatsCard } from "./StatsCard";
import { KineticTypography } from "./KineticTypography";
import { LogoReveal } from "./LogoReveal";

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
    </>
  );
};
