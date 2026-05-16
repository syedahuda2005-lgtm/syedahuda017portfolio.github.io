# Syeda Huda — Developer Portfolio

A single-file, 3D interactive developer portfolio built with vanilla HTML, CSS, and JavaScript. No build tools or frameworks required — just open `index.html` in a browser.

---

## Quick Start

```bash
# Option 1 — open directly
open index.html

# Option 2 — serve locally (recommended to avoid font CORS issues)
npx serve .
# or
python -m http.server 8080
```

---

## File Structure

```
portfolio/
├── index.html        ← entire site (HTML + CSS + JS in one file)
├── README.md         ← this file
└── (optional)
    ├── style.css     ← if you extract CSS here later
    └── main.js       ← if you extract JS here later
```

Everything lives in `index.html`. The sections inside it follow this order:

```
<head>          fonts, icons, all <style>
<body>
  ├── .cursor / .cursor-ring    custom cursor elements
  ├── #bg-canvas                Three.js particle background
  ├── .scroll-line              top progress bar
  ├── <nav>                     sticky navigation
  ├── #home                     hero section
  ├── #about                    about + 3D CSS cube
  ├── #skills                   skill panels with animated bars
  ├── #projects                 project cards grid
  ├── #contact                  contact info + form
  ├── <footer>
  └── <script>                  all JavaScript
```

---

## External Dependencies (CDN — no install needed)

| Library | Version | Purpose |
|---|---|---|
| Google Fonts | — | Orbitron, Syne, DM Mono typefaces |
| Font Awesome | 6.4.0 | Icons throughout the site |
| Three.js | r128 | Particle background + 3D laptop model |

All three load from CDN. The site works offline only if you cache them or download and reference them locally.

---

## Sections Explained

### 1. Navigation (`<nav>`)

- Fixed at the top; transparent by default.
- Adds `.scrolled` class (frosted glass background) after scrolling 50 px — handled in the scroll event listener.
- Nav links use a `::after` pseudo-element for the animated underline on hover.
- On screens ≤ 900 px wide, links hide and a hamburger icon appears. Clicking it toggles the mobile menu with inline CSS injection.

**To update nav links** — edit the `<ul class="nav-links">` list. Each `href` should match the `id` of the target section.

---

### 2. Hero Section (`#home`)

A two-column grid: text on the left, the 3D laptop on the right.

**Text side:**
- `.hero-eyebrow` — the "Available for opportunities" pill badge with a pulsing green dot.
- `.hero-name` — large split heading using Orbitron font; the second line uses a CSS gradient text clip.
- `.hero-subtitle` — short description paragraph.
- `.hero-actions` — two CTA buttons (primary gradient + outline).
- `.hero-socials` — icon links to GitHub, LinkedIn, Twitter, Email.

**To update hero text** — search for `Hi, I'm` in the HTML and edit the surrounding block.

---

### 3. 3D Laptop Model (`#pc-canvas`)

Built entirely with **Three.js r128** using `BoxGeometry`, `CylinderGeometry`, `TorusGeometry`, and `PlaneGeometry` — no external 3D model files needed.

**Parts of the laptop:**

| Part | Geometry | Notes |
|---|---|---|
| Base shell | `BoxGeometry(3.0, 0.14, 2.0)` | Main keyboard deck |
| Bottom face | `BoxGeometry(2.96, 0.01, 1.96)` | Slightly darker underside |
| Rubber feet | `CylinderGeometry` × 4 | One at each corner |
| Keys | `BoxGeometry(0.165, 0.03, 0.155)` × 52 | 4 rows × 13 cols + spacebar |
| Trackpad | `BoxGeometry(0.9, 0.01, 0.58)` | With a thin cyan glow strip |
| Hinges | `CylinderGeometry` × 2 | Left and right hinge cylinders |
| Lid shell | `BoxGeometry(3.0, 2.0, 0.09)` | Outer back panel |
| Bezel | `BoxGeometry(2.95, 1.96, 0.04)` | Inner dark frame |
| Screen | `BoxGeometry(2.62, 1.72, 0.015)` | Live canvas texture applied |
| Camera dot | `CylinderGeometry` | Top-center notch |
| Logo | `TorusGeometry(0.13, 0.022)` | Spinning ring on lid back |

**Screen texture** is a live `<canvas>` element (`640 × 400 px`) redrawn every few frames using the Canvas 2D API. It renders:
- A dark editor background with horizontal scanlines
- A simulated status/menu bar
- Syntax-highlighted JavaScript object (your portfolio data)
- A blinking cursor that toggles every 600 ms

**Lighting rig:**

| Light | Color | Role |
|---|---|---|
| `AmbientLight` | `#0d1f33` | Base fill, prevents pure black shadows |
| `DirectionalLight` | `#b0d8ff` (cool blue) | Key light from top-right, casts shadows |
| `DirectionalLight` | `#8b5cf6` (violet) | Fill light from left |
| `DirectionalLight` | `#00e5ff` (cyan) | Rim/backlight |
| `PointLight` | `#00e5ff` | Attached to laptop, pulses to simulate screen glow |

**Animation loop** runs at 60 fps via `requestAnimationFrame`:
- Laptop gently bobs up/down (`Math.sin` on Y position).
- Auto-rotates left/right slowly.
- Mouse position inside the hero area tilts the laptop (±0.14 rad Y, ±0.06 rad X).
- Logo ring spins continuously (+0.005 rad/frame).
- Screen texture refreshes every 6th frame and the point light intensity pulses.

---

### 4. Particle Background (`#bg-canvas`)

A full-viewport Three.js scene rendered on a fixed `<canvas>` behind all content (`z-index: 0`).

- **2,200 particles** randomly distributed in a 30×30×30 unit cube.
- Three colors: cyan (`#00e5ff`), violet (`#8b5cf6`), rose (`#f472b6`) — roughly 50/30/20 split.
- Uses `PointsMaterial` with `vertexColors: true` for per-particle colour.
- A subtle grid of `Line` objects at z = -8 gives a deep-space grid feel.
- Particle cloud rotates slowly and tracks mouse X/Y for a parallax feel.

---

### 5. About Section (`#about`)

- Two-column layout: text + stats on the left, a rotating 3D CSS cube on the right.
- The **CSS cube** uses `transform-style: preserve-3d` and `perspective` with a `@keyframes rotateCube` animation (20 s, linear, infinite). Each `.cube-face` is an absolutely positioned div translated/rotated into position with `translateZ` and `rotateY/X`.
- **Stat cards** have a top-border glow that fades in on hover via `opacity` transition on a `::before` pseudo-element.

**To update the about text** — find `<div class="about-text">` and edit the two `<p>` tags.

---

### 6. Skills Section (`#skills`)

Three `.skill-panel` cards, one each for Frontend, Backend, and Tools & Data.

Each skill item has:
- A `.skill-track` (the grey bar track)
- A `.skill-fill` inside it with a `data-w` attribute holding the target percentage

The fill width starts at `0` and animates to `data-w%` when the panel enters the viewport, triggered by an `IntersectionObserver` (`barObs`) with a 200 ms delay.

**To add or change a skill** — find the relevant `.skill-panel`, copy an existing `.skill-item` block, and update the name text and `data-w` value (0–100).

**3D tilt effect** — all `.tilt-card` elements (skill panels + project cards) use a `mousemove` listener that calculates the cursor offset from the card centre and applies a `perspective(800px) rotateY() rotateX()` transform. Resets on `mouseleave`.

---

### 7. Projects Section (`#projects`)

Six `.project-card` items in a 3-column CSS grid.

Each card has:
- `.project-icon-wrap` — coloured icon area with a CSS grid background pattern.
- `.project-body` — title, description, technology tags, and links.

**Colour variants** are applied with utility classes on the icon wrap:

| Class | Icon colour |
|---|---|
| `.p-cyan` | `#00E5FF` |
| `.p-violet` | `#8B5CF6` |
| `.p-rose` | `#F472B6` |
| `.p-green` | `#34D399` |
| `.p-amber` | `#FBBF24` |
| `.p-blue` | `#60A5FA` |

**To add a project** — duplicate a `.project-card` block, change the icon class, update the title/description/tags, and add real `href` values to the `.plink` anchors.

---

### 8. Contact Section (`#contact`)

Two-column layout: contact info on the left, a styled form on the right.

The form is purely front-end. The submit button (`#sendBtn`) runs a basic validation check (name, email, message must be non-empty). On success it shows a confirmation message for 4 seconds and clears the fields.

**To connect a real backend** — replace the `sendBtn` click handler with a `fetch()` call to your API endpoint or a service like Formspree:

```javascript
document.getElementById('sendBtn').addEventListener('click', async () => {
  const payload = {
    name:    document.getElementById('fname').value,
    email:   document.getElementById('femail').value,
    subject: document.getElementById('fsubject').value,
    message: document.getElementById('fmessage').value,
  };
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
});
```

---

## Scroll & UI Systems

### Scroll progress bar (`.scroll-line`)
A 3 px fixed bar at the very top of the page. Its `width` is updated on every `scroll` event:
```js
const pct = (scrollY / (document.body.scrollHeight - innerHeight)) * 100;
scrollLine.style.width = pct + '%';
```

### Scroll reveal (`.reveal`)
Elements marked `.reveal` start at `opacity: 0; transform: translateY(40px)`. An `IntersectionObserver` adds `.visible` (which transitions them in) when they cross the 12% threshold. Staggered delays use `.reveal-delay-1` through `.reveal-delay-4`.

### Custom cursor
Two elements overlay the entire page:
- `.cursor` — a 10 px cyan dot that snaps to the exact mouse position.
- `.cursor-ring` — a 36 px ring that follows with a 14% lerp per frame (runs in a `setInterval` at 16 ms). Expands to 60 px when hovering interactive elements.

### Scroll-to-top button
Hidden by default, appears (`opacity: 1`) after scrolling 400 px. Click scrolls back to top with `behavior: 'smooth'`.

---

## CSS Design Tokens

All colours are defined as CSS custom properties on `:root` for easy theming:

```css
:root {
  --bg:      #040810;   /* page background */
  --bg2:     #070d1a;   /* alternate section background */
  --surface: rgba(255,255,255,0.04);  /* card/panel fill */
  --border:  rgba(0,229,255,0.15);    /* default border */
  --border2: rgba(0,229,255,0.35);    /* hover/accent border */
  --cyan:    #00E5FF;   /* primary accent */
  --violet:  #8B5CF6;   /* secondary accent */
  --rose:    #F472B6;   /* tertiary accent */
  --text:    #E2E8F0;   /* primary text */
  --muted:   #7A8BA0;   /* secondary/muted text */
  --radius:    16px;    /* card border radius */
  --radius-sm: 10px;    /* small element border radius */
}
```

**To change the accent colour** — update `--cyan` and search/replace `rgba(0,229,255,...)` in the CSS to match.

---

## Typography

| Font | Weights | Used for |
|---|---|---|
| **Orbitron** | 400, 600, 800, 900 | Logo, section titles, hero name, card headings |
| **Syne** | 400, 500, 600, 700 | Body text, paragraphs, buttons |
| **DM Mono** | 300, 400 | Code labels, monospaced details, footer, skill percentages |

---

## Responsive Breakpoints

| Breakpoint | Changes |
|---|---|
| `≤ 900px` | Single-column hero, about, contact; 1-column skills; hamburger nav; hero visual + about cube hidden |
| `≤ 600px` | 1-column projects grid; single-column form |

---

## Personalisation Checklist

- [ ] Update name in `<title>`, `.logo`, `.hero-name`, `<footer>` and `.footer-copy`
- [ ] Update `hero-eyebrow` availability status text
- [ ] Update `hero-subtitle` with your actual degree and college
- [ ] Update `about-text` paragraphs
- [ ] Update all `social-btn` `href` values with your real profile URLs
- [ ] Update contact email `href="mailto:..."` and the displayed address
- [ ] Update phone number or remove the phone `info-block`
- [ ] Replace `#` hrefs in `.project-links` with real GitHub/live URLs
- [ ] Update `skill-fill` `data-w` percentages to reflect your real skill levels
- [ ] Update screen texture code lines in `drawScreen()` inside the `<script>` to personalise the code shown on the laptop screen
- [ ] Add a real profile photo by replacing `.avatar-core` or the `pc-canvas` section

---

## Browser Compatibility

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full (with `-webkit-backdrop-filter`) |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported (uses CSS Grid, custom properties, `IntersectionObserver`) |

> **Performance note:** The Two concurrent Three.js renderers (background particles + laptop model) require a GPU. On low-end devices, consider removing `#bg-canvas` or reducing the particle count (`COUNT = 2200`) to improve frame rate.

---

## Deployment

The site is a single static HTML file — deploy anywhere that serves static files:

- **GitHub Pages** — push to a repo, enable Pages in Settings → Pages → main branch → `/root`
- **Netlify** — drag and drop the folder onto [netlify.com/drop](https://netlify.com/drop)
- **Vercel** — `npx vercel` in the project folder
- **Any web host** — upload `index.html` via FTP to your `public_html` folder

---

## Credits

- [Three.js](https://threejs.org) — 3D rendering (r128)
- [Font Awesome](https://fontawesome.com) — icon set (6.4.0)
- [Google Fonts](https://fonts.google.com) — Orbitron, Syne, DM Mono
- Portfolio design & code — Syeda Huda
