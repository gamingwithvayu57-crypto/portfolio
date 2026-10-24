# Shivam Singh Portfolio: Product Requirements

Version: 1.0 | Prepared: 24 October 2026 | Target builder: Google Antigravity

## Purpose
Build Shivam Singh's public UI/UX student portfolio. Help recruiters and collaborators understand his research interests, review his work, and contact him. This package specifies the build before the master prompt is written.

## Reference fidelity
Primary reference: https://aaroncarvalho.netlify.app/
Discovery page: https://www.wallofportfolios.in/portfolios/aaron-carvalho/

The discovery page identifies Aaron and embeds the primary reference. The primary site's visual layout was inaccessible during preparation. Exact visual replication remains unverified. The coding agent must inspect the reference before claiming fidelity. DESIGN.md contains a proposed fallback, not a measured reconstruction. Recreate reference layout and interaction patterns when observable, replacing its identity, copy, and work with Shivam's. Do not reproduce the directory interface.

## Audience and tasks
| Audience | Primary task | Successful result |
| --- | --- | --- |
| Recruiter | Assess background and work | Understand student status and open a project overview |
| Designer | Review approach and interests | Find research topic, skills, and background |
| Collaborator | Start a conversation | Open email or LinkedIn |
| Shivam | Maintain portfolio | Edit central content without changing layout code |

## Scope
Homepage, project overview page, accessible mobile navigation, contact actions, metadata, responsive presentation, and maintainable local source. No backend is required.

Exclude authentication, CMS integration, contact database, fabricated projects, unsupported case-study findings, and automatic public deployment.

## Information architecture
| Route or anchor | Purpose | Required content |
| --- | --- | --- |
| / | Homepage | Navigation, hero, selected work, about, education, certifications, contact, footer |
| /#work | Selected work | One verified academic research project |
| /#about | Background | Biography, skills, education, certifications |
| /#contact | Contact | Email, copy email, LinkedIn |
| /work/student-learning | Project overview | Research topic and verified context |
| Unmatched route | Recovery | Plain message and return-home link |

## Requirements
1. Show Shivam's name and student role in the first viewport.
2. Provide View my work and Get in touch actions.
3. Show one substantial featured project rather than filling a multi-project grid with invented work.
4. Keep the project route useful with verified overview content. Suppress unsupported research sections.
5. Show degree, university, dates, skill groups, and four certificate titles from CONTENT.md.
6. Publish email and LinkedIn. Keep phone and street address out of public pages.
7. Show a resume action only when a resume asset exists. The supplied profile PDF is a background source, not an approved public resume.
8. Keep incomplete fields out of public presentation. Track them in REFERENCE_NOTES.md or developer documentation.
9. Support mobile, tablet, desktop, keyboard navigation, and reduced motion.
10. Retain local preview and build instructions. Deployment needs a separate user request.

## Content authority
CONTENT.md governs factual copy. REFERENCE_NOTES.md governs evidence status. DESIGN.md governs fallback styling. Reference observations should update design values without overwriting verified biography. If a fact is unresolved, omit it from the public site rather than guessing.

## Definition of done
- All required routes render and direct project-page loading works.
- All visible controls perform their documented action.
- No unsupported claims, fake testimonials, invented clients, or fabricated results appear.
- Build and configured checks pass, or failures are explicitly recorded.
- QA_CHECKLIST.md is completed with evidence, including visual checks where available.
- Source, centralized content, and startup instructions are delivered.

## Success signals
Evaluate whether the role is clear, the project is reachable within one action, contact is reachable within one action from navigation, and mobile content has no horizontal overflow. Do not claim conversion improvements without measured data.
