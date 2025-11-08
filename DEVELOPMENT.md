# 🛠️ Development Guide - ThinkPlus Website

## Project Overview

This is a modern, production-ready EdTech website built with Next.js 14+, React 18, Tailwind CSS, and Framer Motion. The site features a responsive design with dark mode support, smooth animations, and comprehensive SEO optimization.

## Tech Stack

### Frontend Framework
- **Next.js 16.0.1** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5** - Type safety

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion 12.23.24** - Animation library
- **Lucide React 0.553.0** - Icon library
- **next-themes 0.4.6** - Theme management

### Development Tools
- **ESLint 9** - Code linting
- **Babel React Compiler** - Optimized React compilation

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── providers.tsx        # Theme provider
│   ├── globals.css          # Global styles
│   └── favicon.ico
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── ThemeToggle.tsx  # Dark/light mode toggle
│   │   └── Footer.tsx       # Footer
│   └── sections/
│       ├── Hero.tsx         # Hero section
│       ├── Features.tsx     # Values section
│       ├── Services.tsx     # Courses section
│       ├── About.tsx        # Journey/Timeline
│       ├── Testimonials.tsx # Success stories
│       └── CTA.tsx          # Call-to-action
└── public/
    ├── sitemap.xml
    └── robots.txt
```

## Component Architecture

### Layout Components

**Navbar.tsx**
- Fixed navigation with scroll detection
- Mobile hamburger menu
- Theme toggle button
- Responsive design

**ThemeToggle.tsx**
- Dark/light mode switcher
- Persistent storage via localStorage
- Smooth transitions

**Footer.tsx**
- Company information
- Service links
- Contact details
- Social media links

### Section Components

**Hero.tsx**
- Eye-catching hero with animated elements
- Value proposition
- CTA buttons
- Floating achievement card

**Features.tsx**
- Four core values displayed as cards
- Hover effects and animations
- Icon-based design

**Services.tsx**
- Course offerings (CAT, IPMAT, CLAT, IQ+)
- Career counselling section
- Responsive grid layout

**About.tsx**
- Timeline of company milestones
- Statistics section
- Journey visualization

**Testimonials.tsx**
- Student success stories
- Star ratings
- Achievement statistics

**CTA.tsx**
- Call-to-action section
- Limited-time offer badge
- Trust indicators

## Styling System

### Color Palette

**Light Mode**
- Primary: Indigo (#6366f1) to Purple (#8b5cf6)
- Background: White (#ffffff)
- Text: Dark Gray (#111827)

**Dark Mode**
- Primary: Indigo (#4f46e5) to Purple (#7c3aed)
- Background: Slate-950 (#030712)
- Text: Light Gray (#f1f5f9)

### Custom Utilities (globals.css)

```css
.glass-effect      /* Glassmorphism effect */
.gradient-text     /* Gradient text */
.btn-primary       /* Primary button */
.btn-secondary     /* Secondary button */
.section-padding   /* Section padding */
.max-w-container   /* Max width container */
```

## Animation Patterns

### Framer Motion Usage

**Container Variants**
```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};
```

**Item Variants**
```typescript
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};
```

### Scroll Animations

Components use `whileInView` to trigger animations when scrolling into view:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

## Development Workflow

### Local Development

```bash
# Start dev server
npm run dev

# Open browser
open http://localhost:3000
```

### Making Changes

1. **Edit Components**: Modify files in `src/components/`
2. **Update Styles**: Edit `src/app/globals.css` or use Tailwind classes
3. **Add Sections**: Create new files in `src/components/sections/`
4. **Update Homepage**: Modify `src/app/page.tsx` to include new sections

### Hot Reload

Changes are automatically reflected in the browser thanks to Next.js hot module replacement.

## Adding New Sections

### Step 1: Create Component

Create a new file in `src/components/sections/YourSection.tsx`:

```typescript
'use client';

import { motion } from 'framer-motion';

export function YourSection() {
  return (
    <section className="section-padding">
      <div className="max-w-container">
        {/* Your content */}
      </div>
    </section>
  );
}
```

### Step 2: Add to Homepage

Update `src/app/page.tsx`:

```typescript
import { YourSection } from '@/components/sections/YourSection';

export default function Home() {
  return (
    <main>
      {/* ... other sections ... */}
      <YourSection />
      {/* ... */}
    </main>
  );
}
```

## Theme Implementation

### How Dark Mode Works

1. **Provider Setup** (`src/app/providers.tsx`)
   - Uses `next-themes` for theme management
   - Supports system preference detection

2. **HTML Attribute**
   - `suppressHydrationWarning` prevents hydration mismatch
   - Theme class applied to `<html>` element

3. **Tailwind Classes**
   - Use `dark:` prefix for dark mode styles
   - Example: `bg-white dark:bg-slate-950`

### Customizing Theme

Edit `src/app/layout.tsx`:

```typescript
<ThemeProvider attribute="class" defaultTheme="light" enableSystem>
```

## Performance Optimization

### Image Optimization
- Use Next.js `Image` component for automatic optimization
- Implement lazy loading with `loading="lazy"`

### Code Splitting
- Components are automatically code-split by Next.js
- Dynamic imports for heavy components

### CSS Optimization
- Tailwind CSS purges unused styles in production
- Custom utilities are tree-shaken

## SEO Best Practices

### Meta Tags
- Title and description in `layout.tsx`
- Open Graph tags for social sharing
- Twitter Card tags

### Semantic HTML
- Proper heading hierarchy (H1, H2, H3)
- Semantic elements (`<nav>`, `<section>`, `<article>`)
- ARIA labels for accessibility

### Structured Data
- JSON-LD ready in metadata
- Schema.org markup support

## Accessibility

### WCAG 2.1 AA Compliance

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Color Contrast**: Meets WCAG AA standards
- **ARIA Labels**: Buttons and interactive elements have proper labels
- **Focus Indicators**: Visible focus states on all interactive elements

### Testing Accessibility

```bash
# Use browser DevTools
# 1. Open DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Run accessibility audit
```

## Building for Production

### Build Process

```bash
npm run build
```

This creates an optimized production build in `.next/` directory.

### Build Output

- Static pages are pre-rendered
- Dynamic routes are server-rendered
- Assets are minified and optimized

## Deployment

### Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Deploy via Vercel dashboard
# https://vercel.com/new
```

### Netlify

```bash
npm run build
# Deploy .next folder
```

### Docker

```bash
docker build -t thinkplus .
docker run -p 3000:3000 thinkplus
```

## Troubleshooting

### Issue: Port 3000 in use

```bash
lsof -i :3000
kill -9 <PID>
```

### Issue: Build fails

```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Theme not persisting

Ensure `suppressHydrationWarning` is in `<html>` tag.

### Issue: Animations not smooth

Check browser DevTools Performance tab for bottlenecks.

## Performance Metrics

### Target Metrics

- **Lighthouse Score**: > 90
- **FCP**: < 1.5s
- **LCP**: < 2.5s
- **CLS**: < 0.1

### Monitoring

Use Google PageSpeed Insights:
```
https://pagespeed.web.dev/
```

## Git Workflow

### Commit Messages

```
feat: Add new testimonials section
fix: Fix dark mode toggle bug
docs: Update README
style: Format code
refactor: Reorganize components
```

### Branch Naming

```
feature/new-section
bugfix/theme-issue
docs/update-readme
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [TypeScript](https://www.typescriptlang.org)

## Support

For issues or questions, contact: support@thinkpluseducation.com

---

**Last Updated**: November 8, 2024
