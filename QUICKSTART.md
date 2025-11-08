# ⚡ Quick Start Guide

## 🚀 Get Running in 2 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
```
http://localhost:3000
```

Done! 🎉

---

## 📝 Common Tasks

### Edit Homepage Content
File: `src/app/page.tsx`

### Edit Navbar
File: `src/components/layout/Navbar.tsx`

### Edit Hero Section
File: `src/components/sections/Hero.tsx`

### Edit Services
File: `src/components/sections/Services.tsx`

### Edit Testimonials
File: `src/components/sections/Testimonials.tsx`

### Edit Footer
File: `src/components/layout/Footer.tsx`

### Change Colors
File: `tailwind.config.ts`

### Change Fonts
File: `src/app/layout.tsx`

---

## 🎨 Customization

### Update Site Title & Description
Edit `src/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Title",
  description: "Your description",
};
```

### Change Primary Color
Edit `tailwind.config.ts`:
```typescript
colors: {
  indigo: { /* your colors */ }
}
```

### Add New Section
1. Create file: `src/components/sections/YourSection.tsx`
2. Add to `src/app/page.tsx`

---

## 🚀 Deploy

### Vercel
```bash
git push origin main
# Deploy via https://vercel.com
```

### Netlify
```bash
npm run build
# Deploy .next folder
```

### Local Production Build
```bash
npm run build
npm run start
```

---

## 🐛 Troubleshooting

### Port 3000 in use?
```bash
lsof -i :3000
kill -9 <PID>
```

### Build error?
```bash
rm -rf .next
npm run build
```

### Theme not working?
Ensure `suppressHydrationWarning` in `<html>` tag

---

## 📚 Learn More

- [README.md](./README.md) - Full documentation
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Development guide
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Project details

---

**Happy coding! 🚀**
