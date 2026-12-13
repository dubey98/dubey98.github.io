<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project workflow

- This is Shiv Dubey's portfolio, built with Next.js Pages Router, React, and Tailwind CSS. Keep the Pages Router unless a migration is explicitly requested.
- Use Node.js 24 LTS and npm. `package-lock.json` is the authoritative lockfile; update it with dependency changes. Do not regenerate or commit a second package manager's lockfile.
- Homepage content lives in `pages/index.jsx`; reusable sections in `components/`; blog routes in `pages/blogs*`; Markdown processing in `lib/`; published posts in `_blogs/`; unpublished examples in `_blogs_test/`; static assets in `public/`.
- Preserve the existing theme and content unless a task explicitly changes them. Check desktop and small mobile viewports for layout changes, including short screens and keyboard navigation.

## Validation

- Run `npm run lint` and `npm run build` for code or dependency changes. Run `npm run export` when changing routes, build configuration, or deployment behavior.
- `npm run dev` starts the local preview; `npm start` serves a production build. Static output is generated in `out/` by `npm run export`.
- For dependency updates, run `npm audit` and explain remaining findings or compatibility pins. Never use forced audit fixes without checking their impact.
- Verify the affected user workflow, including failure and cancellation paths. Use mocked contact responses; do not send real messages during testing.
- Report checks actually run, distinguish code findings from reproduced bugs, and disclose unverified external services. Never claim browser verification from HTTP checks alone.
- Remove disposable test content after checks. Preserve unrelated work already present in the checkout.

## Pull requests and approvals

- Fix one issue per branch and PR. Explain the problem, concrete behavior change, validation, and any risks before requesting the owner's review.
- Open PRs as drafts until the owner greenlights them. Do not merge, enable auto-merge, deploy, or bundle unrelated redesigns without explicit approval.
- Existing dependency migration work belongs in its own PR; keep later contact, accessibility, hosting, and visual fixes separate.
- If GitHub access is unavailable, finish and validate the local patch and provide its branch and proposed PR text; report the connection blocker clearly.

## Security boundaries

- Do not commit credentials, tokens, private environment files, or authentication state.
- The contact form calls an external Heroku backend; frontend builds do not verify delivery, abuse protection, or server-side validation.
- Blog Markdown is repository-authored content. Keep unsafe raw HTML disabled; reassess sanitization and input validation before introducing remote or user-submitted content.
- Firebase serves static files from `out/`. Verify direct blog URLs and missing-page responses when changing hosting configuration.
