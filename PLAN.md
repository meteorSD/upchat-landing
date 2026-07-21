# Upchat Landing Page Implementation Plan

## Project Overview

**Product**: Upchat - AI agent tools platform targeting developers/builders  
**Tech Stack**: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS  
**Languages**: Bilingual EN (default) + FR with language switching  
**Design**: Vercel/OpenAI inspired - clean, minimal, professional  

---

## 1. Project Scaffolding

### Initial Setup Command
```bash
npx create-next-app@latest upchat-landing --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### Additional Dependencies
```bash
# Core dependencies
npm install next-intl clsx class-variance-authority

# Development dependencies
npm install -D @types/node
```

---

## 2. Tech Stack & Architecture Decisions

### Core Stack
- **Next.js 14** with App Router for modern React patterns
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling with custom design system
- **next-intl** for internationalization (clean, Next.js optimized)

### Architecture Choices
- **Static Generation (SSG)** - Perfect for marketing site, great SEO/performance
- **Component-first design** - Reusable, maintainable components
- **CSS-in-JS alternatives avoided** - Tailwind provides sufficient styling power
- **No external image dependencies** - CSS/HTML mockups only
- **Local storage for language preference** - Simple, no backend required

---

## 3. Internationalization Strategy

### Implementation: next-intl
- **Routing**: Prefix-based (`/` for EN, `/fr` for FR)
- **Messages**: JSON files in `messages/` directory
- **Language detection**: Accept-Language header + localStorage persistence
- **Switching**: Dedicated language switcher component in header

### File Structure
```
messages/
├── en.json          # English translations
├── fr.json          # French translations
└── index.ts         # Type definitions

src/
├── i18n/
│   ├── config.ts    # i18n configuration
│   └── request.ts   # Server-side i18n setup
```

### Language Persistence
```typescript
// Custom hook for language switching with localStorage
const useLanguageSwitch = () => {
  // Store preference in localStorage
  // Update URL pathname
  // Maintain current scroll position
}
```

---

## 4. Project Structure

```
upchat-landing/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx          # Root layout with i18n
│   │   │   ├── page.tsx            # Landing page
│   │   │   └── globals.css         # Global styles + design tokens
│   │   ├── favicon.ico
│   │   └── layout.tsx              # App-level layout
│   ├── components/
│   │   ├── ui/                     # Base components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   └── language-switcher.tsx
│   │   ├── sections/               # Page sections
│   │   │   ├── header.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── social-proof.tsx
│   │   │   ├── features.tsx
│   │   │   ├── how-it-works.tsx
│   │   │   ├── pricing.tsx
│   │   │   ├── faq.tsx
│   │   │   └── footer.tsx
│   │   └── mockups/                # CSS/HTML product demos
│   │       ├── agent-interface.tsx
│   │       ├── code-editor.tsx
│   │       └── chat-interface.tsx
│   ├── lib/
│   │   ├── utils.ts                # Utility functions
│   │   └── constants.ts            # App constants
│   └── i18n/
│       ├── config.ts
│       └── request.ts
├── messages/
│   ├── en.json
│   ├── fr.json
│   └── index.ts
├── public/
│   └── (minimal assets only)
├── tailwind.config.ts              # Custom design system
├── next.config.js                  # i18n configuration
└── PLAN.md                         # This file
```

---

## 5. Design System & Tokens

### Color Palette
```css
/* CSS Custom Properties in globals.css */
:root {
  /* Neutrals */
  --color-white: #ffffff;
  --color-canvas: #fafafa;          /* Near-white background */
  --color-text: #171717;            /* Near-black text */
  --color-text-muted: #525252;     /* Secondary text */
  --color-border: #e5e5e5;         /* Subtle borders */
  
  /* Accent */
  --color-blue: #0070f3;            /* Links, focus, badges */
  --color-blue-light: #3291ff;     /* Hover states */
  
  /* Interactive */
  --color-button-primary: #000000;  /* Black CTAs */
  --color-button-hover: #1a1a1a;   /* Slightly lighter on hover */
}
```

### Typography Scale
```css
/* Tailwind config extensions */
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  display: ['Inter', 'system-ui', 'sans-serif'], /* Compressed headlines */
}

fontSize: {
  'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
  'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
  'display-md': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
}
```

### Spacing System
- **Vast whitespace**: Liberal use of py-16, py-20, py-24 for sections
- **Component spacing**: Consistent gap-6, gap-8 for content groups
- **Container**: max-w-6xl with proper horizontal padding

### Component Patterns
```typescript
// Button variants using class-variance-authority
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-black text-white hover:bg-gray-800",
        secondary: "bg-white text-black border border-gray-200 hover:bg-gray-50",
        link: "text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4 text-sm", 
        lg: "h-11 px-8 text-base",
      }
    }
  }
)
```

---

## 6. Content Sections Breakdown

### 1. Header (Sticky)
- **Logo**: Text-based "Upchat" with simple styling
- **Navigation**: Product, Features, Pricing, Docs
- **Actions**: Language switcher + "Get Started" CTA
- **Behavior**: Sticky with subtle backdrop blur

### 2. Hero Section
- **Headline**: "Build powerful AI agents for any workflow"
- **Subhead**: Developer-focused value proposition
- **CTAs**: Primary "Start Building" + Secondary "View Demo"
- **Visual**: CSS-based agent interface mockup (terminal + chat hybrid)

### 3. Social Proof
- **Format**: Logo strip with company names
- **Content**: "Trusted by developers at:" + 6-8 placeholder company names
- **Style**: Subtle, not overwhelming

### 4. Features Section
- **Layout**: 3x2 grid with icon + title + description
- **Features**:
  1. **Multi-Agent Orchestration** - Coordinate multiple AI agents
  2. **Custom Skills System** - Extend agent capabilities
  3. **Multi-Channel Chat** - Deploy across platforms
  4. **Developer-First Tools** - Built for technical teams
  5. **No-Code Integration** - Visual workflow builder
  6. **Enterprise Ready** - Security and compliance built-in

### 5. How It Works
- **Format**: 3-step process with mockups
- **Steps**:
  1. **Create Agents** - Visual agent builder mockup
  2. **Define Skills** - Code editor with skills configuration
  3. **Deploy Everywhere** - Multi-channel deployment diagram
- **Mockups**: Pure CSS/HTML, no external images required

### 6. Pricing
- **Tiers**: Free, Pro ($29/mo), Enterprise (Contact)
- **Features**: Clear feature comparison table
- **Highlight**: Pro tier as "most popular"
- **Note**: "Pricing simulation - not real billing"

### 7. FAQ
- **Format**: Single column, expandable items
- **Questions**: 6-8 developer-focused questions about features, usage, support
- **Implementation**: Simple show/hide with smooth animations

### 8. Final CTA + Footer
- **CTA Section**: "Ready to build?" + signup form mockup
- **Footer**: Simple links, legal, social placeholders

---

## 7. Implementation Approach

### Development Phases
1. **Setup & Configuration** (scaffolding, i18n, design system)
2. **Core Components** (UI primitives, layout components) 
3. **Section Implementation** (header → hero → features → etc.)
4. **Polish & Optimization** (animations, responsive, a11y)
5. **Testing & Verification** (i18n, responsive, performance)

### Animation Strategy
- **Prefer CSS animations** over JavaScript libraries
- **Scroll-triggered reveals** using CSS `view-timeline` or minimal Intersection Observer
- **Micro-interactions**: Hover states, focus rings, smooth transitions
- **Performance-first**: GPU-accelerated transforms only

### Responsive Strategy
- **Mobile-first Tailwind** breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)
- **Container queries** for component-level responsiveness where beneficial
- **Typography scaling**: Smaller display fonts on mobile
- **Touch-friendly**: Larger tap targets, appropriate spacing

---

## 8. Key Assumptions

1. **Target audience** is technical (developers/builders) - we can use technical language
2. **No real backend integration** needed - all interactions are mockups/simulations
3. **Performance prioritized** over elaborate animations - clean and fast loading
4. **SEO important** - proper meta tags, semantic HTML, good Core Web Vitals
5. **Accessibility baseline** - WCAG 2.1 AA compliance for color contrast, keyboard nav
6. **Modern browser support** - Latest 2 versions of major browsers (no IE11)
7. **Company logo placeholders** acceptable - no need for real logos/partnerships
8. **Content can be developer-focused** - technical terms and concepts are appropriate

---

## 9. Risk Assessment

### Technical Risks
- **i18n complexity**: next-intl learning curve → Mitigate with thorough documentation
- **CSS mockup complexity**: Creating realistic interfaces without images → Keep simple, focus on structure over pixel-perfect details
- **Performance with animations**: Too many animations impacting Core Web Vitals → Limit to essential animations, test on low-end devices

### Content Risks  
- **Translation accuracy**: Auto-translated FR content may be poor → Plan for native speaker review
- **Technical messaging**: May not resonate with broader audience → Keep focused on developer audience as specified

### Design Risks
- **Vercel/OpenAI similarity**: Too close to existing designs → Ensure sufficient differentiation while maintaining inspiration
- **Mobile experience**: Desktop-first mockups may not translate well → Design mobile-first, enhance for desktop

### Timeline Risks
- **Scope creep**: Additional features during development → Stick to planned sections, document future enhancements separately
- **Polish vs deadline**: Over-engineering interactions → Focus on core functionality first, enhance iteratively

---

## 10. Verification Commands

### Development Server
```bash
npm run dev
# Verify: localhost:3000 loads correctly
# Verify: /fr routes work correctly
# Verify: Language switcher functions
```

### Build & Production Test
```bash
npm run build
npm start
# Verify: Static generation successful
# Verify: No build errors
# Verify: Production performance metrics
```

### Code Quality
```bash
npm run lint
npm run type-check  # If added to package.json
# Verify: No TypeScript errors
# Verify: ESLint passes
```

### Accessibility Testing
```bash
# Manual verification:
# - Tab navigation works through all interactive elements
# - Screen reader compatibility (test with browser screen reader)
# - Color contrast meets WCAG AA (use browser dev tools)
# - Focus indicators visible and appropriate
```

### Cross-browser Testing
- **Chrome/Safari/Firefox**: Layout consistency
- **Mobile devices**: Responsive behavior
- **Slow connections**: Loading performance

### i18n Verification
- **URL routing**: `/` (EN) and `/fr` work correctly
- **Language switcher**: Preserves current page, updates content
- **Content**: All user-visible strings translated
- **Persistence**: Language choice remembered across sessions

---

## 11. Ready to Build Checklist

### Prerequisites ✓
- [ ] Empty workspace confirmed
- [ ] Plan documented and reviewed
- [ ] Tech stack decisions finalized
- [ ] Design system tokens defined

### Phase 1: Foundation
- [ ] Run create-next-app with specified flags
- [ ] Install additional dependencies (next-intl, class-variance-authority, clsx)
- [ ] Configure next-intl in next.config.js
- [ ] Set up i18n routing structure
- [ ] Create base message files (en.json, fr.json)
- [ ] Configure Tailwind with custom design tokens
- [ ] Set up globals.css with design system variables

### Phase 2: Core Components  
- [ ] Build UI primitives (Button, Card, Badge)
- [ ] Create Language Switcher component
- [ ] Build layout components (Header, Footer)
- [ ] Test i18n integration with sample content

### Phase 3: Content Sections
- [ ] Implement Hero section with agent mockup
- [ ] Build Social Proof component
- [ ] Create Features grid
- [ ] Develop How It Works with CSS mockups
- [ ] Build Pricing table
- [ ] Create FAQ accordion
- [ ] Implement Final CTA section

### Phase 4: Polish & Launch
- [ ] Add micro-animations and hover states  
- [ ] Optimize responsive behavior
- [ ] Test accessibility compliance
- [ ] Verify i18n completeness
- [ ] Performance audit and optimization
- [ ] Cross-browser testing
- [ ] Final build and deployment verification

---

## Next Steps

This plan is complete and ready for implementation. The next action is to run the scaffolding command and begin Phase 1: Foundation setup.

**Estimated Timeline**: 2-3 days for full implementation with polish
**Confidence Level**: High - well-defined scope with proven technologies

---

## Build notes

Implemented by OpenCode (plan + scaffold + sections), with Hermes post-build fixes:

1. **next-intl locale binding** — added `setRequestLocale(locale)` in `[locale]/layout.tsx` and `page.tsx`; pass `locale` into `NextIntlClientProvider` so `/fr` serves French messages (was incorrectly rendering EN).
2. **Root redirect** — middleware lives at `src/middleware.ts` (Next.js src-dir); `/` → `307 /en` with `NEXT_LOCALE` cookie.
3. **Next 16 params** — `params` typed/awaited as `Promise<{locale:string}>`; `generateStaticParams` for `en`/`fr`.
4. **Design polish** — removed emoji icons from features/how-it-works; light agent mock with shadow-as-border; hero mock light (not dark terminal rainbow).
5. **i18n request config** — uses `requestLocale` + `hasLocale` per next-intl v4.

Verified:
- `npm run build` OK (SSG `/en`, `/fr`)
- `/` → 307 `/en`
- `/fr` hero: "Créez des agents IA puissants…"
- Browser snapshot EN/FR + vision check (light Vercel-like)
