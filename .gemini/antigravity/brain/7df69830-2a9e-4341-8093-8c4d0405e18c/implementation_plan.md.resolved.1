# Implementation Plan - Pagani Zonda R Scrollytelling Showcase

## Goal Description
Build a premium, single-page luxury car showcase for the Pagani Zonda R. The core experience is a scroll-controlled image sequence (scrollytelling) implemented via HTML5 Canvas and Framer Motion, with a synchronized HUD-style overlay.

## User Review Required
> [!IMPORTANT]
> The user stated they have images in `public/images/zonda-sequence/`. Since I do not have access to these local files, I will generate placeholder images to verify the functionality. The user will need to replace them with the actual high-res render sequence.

## Proposed Changes

### Project Structure
Directory: `/Users/mohdkaif/.gemini/antigravity/scratch/pagani-showcase`

### Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Language**: TypeScript

### Configuration
#### [NEW] [layout.tsx]
- Configure `next/font/google` for Orbitron and Rajdhani fonts.

#### [NEW] [globals.css]
- Define Tailwind v4 theme variables:
    - `--pagani-black`: `#1a1a1a`
    - `--pagani-gold`: `#D4AF37`
    - `--bright-gold`: `#FFD700`
    - `--carbon-gray`: `#2a2a2a`

### Components
#### [NEW] [components/ZondaScrollCanvas.tsx]
- Renders the image sequence on a `<canvas>`.
- Uses `useScroll` to map scroll progress to frame index (0-239).
- Handles high-DPI scaling.

#### [NEW] [components/ZondaExperience.tsx]
- HUD overlay with 3 phases: Hero, Design, Engine.
- Transitions based on scroll progress ranges.

#### [NEW] [components/Navbar.tsx]
- Fixed glassmorphism navbar.

### Data
#### [NEW] [data/carData.ts]
- content strings for the HUD.

### Pages
#### [MODIFY] [app/page.tsx]
- Orchestrates the `useScroll` hook.
- Sets up the sticky container (600vh height).

## Verification Plan
### Automated Tests
- Run `npm run build` to ensure type safety.
### Manual Verification
- Generate 240 dummy images in `public/images/zonda-sequence/`.
- Start dev server (`npm run dev`).
- Verify scroll interaction: images should scrub smoothly, and HUD text should fade in/out at correct scroll positions.

## Deployment Plan
### Static Export
- Update `next.config.ts` with `output: 'export'`.
- Run `npm run build` to generate `out/` directory.
- User can drag-and-drop `out/` to Netlify Drop or use `netlify deploy`.
