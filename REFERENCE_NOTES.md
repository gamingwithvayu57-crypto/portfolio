# Sources, Reference Fidelity, and Inspection Audit

Prepared: 24 October 2026

## Source ledger
| Source | Evidence available | Permitted use |
| --- | --- | --- |
| Profile.pdf / Profile (1).pdf, supplied by Shivam | Extracted text read and verified in full | Biography, student role, skills, education, certificate titles, email, LinkedIn, research topic |
| md file list.jpeg, supplied by Shivam | Image visually inspected | Exact nine requested Markdown filenames and their purposes |
| https://www.wallofportfolios.in/portfolios/aaron-carvalho/ | Page text retrieved | Identifies Aaron and embeds his separate portfolio |
| https://aaroncarvalho.netlify.app/ | Source inspected (HTML, styles1.css, script1.js, project-01.html) | Direct replication of visual design tokens, layout geometry, typography, color palette, navigation, selected works presentation, FAQ accordion, and dark footer |

## Reference inspection worksheet
| Property | Observed Value from Reference | Implementation Status |
| --- | --- | --- |
| Background & Surface | `--color-bg: #EAEAEA`, `--color-surface: #FFFFFF` | Implemented in `global.css` |
| Text Colors | `--color-text-main: #000000`, `--color-text-dim: #222222`, `--color-text-works-dim: #8E8E93` | Implemented |
| Accent Color | `#2B00FF` (Electric Blue signature accent from Aaron's cursor ring & active links) | Implemented |
| Typography | `Helvetica Neue, Arial, sans-serif` base, heavy uppercase display headings (weight 900), tracking `-2px` to `-4px` | Implemented |
| Header & Navigation | Fixed 54px header with border, brand on left ("SHIVAM SINGH."), desktop right nav, mobile 3-line hamburger with full-screen animated drawer | Implemented |
| Hero Section | Split 55% / 45% grid, bracketed metadata `[ SHIVAM SINGH / UI/UX DESIGN STUDENT ]`, location tag `[ BASED IN DEHRADUN, INDIA ]`, large statement and CTA buttons | Implemented |
| Selected Work Section | Split grid (left project row index with interactive arrow + category badge + description, right large 16:10 preview frame) | Implemented |
| About & Inquiry (FAQ) | Modern Bento Grid layout featuring background bio story card, status/location card with avatar thumbnail, academic foundation, verified credentials, areas of practice taxonomy, and interactive "+ / −" FAQ accordion | Implemented |
| Dark Minimalist Footer | Deep dark background (`#0D0D0D`), `[ BACK TO TOP ]` button, categorized menu columns, functional copy email with live feedback, huge uppercase CTA ("LET'S TALK DESIGN.") | Implemented |

## Open inputs & verified handling
1. **Portrait**: User-supplied profile avatar (`avatar.jpg`) integrated cleanly into the hero editorial architectural card with a live collaboration status indicator, and featured as a thumbnail in the About Bento Grid card.
2. **Resume**: No public resume file was supplied. Kept hidden per specification until a real PDF is provided.
3. **Research Methods & Detailed Findings**: Null fields are cleanly suppressed. The dedicated project page at `/work/student-learning` focuses strictly on the verified research question, context, and why the topic matters.
