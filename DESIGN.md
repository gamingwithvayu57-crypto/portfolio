# Design System & UI Specifications

Design tokens, geometry, typography, and interactive motion rules for the **Vanshika Rawat** retro pixel arcade portfolio.

---

## 🎨 Color Tokens

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#F1EFEA` | Off-white retro desk workspace background |
| `--blue` | `#1747B5` | Window cobalt blue, primary borders and titles |
| `--blue-d` | `#0D2F80` | Dark cobalt window bevel and shadow |
| `--blue-l` | `#DCE6FA` | Soft baby blue, badge backgrounds, and hover fills |
| `--red` | `#E4263B` | Window close button, red flag accents |
| `--green` | `#68AA3C` | START button primary face |
| `--green-d` | `#1E3A10` | START button border & shadow |
| `--yellow` | `#F6D02C` | Sparkles, trophies, section bullet squares |
| `--pink` | `#F07EB4` | Rule checklist bullets, heart sprites |
| `--ink` | `#14182A` | Deep contrast text, outlines |
| `--ink-2` | `#4B5068` | Secondary sub-labels, captions |
| `--paper` | `#FFFFFF` | Window interior body background |

---

## 🔤 Typography & Font Hierarchy

- **`--px` ("Silkscreen")**: Window titlebars, display headers (`WELCOME`, `VANSHIKA RAWAT`), START button, status chips, and button labels.
- **`--px2` ("Pixelify Sans")**: Level titles, subheadings, quest logs, and trophy titles.
- **`--vt` ("VT323")**: Terminal captions, metadata values, figcaptions, and large email display.
- **`--body` ("Figtree")**: Case study body copy, rule descriptions, and narrative paragraphs.
- **Monospace ("IBM Plex Mono")**: Technical annotations and anatomical insect diagram labels.

---

## 🕹️ Interactive States & Animation System

### 1. Intro Hero Sequence
- `typeIntro()` typing loop with random delay jitter (`110ms + rand(40ms)`) for natural retro typing sensation.
- Dot animation cycle with translateY step.
- Animated pixel hand cursor translation from initial offset to button anchor.

### 2. Loading Bar Parallax
- Scroll position mapped to `[0, 1]` across `y / (ih * 0.75)`.
- 14 discrete cells illuminate progressively.
- Transition from `LOADING...` to `READY. PRESS START` with CSS `@keyframes blink`.

### 3. Canvas Pixel Graphics
- `PixelLandscape`: 320×168 canvas rendered with crisp edges (`image-rendering: pixelated`).
  - Dithered sky band blending using alternating parity matrix.
  - Trigonometric mountain ridges with slope-detected shading.
  - Procedural river, pines, boulders, and flowers with deterministic pseudo-random seeds.
- `DragonRider`: 72×44 canvas with dual-state wings (`up` / `down`) oscillating on a 360ms interval. Scroll-position keyframing with physics-based bank angle tilt.

### 4. Interactive Components
- **Podomeres Specimen Zoomer**: Magnifying lens (`180px × 180px`) tracking pointer coordinates with 3× scale factor and background coordinate offset.
- **Anatomical Diagram**: 5 segment click/hover targets (`coxa`, `trochanter`, `femur`, `tibia`, `tarsus`) triggering live state updates.
- **Toast Feedback**: Floating fixed pill notifying clipboard operations.

---

## 📱 Mobile & Tablet Ergonomics System

| Breakpoint | Layout Behavior | Ergonomic Optimizations |
| --- | --- | --- |
| **Mobile (< 520px)** | 1-col cards, vertical stack | Horizontal thumb-cards (`84px` thumbnail + title); single-column metadata; full-width `46px` action buttons; bottom close buttons in modals |
| **Phablet (520px–767px)** | 2-col level cards, bottom action dock | `44px × 44px` minimum touch targets; bottom lightbox navigation within thumb arc; `-webkit-overflow-scrolling: touch` |
| **Tablet Portrait (768px–900px)** | 3-col level grid, centered dialogs | Side toys repositioned into horizontal dock; balanced 2-column About layout; comfortable 40px+ tab buttons |
| **Tablet Landscape (901px–1024px)**| 3-col level grid, spacious typography | Cursors hidden to avoid visual obstruction; safe-area padding for gestures; responsive modal scaling |

