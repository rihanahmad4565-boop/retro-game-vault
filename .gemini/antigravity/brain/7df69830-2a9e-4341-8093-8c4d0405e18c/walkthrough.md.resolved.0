# Walkthrough - Pagani Zonda R Showcase

I have implemented the single-page luxury car showcase for the Pagani Zonda R. The application orchestrates a scrolling image sequence with a synchronized HUD overlay.

## Implementation Details

### Core Tech Stack
- **Next.js 14+ (App Router)**: Framework
- **Tailwind CSS v4**: Styling engine with `@theme` configurations
- **Framer Motion**: Animation and scroll orchestration (`useScroll`)
- **Canvas API**: High-performance image rendering

### Key Components
- [ZondaScrollCanvas](file:///Users/mohdkaif/.gemini/antigravity/scratch/pagani-showcase/components/ZondaScrollCanvas.tsx): Renders the image sequence on validation. It uses `devicePixelRatio` for sharpness and preloads images for smoothness.
- [ZondaExperience](file:///Users/mohdkaif/.gemini/antigravity/scratch/pagani-showcase/components/ZondaExperience.tsx): The HUD overlay. It transitions between 3 phases (Hero, Design, Engine) based on scroll progress.
- [page.tsx](file:///Users/mohdkaif/.gemini/antigravity/scratch/pagani-showcase/app/page.tsx): Main orchestrator. It sets up the `600vh` scrollable container to drive the animation.

## Verification

### Automated Verification
Run the dev server to see the result:
```bash
npm run dev
```

### Manual Verification
1.  **Placeholder Sequence**: I have generated 240 placeholder images in `public/images/zonda-sequence/` derived from a generated technical drawing. You will see this static image "scrub" (though it's the same image repeated) to prove the canvas logic works.
2.  **Scroll Interaction**:
    -   **0-33%**: "PAGANI ZONDA R" title and "INQUIRE NOW" button should be visible.
    -   **33-66%**: Design details appear.
    -   **66-100%**: Engine specs appear.
3.  **Responsiveness**: The canvas scales to fit the viewport (`object-fit: contain` logic).
4.  **Fonts**: Orbitron (headings) and Rajdhani (body) should be loaded.

## Next Steps for User
- Replace the images in `public/images/zonda-sequence/` with your actual 240 render frames (`1.jpg` to `240.jpg`).
- The application is ready for production build (`npm run build`).
