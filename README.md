# 🎯 GHOST-ACTUAL — Manisi Nikhil Portfolio

A Call of Duty-inspired cinematic portfolio with 8-second intro video, military HUD UI, and full contact form.

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── videos/
│       ├── intro-clip.mp4        ← ✅ Place your 8-SECOND video here
│       └── full-cinematic.mp4    ← ✅ Place your 40-SECOND video here
├── src/
│   ├── components/
│   │   ├── IntroSequence.jsx/css  ← Cinematic intro
│   │   ├── Navbar.jsx/css
│   │   ├── Hero.jsx/css
│   │   ├── About.jsx/css
│   │   ├── Skills.jsx/css
│   │   ├── Experience.jsx/css
│   │   ├── Projects.jsx/css
│   │   ├── Cinematic.jsx/css     ← Full video player section
│   │   ├── Contact.jsx/css       ← Gmail contact form
│   │   └── Footer.jsx/css
│   ├── styles/globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎬 STEP 1 — Place Your Video Files

1. Create the folder `public/videos/` inside the project (already done)
2. Copy your **8-second clip** → rename it to `intro-clip.mp4` → place in `public/videos/`
3. Copy your **40-second full cinematic** → rename it to `full-cinematic.mp4` → place in `public/videos/`

> 💡 **Video format tips:**
> - Use MP4 (H.264 codec) for best browser compatibility
> - Compress intro clip to ~2–5MB for fast loading (use HandBrake or Cloudinary)
> - Full cinematic can be larger — it only loads on demand

---

## ⚙️ STEP 2 — Install & Run Locally

### Prerequisites
- Node.js 18+ installed → [nodejs.org](https://nodejs.org)
- Git installed → [git-scm.com](https://git-scm.com)

### Install dependencies
```bash
cd portfolio
npm install
```

### Run development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📧 STEP 3 — Update Your Personal Info

Open these files and update your links:

**`src/components/Contact.jsx`** — Update social links:
```jsx
const SOCIAL_LINKS = [
  { label: 'LINKEDIN', href: 'https://linkedin.com/in/YOUR-LINKEDIN' },
  { label: 'GITHUB',   href: 'https://github.com/YOUR-GITHUB' },
  { label: 'PORTFOLIO', href: 'https://your-portfolio.com' },
  { label: 'TWITTER / X', href: 'https://twitter.com/YOUR-TWITTER' },
]
```

The contact form already opens Gmail and pre-fills `manisinikhil@gmail.com`. That's your email — no changes needed there.

---

## 🐙 STEP 4 — Push to GitHub

```bash
# 1. Initialize git (if not already)
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "feat: initial portfolio deployment"

# 4. Create a new repo on github.com called 'portfolio' (no README, no .gitignore)
# Then connect and push:
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

---

## 🌐 STEP 5 — Host on Vercel (Recommended — Free)

1. Go to [vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **"New Project"**
3. Import your `portfolio` repo
4. Settings will auto-detect Vite — just click **Deploy**
5. Your site goes live at `https://portfolio-xyz.vercel.app`
6. (Optional) Add a custom domain in Vercel settings

### Alternative: Netlify
1. Go to [netlify.com](https://netlify.com)
2. "Add new site" → "Import from Git"
3. Connect GitHub → select repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click Deploy

---

## 📩 STEP 6 — How the Contact Form Works

The form uses a **Gmail redirect approach** — no backend needed:

1. User fills in name, email, subject, message
2. On submit → opens Gmail compose window in a new tab
3. Gmail is pre-filled with: To (your email), Subject, Body (with user's details)
4. User just clicks Send in Gmail
5. The email arrives directly in your Gmail inbox

**No API keys, no servers, no cost. Works forever.**

---

## 🔁 Intro Logic

- **First visit**: 8-second intro plays, then main portfolio fades in
- **Return visit (same session)**: Intro is skipped automatically
- **New session / new tab**: Intro plays again
- Logic stored in `sessionStorage` — clears when browser tab closes

---

## 🎨 Customization Quick Reference

| What to change | File |
|---|---|
| Your name / bio | `Hero.jsx`, `About.jsx` |
| Projects | `Projects.jsx` |
| Skills | `Skills.jsx` |
| Experience | `Experience.jsx` |
| Colors/theme | `globals.css` (CSS variables) |
| Intro text lines | `IntroSequence.jsx` → `TRANSMISSION_LINES` |
| Contact email | `Contact.jsx` → Gmail URL |
| Social links | `Contact.jsx` → `SOCIAL_LINKS` |

---

## 🏗️ Build for Production

```bash
npm run build
```
Output goes to `dist/` folder — ready to deploy anywhere.

---

Built with React + Vite + Framer Motion + military-grade CSS 🎯
