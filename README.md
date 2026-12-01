# Angela Omoalukhe — portfolio

Portfolio site for Omozuapo Angela Omoalukhe ([@angelaart61](https://www.instagram.com/angelaart61/)), figurative impressionist painter.

Next.js 16 · React 19 · Lenis · plain CSS.

```bash
npm install
npm run dev
```

## Editing content

Everything lives in `src/content/site.ts`: works (title, caption, medium, size, year, room colours), studio steps, features, FAQs.

- **Contact:** set `email` and/or `whatsapp` in `site`. The commission form sends via WhatsApp first, then email, and falls back to copying the message and opening Instagram DMs.
- **Add a painting:** drop a JPG (~1600px wide) in `public/works/`, add an entry to `works` with its pixel size and a `room` palette taken from the painting's ground colour.

## Colour system — "Ink & Ember"

Taken from the paintings themselves: teal-ink grounds (`--ink`, `--deep`), primed canvas (`--canvas`), and the swirl gradient `--cobalt → --lilac → --blush → --ember → --marigold`. Each work's "room" recolours the Works section as you scroll.
