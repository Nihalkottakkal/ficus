# Ficus Media — React + Vite + Tailwind

Premium media & corporate storytelling single-page website.

## Tech Stack
- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **@phosphor-icons/react** for icons

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Deploy to Vercel

1. Push to a GitHub repo
2. Import repo in [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — just click Deploy

`vercel.json` is already configured for SPA routing.

## Project Structure

```
src/
  components/
    Navbar.jsx          – Fixed nav with mobile menu
    Hero.jsx            – Full-screen image-background hero
    About.jsx           – Who we are + philosophy
    ProductionSection.jsx – Bento grid of video services
    DigitalMarketing.jsx  – Hover-tile → image change
    AnimationVFX.jsx    – Animation & VFX image cards
    BrandIdentity.jsx   – Accordion with descriptions
    DubbingAudio.jsx    – Dark studio section + brand marquee
    SocialMediaScroll.jsx – Apple AirPods-style sticky scroll
    ProcessScroll.jsx   – Scroll-driven process highlights
    IndustriesEdge.jsx  – Industries tiles + Our Edge
    CTA.jsx             – Final call to action
    Footer.jsx          – Contact footer
  hooks/
    useReveal.js        – IntersectionObserver reveal hook
  App.jsx
  main.jsx
  index.css
```
