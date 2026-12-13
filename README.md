# Shiv Dubey — Portfolio

A Next.js Pages Router portfolio built with React and Tailwind CSS. Blog posts are rendered from Markdown with YAML frontmatter.

## Run locally

Use Node.js 24 LTS (`nvm use` if you use nvm), then:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The development command is `dev`.

## Checks and production

```bash
npm run lint
npm run build
npm start
```

For a static deployment (including the Firebase hosting configuration), run `npm run export`. This builds the site into `out/`; it does not publish it.

## Content

- Homepage projects: `pages/index.jsx`
- Portfolio sections: `components/`
- Blog posts: `_blogs/*.md` (the `_blogs_test/` directory contains unpublished examples)
- Theme: `tailwind.config.js` and `styles/globals.css`

The contact form uses an external Heroku service. Running the frontend locally does not start that backend.
