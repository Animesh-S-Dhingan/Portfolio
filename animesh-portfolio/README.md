# Animesh S. Dhingan — Portfolio

**Backend Developer | AI Enthusiast**
Built with React 18 + Tailwind CSS + Vite

---

## 🚀 Quick Start

```bash
# 1. Clone / extract the project
cd animesh-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# Opens at http://localhost:3000
```

## 📦 Build for Production

```bash
npm run build
# Output in /dist
npm run preview  # Preview production build locally
```

## 🗂️ Project Structure

```
animesh-portfolio/
├── index.html                  # Entry HTML + SEO meta tags
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── resume.pdf              ← Drop your resume PDF here
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root component
    ├── index.css               # Global styles + design tokens
    ├── data/
    │   └── portfolioData.js    ← Edit this to update all content
    ├── hooks/
    │   └── index.js            # useTheme, useScrollReveal, useTypingEffect, useActiveSection
    └── components/
        ├── Navbar.jsx          # Sticky nav + dark/light toggle
        ├── Hero.jsx            # Hero section with typing animation
        └── index.jsx           # About, Skills, Experience, Projects,
                                #   Education, Certifications, Contact, Footer
```

## ✏️ Updating Content

All portfolio content lives in one file:

```
src/data/portfolioData.js
```

Edit the exported objects:
- `personal` — name, email, links, tagline
- `about` — bio paragraphs, highlights
- `skills` — skill categories + proficiency levels
- `experience` — work history
- `projects` — project cards
- `education` — degrees
- `certifications` — certificates

## 📄 Adding Your Resume

Drop your PDF file as:
```
public/resume.pdf
```

The Resume button in the Navbar and Contact section will automatically link to it.

## 🎨 Color Palette

| Token         | Value     | Usage                    |
|---------------|-----------|--------------------------|
| Accent Teal   | `#0AFFD2` | Primary CTA, highlights  |
| Accent Violet | `#7B6CF8` | Secondary, skills        |
| Accent Amber  | `#FF8C42` | Education, warm accents  |
| Dark BG       | `#07111E` | Main dark background     |
| Surface Dark  | `#0D1B2C` | Card/section backgrounds |
| Light BG      | `#F4F7FF` | Light mode background    |

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy /dist folder to Netlify
```

### GitHub Pages
```bash
# In vite.config.js, add: base: '/repo-name/'
npm run build
# Push /dist to gh-pages branch
```

## 🔧 Tech Stack

- **React 18** — UI framework
- **Tailwind CSS 3** — Utility-first styling
- **Vite 5** — Build tool & dev server
- **lucide-react** — Icon library (optional, installed)
- **Google Fonts** — Syne + Plus Jakarta Sans + JetBrains Mono

---

© 2025 Animesh S. Dhingan
