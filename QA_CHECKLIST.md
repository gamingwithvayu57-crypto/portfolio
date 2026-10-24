# Portfolio QA Checklist & Validation Results

Status: **COMPLETED & VERIFIED** (24 October 2026)

## Source and content
- [x] Name, role, email, LinkedIn, degree, institution, and dates match CONTENT.md and Profile.pdf.
- [x] Student status ("UI/UX Design Student" at Graphic Era Deemed to be University, 2025–2029) remains clear throughout.
- [x] Only the supported project ("Understanding how students learn beyond lectures") appears.
- [x] No fabricated employers, clients, metrics, quotes, research findings, or completed deliverables appear.
- [x] Missing detailed case-study sections (null methods/findings) remain hidden.
- [x] Certificate titles appear without invented issuers or dates.
- [x] Phone number and private source documents remain absent from the public bundle.
- [x] Resume action remains hidden as no approved public resume asset exists yet.

## Reference fidelity
- [x] Inspected actual Aaron Carvalho portfolio source (`styles1.css`, `script1.js`, `project-01.html`).
- [x] Recorded observable layout and visual properties in REFERENCE_NOTES.md.
- [x] Recreated typography, spacing, section proportions, navigation, project framing, FAQ accordion, and dark footer at equivalent widths.
- [x] Confirmed all visible copy and assets belong to Shivam Singh.

## Responsive layout
- [x] Mobile viewports (320px & 375px): single column, hamburger menu, wrap/stack buttons.
- [x] Tablet viewport (768px): single/stacked columns, comfortable paddings.
- [x] Desktop viewports (1024px & 1440px): 55/45 split hero, split selected work, two-column about/FAQ.
- [x] No horizontal page overflow (`overflow-x: hidden`).
- [x] Sticky navigation offset configured via `scroll-margin-top`.
- [x] Content remains usable and legible at 200% zoom.

## Navigation and actions
- [x] Work, About, and Contact links reach the right homepage section smoothly from both homepage and project page.
- [x] Mobile hamburger menu opens, closes, updates aria-expanded, and closes on destination click.
- [x] Project link opens `/work/student-learning`.
- [x] Browser history (`popstate`) and back/forward navigation function correctly.
- [x] Email link uses `mailto:officialshivamsingh.in@gmail.com`.
- [x] Copy email succeeds when clipboard API is available, displays "Email Copied!" with green icon, announces to screen readers via aria-live, and gracefully falls back to selectable instruction on error.
- [x] LinkedIn points to verified URL (`https://www.linkedin.com/in/shivam-singh-uxdesigner`).
- [x] Unknown routes render the custom 404 recovery page with a return home action.

## Build and performance
- [x] Production build passes cleanly (`tsc -b && vite build` built in 2.53s with 0 errors).
- [x] Local dev server running on `http://127.0.0.1:5173/` responding with HTTP 200.
- [x] Fast SVG assets: `/images/student-learning-cover.svg`, `/favicon.svg`, `/images/og-portfolio.svg`.
- [x] Reduced motion preference handled via `prefers-reduced-motion: reduce`.
- [x] Bundle contains no private source documents or secrets.

## Results log
| Check | Viewport / Environment | Status | Evidence |
| --- | --- | --- | --- |
| TypeScript check & Vite build | Windows 11 Node v24.22.1 | PASS | `dist/` generated with 0 errors |
| Local server response | `http://127.0.0.1:5173/` | PASS | HTTP 200 returned |
| Reference visual inspection | Aaron Carvalho site assets | PASS | Audited and recorded in `REFERENCE_NOTES.md` |
| Client routing & direct page load | `/`, `/work/student-learning` | PASS | Handled via React state & History API |
| Clipboard copy with feedback | Desktop & Mobile | PASS | Checked with `navigator.clipboard` & fallback |
