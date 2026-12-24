# Photography Portfolio — starter

A responsive, dark, editorial portfolio for a photographer working across live music, festivals & events, automotive photography and architecture. Built with plain HTML, CSS and JavaScript; no framework, build step, paid hosting or backend required.

## 1. Personalise the site

In `index.html`, replace:

- `YOUR NAME` with your photographer name / brand
- `YOUR_HANDLE` with your Instagram username (without @)
- `YOUR_EMAIL@example.com` with your booking email
- `EST. 20XX` with your start year (or remove it)

Edit the About paragraph to tell your own story. Update the page title and description in the `<head>` too.

## 2. Add your photographs

Put images in the `images/` folder using these filenames:

| Filename   | Portfolio category  |
| ---------- | ------------------- |
| `hero.jpg` | Homepage hero image |
| `01.jpg`   | Live music          |
| `02.jpg`   | Festivals & events  |
| `03.jpg`   | Automotive          |
| `04.jpg`   | Architecture        |
| `05.jpg`   | Live music          |
| `06.jpg`   | Festivals & events  |

The category filter buttons are already wired up. To add a photograph:

1. Copy a `.photo-card` button in `index.html`.
2. Set `data-category` to `music`, `festivals`, `automotive`, or `architecture`.
3. Update its image path, alt text, caption and `data-full` path.
4. If you add a new category, add a matching filter button.

You can rename image files, but update both the `src` and `data-full` paths.

### Image export recommendations

- Hero: 2200px wide, JPEG/WebP, ideally under 700 KB.
- Gallery: 1600–2000px on the long edge, JPEG/WebP, ideally 300–600 KB each.
- Export sRGB; keep full-resolution originals backed up separately.
- Use descriptive alt text (artist / event / vehicle / building) where appropriate.
- Only publish photographs you have permission to use.

## 3. Preview locally

Double-click `index.html`, or run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## 4. Publish free with GitHub Pages

1. Create a GitHub repository, e.g. `photography-portfolio`.
2. Upload all project files and the `images/` folder, preserving folder structure.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Your site will appear at `https://YOUR-USERNAME.github.io/photography-portfolio/`.

A custom domain is optional and normally costs money. GitHub Pages offers free hosting for suitable public repositories.

## Before launch

- [ ] Replace name, Instagram, email and start year placeholders.
- [ ] Add your own photographs to all four categories.
- [ ] Test on mobile and desktop.
- [ ] Check image loading and contact details.
- [ ] Keep an offline backup of originals.

## Curatorial tip

Lead with your strongest work, not necessarily one image from every category. You can feature more photographs from your strongest area and keep the other disciplines discoverable through the filters. For festivals such as Red Bull events and Royal Enfield Scramfest, use accurate event names and credits where you have permission to do so.
