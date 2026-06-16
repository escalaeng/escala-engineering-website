# Escala Engineering Local Site

This is a local static copy of the Squarespace site at `earthworm-rhino-x73d.squarespace.com`.

## Pages

- `/` - Home
- `/about` - About
- `/services` - Services
- `/contact` - Contact

The Squarespace source currently shows the Services page as an empty published page.

## Run Locally

From this folder:

```powershell
.\start-server.ps1
```

Then open:

```text
http://localhost:4173
```

## Files

- `index.html`, `about.html`, `services.html`, `contact.html` - static pages
- `styles.css` - shared styling
- `assets/` - downloaded Squarespace image assets
- `server.js` - small static web server with clean URL fallback
