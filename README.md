# Ivan Yasenovskyi — Personal Portfolio

A fast, minimal developer portfolio built with React, Tailwind CSS v4, and Vite.

![Portfolio Preview]([https://ivan-yasenovskyi.github.io/preview.png](https://agent-6a03744c2fe0916a99579377--ivanyasenovskyi.netlify.app/#contact))

## ✨ Features

- **Custom cursor** — dot + ring with smooth lerp animation and spotlight effect
- **Rotating word ring** — SVG `textPath` rings with parallax on mouse move
- **Scroll reveal** — sections animate in with `IntersectionObserver`
- **Animated progress bars** — CSS `scaleX` driven by custom properties
- **Glass navbar** — sticky with `backdrop-blur` and active pulse indicator
- **Responsive** — mobile-first, collapses gracefully on small screens
- **Background grid** — subtle CSS gradient grid with radial mask

## 🛠 Tech Stack

- [React](https://react.dev/) — UI components
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling with `@theme` design tokens
- [Vite](https://vitejs.dev/) — dev server and build tool
- [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) + [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) — typography

## 📁 Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root component
├── index.css                 # Tailwind import + @theme tokens
├── data.js                   # All content (name, skills, projects, stats)
│
├── components/
│   ├── CursorLayer.jsx       # Custom cursor + spotlight
│   ├── Navbar.jsx            # Sticky top navigation
│   ├── Hero.jsx              # Main screen with MetaPanel
│   ├── WordRing.jsx          # Rotating SVG text rings
│   ├── Stats.jsx             # Statistics bar
│   ├── SectionHead.jsx       # Reusable section heading
│   ├── About.jsx             # About section
│   ├── Skills.jsx            # Stack with progress bars
│   ├── Projects.jsx          # Project cards
│   └── Footer.jsx            # Footer with links
│
└── hooks/
    ├── useCursor.js          # Cursor logic
    └── useReveal.js          # Scroll reveal logic
```

## 🎨 Design Tokens

Defined once in `src/index.css` via `@theme`, available as Tailwind utilities:

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#0a0a0b` | Main background |
| `--color-bg-2` | `#101012` | Card background |
| `--color-line` | `#1c1c20` | Borders |
| `--color-ink` | `#e7e7e3` | Primary text |
| `--color-ink-dim` | `#8a8a8f` | Muted text |
| `--color-accent` | `#a3e635` | Lime accent |

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/ivan-yasenovskyi/my-portfolio
cd my-portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Deploy to Vercel
npm install -g vercel
vercel
```

Every `git push` to main will trigger an automatic redeploy on Vercel.

## 📄 License

MIT — feel free to use this as a template for your own portfolio.

---

Built by [Ivan Yasenovskyi](https://github.com/ivan-yasenovskyi)
