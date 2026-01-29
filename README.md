# Enif Request Demo Page

A modern, responsive landing page for requesting a demo of Enif's AI-powered customer service platform. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Responsive Design** - Fully responsive layout that works on mobile, tablet, and desktop
- **Modern UI** - Clean, professional design with smooth animations and transitions
- **Axiforma Font** - Custom typography using local Axiforma font files
- **Tailwind CSS** - Utility-first CSS framework for rapid styling

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling

## Project Structure

```
src/
├── assets/           # SVG logos and images
├── components/       # React components
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── RequestDemoForm.tsx
│   ├── FeaturesGrid.tsx
│   ├── IntegrateWorkTools.tsx
│   ├── Testimonials.tsx
│   └── Footer.tsx
├── constants/        # Centralized exports
│   └── images.ts     # All image/logo imports
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles & font definitions
public/
├── Axiforma-Thin.woff2
├── Axiforma-Regular.woff2
└── Axiforma-Bold.woff2
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Components

| Component | Description |
|-----------|-------------|
| `Navbar` | Navigation bar with logo, links, and mobile menu |
| `HeroSection` | Hero banner with headline and feature badges |
| `RequestDemoForm` | Contact form for demo requests |
| `FeaturesGrid` | 3x3 grid showcasing platform features |
| `IntegrateWorkTools` | Integration partners with floating logos |
| `Testimonials` | Customer testimonial carousel |
| `Footer` | Footer with links, CTAs, and social icons |

## Customization

### Colors

Primary colors used throughout the app:
- Purple gradient: `#280689` → `#371B86`
- Cyan accent: `#04FFFF`
- Background gray: `#F6F8FC`

### Fonts

The project uses Axiforma font loaded from local WOFF2 files in the `public/` directory with three weights:
- Thin (100)
- Regular (400)
- Bold (700)
