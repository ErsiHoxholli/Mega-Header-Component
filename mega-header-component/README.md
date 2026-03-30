# MegaHeader Component

A fixed, glassmorphic navigation bar with a 3-level mega-menu built for Next.js + HeroUI + Tailwind CSS 4.

## Features

- **Fixed position** — always visible, never scrolls away
- **Unified blur surface** — header and mega-menu are one single element, no seams
- **3-level hierarchy** — categories > subcategories (horizontal row) > sub-subcategories (vertical list)
- **CSS grid expand** — flicker-free, smooth height animation
- **Animated brand** — letter-by-letter gradient sweep on mount
- **Staggered pills** — nav items animate in sequentially
- **Mobile responsive** — accordion navigation with recursive expand/collapse
- **Keyboard accessible** — Escape to close mega-menu
- **Hover intent** — 150ms close delay prevents accidental dismissal
- **Zero hardcoded data** — everything passed via props, use with or without a CMS

## Dependencies

```bash
pnpm add @heroui/navbar @heroui/button @heroui/link framer-motion
```

Also requires:

- Next.js 14+ (App Router)
- Tailwind CSS 4
- `next/image` and `next/link`

## Files

```
mega-header-component/
├── index.ts            # Barrel export
├── mega-header.tsx     # The component (client component)
├── types.ts            # TypeScript interfaces
├── sample-data.ts      # Demo data — ready to use without a CMS
└── README.md
```

## Quick Start

### 1. Copy the component into your project

```bash
cp mega-header-component/* your-project/components/mega-header/
```

### 2. Use with sample data

```tsx
// app/layout.tsx
import { MegaHeader, sampleItems, sampleBrand, sampleNavSettings } from "@/components/mega-header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <MegaHeader items={sampleItems} brand={sampleBrand} navSettings={sampleNavSettings} />
        <main>{children}</main>
      </body>
    </html>
  );
}
```

That's it. Edit `sample-data.ts` to change the navigation items.

## Usage with a CMS / Database

```tsx
import { MegaHeader } from "@/components/mega-header";
import type { NavItem, SiteBrand, NavbarSettings } from "@/components/mega-header";

export async function Header() {
  const items: NavItem[] = await fetchNavigationItems();
  const brand: SiteBrand = await fetchBranding();
  const navSettings: NavbarSettings = await fetchAppSettings();

  return <MegaHeader items={items} brand={brand} navSettings={navSettings} />;
}
```

## Data Structure

```
NavItem (recursive, up to 3 levels)
├── id: string             # Unique identifier
├── label: string          # Display text
├── href: string           # Link URL
├── target: string         # "_self" or "_blank"
└── children: NavItem[]    # Nested items

Level 1 — Main nav pills (visible in the header bar)
Level 2 — Subcategories (displayed horizontally in the mega-menu)
Level 3 — Sub-subcategories (listed vertically under each subcategory)

Items with no children render as simple links (no dropdown).

SiteBrand
├── name: string           # Brand name (animated on mount)
└── logo: object | null    # { url, alt, width, height } or null

NavbarSettings
├── downloadLabel: string  # Primary CTA button text
└── downloadUrl: string    # Primary CTA button link
```

## Customization

| What | Where | How |
|------|-------|-----|
| Gradient colors | `mega-header.tsx` | Replace `#d42a3c`, `#8b2fc0`, `#2544d4` with your brand colors |
| Header height | `mega-header.tsx` | Change the `height` prop on the Navbar |
| CTA buttons | `mega-header.tsx` | Edit the Download App + Sign In section |
| Side spacing | `mega-header.tsx` | Adjust `px-10 lg:px-20` on wrapper |
| Login URL | `mega-header.tsx` | Replace `/login` with your auth route |
| Home URL | `mega-header.tsx` | Change `href="/"` on the brand link |

## License

MIT
