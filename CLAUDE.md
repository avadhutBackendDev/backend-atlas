# Backend Atlas

Personal backend engineering notes site (Next.js + MDX, Tailwind Plus Protocol template, TypeScript). Public repo: `avadhutBackendDev/backend-atlas`.

## How the tracks relate

- **Backend from First Principles** (`/backend`): general, stack-agnostic backend understanding. It is built from courses like the *Backend from First Principles* YouTube playlist, not tied to any language or framework. Keep these notes conceptual. Code samples are only illustrations, not a stack to follow.
- **Node.js & Express** (`/node`) and **Java & Spring Boot** (`/java`): the **practical implementation** of those concepts. Notes here are step-by-step, with code snippets, building up a working backend.
- **System Design** (`/system-design`): architecture and HLD.

When a concept from `/backend` gets a practical note in `/node` or `/java`, link the two pages to each other.

## Practical notes format (Node and Java tracks)

Model practical notes on the owner's Obsidian note *1. Web Development → 8. Node JS → 100 Days - PERN.md*. It is a day-by-day practical roadmap grouped in 10-day blocks, for example:
- Days 1-10: Fundamentals & Setup
- Days 11-20: Authentication & Authorization
- Days 21-30: Database & Data Modeling

and so on through API design, testing, files, performance, security and deployment. Each step is a worked example with code snippets. The owner will create the same kind of step-wise notes for Node and for Java Spring Boot. Follow that style when asked to write practical notes.

## Working on notes

- Structure, sidebar groups and page order live in `src/navigation.ts`. Every new page must be added there.
- New page: `npm run new-note -- <track> <slug> "<Title>"` (uses `templates/note-template.mdx`).
- Component cheat sheet: `src/app/writing-notes/page.mdx`.
- When importing notes from the owner's files, never drop content. Verify the word-for-word conversion before committing.
- Don't add content from the owner's private Obsidian breakdowns unless asked. They are the owner's checklist for finding gaps, not page content.
- Build check: `npm run build`. Push goes through the `github-backenddev` SSH host (already set as `origin`).
