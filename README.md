# ClearPath Guides

Deployable static content website designed as a complete multi-page informational site.

## Included
- Home page
- Articles listing page
- 10 original article pages
- About page
- Contact page with placeholder form UI
- Privacy Policy
- Terms & Conditions
- Disclaimer
- robots.txt
- sitemap.xml
- ads.txt placeholder
- Dockerfile + Nginx config for EasyPanel or any Docker host

## Edit these first
Open `public/assets/js/site-config.js` and replace:
- `domain`
- `contactEmail`
- `contactPhone`
- `whatsapp`
- `addressLine1`
- `addressLine2`
- social links
- `adsensePublisherId`

Also update:
- `public/ads.txt` with your real publisher ID after approval
- `public/sitemap.xml` with your real domain
- `public/robots.txt` with your real domain

## Local run
### Docker
```bash
docker build -t clearpath-guides .
docker run -p 8080:80 clearpath-guides
```

### Docker Compose
```bash
docker compose up --build
```

Open `http://localhost:8080`

## EasyPanel deployment
1. Create a new app in EasyPanel from a Git repo or upload this project.
2. Choose Dockerfile deployment.
3. Expose port `80`.
4. Attach your domain.
5. After domain is live, update:
   - `site-config.js`
   - `ads.txt`
   - `sitemap.xml`
   - `robots.txt`
6. Redeploy.

## Notes
- This project is static. The contact form UI is ready, but not connected to a backend yet.
- The theme toggle stores user preference in local storage.
- Canonical URLs are set dynamically in the browser, while the sitemap and robots files must be edited manually for your final domain.
