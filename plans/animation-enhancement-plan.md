# Animation Enhancement Plan

## Overview

Full animation overhaul for the portfolio website with particles, parallax, and micro-interactions.

---

## 1. Particle Field Background

**Files:** `index.html`, `index.css`, `index.js`

- Add floating particle canvas behind blobs
- 50-80 particles with varying sizes (2-6px)
- Subtle opacity (0.3-0.6) with slow drift animation
- Colors: mix of `--accent-primary` and `--accent-secondary`

---

## 2. Mouse-Reactive Parallax for Blobs

**Files:** `index.css`, `index.js`

- Track mouse position
- Move blobs slightly opposite to mouse direction
- Subtle parallax effect (10-20px max movement)
- Smooth easing for natural feel

---

## 3. Hero Section Enhancements

**Files:** `index.css`, `index.js`

### Staggered Entrance Animation

```css
/* Hero elements slide in with stagger */
.hero-title {
  animation: slideUp 0.8s ease-out 0.2s both;
}
.hero-subtitle {
  animation: slideUp 0.8s ease-out 0.4s both;
}
.hero-tagline {
  animation: slideUp 0.8s ease-out 0.6s both;
}
.hero-buttons {
  animation: slideUp 0.8s ease-out 0.8s both;
}
```

### Animated Gradient Text for Hero Title

```css
.hero-title {
  background: linear-gradient(
    90deg,
    var(--accent-primary),
    var(--accent-secondary),
    var(--accent-primary)
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s linear infinite;
}
```

---

## 4. Scroll Progress Indicator

**Files:** `index.html`, `index.css`, `index.js`

- Fixed progress bar at top of page (below navbar)
- Width tied to scroll percentage
- Gradient fill matching accent colors
- Height: 3px

---

## 5. Animated Nav Link Underlines

**Files:** `index.css`

```css
.nav-link::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(
    to right,
    var(--accent-primary),
    var(--accent-secondary)
  );
  transition: width 0.3s ease;
}
.nav-link:hover::after {
  width: 100%;
}
```

---

## 6. Staggered Skill Badge Animations

**Files:** `index.css`, `index.js`

- Add `stagger-fade` class to skills container
- Each badge animates in with 50ms delay increment
- Animation: scale from 0.8 + fade in

---

## 7. Timeline Item Slide-In Animations

**Files:** `index.css`, `index.js`

- Alternating left/right slide-in
- `slide-left` and `slide-right` classes
- Triggered by IntersectionObserver

---

## 8. Animated Section Title Underlines

**Files:** `index.css`

```css
.section-title::after {
  content: "";
  display: block;
  width: 60px;
  height: 4px;
  background: linear-gradient(
    to right,
    var(--accent-primary),
    var(--accent-secondary)
  );
  margin: 16px auto 0;
  border-radius: 2px;
  animation: expandWidth 0.6s ease-out;
}
```

---

## 9. 3D Tilt Effect on Project Cards

**Files:** `index.css`, `index.js`

- Track mouse position relative to card
- Apply subtle rotateX/rotateY transform
- Add subtle shadow that follows tilt direction
- Reset on mouse leave

---

## 10. Shimmer/Gradient Border Animation on Card Hover

**Files:** `index.css`

```css
.project-card::before {
  content: "";
  position: absolute;
  inset: -2px;
  background: linear-gradient(
    45deg,
    var(--accent-primary),
    transparent,
    var(--accent-secondary)
  );
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s;
}
.project-card:hover::before {
  opacity: 1;
}
```

---

## 11. Magnetic Button Hover Effect

**Files:** `index.css`, `index.js`

- Buttons slightly move toward cursor when nearby
- Max displacement: 5px
- Smooth spring-like return on mouse leave

---

## 12. Button Press Animation

**Files:** `index.css`

```css
.btn:active {
  transform: scale(0.95) translateY(0);
  transition: transform 0.1s;
}
```

---

## 13. Enhanced Typing Cursor Glow

**Files:** `index.css`

```css
.cursor {
  animation:
    blink 1s infinite,
    glow2s ease-in-out infinite;
}
@keyframes glow {
  0%,
  100% {
    text-shadow: 0 0 5px var(--accent-primary);
  }
  50% {
    text-shadow:
      0 0 15px var(--accent-primary),
      0 0 25px var(--accent-primary);
  }
}
```

---

## Architecture Diagram

```mermaid
graph TD
    A[Page Load] --> B[Hero Entrance Animation]
    A --> C[Particle Field Init]
    A --> D[Scroll Observer Setup]

    B --> B1[Title Gradient Animation]
    B --> B2[Staggered Element Reveal]

    C --> C1[Canvas Particle Render]
    C --> C2[Mouse Parallax Tracking]

    D --> D1[Scroll Progress Bar]
    D --> D2[Fade-in Elements]
    D --> D3[Timeline Slide-ins]
    D --> D4[Skill Badge Stagger]

    E[User Interactions] --> E1[Nav Link Hover]
    E --> E2[Button Hover/Magnetic]
    E --> E3[Card Tilt Effect]
    E --> E4[Project Card Shimmer]
```

---

## Implementation Order

1. CSS additions (keyframes, utility classes)
2. HTML structure additions (progress bar)
3. JavaScript - Parallax system
4. JavaScript - Particle canvas
5. JavaScript - Magnetic buttons
6. JavaScript - Card tilt effect
7. JavaScript - IntersectionObserver updates
8. Testing
