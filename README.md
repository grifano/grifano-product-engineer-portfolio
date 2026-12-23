# Serhii Orlenko: Product Design Engineer portfolio

Portfolio site built with Next.js, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev -- --port 3100
```

Then open http://localhost:3100.

Storybook with the tokens and components: `npm run storybook`, then http://localhost:6006.
On the live site it is at `/storybook/`.

## Structure

- `src/app`: layout, page and design tokens (`globals.css`)
- `src/components`: components with their stories; `hero` is the first screen
- `src/stories`: Storybook page with the tokens
- `src/assets`: images
- `public/hero`: assets exported from Figma
- `CLAUDE.md`: design system rules for AI agents (in Ukrainian)
- `docs/site-plan.md`: site plan (in Ukrainian)
