# Baba Farid Real Estate — 3D Interactive Website

Premium, cinematic, responsive 3D real-estate website for **Baba Farid Real Estate** (Faridkot, Punjab, India).

## Quick Start in VS Code

1. Open this folder in **VS Code**.
2. Open the integrated terminal (`Ctrl + \``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```
   The production bundle will be generated inside `dist/`.

## Tech Stack

- **React 18 + TypeScript + Vite 5**
- **Tailwind CSS 3**
- **Three.js + React Three Fiber + Drei** (real-time 3D Hero & Architectural Showcase)
- **GSAP + ScrollTrigger** (scroll-based animations)
- **Framer Motion** (page & UI transitions)
- **Lucide Icons**

## Key Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── public/
│   └── images/                  # All local architectural & brand crest images
└── src/
    ├── App.tsx                  # Client routing, transitions & reel modal
    ├── index.css                # Design tokens, custom utilities & 3D stack CSS
    ├── data/properties.ts       # Brand info, demo listings, waypoints & floor stack
    ├── types/property.ts        # TypeScript interfaces
    ├── components/
    │   ├── ArchitecturalShowcase3D.tsx  # Real-time WebGL 3D Villa / Plaza / Plots
    │   ├── ResidenceDashboard.tsx       # Drampek-style Tour, Cutaway & 3D Stacking Plan
    │   ├── HeroScene3D.tsx              # Cinematic hero + 3D WebGL atmosphere
    │   ├── CinematicVideoModal.tsx      # Chaptered architectural reel player
    │   ├── PropertyCard3D.tsx           # 3D tilt hover property cards
    │   ├── ContactForm.tsx              # Validated form + WhatsApp composer
    │   ├── BrandPreloader.tsx
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   └── BackToTop.tsx
    └── pages/
        ├── HomePage.tsx
        ├── PropertiesPage.tsx
        ├── PropertyDetailsPage.tsx
        ├── AboutPage.tsx
        └── ContactPage.tsx
```

## Editing Tips

- **Update phone, WhatsApp, Instagram, listings, prices & room specs:** Edit `src/data/properties.ts`.
- **Replace photos or logo crest:** Swap the files in `public/images/` keeping the same filenames (or update paths in `src/data/properties.ts`).
- **Colors & fonts:** Edit `tailwind.config.js` and `index.html`.
- **Note:** Prices marked with `*`, floor-plan specs, and sample availability are clearly marked demonstration placeholders until replaced with verified live inventory.
