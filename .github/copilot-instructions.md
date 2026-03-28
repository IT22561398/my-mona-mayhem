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

## Design Guide: Retro Arcade Theme

### Colors

- **Background:** #0a0a1a (deep dark blue-black)
- **Accent Green:** #5fed83 (neon green)
- **Accent Purple:** #8a2be2 (neon purple)
- **Accent Magenta:** #ff00ff (neon magenta, for highlights)
- **Text:** #ffffff (primary), #a0a0b0 (secondary)

### Fonts

- **Primary:** 'Press Start 2P', monospace (Google Fonts) — used for all headings, badges, and UI elements for a true retro gaming feel.
- **Fallbacks:** 'Space Grotesk', 'JetBrains Mono' for code/secondary text.

### Animation Style

- **CRT Scanlines:** Subtle repeating linear-gradient overlay on the background for a classic arcade monitor effect (opacity ~0.03).
- **Neon Glow:** Titles and key UI elements use animated neon glow with pulsing and electrical flicker (layered keyframes for brightness and opacity).
- **VS Badge:** Animated with a dramatic pulsing scale, rotation, and brightness, plus a shifting neon gradient background.
- **Shimmer/Gloss:** User cards feature a moving shimmer overlay for a glassy, arcade cabinet look.
- **Float-in:** Input fields and buttons animate in with a float/slide and fade for dynamic entrance.
- **Color-shifting Loading:** Loading text animates between green and purple using a moving gradient background.
- **Contribution Square Hover:** Contribution grid squares glow with neon box-shadows on hover.

### General Principles

- All effects are CSS-based for performance and maintainability.
- Animations are bold but not overwhelming; accessibility and reduced motion are considered.
- Theme is dark by default, with all effects tuned for high contrast and retro vibrance.

---

For more details, see the [Astro documentation](https://docs.astro.build/) and the workshop guides in `workshop/`.
