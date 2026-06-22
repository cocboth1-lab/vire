<div align="center">
  <img src="public/assets/logo.svg" alt="Vire" width="96" />

  # Vire

  **Remove Gemini watermarks instantly. Local, secure, private.**

  <br>

  [![Stack](https://img.shields.io/badge/Vue_3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org)
  [![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
  [![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
  [![License](https://img.shields.io/badge/license-MIT-c4956a?style=flat-square)](LICENSE)

</div>

<br>

## ✨ What is Vire?

Vire removes the visible **sparkle watermark** from Google Gemini AI-generated images and Veo videos. It uses **reverse alpha blending** — a mathematically exact technique that recovers the original pixels, not AI inpainting or guesswork.

- **Lossless** — pixel-perfect restoration, zero quality loss
- **Private** — 100% browser-local, nothing uploaded
- **Fast** — ~1 second per megapixel on a modern laptop
- **Free** — no sign-up, no limits

<br>

## 🎯 How it works

```
Gemini adds:    watermarked = α · logo + (1 − α) · original
Vire inverts:   original = (watermarked − α · 255) ÷ (1 − α)
```

By knowing the exact alpha map of the Gemini sparkle logo, Vire mathematically reverses the watermark — recovering the original image down to the exact pixel.

<br>

## 🚀 Quick start

```bash
git clone https://github.com/cocboth1-lab/vire.git
cd vire
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Drop a Gemini-generated image and you're done.

### Build for production

```bash
npm run build    # → dist/
npm run preview  # preview the build
```

<br>

## 📦 Tech stack

| Layer | Technology |
|---|---|
| Framework | Vue 3 (Composition API) |
| Build | Vite |
| Styling | Tailwind CSS |
| Font | Montserrat (self-hosted) |
| Icons | Iconify (Phosphor) |
| ZIP export | JSZip (CDN, lazy loaded) |
| Video engine | MediaBunny (lazy loaded) |

<br>

## 🎨 Theme

Vire uses a warm **cappuccino** palette — deep espresso backgrounds with creamy caramel accents. Dark by default, with a Material elevation system.

| Color | Hex |
|---|---|
| Espresso | `#2a1a12` |
| Cappuccino foam | `#f5ebe0` |
| Caramel | `#d4a574` |
| Coffee brown | `#a0714f` |

<br>

## 📁 Project structure

```
vire/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── assets/
│   │   ├── logo.svg
│   │   ├── bg_48.png          # Gemini logo α-map (48px)
│   │   ├── bg_96.png          # Gemini logo α-map (96px)
│   │   └── ...
│   └── fonts/
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css
    ├── engine/
    │   ├── watermarkEngine.js  # detection + removal pipeline
    │   ├── blendModes.js       # reverse alpha blending math
    │   └── alphaMap.js         # α-map extraction
    └── components/
        ├── SiteHeader.vue
        ├── ImageRemover.vue
        └── VideoRemover.vue
```

<br>

## 📄 License

MIT — free for personal and commercial use.

<br>

<div align="center">
  <sub>Built with ☕</sub>
</div>
