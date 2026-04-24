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
- `VITE_PORTAL_OAUTH_CLIENT_ID` - Portal App ID for signed-in header detection (see below)

## Portal OAuth App Registration

The header detects whether the user is signed in to Portal by performing a silent OAuth handshake. This requires a registered application in your Portal:

1. Sign in to Portal as an admin. Go to **Content → My Content → New item → Application → Other application**.
2. Give it a name (e.g. "Campos GeoHub Landing").
3. Under **Settings → Application**, add this **Redirect URI**: `https://gis.camposepc.net/home/oauth-callback.html`
4. Save. Copy the **App ID** shown on the item page.
5. Set it in `.env`:
   ```
   VITE_PORTAL_OAUTH_CLIENT_ID=<your-app-id>
   ```
6. Rebuild and redeploy.

Without the App ID, the header always shows **Sign In** (which still works — clicking it takes the user to Portal where `esri_aopc` will silently re-authenticate them).

## Portal Links

The landing page includes quick access cards to:

- Gallery (`/portal/home/gallery.html`)
- Groups (`/portal/home/groups.html`)
- Content (`/portal/home/content.html`)
- Organization (`/portal/home/organization.html`)
- Dashboards (`/portal/apps/dashboards/`)
