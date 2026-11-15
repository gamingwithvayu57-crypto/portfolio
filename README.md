# Shivam Singh — B.Des UI/UX Design Student & UX Researcher Portfolio

🌐 **Live Production Deployment**: [https://ux-by-shivam.vercel.app](https://ux-by-shivam.vercel.app)

A retro arcade pixel-art portfolio recreation for **Shivam Singh**, based on the visual design language and interactive mechanics of [Wall of Portfolios: Vanshika Rawat](https://www.wallofportfolios.in/portfolios/vanshika-rawat/). Populated entirely with verified facts from Shivam's `Profile (2).pdf`. Built with modern React 19, TypeScript, Vite, and custom canvas-based pixel animations.

---

## 🕹️ Highlights & Features

### 1. Retro Pixel "Program" Aesthetic
- **Color Palette**: Cobalt Window Blue (`#1747B5`), Dark Cobalt (`#0D2F80`), Soft Blue (`#DCE6FA`), Off-white Desk (`#F1EFEA`), Signal Red (`#E4263B`), Emerald Green (`#68AA3C`), Canary Yellow (`#F6D02C`), Deep Ink (`#14182A`).
- **Typography**: Silkscreen, Pixelify Sans, VT323, Figtree, IBM Plex Mono, and Poppins with crisp pixel rendering (`image-rendering: pixelated`).
- **Procedural Pixel Sprites**: Generated SVG sprites for pointing hands, retro gamepad (`PLAY`), speech bubble (`SAY HI`), folder (`ABOUT`), cursors, sparkles, clouds, and birds.

### 2. Animations & Motion Design
- **Intro Typing Animation**: Character-by-character typing with authentic blinking carets and bouncing ellipsis dots, unveiling the animated cursor and `SCROLL TO START` cue.
  - Line 1: `WELCOME`
  - Line 2: `TO SHIVAM'S DESIGN PORTFOLIO`
- **Scroll-Linked Loading Bar**: 14 discrete indicator cells that dynamically fill based on scroll progress, updating to an animated blinking `READY. PRESS START` indicator upon completion.
- **CRT Monitor Flash**: Simulated CRT screen turn-on animation with horizontal scanline clip effects when the main window enters view.
- **Procedural Canvas Landscape**: 
  - Dithered multi-band blue gradient sky.
  - Multi-layer procedural mountain ridges with snowy caps and peach highlights.
  - Winding animated river, procedural pine tree forests, rocks, grass, and blooming wildflowers.
  - Continuous drifting clouds canvas.
- **Interactive Dragon Rider & Avatar Choreography**:
  - Pixel dragon with animated flapping wings (canvas-rendered, toggling every 360ms) and designer rider sprite.
  - Follows user scroll trajectory with physics-based bank and tilt angles.
  - Lands directly onto `#spotA` in the "Hello World" section where the avatar hops onto the grass with a winking face and animated `✌ HI!` bubble.
  - Re-mounts and flies down to `#spotB` in the final "Reach" section.
  - Hovering reveals the tooltip `HI, IT'S ME!`. Clicking opens the **About Me** window.
- **Level Cards Live Pixelation**:
  - Level selection cards render dynamic low-resolution (20×20) pixelated canvas covers that smoothly fade to crisp full resolution on hover.

### 3. Fully Functional Buttons & Interactive Controls
- **`START` Arcade Button**: 3D beveled button with pulsing glow and animated tapping pixel hand; switches seamlessly into the Level Select view.
- **Window Controls**: Red `MAX` maximize button toggling between Title view and Level Grid.
- **Warning Popup**:
  - `Yes`: Smoothly dismisses the warning and scrolls down to the Levels view.
  - `No`: Triggers a humorous shake animation with updated dialogue (`ARE YOU SURE? IT'S PRETTY GOOD.`).
  - `x`: Smoothly closes the warning box.
- **Side Toy Launchers**:
  - `PLAY` (Gamepad): Launches `LEVEL_SELECT.EXE` modal.
  - `SAY HI` (Speech Bubble): Launches `SAY_HI.EXE` modal.
  - `ABOUT` (Folder): Launches `ABOUT_ME.TXT` modal.
- **Modal Windows & Confirm Dialog**:
  - All windows (`SHIVAM.EXE`, `ABOUT_ME.TXT`, `SAY_HI.EXE`, `LEVEL_SELECT.EXE`, and project windows) feature custom titles, progress health bars, and close buttons.
  - Closing via `X`, backdrop click, or `Escape` key displays an authentic `DO YOU WANT TO GO BACK? Yes / No` warning confirmation dialog.
- **Level 1: Academic UX Research**:
  - Full case study on *"Understanding How Students Learn Beyond Lectures"* (why students attend lectures yet turn to YouTube for comprehension). Includes problem framing, empathy mapping, research findings, and interface recommendations.
- **Level 2: Behaviour Decode (Why Do We Snooze?) UX Case Study**:
  - Interactive behavioral study decoding the recurring habit of alarm snoozing, co-authored by Shivam Singh, Rishi Upadhyay, and Vanshika Pandey at Graphic Era Deemed to be University.
  - Details the 4-step observable loop (Alarm Rings, Snooze Tapped, Returns to Rest, Cycle Repeats), 4-stage decoding methodology (Define, Question, Investigate, Connect), environmental variables grid (Time, Surroundings, Commitments, Repetition), and coping workaround analysis.
  - Features an interactive retro LED digital alarm snooze simulator with real-time behavioral state feedback and direct access to the live deployment ([behaviour-decode.vercel.app](https://behaviour-decode.vercel.app/)).
- **Podomeres Interactive Case Study**:
  - Interactive insect leg anatomical SVG diagram: tap or hover across any segment (`coxa`, `trochanter`, `femur`, `tibia`, `tarsus`) or tab to inspect how arthropod anatomy mapped into letterform construction rules.
  - Specimen Magnifier Lens: Interactive circular magnifying glass (`.lens`) tracking mouse pointer movement over the glyph specimen grid.
- **Complete Image Lightbox**:
  - Fullscreen modal for viewing case study images with previous (`◄`) / next (`►`) arrows, escape key dismiss, and image counter (e.g., `1 / 6`).
- **Copy Email with Live Feedback**:
  - Functional `COPY EMAIL` and `COPY` buttons that write `officialshivamsingh.in@gmail.com` to the system clipboard and display an animated floating toast notification (`EMAIL COPIED`).
- **External Links**:
  - Direct links to LinkedIn (`https://www.linkedin.com/in/shivam-singh-uxdesigner`) and GitHub (`https://github.com/gamingwithvayu57-crypto`).

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Architecture

```
portfolio-specs/
├── public/
│   ├── images/
│   │   ├── avatar.jpg          # Shivam Singh profile photo
│   │   └── student-learning-cover.svg # Academic research project cover
│   ├── img/                   # Case study images, covers, and sprites
│   └── vid/                   # Campaign videos and poster frames
├── src/
│   ├── components/
│   │   ├── AboutModal.tsx      # ABOUT_ME.TXT window with Shivam's bio, education & certifications
│   │   ├── ConfirmDialog.tsx   # "DO YOU WANT TO GO BACK?" confirmation modal
│   │   ├── ContactModal.tsx    # SAY_HI.EXE window with copy email
│   │   ├── DragonRider.tsx     # Flight physics, flapping wings canvas & scroll tracking
│   │   ├── LevelCard.tsx       # Live pixelated 20x20 preview canvas card
│   │   ├── LevelsModal.tsx     # LEVEL_SELECT.EXE modal with 8 selectable levels
│   │   ├── Lightbox.tsx        # Fullscreen image viewer with keyboard navigation
│   │   ├── PixelLandscape.tsx  # Canvas mountains, dithered sky, river & clouds
│   │   ├── ProjectModal.tsx    # Case study modal with color swatches, galleries & Podomeres lens
│   │   └── StandingAvatar.tsx  # Canvas animated standing avatar with winking and "✌ HI!"
│   ├── data/
│   │   └── projectsData.ts     # Complete typed project data, swatches, copy & media
│   ├── styles/
│   │   └── vanshika.css        # Faithful retro pixel styles, scanlines & responsive rules
│   ├── utils/
│   │   └── sprites.ts          # Procedural pixel art SVG generator & sprite matrices
│   ├── App.tsx                 # Main application state, typing effect, scroll sync & router
│   └── main.tsx                # React entry point
└── index.html                  # Fonts (Silkscreen, Pixelify Sans, VT323), favicon & metadata
```
