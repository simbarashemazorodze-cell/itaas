# CloudSync — Deployment Guide

## Folder Structure

```
itaas/
├── index.html          ← Main website (single-page)
├── css/
│   └── style.css       ← Custom styles (TailwindCSS extended)
├── js/
│   └── main.js         ← Interactions: nav, particles, counters, animations
├── images/             ← Add your own images here
│   └── (placeholder)
└── DEPLOYMENT.md       ← This file
```

## CDN Dependencies (no install needed)

| Library      | Version | Purpose                     |
|--------------|---------|-----------------------------|
| TailwindCSS  | Latest  | Utility-first CSS framework |
| Font Awesome | 6.5.0   | Icon set                    |

Both are loaded from CDN — the site works with no build step.

## Local Development

```bash
# Option 1: Python built-in server
python3 -m http.server 8080
# → Open http://localhost:8080

# Option 2: Node.js (npx)
npx serve .
# → Open http://localhost:3000

# Option 3: VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

## Production Deployment Options

### Netlify (Recommended — free)
1. Drag the entire `itaas/` folder into https://app.netlify.com/drop
2. Site is live instantly at a `*.netlify.app` URL
3. Add custom domain in Netlify dashboard

### GitHub Pages
```bash
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USER/cloudsync-site.git
git push -u origin main
# Enable Pages: Settings → Pages → Source: main branch
```

### Azure Static Web Apps
```bash
az staticwebapp create \
  --name cloudsync-web \
  --resource-group my-rg \
  --source https://github.com/YOUR_USER/YOUR_REPO \
  --location "West Europe" \
  --branch main \
  --app-location "/" \
  --output-location ""
```

### Vercel
```bash
npm i -g vercel
vercel --prod
```

## Recommended Images (add to /images/)

| Filename              | Suggested source / description                    |
|-----------------------|---------------------------------------------------|
| hero-illustration.svg | Abstract office/tech illustration (undraw.co)     |
| og-image.jpg          | 1200×630 branded preview for social sharing       |
| favicon.ico           | CloudSync logo icon                               |
| ms-partner-badge.png  | Microsoft Solutions Partner badge (official)      |

Free illustration sources:
- https://undraw.co (search "working", "team", "cloud")
- https://storyset.com
- https://www.freepik.com

## SEO Checklist

- [x] `<title>` and `<meta description>` set
- [x] Open Graph tags included
- [x] Semantic HTML5 landmarks (header, nav, main, section, footer)
- [x] `lang="en"` on `<html>`
- [x] Alt attributes on images (add when replacing placeholders)
- [ ] Add `sitemap.xml`
- [ ] Add `robots.txt`
- [ ] Add Google Analytics / Clarity snippet before `</head>`

## Customisation

### Change company name
Find and replace `CloudSync` in `index.html`.

### Change brand colours
Edit CSS custom properties at the top of `css/style.css`:
```css
:root {
  --primary: #0078d4;   /* Microsoft Blue */
  --accent:  #ff6b35;   /* Orange CTA */
}
```

### Add real contact form
Replace the `mailto:` links in the CTA section with a form connected to:
- Formspree (free): https://formspree.io
- Netlify Forms (free with Netlify hosting)
- HubSpot embedded form
