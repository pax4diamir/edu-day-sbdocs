# Storyblok Docs (Nuxt & Next)

This repository contains documentation and examples for integrating Storyblok with Nuxt and Next.js, built with Nuxt UI and Nuxt Content.

The docs are authored as Markdown under the `content/` directory and served by the app in `app/`.

## What you'll find here

- A Getting Started guide that walks through Storyblok basics and local setup (`content/1.getting-started/`).
- A Next.js guide with installation, setup, implementation and deployment sections (`content/2.next/`).
- A Nuxt guide with installation, setup, implementation and deployment sections (`content/3.nuxt/`).
- Example Storyblok components and helper patterns used in the guides.

For a high-level index of the documentation, see `DOCUMENTATION_SUMMARY.md`.

## Quick start (local)

Install dependencies and run the dev server:

```zsh
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the docs.

To build and preview a production bundle locally:

```zsh
pnpm build
pnpm preview
```

## Project structure (important paths)

- `app/` — Nuxt app code, layouts, pages and UI components (header/footer).
- `content/` — Documentation content written in Markdown. Main sections are:
  - `content/1.getting-started/`
  - `content/2.next/`
  - `content/3.nuxt/`
- `server/routes/raw/[...slug].md.get.ts` — server route used by the docs template.
- `DOCUMENTATION_SUMMARY.md` — human-readable overview of the docs and structure.

## Navigation (site)

The docs site exposes the main sections under these paths:

- /getting-started — Basics and prerequisites
- /next — Next.js + Storyblok guide
- /nuxt — Nuxt + Storyblok guide

These routes are generated from the Markdown files in `content/`.

## Contributing

If you want to improve the docs:

1. Edit or add Markdown files under `content/`.
2. Run the dev server locally (`pnpm dev`) and verify the content renders correctly.
3. Open a PR with a short summary of changes.

Guidelines:

- Use clear headings and short code examples.
- Prefer TypeScript examples where applicable.
- Keep platform-specific notes in the respective section (`/next` or `/nuxt`).

## Notes for maintainers

- The documentation follows parity between Next.js and Nuxt sections — when adding examples, consider adding both framework variants if applicable.
- See `DOCUMENTATION_SUMMARY.md` for the current content map and planned next steps.

## License

The repository does not include a license file. If you plan to publish or share this repository, add a `LICENSE` file.

---

If you'd like, I can also:

- Add a short README badge and screenshot for the docs site.
- Create a CONTRIBUTING.md with contributor guidelines and a PR checklist.
