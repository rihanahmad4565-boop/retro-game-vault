# Implementation Plan - Pagani Zonda R Scrollytelling Website

## Goal Description
Build a premium, production-ready, single-page luxury car showcase for the Pagani Zonda R using Next.js 14+, Tailwind CSS v4, and Framer Motion. The core feature is a scroll-controlled image sequence (scrollytelling).

## User Review Required
> [!IMPORTANT]
> The user mentioned having "240 frames (images)" in `public/images/zonda-sequence/`. I need to verify if these exist. If not, I will generate placeholders or a smaller sequence for demonstration purposes.

## Proposed Changes

### Project Setup
#### [NEW] [Next.js App Structure]
- Initialize a new Next.js app in the current directory (or a subdirectory if the current one is populated).
- Dependencies: `framer-motion`, `clsx`, `tailwind-merge`.
- Fonts: `Orbitron` (headings), `Rajdhani` (body).

### Styling
#### [MODIFY] [app/globals.css]
- update to Tailwind v4 syntax.
- Define custom colors: `pagani-black`, `pagani-gold`, `bright-gold`, `carbon-gray`.

### Components
#### [NEW] [components/ZondaScrollCanvas.tsx]
- Renders the image sequence based on `scrollYProgress`.
- Uses `canvas` for performance.
- Handles image preloading and high-DPI rendering.

#### [NEW] [components/ZondaExperience.tsx]
- "HUD-style" overlay.
- Text and info transitions based on scroll progress.

#### [MODIFY] [app/page.tsx]
- Implements the Master Scroll Architecture.
- Sets up the scroll container (e.g., `600vh`).
- Passes `scrollYProgress` to children.

## Verification Plan
### Automated Tests
- Build verification: `npm run build`.
- Lint check: `npm run lint`.

### Manual Verification
- Visual inspection of the scroll interaction.
- Check for smooth transitions and correct image sequencing.
- Verification of "HUD" overlay timings.
