# Asset Manifest and Handling Rules

## Current inventory
The supplied profile PDF contains background information. The supplied image lists the requested Markdown files. Neither is approved as public website media. No portrait, project screenshots, font files, resume, or original reference assets were supplied for publication.

## Asset plan
| Asset | Suggested project path | Current status | Rendering rule |
| --- | --- | --- | --- |
| Student learning cover | public/images/student-learning-cover.svg | To create during build | Original HTML/SVG typography based on topic |
| Portrait | public/images/shivam-portrait.webp | Missing, optional | Omit portrait region until supplied |
| Research diagrams | public/images/student-learning/ | Missing, optional | Omit until real research assets supplied |
| Project screens | public/images/student-learning/ | Missing, optional | Never synthesize completed product evidence |
| Public resume | public/resume/shivam-singh-resume.pdf | Missing, optional | Hide resume action |
| Font files | public/fonts/ | Missing, optional | Use system font fallback |
| Favicon | public/favicon.svg | To create during build | Simple original SS monogram |
| Social preview | public/images/og-portfolio.png | To create during build | Original name, role, background composition |

Paths describe intended locations, not existing files in this package.

## Reference handling
Inspect reference layout when available. Do not hotlink its images, download its private files, or present Aaron's projects as Shivam's. Original media requires supplied assets or documented permission. Record visual observations separately from asset ownership.

## Creation rules
The research cover is decorative illustration of a topic, not proof of a product. Use text such as Student Learning Research and simple abstract document/video forms. Keep labels in HTML when practical. Do not add fabricated interview quotes, charts, survey results, or app mockups.

## Formats and performance
Use SVG for simple original vectors. Use WebP or AVIF with suitable fallback for photos. Supply intrinsic width and height, responsive sizes, and a reserved aspect ratio. Target project covers below roughly 250 KB where quality permits. Load below-the-fold images lazily. Do not lazy-load an image identified as the largest contentful paint element.

Use font-display: swap for local fonts, subset only within license terms, and retain license information. Avoid unnecessary font families and weights.

## Accessibility
A meaningful future project screenshot needs an alt description explaining its content. A decorative cover beside an equivalent linked project title uses empty alt text. A portrait, if supplied, uses concise identification. SVG decoration must not create duplicate screen-reader announcements.

## Asset acceptance
Verify path, file existence, dimensions, permission, alt strategy, and compression before enabling a dependent feature. Keep missing optional assets absent from data. Maintain layout when images fail. Do not include private source documents in the built public directory.
