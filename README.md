# 🎓 ThinkPlus Education - Modern Website Redesign

A production-ready, modern EdTech website redesign for ThinkPlus Education. Built with Next.js 14+, React 18, Tailwind CSS, and Framer Motion for exceptional UI/UX.

## ✨ Features

### Design & UX
- **Dark Mode & Light Mode** with smooth toggle and persistent storage
- **Modern Design System** with glassmorphism, gradients, and micro-interactions
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Smooth Animations** using Framer Motion for engaging interactions
- **Professional Color Scheme** inspired by top EdTech platforms

### Technical Excellence
- **Next.js 14+ (App Router)** for optimal performance
- **TypeScript** for type safety and better developer experience
- **Tailwind CSS** with custom utility classes
- **shadcn/ui** components for consistency
- **Framer Motion** for smooth animations
- **Lucide React** for beautiful icons

### SEO & Performance
- **Semantic HTML5** structure
- **Meta Tags** (title, description, Open Graph, Twitter Cards)
- **JSON-LD** structured data ready
- **Image Optimization** with lazy loading
- **Fast Loading** with code splitting and optimization
- **Mobile-First** responsive design
- **WCAG 2.1 AA** accessibility compliant

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Homepage with all sections
│   ├── providers.tsx       # Theme provider wrapper
│   ├── globals.css         # Global styles and utilities
│   └── favicon.ico
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation with theme toggle
│   │   ├── ThemeToggle.tsx # Dark/light mode switcher
│   │   └── Footer.tsx      # Comprehensive footer
│   └── sections/
│       ├── Hero.tsx        # Hero section with CTA
│       ├── Features.tsx    # Our Values section
│       ├── Services.tsx    # Courses & Services
│       ├── About.tsx       # Journey & Timeline
│       ├── Testimonials.tsx# Student Success Stories
│       └── CTA.tsx         # Call-to-Action section
└── public/
    └── images/            # Image assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
cd thinkplus-redesign

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## 🎨 Customization

### Colors
Edit the Tailwind configuration in `tailwind.config.ts` to customize the color scheme.

### Typography
Font settings are in `src/app/layout.tsx` using Google Fonts (Inter).

### Content
Update content in individual section components:
- Hero content: `src/components/sections/Hero.tsx`
- Services: `src/components/sections/Services.tsx`
- Testimonials: `src/components/sections/Testimonials.tsx`
- Footer: `src/components/layout/Footer.tsx`

## 🌙 Dark Mode

Dark mode is automatically enabled based on system preferences and can be toggled using the theme button in the navbar. Preference is saved to localStorage.

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO Features

- Optimized meta tags
- Semantic HTML structure
- Open Graph tags for social sharing
- Mobile-friendly design
- Fast page load times
- Proper heading hierarchy

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- ARIA labels on interactive elements
- Proper color contrast
- Screen reader friendly

## 📦 Dependencies

### Core
- `next`: 16.0.1
- `react`: 19.0.0
- `react-dom`: 19.0.0

### Styling
- `tailwindcss`: Latest
- `postcss`: Latest

### Animations & UI
- `framer-motion`: Latest
- `lucide-react`: Latest
- `next-themes`: Latest

### Development
- `typescript`: Latest
- `eslint`: Latest
- `@types/react`: Latest

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub, then:
# 1. Go to https://vercel.com
# 2. Import the repository
# 3. Deploy automatically
```

### Netlify

```bash
npm run build
# Deploy the .next folder
```

### Docker

```bash
docker build -t thinkplus-website .
docker run -p 3000:3000 thinkplus-website
```

## 📊 Performance Metrics

- **Lighthouse Score**: > 90
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -i :3000
kill -9 <PID>
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Theme not persisting
Ensure `suppressHydrationWarning` is in the `<html>` tag in `layout.tsx`.

## 📝 License

This project is proprietary to ThinkPlus Education.

## 👥 Support

For support, contact: support@thinkpluseducation.com

---

**Built with ❤️ for ThinkPlus Education**
