# Anugraha Invitation (React)

A React recreation of the [Anugraha Seemantham demo](https://withloveinvites.in/invite/anugraha-demo/) invitation theme, with scroll reveals, cover transition, parallax backgrounds, floating petals, and loader animations.

All copy, links, colors, and image URLs are driven from a single config file.

## Customize your invitation

Edit **`src/config/invitation.json`**:

- `cover`, `welcome`, `details`, `blessing`, `gallery` — text and links
- `theme` — CSS color tokens
- `audio` — background music URL (set `enabled: false` to disable)
- Image `src` values — point to files in `/public` or any HTTPS URL

Example local image: put `opening.jpg` in `public/images/` and set:

```json
"image": { "src": "/images/opening.jpg", "alt": "..." }
```

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

| Path | Purpose |
|------|---------|
| `src/config/invitation.json` | Invitation data |
| `src/InvitationStory.tsx` | Main story layout and interactions |
| `src/styles/invitation.css` | Theme styles and animations |
| `src/hooks/useReveal.ts` | Scroll-triggered `.a-reveal` animations |
| `src/hooks/useParallax.ts` | Scene background parallax |