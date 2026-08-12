# Personal Portfolio — 2026

Modern, animated, minimalist portfolio built with **Next.js 16 App Router**, **Tailwind CSS v4**, and **Framer Motion 12**.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-native config) |
| Animation | Framer Motion 12 |
| Icons | lucide-react + inline SVG brand icons |
| Fonts | Inter (Google Fonts) |

---

## Design System

**Color philosophy:** Black/white first. Blue used *only* for actionable focus/interaction semantics.

| Token | Value | Purpose |
|---|---|---|
| `--bg-primary` | `#ffffff` | Page background |
| `--bg-inverse` | `#0a0a0a` | Dark sections, CTAs |
| `--text-primary` | `#0a0a0a` | Body text |
| `--text-muted` | `#737373` | Secondary text |
| `--accent-blue` | `#2563eb` | Focus rings, links only |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout + Navbar
│   ├── page.tsx             # Redirects to /professional
│   ├── professional/        # Professional profile route
│   └── personal/            # Personal profile route
├── components/
│   ├── navigation/
│   │   ├── navbar.tsx       # Sticky nav + mobile menu
│   │   └── profile-switch.tsx  # Animated Professional/Personal toggle
│   ├── sections/
│   │   ├── hero.tsx         # Animated hero (both modes)
│   │   ├── stats-strip.tsx  # Animated count-up stat cards
│   │   ├── professional-timeline.tsx  # Career + education timeline
│   │   ├── personal-interests.tsx     # Hobbies, currently, fun facts
│   │   ├── projects-grid.tsx          # Dark section projects grid
│   │   └── contact-cta.tsx  # Contact + social links
│   └── ui/
│       ├── tag.tsx          # Pill tag component
│       ├── marquee.tsx      # Infinite skills ticker
│       ├── count-up.tsx     # Animated counter
│       ├── animated-text.tsx # Word-by-word reveal
│       ├── motion-section.tsx # Scroll-triggered fade-up wrapper
│       └── social-icons.tsx  # GitHub, LinkedIn, X SVGs
└── lib/
    ├── content.ts           # ALL portfolio copy + data — edit here
    ├── animations.ts        # Framer Motion variant presets
    └── theme.ts             # (reserved for future token extensions)
```

---

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) — auto-redirects to `/professional`.

---

## Customising Content

**All portfolio content lives in one file: `src/lib/content.ts`**

### Update personal details

```ts
export const META = {
  name: "Your Name",
  email: "you@email.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
};
```

### Add a job to the timeline

In `CAREER`, add a new entry:

```ts
{
  role: "Senior Engineer",
  company: "Acme Corp",
  period: "2024 – Present",
  type: "current",      // "full-time" | "startup" | "current"
  highlights: [
    "Led backend migration from monolith to microservices",
  ],
  tech: ["Java", "Kafka", "PostgreSQL"],
},
```

### Add a project

In `PROJECTS`:

```ts
{
  title: "My New Project",
  description: "Short description of what it does.",
  status: "building",   // "building" | "live" | "concept"
  tags: ["Python", "FastAPI"],
  url: "https://github.com/yourrepo",   // optional
},
```

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Redirects to `/professional` |
| `/professional` | Professional profile (career, skills, projects) |
| `/personal` | Personal profile (hobbies, interests, fun facts) |

---

## Accessibility

- `prefers-reduced-motion` respected — all animations safely disabled for users who prefer it
- Skip-navigation link on every page (Tab key to reveal)
- All interactive elements have visible focus rings (blue accent)
- WCAG AA contrast on all primary text
- Semantic HTML landmarks throughout (`<header>`, `<main>`, `<section>`, `<nav>`)
- `aria-label` on all icons and navigation landmarks

---

## Deployment

The build outputs fully static pages — deploy to **Vercel**, **Netlify**, or any static host:

```bash
npm run build
# Output: .next/ folder (Vercel) or use `next export` for pure static
```

---

## TODO / Placeholders

- [ ] Replace `your@email.com` with real email in `src/lib/content.ts`
- [ ] Replace GitHub / LinkedIn / Twitter URLs
- [ ] Add profile photo (place in `public/avatar.jpg`, add to `Hero` component)
- [ ] Add project URLs when live
- [ ] Consider adding a blog section using MDX

---

*Built in 2026. Black, white, and minimal by design.*
