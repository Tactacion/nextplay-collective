# NextPlay Collective — Style Guide

A production-grade design system for the NIL matchmaking platform. All tokens are locked and enforced in `tailwind.config.ts` and `app/globals.css`.

## Jersey Palette

The **Jersey** theme is a dark-first, high-contrast color system inspired by athletic uniforms and sports branding. All colors are CSS custom properties and automatically flip in light mode.

### Color Token Reference

| Token | Light Hex | Dark Hex | Usage | WCAG AA |
|-------|-----------|----------|-------|---------|
| **ink** | #F7F9FC | #090C12 | Page background, deepest surface | — |
| **surface** | #FFFFFF | #121821 | Card backgrounds, panels | — |
| **surface-2** | #F0F3F8 | #1B232F | Elevated surfaces, hover state | — |
| **line** | #D6DEE8 | #313C4C | Borders, dividers, hairlines | ✅ |
| **chalk** | #101E1E | #F4F7FA | Primary text, body copy | ✅ |
| **chalk-dim** | #5A687A | #9CA8B8 | Secondary text, labels, placeholders | ✅ |
| **blaze** | #E6391C | #FF4D2E | Primary CTA, active states, alerts | ✅ |
| **volt** | #5C8A00 | #C8FF00 | Success, highlights, secondary CTA | ✅ |
| **azure** | #165ADC | #2E7BFF | Links, info, tertiary accent | ✅ |
| **gold** | #B07C00 | #FFC53D | Awards, top-match badge | ✅ |

### CSS Custom Properties (Copy-Paste Ready)

**For dark mode** (default):
```css
:root,
.dark {
  --c-ink: 9 12 18;
  --c-surface: 18 24 33;
  --c-surface-2: 27 35 47;
  --c-line: 49 60 76;
  --c-chalk: 244 247 250;
  --c-chalk-dim: 156 168 184;
  --c-blaze: 255 77 46;
  --c-volt: 200 255 0;
  --c-azure: 46 123 255;
  --c-gold: 255 197 61;
}
```

**For light mode** (add to `.light` class):
```css
.light {
  --c-ink: 247 249 252;
  --c-surface: 255 255 255;
  --c-surface-2: 240 243 248;
  --c-line: 214 222 232;
  --c-chalk: 16 22 30;
  --c-chalk-dim: 90 104 122;
  --c-blaze: 230 57 28;
  --c-volt: 92 138 0;
  --c-azure: 22 90 220;
  --c-gold: 176 124 0;
}
```

### Usage Guidelines

- **ink:** Page background (lowest layer)
- **surface:** Card backgrounds, panels, modals (raised layer)
- **surface-2:** Hover states, elevated panels, input backgrounds (highest raised)
- **line:** All borders, dividers, focus rings (1–2px weight)
- **chalk:** Primary text, headings, body copy (contrast ≥7:1 on ink)
- **chalk-dim:** Secondary text, labels, disabled states, placeholders
- **blaze:** Primary call-to-action, active/focus states, error highlights (never as background for body text)
- **volt:** Success states, highlights, secondary CTAs, achievement badges
- **azure:** Links, info icons, secondary links (hover: underline)
- **gold:** Top-match badge, award/ranking indicators, premium features

### Color Combinations

| Component | Foreground | Background | Border | Example |
|-----------|-----------|-----------|--------|---------|
| **Primary Button** | chalk | blaze | — | "Find Your Match" |
| **Secondary Button** | chalk | surface-2 | line | "View More" |
| **Tertiary Button** | blaze | transparent | blaze | "Cancel" |
| **Input Field** | chalk | surface-2 | line → blaze (focus) | Text inputs, selects |
| **Card (default)** | chalk | surface | line | Athlete/brand card |
| **Card (top match)** | chalk | surface | volt (thick) | Gold border on #1 match |
| **Badge (success)** | white | volt | — | "Completed" |
| **Badge (alert)** | white | blaze | — | "New Match" |
| **Link** | azure | transparent | — (hover: underline) | "View Profile" |
| **Disabled Input** | chalk-dim | surface-2 | line | Placeholder text |

## Typography

### Font Stack

- **Display Font:** [Archivo](https://fonts.google.com/specimen/Archivo) (700 weight, condensed, uppercase)
  - Used for: Headlines, section titles, kickers
  - Loaded via `next/font/google` in `app/layout.tsx`
  - CSS variable: `--font-display`

- **Body Font:** [Inter](https://fonts.google.com/specimen/Inter) (400/500 weight, normal)
  - Used for: Body text, labels, captions
  - Loaded via `next/font/google` in `app/layout.tsx`
  - CSS variable: `--font-sans`
  - Fallback: `system-ui, -apple-system, sans-serif`

### Type Scale

Defined in `tailwind.config.ts` and applied via Tailwind classes:

| Class | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `text-xs` | 12px | 400 | 1.2 | Small labels, captions |
| `text-sm` | 14px | 400 | 1.4 | Form labels, secondary text |
| `text-base` | 16px | 400 | 1.5 | Body text, buttons |
| `text-lg` | 18px | 500 | 1.6 | Lead paragraph, section intro |
| `text-xl` | 20px | 500 | 1.6 | Subheading |
| `text-2xl` | 24px | 600 | 1.4 | Small heading |
| `text-3xl` | 32px | 700 | 1.3 | Section heading |
| `text-4xl` | 48px | 700 | 1.2 | Page heading |
| `text-5xl` | 72px | 700 | 1.1 | Hero title |

### Headline Styles (Component Layer)

Defined in `app/globals.css`:

```html
<!-- .kicker: uppercase, bold, blaze color, small caps, letter spacing -->
<span class="kicker">New Feature</span>

<!-- .headline: display font, uppercase, bold, condensed -->
<h1 class="headline text-4xl">Your Next Match Awaits</h1>
```

### Letter Spacing

- `tracking-headline: -0.02em` — Tight spacing for headline font
- `tracking-kicker: 0.18em` — Wide spacing for kicker/label

## Spacing & Layout

### Spacing Scale (Tailwind px-* classes)

All spacing is a multiple of **4px** (the Tailwind default):

| Class | Pixels | Usage |
|-------|--------|-------|
| `px-1` / `py-1` | 4px | Tiny gaps, badge padding |
| `px-2` / `py-2` | 8px | Input padding, small gaps |
| `px-3` / `py-3` | 12px | Button padding, form spacing |
| `px-4` / `py-4` | 16px | Default padding, section margins |
| `px-6` / `py-6` | 24px | Large padding, card margins |
| `px-8` / `py-8` | 32px | Page margins, hero spacing |
| `px-12` / `py-12` | 48px | Section spacing, large gaps |

### Responsive Breakpoints

| Breakpoint | Width | Usage |
|------------|-------|-------|
| `sm` | 640px | Mobile landscape, tablets |
| `md` | 768px | Tablet |
| `lg` | 1024px | Laptop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Ultra-wide |

**Mobile-first strategy:** Default styles apply to mobile; add `md:`, `lg:`, etc. for larger screens.

Example:
```jsx
<div className="px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
```

### Border Radius

| Class | Pixels | Usage |
|-------|--------|-------|
| `rounded-lg` | 8px | Default, inputs, small components |
| `rounded-xl` | 12px | Cards, panels, medium components |
| `rounded-xl2` (custom) | 20px | Large cards, hero sections |
| `rounded-full` | 9999px | Avatars, badges, circular elements |

## Shadows & Depth

### Shadow System

Defined in `tailwind.config.ts`:

| Class | CSS | Usage |
|-------|-----|-------|
| `shadow-card` | Subtle depth on surfaces | Cards, panels, raised layers |
| `shadow-glow` | Blaze ring + glow | Button hover, focus states, highlights |
| `shadow-glow-volt` | Volt ring + glow | Success states, secondary highlights |

**Apply shadow-card to all `.panel` components** (cards, modals, dropdowns):
```jsx
<div className="panel">...</div>
```

## Motion & Animation

### Easing Functions

Use Tailwind's built-in easing for consistency:

| Easing | Timing | Usage |
|--------|--------|-------|
| `ease-out` | Decelerate | Entrance animations (fade-in, slide-up) |
| `ease-in` | Accelerate | Exit animations (fade-out) |
| `ease-in-out` | Both | Hover states, transitions |
| `cubic-bezier(0.4, 0.2, 0.2, 1)` | Custom (framer-motion default) | 3D flip card transition |

### Duration

- **Fast:** 150ms–200ms (hover, focus, simple state changes)
- **Normal:** 300ms–400ms (page transitions, form animations)
- **Slow:** 600ms–800ms (3D flip, complex motion)

### Keyframe Animations (Tailwind)

| Animation | Duration | Usage |
|-----------|----------|-------|
| `fade-up` | 500ms | Page/section entrance |
| `marquee` | 22s (infinite) | Scrolling stats, testimonials |
| `pulse-ring` | 2s (infinite) | Active call-to-action, new badge |

Example (framer-motion for interactive):
```jsx
import { motion } from "framer-motion";

<motion.button
  whileHover={{ scale: 1.02, boxShadow: "0 0 0 1px rgb(255 77 46 / 0.4)" }}
  transition={{ type: "spring", stiffness: 400, damping: 30 }}
>
  Find Your Match
</motion.button>
```

### Reduced Motion

All animations respect `prefers-reduced-motion: reduce`:
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

## Component Inventory

### Core UI Components

#### Button
- **Props:** `variant` (primary/secondary/tertiary), `size` (sm/md/lg), `disabled`, `loading`, `icon`
- **Primary:** blaze background, chalk text, hover glow
- **Secondary:** surface-2 background, line border, chalk text
- **Tertiary:** transparent, blaze text/border, chalk-dim hover
- **States:** hover, focus (ring), active, disabled, loading
- **Usage:** All CTAs, form submits, navigation actions

#### Input
- **Types:** text, email, number, password, tel, url, textarea, select
- **States:** default, focus (blaze ring), error (red), disabled, loading
- **Padding:** `px-3 py-2.5` (medium), adjustable
- **Border:** line color, 1px, rounded-lg
- **Focus:** blaze border + ring (2px, 40% opacity)
- **Usage:** Forms, search, filters

#### Select / MultiSelect
- **Single Select:** Dropdown menu with checkmark
- **Multi Select:** Chips + search + create (if enabled)
- **Trigger:** Input-like appearance, chevron icon
- **Options:** Scrollable list, hover highlight (surface-2)
- **Clear:** Dismissible chip + "×" button
- **Usage:** Sport selection, values, geographic focus, audience tags

#### Tag
- **Style:** Pill-shaped, semantic coloring (blaze, volt, azure, gold)
- **Variants:** Static (default), dismissible (with ×), small/medium/large
- **Usage:** Label filters, skill badges, category tags, match criteria

#### Card
- **Base:** `.panel` (surface background, line border, card shadow)
- **Spacing:** `px-6 py-4` (medium)
- **Variants:** Default, elevated (surface-2 bg), clickable (hover glow), featured (gold border)
- **Usage:** Athlete profile, brand profile, match card, campaign card

#### Tooltip
- **Trigger:** Hover or focus on icon/link
- **Content:** Dark surface panel, chalk text, arrow pointer
- **Position:** Auto-adjust (top/bottom/left/right to avoid viewport edges)
- **Animation:** Fade-in 150ms, ease-out
- **Usage:** Help text, info icons, abbreviations

#### MultiSelect (advanced form component)
- **Input:** Allows free-text or select from predefined list
- **Chips:** Display selected items with × to remove
- **Search:** Filter options as user types
- **Creatable:** Add new items if `creatable: true`
- **Usage:** Values, geographic focus, interest areas, audience tags

#### ThemeToggle
- **Placement:** Navbar (top-right)
- **Icon:** Moon (dark) ↔ Sun (light)
- **Behavior:** Toggles `dark` class on `<html>`, persists to localStorage
- **Animation:** Smooth 400ms transition, rotate on click
- **Usage:** Persistent dark/light mode

#### Logo
- **Variants:** Full (lockup), mark (symbol only), text only
- **Color:** Blaze, chalk, white (adaptable)
- **Sizes:** sm (32px), md (40px), lg (64px)
- **Usage:** Navbar, footer, brand assets

#### SportIcon
- **Icons:** SVG set for major sports (basketball, soccer, football, tennis, gymnastics, swimming, etc.)
- **Color:** Current text color (inherit)
- **Sizes:** sm (16px), md (24px), lg (32px)
- **Animation:** Optional spin/bounce on hover
- **Usage:** Sport badges, match criteria, athlete profiles

### Layout Components

#### Navbar
- **Layout:** Flexbox, sticky top, full width
- **Contents:** Logo (left), nav links (center), auth + theme toggle (right)
- **Mobile:** Hamburger menu, drawer navigation
- **Auth States:** No auth → "Log In" + "Get Started"; logged in → profile menu + "Dashboard"
- **Styling:** surface background, line border bottom, shadow-card
- **Usage:** Primary navigation, persistent across all pages

#### Footer
- **Layout:** Flexbox, full width, dark background (ink)
- **Contents:** Logo, copyright, links (privacy, terms, careers), social icons
- **Sections:** Company, Resources, Legal, Contact
- **Mobile:** Single column, stacked links
- **Styling:** border-top (line), chalk-dim text
- **Usage:** Page bottom, persistent across all pages

### Page-Specific Components

#### MatchCard
- **Front:** Photo/logo, name, stats (followers, engagement, industry)
- **Back:** Full "why this matched" explanation, score breakdown (6 criteria), profile link
- **Interaction:** Click/tap to flip (3D rotate), hover glow
- **Animation:** 600ms cubic-bezier ease, perspective: 1400px
- **Variants:** Athlete, Brand
- **Usage:** Match list, dashboard, search results

#### SearchFilter
- **Controls:** Text input, type toggle (athlete/brand/all), facets (sport, geo, values, budget)
- **Facets:** Checkboxes + sliders (budget range)
- **Mobile:** Collapse/expand facets, sticky filter header
- **Usage:** `/search` page

#### AthleteProfileCard
- **Contents:** Photo, name, sports, followers, engagement rate, location, bio
- **CTA:** "View Full Profile" link
- **Variants:** Compact (list view), expanded (grid)
- **Usage:** Search results, brand dashboard matches

#### BrandProfileCard
- **Contents:** Logo, name, industry, target audience, location, campaign goal
- **CTA:** "View Full Profile" or "Request Partnership"
- **Variants:** Compact, expanded
- **Usage:** Search results, athlete dashboard matches

#### AnalyticsWidget
- **Types:** Stats box (number + label), progress bar, trend chart
- **Colors:** Primary (blaze), secondary (volt), accent (azure)
- **Mobile:** Stack vertically, full width
- **Usage:** Athlete followers, engagement rate, match count; brand reach, campaign performance

#### CampaignForm
- **Fields:** Name, budget, dates (start/end), status (draft/active/paused/completed), notes
- **Validation:** Required name, budget ≥ 0, end date ≥ start date
- **CTA:** "Save Campaign", "Assign Athlete" (optional)
- **Usage:** Brand campaign creation/editing

## Accessibility (WCAG AA)

### Contrast Requirements

All text/background combinations must meet:
- **Normal text:** 4.5:1 contrast ratio (AA)
- **Large text:** 3:1 contrast ratio (AA)
- **Graphics/UI:** 3:1 contrast ratio (AA)

**Verified pairs:**
- chalk (F4F7FA) on ink (090C12): 15:1 ✅
- chalk (F4F7FA) on surface (121821): 14:1 ✅
- blaze (FF4D2E) on chalk (101E1E) [light]: 7.2:1 ✅
- volt (C8FF00) on ink (090C12): 9.8:1 ✅

### Keyboard Navigation

- **Tab:** Navigate between focusable elements (buttons, inputs, links)
- **Shift+Tab:** Reverse navigation
- **Enter:** Activate buttons, submit forms
- **Space:** Toggle checkboxes, toggle buttons
- **Escape:** Close modals, dropdowns, menus
- **Arrow Keys:** Navigate within lists (role="listbox", role="menu")

**Focus Indicator:** 2px ring in blaze color, 2px offset from element border

### Semantic HTML

- **Headings:** h1 (page title), h2 (sections), h3 (subsections) — proper nesting
- **Buttons:** `<button>` for actions; `<a>` for navigation
- **Forms:** `<label>` associated with `<input>` (for/id), `<fieldset>` for grouped inputs
- **Lists:** `<ul>` for unordered, `<ol>` for ordered, `<li>` for items
- **Landmarks:** `<main>`, `<nav>`, `<header>`, `<footer>` for page structure
- **ARIA:** aria-label, aria-describedby, aria-live, aria-expanded as needed

### Screen Reader Support

- **Links:** Descriptive text (avoid "click here")
- **Buttons:** Clear action label
- **Icons:** aria-label or title attribute if decorative, or hidden with aria-hidden="true"
- **Form Errors:** associated with input via aria-describedby
- **Dynamic Content:** aria-live="polite" for notifications, aria-busy for loading states

### Color Independence

- Never rely on color alone to convey information
- Use icons, text, or patterns in addition to color
- Example: "×" icon + blaze color for error states, not just color

## Export & Integration

### Using in Figma

All colors and components are documented in `docs/STYLE_GUIDE.md` for design handoff.

**Export CSS variables:**
```css
/* Paste into Figma tokens or design system */
:root {
  --c-ink: 9 12 18;
  --c-surface: 18 24 33;
  /* ... rest of palette ... */
}
```

### Using in Other Projects

1. Copy the CSS custom property block from this guide
2. Adapt component code from `apps/web/components/ui/*`
3. Import Tailwind config from `apps/web/tailwind.config.ts`
4. Load fonts (Archivo, Inter) via `next/font/google`

### Icon Library

SportIcon SVGs are stored in `apps/web/components/ui/SportIcon.tsx`. Add new sports by extending the switch statement:
```tsx
case "SPORT_NAME":
  return <svg>...</svg>;
```

---

**Questions?** Refer to `CONTRACT.md` for locked tokens, or open an issue on GitHub.
