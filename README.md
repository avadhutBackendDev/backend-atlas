# Backend Atlas

Personal backend engineering notes, organised into four tracks:

- **Backend from First Principles** (`/backend`), written from the [Backend from First Principles](https://youtube.com/playlist?list=PLui3EUkuMTPgZcV0QhQrOcwMPcBCcd_Q1) YouTube playlist
- **Java & Spring Boot** (`/java`)
- **Node.js & Express** (`/node`)
- **System Design** (`/system-design`)

Built with Next.js, MDX and Tailwind CSS on the Tailwind Plus *Protocol* template (TypeScript version), with full-text search (`Ctrl K`) and dark mode.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add a note

```bash
npm run new-note -- java collections "Collections Framework"
```

1. This creates `src/app/java/collections/page.mdx` from `templates/note-template.mdx`.
2. Paste the printed `{ title, href }` line into the right group in `src/navigation.ts`.
3. Write the note. The page at `/writing-notes` lists every component you can use (`<Note>`, `<CodeGroup>`, `<Row>`/`<Col>`, `<Properties>`, tables).

## Project structure

```
src/
  navigation.ts          Tracks, sidebar groups and page order (edit this when adding notes)
  app/
    page.mdx             Home
    writing-notes/       Component cheat sheet
    backend/             Backend from First Principles notes
    java/                Java & Spring Boot notes
    node/                Node.js & Express notes
    system-design/       System Design notes
  components/            Layout, sidebar, search, MDX components
  mdx/                   MDX plugins (syntax highlighting, search index)
templates/note-template.mdx
scripts/new-note.mjs
```

## Adding a new track

Add an entry to `tracks` in `src/navigation.ts`, give it an icon in `src/components/Tracks.tsx`, a language in `scripts/new-note.mjs`, and create `src/app/<track>/page.mdx`.

## License

The notes content is my own. The site's UI is built on a commercial Tailwind Plus template (see `LICENSE.md`), used here as part of an open-source end product as that license permits. The template itself is not offered for reuse: please don't copy the UI code out of this repository into other projects.
