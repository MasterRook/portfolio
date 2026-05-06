# Portfolio — Alex Rivera

A sleek, minimal dark portfolio built with **Vite + React**. No extra dependencies — pure CSS Modules and vanilla React.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ✏️ Customizing

All your personal info lives in one place:

```
src/data.js
```

Edit it to update your name, role, projects, skills, experience, and contact links.

## 📁 Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx   / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── Skills.jsx   / .module.css
│   │   ├── Experience.jsx / .module.css
│   │   └── Contact.jsx  / .module.css
│   ├── App.jsx
│   ├── data.js          ← Edit this!
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## ☁️ Deploying to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Your site is live! 🎉

> The `vercel.json` is already configured for SPA routing and Vite builds.

## 🎨 Design Tokens

Edit CSS variables in `src/index.css` to theme the whole site:

```css
:root {
  --bg: #080808;         /* Background */
  --accent: #e8ff47;     /* Accent color */
  --font-display: 'Syne', sans-serif;
  --font-mono: 'DM Mono', monospace;
}
```
