# Jaissy V — Portfolio

A static designer portfolio (HTML, CSS, JavaScript). No build step required.

## Quick start (easiest)

### Option 1 — Open in browser (offline)

1. Open the folder `Portfolio web` in File Explorer.
2. Double-click **`index.html`**.

Works immediately. Some browsers treat local files strictly; if fonts or scripts act odd, use Option 2 instead.

### Option 2 — Local server (recommended)

Use a small local server so everything loads smoothly (fonts, EmailJS, images).

**Python (if installed):**

```powershell
cd "e:\Portfolio web"
python -m http.server 8080
```

Then open in your browser: **http://localhost:8080**

**Node.js (if installed):**

```powershell
cd "e:\Portfolio web"
npx --yes serve -p 8080
```

Then open: **http://localhost:8080**

### Option 3 — VS Code / Cursor

1. Install the **Live Server** extension (optional).
2. Right-click `index.html` → **Open with Live Server**  
   **or** press **F5** and choose **Launch Edge** (uses port 8080 — start Python server first).

## Project files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `style.css` | Layout, theme, animations |
| `script.js` | Cursor, scroll, marquees, contact form |
| `jaissypic.webp` | Profile photo |

## Features

- Custom cursor (desktop only) — follows the pointer across the full page
- Smooth scroll, section reveals, skill marquees
- Contact form via [EmailJS](https://www.emailjs.com/) (keys in `script.js`)

## Stop the server

In the terminal where the server is running, press **Ctrl + C**.

## Deploy online (optional)

Upload all files to [GitHub Pages](https://pages.github.com/), [Netlify](https://www.netlify.com/), or [Vercel](https://vercel.com/) — keep `index.html` at the root.
