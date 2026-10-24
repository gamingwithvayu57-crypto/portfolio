# Frontend Architecture

## Workspace rule
Inspect the current repository before scaffolding. Preserve an existing framework, package manager, and conventions. For an empty workspace, use React, TypeScript, Vite, Tailwind CSS, and React Router. Resolve compatible current dependencies during implementation and retain the lockfile. These are proposed choices, not claims about an existing application.

## Suggested source map
| Location | Responsibility |
| --- | --- |
| src/main.tsx | Application entry |
| src/App.tsx | Routes and shared shell |
| src/pages/HomePage.tsx | Homepage composition |
| src/pages/ProjectPage.tsx | Verified project overview |
| src/pages/NotFoundPage.tsx | Unknown-route recovery |
| src/components/Header.tsx | Desktop and mobile navigation |
| src/components/Footer.tsx | Identity, year, top link |
| src/components/ProjectFeature.tsx | Featured project link and cover |
| src/components/ContactActions.tsx | Email, LinkedIn, clipboard states |
| src/components/Section.tsx | Shared layout primitive |
| src/components/RouteEffects.tsx | Title, route focus, anchor handling |
| src/data/portfolio.ts | Identity, copy, links, education, certificates |
| src/data/projects.ts | Project records and optional evidence |
| src/styles/tokens.css | Design tokens |
| src/styles/global.css | Base styles and reduced motion |
| public/ | Approved public assets only |

## Data contract
Define typed records for identity, navigation, education, certificates, and projects. Project fields include slug, title, category, summary, researchQuestion, context, cover, role, timeline, methods, findings, validation, and externalLinks. Optional evidence fields accept null or empty arrays. Certificate issuer and URL are optional.

Keep current verified copy in data rather than scattered JSX. Hide missing fields with explicit conditions. No fake entries, lorem ipsum, or invented defaults. Validate external URLs and render normal links only when populated. Avoid a generic CMS layer for this small site.

## Routing and state
Routes: /, /work/student-learning, and a catch-all. Homepage anchors: work, about, contact, top. Use browser history and native anchor semantics. After route navigation, update title and focus the main heading. For cross-page anchors, wait until the target exists before scrolling. Prevent sticky header overlap through CSS.

Local component state covers menu expansion and copy-email feedback. Do not add global state infrastructure or persist personal visitor data.

## Delivery and hosting
Build a static production bundle. Document npm install or npm ci as appropriate, npm run dev, npm run build, and npm run preview. Add a client-route fallback for the selected host only when the host is known. Before deployment, verify direct loading of the project route. Do not add production canonical URLs until a domain is supplied.

## Metadata and security
Set route-specific titles and descriptions. Include meaningful social metadata with a locally generated preview when available. Avoid fake structured employment data. For new-tab external links, use rel="noopener noreferrer". Do not put source PDFs, credentials, or private notes in public/. No analytics or form service by default.

## Quality and dependencies
Use semantic HTML before ARIA. Keep the app functional without animation packages. Handle clipboard failures and missing media. Optimize real media before adding dependencies for performance. Run TypeScript/build checks and existing lint rules. Add focused interaction checks for menu behavior, conditional links, and clipboard failure where the workspace has a test setup.

## Required developer handoff
README instructions must identify content-edit locations, asset paths, optional resume activation, missing case-study evidence, commands, hosting rewrite requirements, and checks performed. Clearly distinguish implemented behavior from pending source material.
