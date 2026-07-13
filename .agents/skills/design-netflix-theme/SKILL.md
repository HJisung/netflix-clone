---
name: design-netflix-theme
description: Use this skill when the user asks to design, restyle, implement, or polish a web UI with a Netflix-inspired dark cinematic theme, dark streaming UI, red/black OTT layout, movie card layout, or premium video-service design.
---

# Netflix-Inspired Design Theme Skill

## Purpose

Apply a Netflix-inspired visual system to web pages, components, prototypes, and UI redesigns.

The goal is **not** to copy Netflix exactly. The goal is to create a dark, cinematic, premium streaming-service feel using black surfaces, red accents, strong imagery, horizontal content rails, large hero sections, and polished hover interactions.

Avoid using Netflix logos, copyrighted artwork, exact brand assets, or text that implies official affiliation.

## Core visual direction

Use this mood:

- Dark cinematic interface
- Black-first layout
- Deep gray surfaces
- Strong red accent
- Big hero area
- Poster/card-based content
- Horizontal browsing rows
- Minimal chrome
- High-contrast typography
- Smooth hover/focus transitions
- Premium OTT / movie platform feel

## Color system

Use these default tokens unless the project already has an established design token system.

```css
:root {
  --nf-bg: #000000;
  --nf-bg-soft: #0b0b0b;
  --nf-surface: #141414;
  --nf-surface-elevated: #1f1f1f;
  --nf-border: #2a2a2a;

  --nf-red: #e50914;
  --nf-red-hover: #f6121d;
  --nf-red-active: #b20710;

  --nf-text: #ffffff;
  --nf-text-muted: #b3b3b3;
  --nf-text-subtle: #808080;

  --nf-overlay-strong: rgba(0, 0, 0, 0.72);
  --nf-overlay-soft: rgba(0, 0, 0, 0.42);
}
```

Recommended usage:

- Page background: `--nf-bg`
- Main sections: `--nf-bg-soft`
- Cards: `--nf-surface`
- Active CTA / primary action: `--nf-red`
- Secondary text: `--nf-text-muted`
- Borders/dividers: `--nf-border`

Do not overuse red. Red should guide attention, not fill the entire page.

## Typography

Use a clean modern sans-serif stack:

```css
font-family: Inter, Pretendard, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Typography rules:

- Hero title: bold, large, tight line-height
- Section titles: medium-large, bold
- Card titles: compact, semibold
- Metadata text: small, muted
- Body copy: readable, not too gray

Suggested scale:

```css
--font-hero: clamp(2.5rem, 6vw, 5.5rem);
--font-title: clamp(1.5rem, 2vw, 2.25rem);
--font-section: 1.35rem;
--font-body: 1rem;
--font-small: 0.875rem;
--font-caption: 0.75rem;
```

## Layout patterns

### 1. Hero section

Use a full-width cinematic hero for landing pages or detail pages.

Required characteristics:

- Tall section: around `70vh` to `90vh`
- Background image/video placeholder with dark gradient overlay
- Content aligned left
- Large title
- Short description
- Primary CTA in red
- Secondary CTA in translucent gray
- Bottom fade into page background

Example structure:

```html
<section class="hero">
  <div class="hero-overlay"></div>
  <div class="hero-content">
    <p class="eyebrow">Featured</p>
    <h1>Title</h1>
    <p>Description text...</p>
    <div class="actions">
      <button class="primary">Play</button>
      <button class="secondary">More Info</button>
    </div>
  </div>
</section>
```

Recommended overlay:

```css
.hero {
  position: relative;
  min-height: 78vh;
  background-size: cover;
  background-position: center;
}

.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(0,0,0,.85) 0%, rgba(0,0,0,.55) 38%, rgba(0,0,0,.15) 100%),
    linear-gradient(0deg, #000 0%, rgba(0,0,0,0) 28%);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 720px;
  padding: 18vh 5vw 8vh;
}
```

### 2. Content rails

Use horizontal rows for lists of content.

Rules:

- Section title above row
- Cards arranged horizontally
- Scroll snapping is acceptable
- Card hover should slightly scale and elevate
- Keep spacing tight but not cramped

```css
.content-rail {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 1rem;
}

.content-card {
  min-width: 180px;
  aspect-ratio: 2 / 3;
  border-radius: 0.45rem;
  background: var(--nf-surface);
  overflow: hidden;
  scroll-snap-align: start;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
}

.content-card:hover,
.content-card:focus-visible {
  transform: scale(1.055);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
  outline: none;
}
```

### 3. Navigation bar

Use a transparent-to-solid dark navbar.

Rules:

- Fixed or sticky top nav
- Logo/brand area at left
- Main nav links muted by default
- Active/hover state white or red
- Background becomes darker after scroll if implemented

Do not use the official Netflix logo unless the user owns rights or explicitly supplies an allowed logo asset.

### 4. Cards

Card rules:

- Use poster-like aspect ratios for movies/content
- Use landscape cards for featured rows
- Use rounded corners subtly, not overly bubbly
- Use hidden overflow
- Use image overlays for metadata
- Hover interaction should be quick and smooth

Good card metadata:

- Title
- Year or category
- Match score / rating label
- Duration or episode count
- Tags

### 5. Buttons

Primary button:

```css
.button-primary {
  background: var(--nf-red);
  color: white;
  border: none;
  border-radius: 0.35rem;
  font-weight: 700;
  padding: 0.75rem 1.25rem;
  transition: background 160ms ease, transform 160ms ease;
}

.button-primary:hover {
  background: var(--nf-red-hover);
  transform: translateY(-1px);
}
```

Secondary button:

```css
.button-secondary {
  background: rgba(109, 109, 110, 0.7);
  color: white;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 0.35rem;
  font-weight: 700;
  padding: 0.75rem 1.25rem;
  backdrop-filter: blur(8px);
}
```

## Tailwind guidance

If the project uses Tailwind CSS, prefer extending the theme instead of scattering arbitrary values everywhere.

Suggested token mapping:

```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      nf: {
        bg: "#000000",
        soft: "#0b0b0b",
        surface: "#141414",
        elevated: "#1f1f1f",
        border: "#2a2a2a",
        red: "#e50914",
        redHover: "#f6121d",
        text: "#ffffff",
        muted: "#b3b3b3",
        subtle: "#808080",
      },
    },
  },
}
```

Use class names consistently:

- `bg-nf-bg`
- `bg-nf-surface`
- `text-nf-text`
- `text-nf-muted`
- `border-nf-border`
- `bg-nf-red`
- `hover:bg-nf-redHover`

## Component checklist

When applying this skill, check for these components where relevant:

- Hero section
- Header/navbar
- Primary CTA
- Secondary CTA
- Horizontal content rails
- Poster cards
- Featured cards
- Detail modal or detail page
- Search/filter area
- Footer
- Loading skeletons
- Empty states
- Error states

## Accessibility requirements

Do not sacrifice usability for visual style.

Always enforce:

- Text contrast must be readable on dark backgrounds
- Interactive elements need visible focus states
- Buttons need accessible labels
- Hover-only information must also be reachable by keyboard
- Red cannot be the only signal for errors or active states
- Font size should remain readable on mobile
- Horizontal scrolling areas should still work on touch devices

Suggested focus style:

```css
:focus-visible {
  outline: 2px solid var(--nf-red);
  outline-offset: 3px;
}
```

## Responsive behavior

Mobile:

- Hero height can reduce to `60vh` to `70vh`
- Hero copy should not exceed 2-3 short lines
- Cards should use smaller widths, around `130px` to `160px`
- Navigation should collapse or simplify
- CTAs should stack if width is tight

Tablet/Desktop:

- Wider hero content
- Larger poster cards
- More generous horizontal padding
- Optional hover previews

## Motion rules

Use motion sparingly.

Good:

- Fast hover scale
- Slight translate on button hover
- Soft opacity fade
- Skeleton shimmer
- Modal fade/scale

Avoid:

- Slow animations
- Excessive parallax
- Constant flashing red
- Huge zoom effects that break layout

Preferred timing:

```css
transition-duration: 160ms;
transition-timing-function: ease;
```

## Implementation process

When asked to apply this theme:

1. Inspect the current project structure and styling approach.
2. Identify whether the app uses plain CSS, CSS modules, Tailwind, styled-components, shadcn/ui, MUI, or another system.
3. Add or reuse design tokens.
4. Convert the main page background and surfaces first.
5. Update typography hierarchy.
6. Add hero/rail/card patterns where relevant.
7. Apply button and hover states.
8. Verify responsive behavior.
9. Run the project's lint/build/test commands if available.
10. Summarize changed files and any design tradeoffs.

## Output expectations

When finishing a task using this skill, report:

- What theme changes were applied
- Which files were changed
- How to preview the result
- Any assets that are placeholders
- Any follow-up improvements that would make the UI more polished

## Do not do

- Do not use the official Netflix logo unless provided by the user with permission.
- Do not claim the product is affiliated with Netflix.
- Do not copy Netflix pages pixel-for-pixel.
- Do not use copyrighted poster images unless they are user-provided or properly licensed.
- Do not hardcode theme values in many unrelated files if tokens can be centralized.
- Do not ignore accessibility just to make the page look more cinematic.
