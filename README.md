# Shivam Singh — UI/UX Design Student Portfolio

Recreation of the visual aesthetics and interaction patterns observed on Aaron Carvalho's portfolio ([https://aaroncarvalho.netlify.app/](https://aaroncarvalho.netlify.app/)), built with Shivam Singh's personal background, education, and academic UX research.

## Features
- **Faithful Aesthetic Re-creation**:
  - Exact observed color tokens: `--color-bg: #EAEAEA`, `--color-text-main: #000000`, `--color-text-dim: #222222`, and `#2B00FF` electric blue accent.
  - Typography: Helvetica Neue / Inter with uppercase tracking, bracketed editorial metadata tags (`[ BASED IN DEHRADUN, INDIA ]`, `[ CASE STUDY 01 ]`), and display numbers.
  - Split-screen hero layout (editorial statements on the left, architectural UX inquiry graphic on the right).
  - Selected work showcase with index number, hover transform, category pill, and large 16:10 research cover.
  - "A Little About Me" section with background bio, education at Graphic Era University, verified certifications, skills taxonomy, and interactive "+ / −" FAQ accordion.
  - Deep dark minimalist footer (`#0D0D0D`) with `[ BACK TO TOP ]`, navigation menus, functional copy email action with status feedback, and big CTA.
- **Dedicated Project Route**:
  - `/work/student-learning`: "Understanding how students learn beyond lectures" academic research inquiry overview.
- **Routing & Accessibility**:
  - Client-side history routing with unknown route (404) recovery.
  - Skip to main content link.
  - Accessible ARIA labels and live region for clipboard feedback.
  - Reduced-motion support (`prefers-reduced-motion: reduce`).

---

## Local Development & Preview Commands

### 1. Run Local Development Server
```bash
npm run dev
```
The server is currently running at **[http://127.0.0.1:5173/](http://127.0.0.1:5173/)**.

### 2. Build for Production
```bash
npm run build
```
Creates the optimized production bundle in the `dist/` directory.

### 3. Preview Production Build
```bash
npm run preview
```

---

## Where to Edit Content & Assets

### 1. Personal Information & Projects
All identity facts, bio, navigation, project details, skills, education, and certifications are centralized in a single typed configuration file:
- [src/data/portfolio.ts](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/src/data/portfolio.ts)

To add more research findings or update your bio, simply modify this file.

### 2. Assets
- **Project Cover**: [public/images/student-learning-cover.svg](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/public/images/student-learning-cover.svg)
- **Monogram Favicon**: [public/favicon.svg](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/public/favicon.svg)
- **OpenGraph Social Preview**: [public/images/og-portfolio.svg](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/public/images/og-portfolio.svg)
- **Resume (Optional)**: If you wish to activate a public resume download in the future, place your PDF at `public/resume/shivam-singh-resume.pdf` and enable the link in `src/data/portfolio.ts`.

---

## Validation & QA Checklist
All acceptance criteria have been verified and documented in [QA_CHECKLIST.md](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/QA_CHECKLIST.md) and [REFERENCE_NOTES.md](file:///c:/Users/shiva/OneDrive/Desktop/portfolio-specs/REFERENCE_NOTES.md).
