# IIS Deployment Guide

Complete guide for deploying the Campos GeoHub landing page to IIS (Internet Information Services).

## Prerequisites

### Server Requirements

- Windows Server 2016+ (or Windows 10/11 for development)
- IIS 10+ enabled via Windows Features
- **URL Rewrite Module** - Required for SPA routing ([Download](https://www.iis.net/downloads/microsoft/url-rewrite))

### Build Requirements

- Node.js 18+ installed on your build machine
- npm (included with Node.js)

## Build Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Production Build

```bash
npm run build
```

### 3. Verify Build Output

The `dist/` folder should contain:

```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── (other assets)
├── index.html
└── web.config
```

Ensure `web.config` is present - it's copied automatically from `public/web.config`.

## IIS Site Setup

### Option A: New IIS Site

1. Open **IIS Manager** (`inetmgr`)
2. Right-click **Sites** > **Add Website**
3. Configure:
   - **Site name**: `CamposGeoHub` (or your preferred name)
   - **Physical path**: Path to your deployment folder (e.g., `C:\inetpub\wwwroot\CamposGeoHub`)
   - **Binding**: Set hostname, port, and IP as needed

### Option B: Virtual Application

1. Open **IIS Manager**
2. Right-click your existing site > **Add Application**
3. Configure:
   - **Alias**: `geohub` (creates path like `yoursite.com/geohub`)
   - **Physical path**: Path to your deployment folder

### Application Pool Settings

1. Select the Application Pool for your site
2. Click **Basic Settings**
3. Configure:
   - **.NET CLR version**: `No Managed Code`
   - **Managed pipeline mode**: `Integrated`

## File Deployment

### 1. Copy Build Files

Copy the **contents** of the `dist/` folder to your IIS site's physical path:

```powershell
# Example using PowerShell
Copy-Item -Path ".\dist\*" -Destination "C:\inetpub\wwwroot\CamposGeoHub" -Recurse -Force
```

### 2. Verify web.config

Confirm `web.config` exists in the site root directory. This file is critical for:

- SPA routing (client-side navigation)
- MIME type configuration
- Security headers

### 3. Set File Permissions

Grant read access to the IIS worker process:

1. Right-click the site folder > **Properties** > **Security**
2. Click **Edit** > **Add**
3. Add `IIS_IUSRS` with **Read & Execute** permissions
4. Click **Apply**

Or via PowerShell:

```powershell
$acl = Get-Acl "C:\inetpub\wwwroot\CamposGeoHub"
$rule = New-Object System.Security.AccessControl.FileSystemAccessRule("IIS_IUSRS", "ReadAndExecute", "ContainerInherit,ObjectInherit", "None", "Allow")
$acl.SetAccessRule($rule)
Set-Acl "C:\inetpub\wwwroot\CamposGeoHub" $acl
```

## Configuration Details

### URL Rewrite Rule

The `web.config` includes a rewrite rule for SPA routing:

```xml
<rule name="SPA Routes" stopProcessing="true">
  <match url=".*" />
  <conditions logicalGrouping="MatchAll">
    <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
    <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
  </conditions>
  <action type="Rewrite" url="/" />
</rule>
```

**What this does**: Any request that doesn't match a physical file or directory gets rewritten to `/index.html`, allowing React Router to handle client-side routing.

### MIME Types

The following MIME types are configured for static assets:

| Extension | MIME Type |
|-----------|-----------|
| `.json` | `application/json` |
| `.woff` | `font/woff` |
| `.woff2` | `font/woff2` |

### Security Headers

The `web.config` adds these security headers to all responses:

| Header | Value | Purpose |
|--------|-------|---------|
| `X-Content-Type-Options` | `nosniff` | Prevents MIME type sniffing |
| `X-Frame-Options` | `SAMEORIGIN` | Prevents clickjacking |
| `X-XSS-Protection` | `1; mode=block` | Enables XSS filter |

## SSL/HTTPS Setup (Recommended)

### 1. Obtain SSL Certificate

- Use an existing certificate from your CA
- Or generate via Let's Encrypt / Windows ACME

### 2. Bind Certificate in IIS

1. Select your site in IIS Manager
2. Click **Bindings** in the Actions panel
3. Click **Add**
4. Configure:
   - **Type**: `https`
   - **Port**: `443`
   - **SSL certificate**: Select your certificate

### 3. Redirect HTTP to HTTPS

Add this rule to `web.config` **before** the SPA Routes rule:

```xml
<rule name="Redirect to HTTPS" stopProcessing="true">
  <match url="(.*)" />
  <conditions>
    <add input="{HTTPS}" pattern="off" ignoreCase="true" />
  </conditions>
  <action type="Redirect" url="https://{HTTP_HOST}/{R:1}" redirectType="Permanent" />
</rule>
```

## Troubleshooting

### 404 Errors on Page Refresh

**Symptom**: Direct navigation or refresh returns 404 for routes like `/about`.

**Cause**: URL Rewrite module not installed.

**Solution**: Install the [URL Rewrite Module](https://www.iis.net/downloads/microsoft/url-rewrite) and restart IIS:

```powershell
iisreset
```

### 500 Internal Server Error

**Symptom**: Site returns 500 error.

**Possible causes**:

1. **web.config syntax error**
   - Validate XML syntax
   - Check for encoding issues (must be UTF-8)

2. **Permission issues**
   - Verify `IIS_IUSRS` has read access
   - Check Application Pool identity permissions

3. **Missing URL Rewrite module**
   - Install the module (see above)

**Debug**: Enable detailed errors temporarily:

```xml
<system.webServer>
  <httpErrors errorMode="Detailed" />
</system.webServer>
```

### Static Files Not Loading (JS/CSS)

**Symptom**: Page loads but styles/scripts are missing.

**Possible causes**:

1. **MIME types not configured**
   - Verify `web.config` includes staticContent section

2. **Path issues**
   - Check browser console for 404 errors
   - Verify files exist in `assets/` folder

### Blank Page

**Symptom**: Page loads but shows nothing.

**Debug steps**:

1. Open browser Developer Tools (F12)
2. Check **Console** tab for JavaScript errors
3. Check **Network** tab for failed requests
4. Common causes:
   - JavaScript errors in console
   - Base path mismatch (if deployed to subdirectory)
   - CORS issues with external resources

### Subdirectory Deployment

If deploying to a subdirectory (e.g., `/geohub`), update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/geohub/',
  // ... other config
})
```

Then rebuild and redeploy.

## Quick Deployment Checklist

- [ ] Node.js 18+ installed
- [ ] URL Rewrite module installed on IIS server
- [ ] Run `npm install && npm run build`
- [ ] Copy `dist/` contents to IIS site folder
- [ ] Verify `web.config` present in site root
- [ ] Set `IIS_IUSRS` read permissions on folder
- [ ] Application Pool set to "No Managed Code"
- [ ] Test site loads correctly
- [ ] Test page refresh on non-root routes
- [ ] Configure SSL certificate (recommended)
