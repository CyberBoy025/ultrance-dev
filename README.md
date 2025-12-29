# ULTRANCE DEV - Personal Brand Website

A modern, dark cyber-themed personal brand website for Somorin Favour, Digital Security Architect.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (Custom dark cyber theme)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)

## Design Features

- **Dark Cyber Theme**: Dark backgrounds with neon blue (#00f0ff) and electric green (#39ff14) accents
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Grid/Scanline Animations**: Animated grid patterns and scanline effects
- **Typography**: Inter (body) + JetBrains Mono (technical/code elements)
- **Responsive**: Mobile-first design with Tailwind breakpoints

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
  layout.tsx              # Root layout with fonts and global structure
  page.tsx                # Home page
  about/page.tsx          # About page
  services/page.tsx       # Services page
  projects/page.tsx       # Projects page
  cybersecurity/page.tsx  # Cybersecurity page
  blog/page.tsx           # Blog listing page
  contact/page.tsx        # Contact page
components/
  layout/
    Navbar.tsx            # Main navigation
    Footer.tsx            # Footer component
  ui/
    GlassCard.tsx         # Glassmorphism card component
    ScanlineEffect.tsx    # Scanline animation overlay
    NeonText.tsx          # Neon text effect component
  animations/
    FadeIn.tsx            # Fade-in animation wrapper
    SlideIn.tsx           # Slide-in animation wrapper
lib/
  utils.ts                # Utility functions (cn for className merging)
```

## Pages

- `/` - Home page with hero section and feature highlights
- `/about` - About page with personal/brand information
- `/services` - Services offered
- `/projects` - Project portfolio showcase
- `/cybersecurity` - Specialized cybersecurity content
- `/blog` - Blog listing (placeholder posts)
- `/contact` - Contact form

## Build

```bash
npm run build
```

## License

Private project - All rights reserved
