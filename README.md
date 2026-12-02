# Taha Siddique — Developer Portfolio

Responsive personal portfolio built with semantic HTML5, modern CSS3 with responsive media queries, and vanilla ES6+ JavaScript.

## Features

- **Semantic HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` landmarks with skip-link and ARIA attributes.
- **Responsive CSS3**: Custom design tokens, CSS Grid, Flexbox, `clamp()` fluid typography, and `@media` breakpoints (`960px`, `768px`, `640px`, `prefers-reduced-motion`).
- **Interactive ES6+ JavaScript**:
  - Accessible mobile hamburger menu (`aria-expanded`, `Escape` key & resize handling).
  - Project detail modal popups with focus trap, backdrop click, `Escape` close, and focus restoration.
  - Active section scrollspy (`IntersectionObserver`) and client-side contact form validation.

## Local Preview

```bash
npx serve .
```

## Deploy

### Vercel

```bash
npx vercel --prod
```

### GitHub Pages

Push to the `main` branch and enable **Settings → Pages → Source: GitHub Actions**. The included `.github/workflows/deploy.yml` publishes automatically.
