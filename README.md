# Verso — Bespoke Digital Design & Engineering

Verso is a high-fidelity digital design studio portfolio built with **Nuxt 3**, **Vue 3**, **TypeScript**, and **Vanilla CSS**. This project showcases high-end interactive systems, editorial typography layout, and robust security integrations.

## 🔗 Live Site
Explore the live pages: **[https://cobotte.github.io/digital-agency/](https://cobotte.github.io/digital-agency/)**

---

## 🎨 Humanized Design Features

Instead of generic AI templates, Verso implements deliberate editorial design details:
- **Mesh Gradients & Ambient Lighting**: Uses CSS radial-gradient mesh grids in place of static stock background imagery to create a premium, alive look.
- **Procedural Film Grain Texture**: Injecting a subtle, responsive procedural SVG noise overlay on the body tag to provide a tactile, handcrafted material texture.
- **Micro-Animations**: Custom button transitions with floating translate effects, cards with glowing hover highlights, and custom dark scrollbars matching the color system.
- **High-Fidelity Assets**: Bespoke high-resolution mobile fintech and editorial web application mockup illustrations generated specifically for the client case studies.

---

## 🔒 Hardened Security Architecture

To ensure the portfolio is secure and robust against common vulnerabilities, we implemented:
- **Server-Side Contact API Route** (`/api/contact`):
  - **IP Rate Limiting**: Uses a sliding-window in-memory IP logger to reject submission bursts exceeding 3 attempts per 10 minutes (returns `429 Too Many Requests`), mitigating DDoS and form spamming.
  - **Strict Validation**: Enforces string types, valid email regex pattern check, name length checks (2-80 chars), and brief outline lengths (10-2000 chars) returning standard `400 Bad Request` on failure.
  - **HTML Sanitization**: Escapes name, email, and message outlines against HTML/script tags to prevent Cross-Site Scripting (XSS) vectors.
- **Strict Headers & Content Security Policy (CSP)**:
  - Enforces `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` (to prevent MIME type sniffing), and `X-XSS-Protection`.
  - Configures CSP to restrict asset sources strictly to the origin, Google Fonts, and Unsplash fallbacks.

---

## 🛠️ Technology Stack

- **Framework**: [Nuxt 3](https://nuxt.com/) (Vue 3, TypeScript, Vite)
- **Styling**: Modern Vanilla CSS, Custom CSS Variables
- **API Engine**: H3 (Nuxt Server Engine)
- **CI/CD**: GitHub Actions deployment workflow

---

## 🚀 Development & Building

### Prerequisites
- Node.js `20.x` or later
- npm

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 3. Build & Static Generation
To generate static HTML/CSS/JS output (stored under `.output/public`):
```bash
npm run generate
```

---

## 📦 Deployment

This project uses GitHub Actions to automate deployments:
- Pushes to the `main` branch trigger `.github/workflows/deploy.yml`.
- The runner automatically runs static page generation (`npm run generate`) with base path `/digital-agency/` and uploads the resulting output to **GitHub Pages**.
