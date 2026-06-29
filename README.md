# 🚀 Alex Rivera — Developer Portfolio

A modern, high-performance personal portfolio website built with Next.js 14, Tailwind CSS, and Framer Motion. Features a dark cyberpunk aesthetic with pink accent color, particle animations, and smooth interactions.

![Portfolio Preview](public/images/preview.png)

## ✨ Features

- **Next.js 14** with App Router
- **Tailwind CSS** with custom design system
- **Framer Motion** animations
- **TypeScript** throughout
- **Particle.js** animated background
- **Custom cursor** effect
- **Scroll progress** indicator
- **Project filtering** by category
- **Animated skill bars**
- **Timeline experience** section
- **Contact form** (EmailJS ready)
- **SEO optimized** with metadata
- **Mobile responsive**
- **Vercel optimized**

---

## 📁 Folder Structure

```
/portfolio
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   └── page.tsx            # Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx          # Fixed nav with active section detection
│   ├── ScrollProgress.tsx  # Top progress bar
│   ├── CustomCursor.tsx    # Custom mouse cursor
│   ├── ParticleBackground.tsx  # Canvas particle animation
│   └── SectionWrapper.tsx  # Consistent section layout
├── sections/
│   ├── Hero.tsx            # Hero with typewriter animation
│   ├── About.tsx           # Bio + stats + code snippet
│   ├── Skills.tsx          # Animated skill bars by category
│   ├── Projects.tsx        # Filterable project cards
│   ├── Experience.tsx      # Vertical timeline
│   ├── Contact.tsx         # Contact info + form
│   └── Footer.tsx          # Footer with back-to-top
├── data/
│   ├── projects.json       # ← Edit this to add/update projects
│   └── skills.json         # ← Edit this to update skills
├── styles/
│   └── globals.css         # Global styles, CSS variables, utilities
├── public/
│   └── images/             # Your photos and project screenshots
├── next.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

## 🛠️ Local Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# Visit http://localhost:3000
```

---

## 🌐 Deploy on Vercel

### Method 1: GitHub + Vercel (Recommended)

```bash
# 1. Initialize Git repo
git init
git add .
git commit -m "Initial portfolio commit"

# 2. Create GitHub repo
# Go to github.com → New repository → "my-portfolio"

# 3. Push to GitHub
git remote add origin https://github.com/yourusername/my-portfolio.git
git branch -M main
git push -u origin main
```

Then:
1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Import Project"** → Connect GitHub
3. Select your `my-portfolio` repository
4. Click **"Deploy"** — Vercel auto-detects Next.js!
5. Your site is live at `https://my-portfolio.vercel.app`

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Custom Domain

1. In Vercel dashboard → Project → **Settings → Domains**
2. Add your domain (e.g., `alexrivera.dev`)
3. Update DNS records as instructed by Vercel

---

## ✏️ Customization Guide

### 1. Personal Information

Update your name, title, and bio across these files:

**`sections/Hero.tsx`** — Name, bio, social links:
```tsx
// Change "Alex Rivera" to your name
<span className="text-white">Alex</span>
<span className="gradient-text">Rivera</span>

// Update social links
{ icon: FiGithub, href: 'https://github.com/YOURUSERNAME', label: 'GitHub' },
{ icon: FiLinkedin, href: 'https://linkedin.com/in/YOURUSERNAME', label: 'LinkedIn' },
{ icon: FiMail, href: 'mailto:YOUR@EMAIL.COM', label: 'Email' },
```

**`sections/About.tsx`** — Bio text and code snippet:
```tsx
// Update the developer object in the code snippet
<p className="pl-4">name: "Your Name",</p>
<p className="pl-4">location: "Your City 🌍",</p>
```

**`sections/Contact.tsx`** — Contact details:
```tsx
{ label: 'Email', value: 'your@email.com', href: 'mailto:your@email.com' },
{ label: 'GitHub', value: 'github.com/yourusername', href: '...' },
```

**`app/layout.tsx`** — SEO metadata:
```tsx
export const metadata = {
  title: 'Your Name — Your Title',
  description: 'Your description...',
}
```

### 2. Add Your Photo

Replace the placeholder with your actual photo:

```bash
# Add your photo to:
public/images/photo.jpg
```

Then in `sections/Hero.tsx`, replace the placeholder div with:
```tsx
import Image from 'next/image'

// Replace the placeholder div with:
<Image
  src="/images/photo.jpg"
  alt="Alex Rivera"
  fill
  className="object-cover"
  priority
/>
```

### 3. Theme Colors

Change the pink accent color in `tailwind.config.mjs`:

```js
colors: {
  pink: {
    DEFAULT: '#ff2e88',  // ← Change this
    light: '#ff6bb5',
    dark: '#cc1f6a',
  },
}
```

Also update CSS variables in `styles/globals.css`:
```css
:root {
  --pink: #ff2e88;  /* ← Change this */
  --pink-glow: rgba(255, 46, 136, 0.25);
}
```

---

## 📝 Adding New Projects

Edit `data/projects.json`. Simply add a new object to the array:

```json
{
  "id": 7,
  "title": "Your Project Name",
  "description": "Short description of what this project does and the problem it solves.",
  "image": "/images/projects/your-project.jpg",
  "technologies": ["React", "Node.js", "MongoDB"],
  "category": "fullstack",
  "github": "https://github.com/yourusername/your-project",
  "demo": "https://your-project.vercel.app",
  "featured": false
}
```

**Categories available:** `fullstack`, `blockchain`, `mobile`, `backend`

**To add a new category:**
1. Add to the `categories` array in `sections/Projects.tsx`
2. Use that category value in your project's `"category"` field

**Project images:**
- Add to `public/images/projects/your-project.jpg`
- Recommended size: `800×450px`
- Then update the `"image"` field in projects.json

---

## 🎯 Updating Skills

Edit `data/skills.json`:

```json
{
  "frontend": [
    { "name": "Vue.js", "icon": "SiVuedotjs", "level": 85 }
  ]
}
```

Icon names come from `react-icons/si`. Browse at [react-icons.github.io/react-icons/icons/si](https://react-icons.github.io/react-icons/icons/si/).

To add a new icon, also import it in `sections/Skills.tsx`:
```tsx
import { SiVuedotjs } from 'react-icons/si'

const iconMap = {
  SiVuedotjs,  // ← Add here
  // ...existing icons
}
```

---

## 📧 Setting Up Contact Form

The form is pre-built. To make it functional:

### Option A: EmailJS (Free, no backend needed)

```bash
npm install @emailjs/browser
```

1. Create account at [emailjs.com](https://www.emailjs.com)
2. Create a Service and Template
3. Update `sections/Contact.tsx`:

```tsx
import emailjs from '@emailjs/browser'

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setStatus('sending')
  
  await emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    form,
    'YOUR_PUBLIC_KEY'
  )
  
  setStatus('sent')
}
```

### Option B: Resend (Modern email API)

```bash
npm install resend
```

Create `app/api/contact/route.ts` and use the Resend API.

---

## 🎨 Color Palette Reference

| Token | Hex | Usage |
|-------|-----|-------|
| Pink | `#ff2e88` | Primary accent, CTAs, highlights |
| Pink Light | `#ff6bb5` | Gradient ends, hover states |
| Pink Dark | `#cc1f6a` | Button hover darken |
| Background | `#080810` | Page background |
| Card | `#0d0d1a` | Glass card background |
| Border | `#1a1a2e` | Subtle borders |

---

## 🚀 Performance Tips

- Add real project screenshots (optimized WebP, 800×450px)
- Replace photo placeholder with actual photo
- Use `next/image` for all images (auto-optimization)
- Run `npm run build` before deploying to check bundle size
- Enable Vercel Analytics in dashboard for insights

---

## 📱 Responsive Breakpoints

| Size | Width | Layout |
|------|-------|--------|
| Mobile | < 640px | Single column, hamburger nav |
| Tablet | 640–1024px | 2 columns where applicable |
| Desktop | > 1024px | Full layout, 2–3 columns |

---

## 🔧 Scripts

```bash
npm run dev      # Development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

---

## 📄 License

MIT — Free to use and customize for your personal portfolio.

---

Built with ❤️ using Next.js, Tailwind CSS, and React Icons.
