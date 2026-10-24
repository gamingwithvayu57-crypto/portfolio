# Visual and Responsive Design Specification

## Reference status
Aaron's actual site is the visual target, but its appearance has not been verified in this package. All numerical values below are proposed defaults. Before implementation, inspect the actual site and record observable typography, section order, colors, project proportions, and interaction behavior in REFERENCE_NOTES.md. Apply verified patterns consistently. Never label the fallback an exact clone.

## Proposed direction
Minimal editorial presentation with strong typography, generous spacing, restrained purple accents, and a large project cover. Use Shivam's real work and identity throughout. Prioritize legibility and coherent hierarchy over decoration.

## Proposed tokens
| Token | Value | Role |
| --- | --- | --- |
| background | #F7F7F5 | Page background |
| surface | #FFFFFF | Raised content surface |
| text-primary | #171717 | Headings and main copy |
| text-secondary | #626262 | Supporting copy |
| border | #E2E2DE | Decorative separation |
| accent | #5145E5 | Primary action and active state |
| accent-hover | #4035C4 | Hovered primary action |
| focus | #3730A3 | Keyboard focus outline |
| radius-small | 8px | Buttons and small controls |
| radius-large | 16px | Project media frame |
| content-max | 1200px | Maximum page container |

Decorative borders do not establish interactive boundaries alone. Verify text contrast of at least 4.5:1 and required UI contrast of at least 3:1. Use a visible focus ring with an offset.

## Typography
Use Inter if legitimately available, with system-ui, sans-serif fallback. Self-host licensed font files when supplied. Do not delay text visibility while fonts load.

| Style | Desktop | Mobile | Line height |
| --- | --- | --- | --- |
| Hero heading | clamp(44px, 6.2vw, 88px) | 44px minimum | 1.06 |
| Section heading | 40px | 30px | 1.15 |
| Project heading | 32px | 25px | 1.2 |
| Body | 18px | 16px | 1.6 |
| Metadata | 14px | 14px | 1.5 |

Use 400 for body, 500 for controls, and 600 for headings. Limit prose to about 65 characters per line. Avoid all-uppercase paragraphs, forced line breaks on mobile, and text embedded inside project images.

## Spacing and layout
Use a spacing scale of 4, 8, 12, 16, 24, 32, 48, 64, 96, and 128px. Page gutters: 20px below 640px, 32px from 640px, and 48px from 1024px. Main content remains centered within content-max. Section spacing: 64px mobile, 96px desktop.

Hero: large headline, supporting copy, two actions, location. Keep its height content-driven. Selected work: one wide project area, with title and category outside its media frame. About: two columns on desktop and one column on mobile. Education and certifications use simple rows or lists rather than repetitive cards. Contact ends the page with one clear heading and direct actions.

Project cover default: 16:10 aspect ratio with an HTML/SVG typographic composition describing the learning research topic. Do not create a fake product UI. Preserve intrinsic image proportions when real assets replace it.

## Responsive rules
- Below 640px: single column, collapsed navigation, wrapped or stacked actions.
- From 640px: increase spacing and allow compact two-column supporting layouts where content fits.
- From 1024px: full navigation, two-column about, wider project presentation.
- At 200% browser zoom: preserve reading order and usable controls without clipped text.
- At 320px width: no page-level horizontal scrolling.
- Use fluid dimensions rather than separate fixed desktop and mobile canvases.

## Ergonomics and grouping
Use a minimum 44px target size for key touch controls. Keep related title, category, and action close together. Use larger gaps between unrelated sections. Repeat alignment and typography to establish predictable groups. Use consistent styling for links with the same behavior. Avoid whole-card click handlers containing nested buttons.

## Motion
Use 150-250ms transitions for color, opacity, and a maximum 2px hover translation. Page content must remain visible if animation fails. Respect prefers-reduced-motion by removing translations, reveal effects, and smooth scrolling. No scroll hijacking, custom cursor, autoplay video, or forced loading screen.

## Reference comparison
After inspection, compare hierarchy, whitespace, section proportions, navigation, project framing, and motion at equivalent viewport sizes. Adjust observable patterns, recording changes and unresolved differences. Do not claim pixel equivalence without visual evidence.
