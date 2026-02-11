# Remotion Demo

Programmatic video creation with React, exploring [Remotion](https://www.remotion.dev/) for Harrison's personal brand.

## Compositions

### 1. StatsCard
Data-driven animated stats card with spring physics — counters animate up, language badges fade in. Parametric: swap in any GitHub/portfolio stats.

### 2. KineticTypography
Four-word kinetic text animation — each word uses a different entrance (slide, rotate, blur, slide-from-right), then all words combine for a final hold.

### 3. LogoReveal
Harrison's Split H brand mark animated: vertical pillars slide in from the sides, blue crossbeam extends from center, followed by a glow pulse and text reveal.

## Brand Palette
- Cream: `#FFFDF8`
- Dark: `#1A1A1A`
- Blue: `#2563EB`

## Development

```bash
npm install
npm run dev       # Opens Remotion Studio (preview + edit)
```

## Render Videos

```bash
npm run render:stats    # → out/stats.mp4
npm run render:kinetic  # → out/kinetic.mp4
npm run render:logo     # → out/logo.mp4
```

## What Remotion Is Good For

- **Programmatic video**: React components = video frames. Every CSS/SVG/canvas trick works.
- **Data-driven content**: Feed API data → generate personalized videos at scale.
- **Social media assets**: OG images, animated cards, stories — all from code.
- **Brand animations**: Logo reveals, intros, transitions — version-controlled in git.
- **Interactive previews**: `@remotion/player` embeds videos in any React app — no video file needed.

## Ideas for Harrison's Personal Page

1. **Animated hero**: Logo reveal plays on page load (via `@remotion/player`)
2. **Live stats card**: Pull GitHub API data, render animated stats in real-time
3. **Project showcase**: Each project gets a short animated intro
4. **Blog post OG images**: Generate unique animated thumbnails per post
5. **Interactive timeline**: Scroll-driven animation of career milestones

## Tech Notes

- Remotion uses `useCurrentFrame()` + `useVideoConfig()` — pure React, no imperative animation API
- `spring()` for physics-based easing, `interpolate()` for linear mappings
- `<Sequence>` for timeline composition (like After Effects layers)
- Can render to MP4/WebM server-side, or play live in browser via `@remotion/player`
- Serverless rendering available via `@remotion/lambda` (AWS) for scale
