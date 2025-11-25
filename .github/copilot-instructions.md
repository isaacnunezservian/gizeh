# GitHub Copilot Instructions - Restaurant Template Project

## Project Overview
This is a **restaurant landing page template** built with **Next.js 16** (App Router, React 19), **shadcn/ui** components, and **Tailwind CSS v4**. The project follows a **brand customization workflow** where the codebase is adapted to match specific restaurant branding using a structured prompt system.

**Architecture Pattern:** Single-page application with smooth scroll navigation between sections: Header → Hero → About → Gallery → Menu → Footer.

## Development Setup

### Tech Stack
- **Framework:** Next.js 16 with App Router (`app/` directory)
- **UI Library:** shadcn/ui (Radix UI primitives) configured as "new-york" style
- **Styling:** Tailwind CSS v4 with OKLCH color system and CSS variables
- **TypeScript:** Loose config with `ignoreBuildErrors: true` in `next.config.mjs`
- **Package Manager:** npm (note: `pnpm-lock.yaml` exists but use npm for consistency)
- **Analytics:** Vercel Analytics integrated in root layout

### Key Commands
```bash
npm run dev          # Start dev server at localhost:3000
npm run build        # Production build (generates /out directory)
npm run lint         # ESLint check
npm ci --legacy-peer-deps  # Clean install (required for React 19 compat)
```

**Why `--legacy-peer-deps`?** React 19 + some dependencies (e.g., `vaul@0.9.9`) have peer dependency mismatches. Always use this flag.

## Customization Workflow

This project is designed to be **brand-customized** following the systematic process documented in `CUSTOMIZATION-PROMPT.md`. The workflow involves:

1. **Brand Input:** `branding.txt` contains color palette (HEX/HSL), fonts, mission/vision, slogan, tone
2. **Image Assets:** `imagenes/` folder contains 10+ images (hero, logo, gallery 1-6, about, mockups)
3. **Systematic Steps:** 12-step process covering colors → typography → content → deployment

### Critical Customization Rules

**Color System (Step 1):**
- All colors use **OKLCH format** in `app/globals.css` `:root` and `.dark` selectors
- Convert HEX from branding using online tools (e.g., OKLCH.com)
- Variables: `--primary`, `--secondary`, `--accent`, `--background`, `--foreground`, `--muted`, `--border`
- Example: `#ffe277` → `oklch(0.92 0.12 95)` for Gizeh's brand yellow

**Typography (Step 2):**
- **NO predefined fonts in branding** - analyze brand personality to choose appropriate Google Fonts
- Import fonts in `app/layout.tsx` using `next/font/google`
- Apply via CSS variables: `--font-sans` (headings), `--font-serif` (body) in `globals.css`
- Current example: Geist + Playfair Display for premium gastronomy aesthetic

**Hero Section (Step 4) - CRITICAL:**
- **MUST use `hero.jpg` as CSS background:** 
  ```tsx
  style={{
    backgroundImage: 'url(/images/hero.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
  ```
- **REMOVE gradient backgrounds** (`bg-gradient-to-b`) and decorative blur effects
- **ADD dark overlay** (`bg-black/50`) for text readability
- All text must be `text-white` or light colors

**Language Localization (Step 10) - MANDATORY:**
- **Match branding document language 100%**
- Spanish branding → Spanish website (use **voseo** for Argentine businesses: "Disfrutá", "Visitanos")
- English branding → English website
- Translate: navigation, CTAs, section headings, metadata, alt text

## File Structure & Patterns

### Component Architecture
```
components/
├── header.tsx       # Sticky nav with smooth scroll, mobile menu
├── hero.tsx         # Full-screen hero with inline background-image
├── about.tsx        # Mission/vision/values cards
├── gallery.tsx      # Image grid with 6 photos
├── menu.tsx         # Menu categories and items
├── footer.tsx       # Contact info, hours, social links
└── ui/              # shadcn/ui primitives (50+ components)
```

**Smooth Scroll Pattern (Used in Header + Hero):**
```tsx
const scrollToSection = (id: string) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  }
}
```
All sections have `id` attributes matching navigation `href` targets.

### Path Aliases (tsconfig.json)
- `@/components` → `./components`
- `@/lib` → `./lib`
- `@/hooks` → `./hooks`

### Image Asset Management
- **Source images:** `imagenes/` (logo.png, 1-6.jpg, hero.jpg, about.jpg, etc.)
- **Public access:** Copy to `public/images/` during customization
- **Next.js config:** `images: { unoptimized: true }` (required for static export)

### Styling Utilities
- `lib/utils.ts` exports `cn()` function: combines `clsx` + `tailwind-merge` for conditional classes
- Example: `cn("base-class", isActive && "active-class", className)`

## Deployment to Netlify

**Configuration Files Required:**
1. **`.nvmrc`:** Node version (use `20.11.0` - Next.js 16 requires >= 20.9.0)
2. **`netlify.toml`:** Build settings
   ```toml
   [build]
     command = "npm ci --legacy-peer-deps && npm run build"
     publish = "out"
   [build.environment]
     NODE_VERSION = "20.11.0"
   ```
3. **`package.json`:** Add `"engines": { "node": ">=20.9.0" }`

**Static Export Setup (already configured):**
- `next.config.mjs` has `images: { unoptimized: true }` (no Next.js Image Optimization)
- Build outputs to `out/` directory (statically exportable)
- No `output: 'export'` explicitly set but images unoptimized for static hosting

**Common Deployment Issues:**
- **Node version errors:** Use valid LTS version in `.nvmrc` (20.11.0, 20.15.0, 22.11.0)
- **Peer dependency errors:** Always use `--legacy-peer-deps` flag
- **Multiple lockfiles:** Keep ONLY `package-lock.json`, delete `pnpm-lock.yaml` if using npm
- **Subfolder structure:** If code is in subfolder, set `base = "subfolder"` in `netlify.toml`

## Project-Specific Conventions

### Color Philosophy
- Uses **OKLCH color space** for perceptual uniformity (better than HSL)
- Design system enforces WCAG AA contrast (4.5:1 for text)
- Both light and dark themes defined in `globals.css`

### Component Design
- **No default exports with prop interfaces** - components use inline type definitions
- **Client components:** Hero, Header use `"use client"` for interactivity (smooth scroll)
- **Responsive first:** Mobile menu in Header, gallery grid adapts to screen size

### Brand Fidelity Over Templates
- Existing component structure is **preserved**, only content/styles change
- No restructuring of tech stack or adding new dependencies during customization
- Placeholder text ("Gastronomy", "Culinary Excellence") is replaced with brand-specific content

### TypeScript Approach
- **Loose configuration:** `strict: true` but `ignoreBuildErrors: true` in Next config
- Allows rapid prototyping without blocking builds on type errors
- Use TypeScript for intellisense, not strict enforcement

## Key Files to Modify During Customization

| File | Purpose | Common Changes |
|------|---------|---------------|
| `app/globals.css` | Color system | Update all OKLCH values in `:root` and `.dark` |
| `app/layout.tsx` | Fonts, metadata | Import Google Fonts, update title/description |
| `components/header.tsx` | Logo, nav labels | Replace logo image, translate menu items |
| `components/hero.tsx` | Hero background, CTA text | Add `backgroundImage` style, remove gradients, update text |
| `components/about.tsx` | Mission/vision content | Replace with branding document text |
| `components/gallery.tsx` | Gallery images | Update image paths to `/images/1-6.jpg` |
| `components/menu.tsx` | Menu structure | Add real menu data or branded categories |
| `components/footer.tsx` | Contact info, hours | Update address, phone, social links |

## Workflow Notes for AI Agents

**When customizing this template:**
1. **Always read `branding.txt` first** - it drives all design decisions
2. **Use `CUSTOMIZATION-PROMPT.md` as checklist** - follow the 12 steps sequentially
3. **Convert colors to OKLCH** - don't skip this, it ensures color consistency
4. **Check image paths** - verify `imagenes/` files exist before referencing
5. **Test build locally** - run `npm ci --legacy-peer-deps && npm run build` before deployment
6. **Language consistency** - Spanish branding = Spanish UI (all 50+ text strings)

**Common Pitfalls:**
- Forgetting to remove gradient backgrounds from hero (CRITICAL)
- Using wrong Node version in `.nvmrc` (e.g., 20.20.0 doesn't exist)
- Not translating all UI text (buttons, navigation, metadata)
- Missing `--legacy-peer-deps` flag causing install failures

**Quality Checks Before Completion:**
- [ ] All 10+ images from `imagenes/` integrated
- [ ] Hero uses `hero.jpg` as background (not gradient)
- [ ] OKLCH colors match branding HEX conversions
- [ ] All text matches branding language (Spanish/English)
- [ ] Build succeeds: `npm run build` generates `out/` folder
- [ ] Responsive on mobile (test mobile menu)

## Resources
- **shadcn/ui Docs:** https://ui.shadcn.com (for component usage)
- **Tailwind CSS v4:** Uses `@import "tailwindcss"` instead of config file
- **OKLCH Converter:** https://oklch.com (HEX to OKLCH conversion)
- **Next.js 16 App Router:** https://nextjs.org/docs (for routing patterns)
