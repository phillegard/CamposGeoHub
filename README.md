# Campos GeoHub Landing Page

Landing page for the Campos GeoHub ArcGIS Portal site.

## Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18 with TypeScript
- **Styling**: CSS Modules

## Development

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server runs at `http://localhost:5173` by default.

### Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Deployment to IIS

1. Run `npm run build` to create the production build
2. Copy the contents of the `dist/` folder to your IIS site directory
3. Ensure `web.config` is present in the site root (it's included in the build)
4. The `web.config` handles SPA routing for client-side navigation

### IIS Requirements

- URL Rewrite module must be installed
- Static content handler configured for .json, .woff, .woff2

## Project Structure

```
src/
├── components/
│   ├── Header/      # Sticky navigation
│   ├── Hero/        # Main hero section
│   ├── PortalCards/ # Portal link cards
│   ├── About/       # About section
│   └── Footer/      # Page footer
├── styles/
│   └── global.css   # Global styles and CSS variables
├── App.tsx          # Main app component
└── main.tsx         # React entry point
```

## Environment Variables

Copy `.env.example` to `.env` to configure:

- `VITE_PORTAL_BASE_URL` - Base URL for portal links (optional)
- `VITE_CAMPOS_MAIN_URL` - Main Campos EPC website URL

## Portal Links

The landing page includes quick access cards to:

- Gallery (`/portal/home/gallery.html`)
- Groups (`/portal/home/groups.html`)
- Content (`/portal/home/content.html`)
- Organization (`/portal/home/organization.html`)
- Dashboards (`/portal/apps/dashboards/`)
