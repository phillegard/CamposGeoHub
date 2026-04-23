# Campos GeoHub

## Project Overview

Landing page for the Campos GeoHub ArcGIS Portal site. Provides a branded entry point with quick access to portal sections (Gallery, Groups, Content, Organization, Dashboards).

## Tech Stack

- Vite (build tool)
- React 18 with TypeScript
- CSS Modules for component styling

## Build Commands

```bash
npm install     # Install dependencies
npm run dev     # Start dev server
npm run build   # Production build
npm run preview # Preview production build
npm run lint    # Run ESLint
```

## Test Commands

No test framework configured yet. Add Jest or Vitest if needed.

## Architecture Overview

### Components

All components use CSS Modules (`*.module.css`) for scoped styling.

- `Header` - Sticky nav with mobile hamburger menu
- `Hero` - Full-height hero section with CTA buttons
- `PortalCards` - Grid of cards linking to portal sections
- `About` - Description of GeoHub capabilities
- `Footer` - Links and copyright

### Styling

- Design tokens defined in `src/styles/global.css`
- Colors match Campos EPC branding (navy `#1E2D4F`, gold `#F5A800`, off-white `#F8F8F8`)
- Responsive breakpoint at 768px

### Deployment

- Static build outputs to `dist/`
- `web.config` included for IIS SPA routing
- Copy `dist/` contents to IIS site folder
