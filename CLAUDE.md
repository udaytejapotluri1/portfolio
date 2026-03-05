# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000 (Turbopack)
npm run build    # Production build — run this to verify no TypeScript/compilation errors
npm run start    # Serve the production build
```

There are no tests or a linter configured.

## Architecture

Single-page Next.js 16 App Router portfolio. All content is hardcoded directly in the components (no CMS, no API routes, no data fetching).

**Routing:** Only one route — `app/page.tsx` — which is a server component that imports all section components in order.

**Component model:** Every component under `components/` is a `'use client'` component (they all use Framer Motion, `useState`, or `useEffect`). They are imported into the server `app/page.tsx`.

**Animation system:** Framer Motion throughout. Pattern used:
- Entrance: `initial={{ opacity: 0, y: 30 }}` + `whileInView={{ opacity: 1, y: 0 }}` + `viewport={{ once: true }}`
- Hover: `whileHover={{ y: -5, scale: 1.02 }}`
- Page load stagger: `variants` with `staggerChildren` on a container

**Styling:** Tailwind CSS + custom CSS in `app/globals.css`. Key custom utilities defined there:
- `.gradient-text` — purple-to-pink gradient text
- `.gradient-text-purple` — purple-only gradient text
- `.glass` — glassmorphism (blur + purple-tinted border)
- `.glass-card` — heavier glass with hover transition
- `.skill-badge` — pill badge for skills
- `.orb` — positioned blur blob for background ambiance
- `.section-padding` — consistent `100px 0` section spacing
- `.timeline-line` — the vertical line in the Experience section

**Color system** (CSS vars in `globals.css`):
- Background: `#030308`
- Primary: `#8b5cf6` (purple-500)
- Accent: `#ec4899` (pink)

**Custom cursor:** `components/CustomCursor.tsx` — only active on `pointer: fine` devices. Uses a `requestAnimationFrame` loop to lag the ring behind the dot. Relies on `cursor: none` set globally in `globals.css`.

**Fonts:** Loaded via Google Fonts `@import` in `globals.css` — Inter (body) and JetBrains Mono (code/labels). Not using `next/font`.

## Content Updates

All personal content is hardcoded in the component files:
- **`components/Hero.tsx`** — roles array for the typewriter, social links, tagline
- **`components/About.tsx`** — bio paragraphs, stats, education
- **`components/Skills.tsx`** — `categories` array and additional skills list
- **`components/Experience.tsx`** — `jobs` array with highlights and tags
- **`components/Projects.tsx`** — `projects` array
- **`components/Contact.tsx`** — contact links array, email recipient in `handleSubmit`
- **`components/Navbar.tsx`** — `navLinks` array
