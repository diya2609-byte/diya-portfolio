# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers screening candidates for full-stack development internships. They arrive from a resume, LinkedIn, or an application link, usually alongside dozens of other candidates, on desktop or phone, with seconds to decide whether to shortlist. Their job: confirm that Divyadharshini can build end-to-end web applications and is worth an interview.

Secondary: small freelance clients and peers evaluating collaboration. Confirmed, but not the deciding audience for the next few months.

## Product Purpose

A personal portfolio for Divyadharshini S, a B.Tech Information Technology student at Alagappa Engineering College, Karaikudi (Class of 2029), seeking full-stack internships. It presents her stack (HTML, CSS, JavaScript, React, Node.js, MySQL), her projects, certifications, and resume in one credible single-page surface.

Success in the next few months: a recruiter downloads the resume or sends a message.

## Positioning

End-to-end evidence from one early-career developer: interface craft and database-backed Node/MySQL application work presented together in a single portfolio, backed by five certifications (Python, Frontend Development, MySQL, C++, Video Editing).

## Operating Context

- Screening happens in short sessions on both desktop and mobile; recruiters compare many candidates and typically skim the hero, project cards, and the resume link.
- The site is shared as a URL in applications, on resumes, and on LinkedIn.
- The current build is a single-page static site (HTML, CSS, vanilla JavaScript, no build step) served from static files. Sections: hero, selected work (filterable project cards plus a preview modal), about, skills, education and certifications, contact, footer.

## Capabilities and Constraints

Confirmed:

- Single-page static site with no framework and no build step; vanilla JS drives the preloader, custom cursor, particle canvas, typing effect, project filters, project preview modal, scroll progress, and back-to-top controls.
- The contact form validates input in the browser but transmits nothing; it displays a fake "Message sent" success state after a 500 ms delay. It must be connected to a real endpoint or replaced before the site can honestly claim to accept messages.
- The resume download points at a one-page placeholder PDF at `assets/docs/Divyadharshini_S_Resume.pdf`.
- The email (`divyadharshini.dev@example.com`), social URLs (`github.com`, `linkedin.com`, `x.com`), and all three project cards (Study Mind AI, E-Commerce Website, Online Food Order App) are placeholder or illustrative content and must be replaced before public launch.

Undecided:

- The real project set: descriptions, screenshots, GitHub repositories, and demo URLs.
- Real email, GitHub, LinkedIn, and X URLs.
- A real resume PDF.
- Custom domain.

## Brand Commitments

- Name: Divyadharshini S; site brand mark "Divya.dev".
- Voice: first person, direct, early-career but confident.
- Facts to preserve: Alagappa Engineering College (B.Tech IT, Class of 2029), Karaikudi, Tamil Nadu, the six listed stack items, and the five listed certifications.
- Incumbent visual identity exists (dark-red editorial: oxblood and obsidian ground, bone type, crimson accent; oversized display serif/sans mix). Recorded as the current identity to preserve in refinements, not as a new visual world.

## Evidence on Hand

- Placeholder resume PDF (one page) at `assets/docs/Divyadharshini_S_Resume.pdf`.
- Project imagery at `assets/images/project-1.jpg` … `project-4.jpg` and `assets/images/about-workspace.svg`; generic placeholder visuals, not real screenshots.
- Site copy describing three projects with stack and tooling detail; illustrative, not verified evidence.
- No testimonials, case studies, employer references, metrics, or certification documents exist in the repo.
- Cloudflare Workers Static Assets is the deployment target; see `CLOUDFLARE.md` for the deployment settings.

Absences future work must not fabricate: real project repositories and demos, real contact identity, employer references, quantified results.

## Product Principles

1. Recruiter speed first: stack, credibility, and the resume action are legible in the first screen and first seconds of scanning.
2. Evidence over adjectives: illustrative project cards must become real, linkable work before launch.
3. Integrity: no link, claim, or success state may imply something that is not real.
4. One coherent product: every section reads as the same person and the same craft level.
5. Mobile parity: recruiting screens happen on phones as often as on desktops.

## Accessibility & Inclusion

- No formal accessibility standard or audit has been established yet.
- The build already includes a `:focus-visible` style, ARIA labels on interactive controls, and reduced-motion handling in CSS.
