# MegaHeader — Glassmorphic Navigation Component

A production-ready, glassmorphic mega-menu navigation component built with **Next.js 16**, **HeroUI v3**, **Framer Motion**, and **Tailwind CSS 4**.

## Preview

### Default Header

![MegaHeader default collapsed state](screenshots/Mega-Header-Collapsed.png)

### Mega-Menu Expanded

![MegaHeader with mega-menu open](screenshots/Mega-Header-Shown.png)

## Features

- **Glassmorphic surface** — unified blur layer for header + mega-menu, no seams
- **3-level hierarchy** — categories, subcategories, and sub-items from a single data structure
- **CSS grid animation** — flicker-free mega-menu expansion via `grid-template-rows`
- **Fully responsive** — desktop mega-menu with hover intent, mobile accordion with recursive nesting
- **Keyboard accessible** — Escape to close, tab to navigate
- **Animated brand** — letter-by-letter gradient sweep on mount with staggered pill entrances
- **CMS-ready** — all navigation data passed via props, zero hardcoded content
- **Zero external CSS** — everything is Tailwind utility classes

## Tech Stack

| Technology | Version |
|---|---|
| Next.js | 16 |
| React | 19 |
| HeroUI | 3 |
| Framer Motion | 12 |
| Tailwind CSS | 4 |
| TypeScript | 5 |

## Getting Started

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm dev

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) to see the demo.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with providers and header
│   ├── page.tsx            # Demo page showcasing the component
│   ├── providers.tsx       # HeroUI RouterProvider setup
│   ├── site-header.tsx     # Header wrapper with sample data
│   └── globals.css         # Tailwind CSS 4 entry point
├── mega-header-component/
│   ├── index.ts            # Barrel exports
│   ├── mega-header.tsx     # The component (client component)
│   ├── types.ts            # TypeScript interfaces
│   ├── sample-data.ts      # Demo navigation data
│   └── README.md           # Component documentation
└── package.json
```

## Component Usage

```tsx
import { MegaHeader } from "@/mega-header-component";
import { sampleItems, sampleBrand, sampleNavSettings } from "@/mega-header-component";

<MegaHeader
  items={sampleItems}
  brand={sampleBrand}
  navSettings={sampleNavSettings}
/>
```

See [`mega-header-component/README.md`](./mega-header-component/README.md) for full documentation, data structures, and customization options.

## License

MIT
