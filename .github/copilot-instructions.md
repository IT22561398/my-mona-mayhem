# Copilot Instructions for Mona Mayhem

## Project Overview
Mona Mayhem is a retro arcade-themed web app built with Astro v5. It compares GitHub contribution graphs of two users in a "battle arena" style. The project is designed for learning and experimenting with GitHub Copilot and VS Code agent workflows.

## Build & Development Commands
- **Start dev server:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`

## Astro Best Practices
- Use [Astro components](https://docs.astro.build/en/core-concepts/astro-components/) for UI structure and reusability.
- Place pages in `src/pages/` and API endpoints in `src/pages/api/`.
- Use the [@astrojs/node](https://docs.astro.build/en/guides/integrations-guide/node/) adapter for server output.
- Type-check with the strict Astro tsconfig: `"extends": "astro/tsconfigs/strict"` in `tsconfig.json`.
- Keep static assets in `public/` and styles in `docs/` or component-level CSS.
- Follow the [Astro docs](https://docs.astro.build/) for up-to-date conventions.

## Key Files & Structure
- `src/pages/index.astro`: Main landing page.
- `src/pages/api/contributions/[username].ts`: API route for fetching GitHub contribution data.
- `astro.config.mjs`: Astro project configuration.
- `tsconfig.json`: TypeScript config (strict mode).
- `package.json`: Scripts and dependencies.

## Development Notes
- Restart the dev server if new routes or files are not picked up.
- Workshop and learning materials are in the `workshop/` folder (not part of the app logic).
- For architecture, planning, and advanced usage, see the `workshop/` and `docs/` folders.

## Example Prompts
- "How do I add a new API route in Astro?"
- "Show me how to fetch data from the GitHub API in an Astro endpoint."
- "What are the best practices for organizing Astro components?"

---
For more details, see the [Astro documentation](https://docs.astro.build/) and the workshop guides in `workshop/`.
