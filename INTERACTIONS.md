# Interaction and State Specification

## Navigation
The name links to /. Work, About, and Contact point to homepage anchors. From the project page, use /#work, /#about, and /#contact. Account for the sticky header with scroll-margin-top. Browser back and forward must preserve expected navigation.

| Control | Trigger | Result | Accessibility |
| --- | --- | --- | --- |
| View my work | Activate link | Navigate to /#work | Descriptive link text |
| Get in touch | Activate link | Navigate to /#contact | Visible focus |
| Project overview | Activate link | Open /work/student-learning | Native link semantics |
| Back to work | Activate link | Return to /#work | Preserve clear destination |
| Back to top | Activate link | Return to page start | Move to focusable top heading when needed |
| Email me | Activate link | Open mailto:officialshivamsingh.in@gmail.com | Keep address visible nearby |
| LinkedIn | Activate link | Open verified profile URL | If new tab, announce in accessible name |

## Mobile menu
Use a button with aria-expanded and aria-controls. In the proposed nonmodal implementation, expand an in-flow navigation region below the header. Closed links are not focusable. Opening leaves focus on the toggle, with the links next in tab order. Escape closes the menu and returns focus to the toggle. Selecting a destination closes it. Switching to desktop clears stale mobile state. No focus trap is required for an in-flow menu.

If the inspected reference requires a modal overlay, implement dialog semantics, background inertness, focus containment, Escape dismissal, scroll locking, and focus restoration together.

## Project interaction
Use one native title or cover link with an accessible name. Hover offers a subtle border or cover treatment. Focus exposes an equivalent visual indication. No hover-only information. No fake case-study modal. Missing detailed findings do not disable the verified overview route.

## Filters
There is one verified project, so hide filters. When multiple supported projects exist, show filters only if meaningful categories exist. Default to All, use buttons with aria-pressed, retain keyboard focus on selection, and announce the result count through a polite live region. Render a helpful empty state if a category has no results. Do not add sample projects to exercise this feature.

## Copy email states
| State | Label | Behavior |
| --- | --- | --- |
| Idle | Copy email | Button ready |
| Pending | Copying... | Prevent duplicate requests |
| Success | Email copied | Announce through role=status |
| Failure | Select email to copy | Show the address as selectable text and retain Email me |

Use navigator.clipboard only when supported in the active context. Catch permission and availability failures. Clear any success timer on unmount. Restore the default label after roughly 2 seconds without stealing focus.

## Conditional links
Resume: render only when a real approved file exists. Certificate titles remain plain text until valid credential URLs are supplied. Omit unavailable Figma, GitHub, Behance, and project prototype links. No href="#" placeholder controls.

## Content and error states
Missing portrait: use a text-led layout. Missing cover: use the local typographic cover. Broken optional image: preserve dimensions and provide a restrained fallback. Unknown route: explain the missing page and offer Home. Missing research fields: omit sections. No raw null, undefined, lorem ipsum, or internal TODO appears publicly.

## Focus and reduced motion
Provide a Skip to main content link. After client-side route changes, update document title and move focus to the page heading without animated scroll. Preserve focus for same-page control updates. Anchor scrolling respects reduced motion. All actions work using keyboard alone.
